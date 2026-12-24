package com.example

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.util.Log
import android.view.View
import android.view.WindowManager
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import java.io.ByteArrayInputStream
import java.io.IOException

class MainActivity : ComponentActivity() {

  companion object {
    private const val TAG = "RS_WEBVIEW"
  }

  private lateinit var webView: WebView

  @SuppressLint("SetJavaScriptEnabled")
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    // Keep screen awake during gameplay and allow full-bleed display cutout usage
    window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    window.statusBarColor = Color.parseColor("#081C30")
    window.navigationBarColor = Color.parseColor("#081C30")
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
      window.attributes.layoutInDisplayCutoutMode =
        WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
    }
    hideSystemBars()

    WebView.setWebContentsDebuggingEnabled(true)

    webView = WebView(this).apply {
      setBackgroundColor(Color.parseColor("#081C30"))
      // Use native Chromium hardware compositor (avoid extra FBO copy on emulator GPUs)
      setLayerType(View.LAYER_TYPE_NONE, null)
      isHorizontalScrollBarEnabled = false
      isVerticalScrollBarEnabled = false
      overScrollMode = View.OVER_SCROLL_NEVER

      settings.apply {
        javaScriptEnabled = true
        domStorageEnabled = true
        databaseEnabled = true
        mediaPlaybackRequiresUserGesture = false
        allowFileAccess = true
        allowContentAccess = true
        useWideViewPort = true
        loadWithOverviewMode = true
        cacheMode = WebSettings.LOAD_NO_CACHE
        mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        setSupportZoom(false)
        builtInZoomControls = false
        displayZoomControls = false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
          safeBrowsingEnabled = false
        }
      }

      addJavascriptInterface(RiverSyndicateBridge(this@MainActivity), "AndroidBridge")
      webChromeClient = object : WebChromeClient() {
        override fun onConsoleMessage(consoleMessage: ConsoleMessage): Boolean {
          val msg = "${consoleMessage.message()} (${consoleMessage.sourceId()}:${consoleMessage.lineNumber()})"
          when (consoleMessage.messageLevel()) {
            ConsoleMessage.MessageLevel.ERROR -> Log.e(TAG, "JS_ERR: $msg")
            ConsoleMessage.MessageLevel.WARNING -> Log.w(TAG, "JS_WARN: $msg")
            else -> Log.i(TAG, "JS_LOG: $msg")
          }
          return true
        }
      }
      webViewClient = LocalAssetWebViewClient(this@MainActivity)
    }

    setContentView(webView)
    Log.i(TAG, "Loading https://riversyndicate.local/index.html")
    webView.clearCache(true)
    webView.loadUrl("https://riversyndicate.local/index.html")

    onBackPressedDispatcher.addCallback(
      this,
      object : OnBackPressedCallback(true) {
        override fun handleOnBackPressed() {
          webView.evaluateJavascript(
            "window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' }));",
            null
          )
        }
      }
    )
  }

  override fun onWindowFocusChanged(hasFocus: Boolean) {
    super.onWindowFocusChanged(hasFocus)
    if (hasFocus) hideSystemBars()
  }

  override fun onResume() {
    super.onResume()
    webView.onResume()
    webView.resumeTimers()
    hideSystemBars()
  }

  override fun onPause() {
    webView.onPause()
    webView.pauseTimers()
    super.onPause()
  }

  override fun onDestroy() {
    webView.destroy()
    super.onDestroy()
  }

  private fun hideSystemBars() {
    WindowCompat.setDecorFitsSystemWindows(window, false)
    val controller = WindowInsetsControllerCompat(window, window.decorView)
    controller.hide(WindowInsetsCompat.Type.systemBars())
    controller.systemBarsBehavior =
      WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
  }

  private class RiverSyndicateBridge(private val activity: ComponentActivity) {
    @JavascriptInterface
    fun vibrate(ms: Long) {
      val duration = ms.coerceIn(10L, 400L)
      try {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
          val vm = activity.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager
          vm?.defaultVibrator?.vibrate(
            VibrationEffect.createOneShot(duration, VibrationEffect.DEFAULT_AMPLITUDE)
          )
        } else {
          @Suppress("DEPRECATION")
          val v = activity.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
          if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            v?.vibrate(VibrationEffect.createOneShot(duration, VibrationEffect.DEFAULT_AMPLITUDE))
          } else {
            @Suppress("DEPRECATION")
            v?.vibrate(duration)
          }
        }
      } catch (_: Exception) {
        // Ignore devices without vibrator hardware
      }
    }

    @JavascriptInterface
    fun exitApp() {
      activity.runOnUiThread { activity.finishAffinity() }
    }
  }

  private class LocalAssetWebViewClient(private val activity: ComponentActivity) : WebViewClient() {
    override fun shouldInterceptRequest(
      view: WebView,
      request: WebResourceRequest
    ): WebResourceResponse? {
      val url = request.url
      if (url.host != "riversyndicate.local") return null
      val cleanPath = (url.path ?: "/index.html").trimStart('/').ifEmpty { "index.html" }
      if (cleanPath.contains("..")) return null
      return try {
        val stream = activity.assets.open("www/$cleanPath")
        val mime = guessMime(cleanPath)
        val headers = mapOf(
          "Access-Control-Allow-Origin" to "*",
          "Cache-Control" to "no-store, no-cache, must-revalidate"
        )
        Log.i(TAG, "ASSET_OK: www/$cleanPath ($mime)")
        WebResourceResponse(mime, "UTF-8", 200, "OK", headers, stream)
      } catch (_: IOException) {
        if (!cleanPath.endsWith(".glb")) {
          Log.e(TAG, "ASSET_MISSING: www/$cleanPath")
        }
        WebResourceResponse(
          "text/plain",
          "UTF-8",
          404,
          "Not Found",
          emptyMap(),
          ByteArrayInputStream(ByteArray(0))
        )
      }
    }

    override fun onReceivedError(
      view: WebView,
      request: WebResourceRequest,
      error: WebResourceError
    ) {
      val desc = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
        "${error.errorCode}: ${error.description}"
      } else {
        "WebView error"
      }
      Log.e(TAG, "RECEIVED_ERROR: ${request.url} -> $desc")
    }

    override fun onReceivedHttpError(
      view: WebView,
      request: WebResourceRequest,
      errorResponse: WebResourceResponse
    ) {
      if (!request.url.toString().endsWith(".glb")) {
        Log.e(TAG, "HTTP_ERROR: ${request.url} -> ${errorResponse.statusCode}")
      }
    }

    override fun onPageFinished(view: WebView, url: String?) {
      Log.i(TAG, "PAGE_FINISHED: $url")
    }

    override fun onRenderProcessGone(
      view: WebView,
      detail: android.webkit.RenderProcessGoneDetail
    ): Boolean {
      val didCrash = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) detail.didCrash() else false
      Log.e(TAG, "RENDER_PROCESS_GONE: didCrash=$didCrash")
      activity.runOnUiThread { activity.recreate() }
      return true
    }

    private fun guessMime(path: String): String {
      return when (path.substringAfterLast('.', "").lowercase()) {
        "html" -> "text/html"
        "js", "mjs" -> "application/javascript"
        "css" -> "text/css"
        "png" -> "image/png"
        "ico" -> "image/x-icon"
        "jpg", "jpeg" -> "image/jpeg"
        "svg" -> "image/svg+xml"
        "json" -> "application/json"
        "webp" -> "image/webp"
        "wasm" -> "application/wasm"
        else -> "application/octet-stream"
      }
    }
  }
}
