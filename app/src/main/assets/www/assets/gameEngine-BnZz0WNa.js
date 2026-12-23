var tu=Object.defineProperty;var eu=(r,t,e)=>t in r?tu(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var lt=(r,t,e)=>eu(r,typeof t!="symbol"?t+"":t,e);import{V as ke,D as nu,g as iu,p as gi,W as As}from"./index-DkzOl0Hr.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="172",su=0,vc=1,ru=2,eh=1,nh=2,Xn=3,Jn=0,rn=1,De=2,hi=0,os=1,as=2,yc=3,Mc=4,ou=5,Ei=100,au=101,cu=102,lu=103,hu=104,uu=200,du=201,fu=202,pu=203,ia=204,sa=205,mu=206,gu=207,_u=208,xu=209,vu=210,yu=211,Mu=212,Su=213,wu=214,ra=0,oa=1,aa=2,ds=3,ca=4,la=5,ha=6,ua=7,ih=0,bu=1,Tu=2,ui=0,Eu=1,Au=2,Ru=3,sh=4,Cu=5,Pu=6,Iu=7,Sc="attached",Lu="detached",rh=300,fs=301,ps=302,da=303,fa=304,no=306,un=1e3,Zn=1001,jr=1002,on=1003,oh=1004,Vs=1005,pn=1006,Gr=1007,Kn=1008,Qn=1009,ah=1010,ch=1011,Ks=1012,Ja=1013,Ri=1014,En=1015,rr=1016,Qa=1017,tc=1018,ms=1020,lh=35902,hh=1021,uh=1022,yn=1023,dh=1024,fh=1025,cs=1026,gs=1027,ec=1028,nc=1029,ph=1030,ic=1031,sc=1033,Wr=33776,Xr=33777,Yr=33778,qr=33779,pa=35840,ma=35841,ga=35842,_a=35843,xa=36196,va=37492,ya=37496,Ma=37808,Sa=37809,wa=37810,ba=37811,Ta=37812,Ea=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,Ia=37818,La=37819,Da=37820,Na=37821,Zr=36492,Ua=36494,Fa=36495,mh=36283,Oa=36284,Ba=36285,za=36286,Du=2200,Nu=2201,Uu=2202,js=2300,$s=2301,ho=2302,ns=2400,is=2401,$r=2402,rc=2500,Fu=2501,Ou=0,gh=1,ka=2,Bu=3200,zu=3201,_h=0,ku=1,ci="",Me="srgb",an="srgb-linear",Jr="linear",Ae="srgb",Ui=7680,wc=519,Vu=512,Hu=513,Gu=514,xh=515,Wu=516,Xu=517,Yu=518,qu=519,Va=35044,bc="300 es",jn=2e3,Qr=2001;class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const Gs=Math.PI/180,_s=180/Math.PI;function Mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function oe(r,t,e){return Math.max(t,Math.min(e,r))}function oc(r,t){return(r%t+t)%t}function Zu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ku(r,t,e){return r!==t?(e-r)/(t-r):0}function Ws(r,t,e){return(1-e)*r+e*t}function ju(r,t,e,n){return Ws(r,t,1-Math.exp(-e*n))}function $u(r,t=1){return t-Math.abs(oc(r,t*2)-t)}function Ju(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Qu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function td(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ed(r,t){return r+Math.random()*(t-r)}function nd(r){return r*(.5-Math.random())}function id(r){r!==void 0&&(Tc=r);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(r){return r*Gs}function rd(r){return r*_s}function od(r){return(r&r-1)===0&&r!==0}function ad(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function cd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ld(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*u,c*h,c*d,a*l);break;case"YZY":r.set(c*d,a*u,c*h,a*l);break;case"ZXZ":r.set(c*h,c*d,a*u,a*l);break;case"XZX":r.set(a*u,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*u,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ee={DEG2RAD:Gs,RAD2DEG:_s,generateUUID:Mn,clamp:oe,euclideanModulo:oc,mapLinear:Zu,inverseLerp:Ku,lerp:Ws,damp:ju,pingpong:$u,smoothstep:Ju,smootherstep:Qu,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:od,ceilPowerOfTwo:ad,floorPowerOfTwo:cd,setQuaternionFromProperEuler:ld,normalize:Te,denormalize:Tn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,i,s,o,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],M=i[4],x=i[7],C=i[2],T=i[5],A=i[8];return s[0]=o*_+a*y+c*C,s[3]=o*m+a*M+c*T,s[6]=o*p+a*x+c*A,s[1]=l*_+u*y+h*C,s[4]=l*m+u*M+h*T,s[7]=l*p+u*x+h*A,s[2]=d*_+f*y+g*C,s[5]=d*m+f*M+g*T,s[8]=d*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=e*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*l-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*c)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new ne;function vh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Js(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function hd(){const r=Js("canvas");return r.style.display="block",r}const Ec={};function ts(r){r in Ec||(Ec[r]=!0,console.warn(r))}function ud(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function dd(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ac=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const r={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ae&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[an]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),r}const fe=pd();function $n(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ls(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Fi;class md{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Js("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Js("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$n(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class yh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(fo(i[o].image)):s.push(fo(i[o]))}else s=fo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function fo(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?md.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _d=0;class Ve extends Ii{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Zn,i=Zn,s=pn,o=Kn,a=yn,c=Qn,l=Ve.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Mn(),this.name="",this.source=new yh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=rh;Ve.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,i=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,C=(p+1)/2,T=(u+d)/4,A=(h+_)/4,I=(g+m)/4;return M>x&&M>C?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=T/n,s=A/n):x>C?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=I/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=A/s,i=I/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xd extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new yh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mh extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),T=Math.atan2(C,p*y);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const x=a*y;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+_*x,m===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=i+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const po=new U,Cc=new An;class ti{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),cr.subVectors(this.max,Rs),Oi.subVectors(t.a,Rs),Bi.subVectors(t.b,Rs),zi.subVectors(t.c,Rs),ei.subVectors(Bi,Oi),ni.subVectors(zi,Bi),_i.subVectors(Oi,zi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return!mo(e,Oi,Bi,zi,cr)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,Oi,Bi,zi,cr))?!1:(lr.crossVectors(ei,ni),e=[lr.x,lr.y,lr.z],mo(e,Oi,Bi,zi,cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,ar=new ti,Oi=new U,Bi=new U,zi=new U,ei=new U,ni=new U,_i=new U,Rs=new U,cr=new U,lr=new U,xi=new U;function mo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){xi.fromArray(r,s);const a=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const yd=new ti,Cs=new U,go=new U;class Nn{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(go)),this.expandByPoint(Cs.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new U,_o=new U,hr=new U,ii=new U,xo=new U,ur=new U,vo=new U;class io{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){_o.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(_o);const s=t.distanceTo(e)*.5,o=-this.direction.dot(hr),a=ii.dot(this.direction),c=-ii.dot(hr),l=ii.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(_o).addScaledVector(hr,d),f}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,s){xo.subVectors(e,t),ur.subVectors(n,t),vo.crossVectors(xo,ur);let o=this.direction.dot(vo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const c=a*this.direction.dot(ur.crossVectors(ii,ur));if(c<0)return null;const l=a*this.direction.dot(xo.cross(ii));if(l<0||c+l>o)return null;const u=-a*ii.dot(vo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,s,o,a,c,l,u,h,d,f,g,_,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,u,h,d,f,g,_,m)}set(t,e,n,i,s,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),s=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),si.crossVectors(n,dn),si.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),si.crossVectors(n,dn)),si.normalize(),dr.crossVectors(dn,si),i[0]=si.x,i[4]=dr.x,i[8]=dn.x,i[1]=si.y,i[5]=dr.y,i[9]=dn.y,i[2]=si.z,i[6]=dr.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],C=n[15],T=i[0],A=i[4],I=i[8],w=i[12],v=i[1],L=i[5],V=i[9],B=i[13],K=i[2],q=i[6],Z=i[10],st=i[14],j=i[3],ct=i[7],yt=i[11],Tt=i[15];return s[0]=o*T+a*v+c*K+l*j,s[4]=o*A+a*L+c*q+l*ct,s[8]=o*I+a*V+c*Z+l*yt,s[12]=o*w+a*B+c*st+l*Tt,s[1]=u*T+h*v+d*K+f*j,s[5]=u*A+h*L+d*q+f*ct,s[9]=u*I+h*V+d*Z+f*yt,s[13]=u*w+h*B+d*st+f*Tt,s[2]=g*T+_*v+m*K+p*j,s[6]=g*A+_*L+m*q+p*ct,s[10]=g*I+_*V+m*Z+p*yt,s[14]=g*w+_*B+m*st+p*Tt,s[3]=y*T+M*v+x*K+C*j,s[7]=y*A+M*L+x*q+C*ct,s[11]=y*I+M*V+x*Z+C*yt,s[15]=y*w+M*B+x*st+C*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*h-i*l*h-s*a*d+n*l*d+i*a*f-n*c*f)+_*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*u-s*c*u)+m*(+e*l*h-e*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+p*(-i*a*u-e*c*h+e*a*d+i*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,M=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,C=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,T=e*y+n*M+i*x+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(_*d*s-h*m*s-_*i*f+n*m*f+h*i*p-n*d*p)*A,t[2]=(a*m*s-_*c*s+_*i*l-n*m*l-a*i*p+n*c*p)*A,t[3]=(h*c*s-a*d*s-h*i*l+n*d*l+a*i*f-n*c*f)*A,t[4]=M*A,t[5]=(u*m*s-g*d*s+g*i*f-e*m*f-u*i*p+e*d*p)*A,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*A,t[7]=(o*d*s-u*c*s+u*i*l-e*d*l-o*i*f+e*c*f)*A,t[8]=x*A,t[9]=(g*h*s-u*_*s-g*n*f+e*_*f+u*n*p-e*h*p)*A,t[10]=(o*_*s-g*a*s+g*n*l-e*_*l-o*n*p+e*a*p)*A,t[11]=(u*a*s-o*h*s-u*n*l+e*h*l+o*n*f-e*a*f)*A,t[12]=C*A,t[13]=(u*_*i-g*h*i+g*n*d-e*_*d-u*n*m+e*h*m)*A,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*A,t[15]=(o*h*i-u*a*i+u*n*c-e*h*c-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,_=o*u,m=o*h,p=a*h,y=c*l,M=c*u,x=c*h,C=n.x,T=n.y,A=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+x)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(f-x)*T,i[5]=(1-(d+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+M)*A,i[9]=(m-y)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ki.set(i[0],i[1],i[2]).length();const o=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/s,u=1/o,h=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=jn){const c=this.elements,l=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===jn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Qr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=jn){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(o-s),d=(e+t)*l,f=(n+i)*u;let g,_;if(a===jn)g=(o+s)*h,_=-2*h;else if(a===Qr)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new U,wn=new te,Md=new U(0,0,0),Sd=new U(1,1,1),si=new U,dr=new U,dn=new U,Pc=new te,Ic=new An;class Ln{constructor(t=0,e=0,n=0,i=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Sh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let wd=0;const Lc=new U,Vi=new An,Vn=new te,fr=new U,Ps=new U,bd=new U,Td=new An,Dc=new U(1,0,0),Nc=new U(0,1,0),Uc=new U(0,0,1),Fc={type:"added"},Ed={type:"removed"},Hi={type:"childadded",child:null},yo={type:"childremoved",child:null};class Ie extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new U,e=new Ln,n=new An,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Nc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Nc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fr.copy(t):fr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ps,fr,this.up):Vn.lookAt(fr,Ps,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new U(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new U,Hn=new U,Mo=new U,Gn=new U,Gi=new U,Wi=new U,Oc=new U,So=new U,wo=new U,bo=new U,To=new Se,Eo=new Se,Ao=new Se;class vn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){bn.subVectors(i,e),Hn.subVectors(n,e),Mo.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Hn),c=bn.dot(Mo),l=Hn.dot(Hn),u=Hn.dot(Mo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(To,s.x),o.addScaledVector(Eo,s.y),o.addScaledVector(Ao,s.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Gi.subVectors(i,n),Wi.subVectors(s,n),So.subVectors(t,n);const c=Gi.dot(So),l=Wi.dot(So);if(c<=0&&l<=0)return e.copy(n);wo.subVectors(t,i);const u=Gi.dot(wo),h=Wi.dot(wo);if(u>=0&&h<=u)return e.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Gi,o);bo.subVectors(t,s);const f=Gi.dot(bo),g=Wi.dot(bo);if(g>=0&&f<=g)return e.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Wi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Oc.subVectors(s,i),a=(h-u)/(h-u+(f-g)),e.copy(i).addScaledVector(Oc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Ro(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=oc(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ro(o,s,t+1/3),this.g=Ro(o,s,t),this.b=Ro(o,s,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=wh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return fe.fromWorkingColorSpace($e.copy(this),t),Math.round(oe($e.r*255,0,255))*65536+Math.round(oe($e.g*255,0,255))*256+Math.round(oe($e.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace($e.copy(this),e);const n=$e.r,i=$e.g,s=$e.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Me){fe.fromWorkingColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,i=$e.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(pr);const n=Ws(ri.h,pr.h,e),i=Ws(ri.s,pr.s,e),s=Ws(ri.l,pr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Xt;Xt.NAMES=wh;let Ad=0;class Rn extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=os,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ae extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new U,mr=new ut;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}}class bh extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Th extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rd=0;const _n=new te,Co=new Ie,Xi=new U,fn=new ti,Is=new ti,Ye=new U;class Ne extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?Th:bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ne().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(fn.min,Is.min),fn.expandByPoint(Ye),Ye.addVectors(fn.max,Is.max),fn.expandByPoint(Ye)):(fn.expandByPoint(Is.min),fn.expandByPoint(Is.max))}fn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Xi.fromBufferAttribute(t,l),Ye.add(Xi)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new U,c[I]=new U;const l=new U,u=new U,h=new U,d=new ut,f=new ut,g=new ut,_=new U,m=new U;function p(I,w,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[I].add(_),a[w].add(_),a[v].add(_),c[I].add(m),c[w].add(m),c[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){const v=y[I],L=v.start,V=v.count;for(let B=L,K=L+V;B<K;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new U,x=new U,C=new U,T=new U;function A(I){C.fromBufferAttribute(i,I),T.copy(C);const w=a[I];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(T,w);const L=x.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,w=y.length;I<w;++I){const v=y[I],L=v.start,V=v.count;for(let B=L,K=L+V;B<K;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new U,s=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new He(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new te,vi=new io,gr=new Nn,zc=new U,_r=new U,xr=new U,vr=new U,Po=new U,yr=new U,kc=new U,Mr=new U;class N extends Ie{constructor(t=new Ne,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){yr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Po.fromBufferAttribute(h,t),o?yr.addScaledVector(Po,u):yr.addScaledVector(Po.sub(e),u))}e.add(yr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),vi.copy(t.ray).recast(t.near),!(gr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(gr,zc)===null||vi.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(s).invert(),vi.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,C=M;x<C;x+=3){const T=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);i=Sr(this,p,t,n,l,u,h,T,A,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);i=Sr(this,o,t,n,l,u,h,y,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,C=M;x<C;x+=3){const T=x,A=x+1,I=x+2;i=Sr(this,p,t,n,l,u,h,T,A,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const y=m,M=m+1,x=m+2;i=Sr(this,o,t,n,l,u,h,y,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Cd(r,t,e,n,i,s,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Jn,a),c===null)return null;Mr.copy(a),Mr.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Mr);return l<e.near||l>e.far?null:{distance:l,point:Mr.clone(),object:r}}function Sr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,_r),r.getVertexPosition(c,xr),r.getVertexPosition(l,vr);const u=Cd(r,t,e,n,_r,xr,vr,kc);if(u){const h=new U;vn.getBarycoord(kc,_r,xr,vr,h),i&&(u.uv=vn.getInterpolatedAttribute(i,a,c,l,h,new ut)),s&&(u.uv1=vn.getInterpolatedAttribute(s,a,c,l,h,new ut)),o&&(u.normal=vn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};vn.getNormal(_r,xr,vr,d.normal),u.face=d,u.barycoord=h}return u}class _t extends Ne{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(h,2));function g(_,m,p,y,M,x,C,T,A,I,w){const v=x/A,L=C/I,V=x/2,B=C/2,K=T/2,q=A+1,Z=I+1;let st=0,j=0;const ct=new U;for(let yt=0;yt<Z;yt++){const Tt=yt*L-B;for(let Ut=0;Ut<q;Ut++){const jt=Ut*v-V;ct[_]=jt*y,ct[m]=Tt*M,ct[p]=K,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=T>0?1:-1,u.push(ct.x,ct.y,ct.z),h.push(Ut/A),h.push(1-yt/I),st+=1}}for(let yt=0;yt<I;yt++)for(let Tt=0;Tt<A;Tt++){const Ut=d+Tt+q*yt,jt=d+Tt+q*(yt+1),G=d+(Tt+1)+q*(yt+1),Y=d+(Tt+1)+q*yt;c.push(Ut,jt,Y),c.push(jt,G,Y),j+=6}a.addGroup(f,j,w),f+=j,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _t(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(r){const t={};for(let e=0;e<r.length;e++){const n=xs(r[e]);for(const i in n)t[i]=n[i]}return t}function Pd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Eh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Id={clone:xs,merge:en};var Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ah extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new U,Vc=new ut,Hc=new ut;class sn extends Ah{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Hc),e.subVectors(Hc,Vc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,qi=1;class Nd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sn(Yi,qi,t,e);i.layers=this.layers,this.add(i);const s=new sn(Yi,qi,t,e);s.layers=this.layers,this.add(s);const o=new sn(Yi,qi,t,e);o.layers=this.layers,this.add(o);const a=new sn(Yi,qi,t,e);a.layers=this.layers,this.add(a);const c=new sn(Yi,qi,t,e);c.layers=this.layers,this.add(c);const l=new sn(Yi,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rh extends Ve{constructor(t,e,n,i,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,i,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ud extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new _t(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:hi});s.uniforms.tEquirect.value=e;const o=new N(i,s),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=pn),new Nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Qs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Qs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fd extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ch{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Va,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const tn=new U;class tr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Tn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Tn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Tn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Tn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class es extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Ls=new U,Ki=new U,ji=new U,$i=new ut,Ds=new ut,Ph=new te,wr=new U,Ns=new U,br=new U,Gc=new ut,Io=new ut,Wc=new ut;class Tr extends Ie{constructor(t=new es){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ch(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new tr(n,3,0,!1)),Zi.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Ph.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-ji.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;Er(wr.set(-.5,-.5,0),ji,o,Ki,i,s),Er(Ns.set(.5,-.5,0),ji,o,Ki,i,s),Er(br.set(.5,.5,0),ji,o,Ki,i,s),Gc.set(0,0),Io.set(1,0),Wc.set(1,1);let a=t.ray.intersectTriangle(wr,Ns,br,!1,Ls);if(a===null&&(Er(Ns.set(-.5,.5,0),ji,o,Ki,i,s),Io.set(0,1),a=t.ray.intersectTriangle(wr,br,Ns,!1,Ls),a===null))return;const c=t.ray.origin.distanceTo(Ls);c<t.near||c>t.far||e.push({distance:c,point:Ls.clone(),uv:vn.getInterpolation(Ls,wr,Ns,br,Gc,Io,Wc,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Er(r,t,e,n,i,s){$i.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ds.x=s*$i.x-i*$i.y,Ds.y=i*$i.x+s*$i.y):Ds.copy($i),r.copy(t),r.x+=Ds.x,r.y+=Ds.y,r.applyMatrix4(Ph)}const Xc=new U,Yc=new Se,qc=new Se,Od=new U,Zc=new te,Ar=new U,Lo=new Nn,Kc=new te,Do=new io;class Bd extends N{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ar),this.boundingBox.expandByPoint(Ar)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ar),this.boundingSphere.expandByPoint(Ar)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),t.ray.intersectsSphere(Lo)!==!1&&(Kc.copy(i).invert(),Do.copy(t.ray).applyMatrix4(Kc),!(this.boundingBox!==null&&Do.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Do)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Yc.fromBufferAttribute(i.attributes.skinIndex,t),qc.fromBufferAttribute(i.attributes.skinWeight,t),Xc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=qc.getComponent(s);if(o!==0){const a=Yc.getComponent(s);Zc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Od.copy(Xc).applyMatrix4(Zc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Ih extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Lh extends Ve{constructor(t=null,e=1,n=1,i,s,o,a,c,l=on,u=on,h,d){super(null,o,a,c,l,u,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jc=new te,zd=new te;class ac{constructor(t=[],e=[]){this.uuid=Mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:zd;jc.multiplyMatrices(a,e[s]),jc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ac(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Lh(e,t,t,yn,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ih),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ha extends He{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new te,$c=new te,Rr=[],Jc=new ti,kd=new te,Us=new N,Fs=new Nn;class Vd extends N{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Jc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Fs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ji),$c.multiplyMatrices(n,Ji),Us.matrixWorld=$c,Us.raycast(t,Rr);for(let o=0,a=Rr.length;o<a;o++){const c=Rr[o];c.instanceId=s,c.object=this,e.push(c)}Rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lh(new Float32Array(i*this.count),i,this.count,ec,En));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const No=new U,Hd=new U,Gd=new ne;class bi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=No.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gd.getNormalMatrix(t),i=this.coplanarPoint(No).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Nn,Cr=new U;class cc{constructor(t=new bi,e=new bi,n=new bi,i=new bi,s=new bi,o=new bi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],M=i[14],x=i[15];if(n[0].setComponents(c-s,d-l,m-f,x-p).normalize(),n[1].setComponents(c+s,d+l,m+f,x+p).normalize(),n[2].setComponents(c+o,d+u,m+g,x+y).normalize(),n[3].setComponents(c-o,d-u,m-g,x-y).normalize(),n[4].setComponents(c-a,d-h,m-_,x-M).normalize(),e===jn)n[5].setComponents(c+a,d+h,m+_,x+M).normalize();else if(e===Qr)n[5].setComponents(a,h,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Cr.x=i.normal.x>0?t.max.x:t.min.x,Cr.y=i.normal.y>0?t.max.y:t.min.y,Cr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class er extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const to=new U,eo=new U,Qc=new te,Os=new io,Pr=new Nn,Uo=new U,tl=new U;class vs extends Ie{constructor(t=new Ne,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)to.fromBufferAttribute(e,i-1),eo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=to.distanceTo(eo);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=s,t.ray.intersectsSphere(Pr)===!1)return;Qc.copy(i).invert(),Os.copy(t.ray).applyMatrix4(Qc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),y=u.getX(_+1),M=Ir(this,t,Os,c,p,y);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=Ir(this,t,Os,c,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Ir(this,t,Os,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Ir(this,t,Os,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ir(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(to.fromBufferAttribute(o,i),eo.fromBufferAttribute(o,s),e.distanceSqToSegment(to,eo,Uo,tl)>n)return;Uo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Uo);if(!(c<t.near||c>t.far))return{distance:c,point:tl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const el=new U,nl=new U;class Wd extends vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)el.fromBufferAttribute(e,i),nl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+el.distanceTo(nl);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xd extends vs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class so extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const il=new te,Ga=new io,Lr=new Nn,Dr=new U;class lc extends Ie{constructor(t=new Ne,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=s,t.ray.intersectsSphere(Lr)===!1)return;il.copy(i).invert(),Ga.copy(t.ray).applyMatrix4(il);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Dr.fromBufferAttribute(h,m),sl(Dr,m,c,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Dr.fromBufferAttribute(h,g),sl(Dr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function sl(r,t,e,n,i,s,o){const a=Ga.distanceSqToPoint(r);if(a<e){const c=new U;Ga.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class pe extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}class cn extends Ve{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dh extends Ve{constructor(t,e,n,i,s,o,a,c,l,u=cs){if(u!==cs&&u!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===cs&&(n=Ri),n===void 0&&u===gs&&(n=ms),super(null,i,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new ut:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],s=[],o=[],a=new U,c=new te;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(oe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(oe(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hc extends Un{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yd extends hc{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Nr=new U,Fo=new uc,Oo=new uc,Bo=new uc;class qd extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%s]:(Nr.subVectors(i[0],i[1]).add(i[0]),l=Nr);const h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Nr.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Fo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),Oo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),Bo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Oo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Fo.calc(c),Oo.calc(c),Bo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function rl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function Zd(r,t){const e=1-r;return e*e*t}function Kd(r,t){return 2*(1-r)*r*t}function jd(r,t){return r*r*t}function Xs(r,t,e,n){return Zd(r,t)+Kd(r,e)+jd(r,n)}function $d(r,t){const e=1-r;return e*e*e*t}function Jd(r,t){const e=1-r;return 3*e*e*r*t}function Qd(r,t){return 3*(1-r)*r*r*t}function tf(r,t){return r*r*r*t}function Ys(r,t,e,n,i){return $d(r,t)+Jd(r,e)+Qd(r,n)+tf(r,i)}class Nh extends Un{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,o.x,a.x),Ys(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ef extends Un{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,o.x,a.x),Ys(t,i.y,s.y,o.y,a.y),Ys(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uh extends Un{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nf extends Un{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends Un{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,i.x,s.x,o.x),Xs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sf extends Un{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Xs(t,i.x,s.x,o.x),Xs(t,i.y,s.y,o.y),Xs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(rl(a,c.x,l.x,u.x,h.x),rl(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var ol=Object.freeze({__proto__:null,ArcCurve:Yd,CatmullRomCurve3:qd,CubicBezierCurve:Nh,CubicBezierCurve3:ef,EllipseCurve:hc,LineCurve:Uh,LineCurve3:nf,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:sf,SplineCurve:Oh});class rf extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ol[i.type]().fromJSON(i))}return this}}class Wa extends rf{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Uh(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Fh(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Nh(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Oh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){const l=new hc(t,e,n,i,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Li extends Ne{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=oe(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,h=new U,d=new ut,f=new U,g=new U,_=new U;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){const M=n+y*u*i,x=Math.sin(M),C=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*x,h.y=t[T].y,h.z=t[T].x*C,o.push(h.x,h.y,h.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);const A=c[3*T+0]*x,I=c[3*T+1],w=c[3*T+0]*C;l.push(A,I,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const x=M+y*t.length,C=x,T=x+t.length,A=x+t.length+1,I=x+1;s.push(C,T,I),s.push(A,I,T)}this.setIndex(s),this.setAttribute("position",new ye(o,3)),this.setAttribute("uv",new ye(a,2)),this.setAttribute("normal",new ye(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.points,t.segments,t.phiStart,t.phiLength)}}class nn extends Li{constructor(t=1,e=1,n=4,i=8){const s=new Wa;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new nn(t.radius,t.length,t.capSegments,t.radialSegments)}}class dc extends Ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new U,u=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Jt extends Ne{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function y(){const x=new U,C=new U;let T=0;const A=(e-t)/n;for(let I=0;I<=s;I++){const w=[],v=I/s,L=v*(e-t)+t;for(let V=0;V<=i;V++){const B=V/i,K=B*c+a,q=Math.sin(K),Z=Math.cos(K);C.x=L*q,C.y=-v*n+m,C.z=L*Z,h.push(C.x,C.y,C.z),x.set(q,A,Z).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-v),w.push(g++)}_.push(w)}for(let I=0;I<i;I++)for(let w=0;w<s;w++){const v=_[w][I],L=_[w+1][I],V=_[w+1][I+1],B=_[w][I+1];(t>0||w!==0)&&(u.push(v,L,B),T+=3),(e>0||w!==s-1)&&(u.push(L,V,B),T+=3)}l.addGroup(p,T,0),p+=T}function M(x){const C=g,T=new ut,A=new U;let I=0;const w=x===!0?t:e,v=x===!0?1:-1;for(let V=1;V<=i;V++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const L=g;for(let V=0;V<=i;V++){const K=V/i*c+a,q=Math.cos(K),Z=Math.sin(K);A.x=w*Z,A.y=m*v,A.z=w*q,h.push(A.x,A.y,A.z),d.push(0,v,0),T.x=q*.5+.5,T.y=Z*.5*v+.5,f.push(T.x,T.y),g++}for(let V=0;V<i;V++){const B=C+V,K=L+V;x===!0?u.push(K,K+1,B):u.push(K+1,K,B),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class In extends Jt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new In(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bh extends Wa{constructor(t){super(t),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Wa().fromJSON(i))}return this}}const of={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=zh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,d,f;if(n&&(s=uf(r,t,s,e)),r.length>80*e){a=l=r[0],c=u=r[1];for(let g=e;g<i;g+=e)h=r[g],d=r[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return nr(s,o,e,a,c,f,0),o}};function zh(r,t,e,n,i){let s,o;if(i===Sf(r,t,e,n)>0)for(s=t;s<e;s+=n)o=al(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=al(s,r[s],r[s+1],o);return o&&ro(o,o.next)&&(sr(o),o=o.next),o}function Pi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||Fe(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function nr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&gf(r,n,i,s);let a=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?cf(r,n,i,s):af(r)){t.push(c.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),sr(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=lf(Pi(r),t,e),nr(r,t,e,n,i,s,2)):o===2&&hf(r,t,e,n,i,s):nr(Pi(r),t,e,n,i,s,1);break}}}function af(r){const t=r.prev,e=r,n=r.next;if(Fe(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,d=i>s?i>o?i:o:s>o?s:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ss(i,a,s,c,o,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cf(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Fe(i,s,o)>=0)return!1;const a=i.x,c=s.x,l=o.x,u=i.y,h=s.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,_=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=Xa(f,g,t,e,n),y=Xa(_,m,t,e,n);let M=r.prevZ,x=r.nextZ;for(;M&&M.z>=p&&x&&x.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&ss(a,u,c,h,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&ss(a,u,c,h,l,d,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&ss(a,u,c,h,l,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&ss(a,u,c,h,l,d,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lf(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!ro(i,s)&&kh(i,n,n.next,s)&&ir(i,s)&&ir(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),sr(n),sr(n.next),n=r=s),n=n.next}while(n!==r);return Pi(n)}function hf(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vf(o,a)){let c=Vh(o,a);o=Pi(o,o.next),c=Pi(c,c.next),nr(o,t,e,n,i,s,0),nr(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function uf(r,t,e,n){const i=[];let s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=zh(r,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(xf(l));for(i.sort(df),s=0;s<i.length;s++)e=ff(i[s],e);return e}function df(r,t){return r.x-t.x}function ff(r,t){const e=pf(r,t);if(!e)return t;const n=Vh(e,r);return Pi(n,n.next),Pi(e,e.next)}function pf(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,h;e=i;do s>=e.x&&e.x>=c&&s!==e.x&&ss(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),ir(e,r)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&mf(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function mf(r,t){return Fe(r.prev,r,t.prev)<0&&Fe(t.next,r,r.next)<0}function gf(r,t,e,n){let i=r;do i.z===0&&(i.z=Xa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,_f(i)}function _f(r){let t,e,n,i,s,o,a,c,l=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,l*=2}while(o>1);return r}function Xa(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function xf(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ss(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function vf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!yf(r,t)&&(ir(r,t)&&ir(t,r)&&Mf(r,t)&&(Fe(r.prev,r,t.prev)||Fe(r,t.prev,t))||ro(r,t)&&Fe(r.prev,r,r.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ro(r,t){return r.x===t.x&&r.y===t.y}function kh(r,t,e,n){const i=Fr(Fe(r,t,e)),s=Fr(Fe(r,t,n)),o=Fr(Fe(e,n,r)),a=Fr(Fe(e,n,t));return!!(i!==s&&o!==a||i===0&&Ur(r,e,t)||s===0&&Ur(r,n,t)||o===0&&Ur(e,r,n)||a===0&&Ur(e,t,n))}function Ur(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Fr(r){return r>0?1:r<0?-1:0}function yf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ir(r,t){return Fe(r.prev,r,r.next)<0?Fe(r,t,r.next)>=0&&Fe(r,r.prev,t)>=0:Fe(r,t,r.prev)<0||Fe(r,r.next,t)<0}function Mf(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Vh(r,t){const e=new Ya(r.i,r.x,r.y),n=new Ya(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function al(r,t,e,n){const i=new Ya(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ya(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sf(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class qs{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return qs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];cl(t),ll(n,t);let o=t.length;e.forEach(cl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ll(n,e[c]);const a=of.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function cl(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ll(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ze extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const y=p*d-o;for(let M=0;M<l;M++){const x=M*h-s;g.push(x,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,x=y+l*(p+1),C=y+1+l*(p+1),T=y+1+l*p;f.push(M,x,T),f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class hs extends Ne{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/i,f=new U,g=new ut;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const y=p+m,M=y,x=y+n+1,C=y+n+2,T=y+1;a.push(M,x,T),a.push(x,C,T)}}this.setIndex(a),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fc extends Ne{constructor(t=new Bh([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ye(i,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(o,2));function l(u){const h=i.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;qs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];qs.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=qs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){const y=_[m],M=y[0]+h,x=y[1]+h,C=y[2]+h;n.push(M,x,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return wf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const o=e[t.shapes[i]];n.push(o)}return new fc(n,t.curveSegments)}}function wf(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class ve extends Ne{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;h.x=-t*Math.cos(i+T*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(i+T*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-M),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const M=u[p][y+1],x=u[p][y],C=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&f.push(M,x,T),(p!==n-1||c<Math.PI)&&f.push(x,C,T)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yn extends Ne{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new U,h=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rt extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fn extends rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bf extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Tf extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Or(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ef(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Af(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function hl(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Hh(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class or{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Rf extends or{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ns,endingEnd:ns}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case is:s=t,a=2*e-n;break;case $r:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case is:o=t,c=2*n-e;break;case $r:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let C=0;C!==a;++C)s[C]=p*o[u+C]+y*o[l+C]+M*o[c+C]+x*o[h+C];return s}}class Gh extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}}class Cf extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class On{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case $s:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ef(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ho,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const _=e[h+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=$s;class ws extends On{constructor(t,e,n){super(t,e,n)}}ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=js;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Wh extends On{}Wh.prototype.ValueTypeName="color";class ys extends On{}ys.prototype.ValueTypeName="number";class Pf extends or{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let u=l+a;l!==u;l+=4)An.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Ms extends On{InterpolantFactoryMethodLinear(t){return new Pf(this.times,this.values,this.getValueSize(),t)}}Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends On{constructor(t,e,n){super(t,e,n)}}bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=js;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends On{}Ss.prototype.ValueTypeName="vector";class qa{constructor(t="",e=-1,n=[],i=rc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Lf(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(On.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const u=Af(c);c=hl(c,1,u),l=hl(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ys(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],u=l.name.match(s);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,_){if(f.length!==0){const m=[],p=[];Hh(f,m,p,g),m.length!==0&&_.push(new h(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const M=d[g];m.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new ys(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+e[h].name+"]";n(Ss,f+".position",d,"pos",i),n(Ms,f+".quaternion",d,"rot",i),n(Ss,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function If(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ss;case"color":return Wh;case"quaternion":return Ms;case"bool":case"boolean":return ws;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Lf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=If(r.type);if(r.times===void 0){const e=[],n=[];Hh(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const li={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Df{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Nf=new Df;class Ts{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class Uf extends Error{constructor(t,e){super(t),this.response=e}}class Xh extends Ts{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=li.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Wn[t]!==void 0){Wn[t].push({onLoad:e,onProgress:n,onError:i});return}Wn[t]=[],Wn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;const u=Wn[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){y();function y(){h.read().then(({done:M,value:x})=>{if(M)p.close();else{_+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,A=u.length;T<A;T++){const I=u[T];I.onProgress&&I.onProgress(C)}p.enqueue(x),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Uf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{li.add(t,l);const u=Wn[t];delete Wn[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Wn[t];if(u===void 0)throw this.manager.itemError(t),l;delete Wn[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Ff extends Ts{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=li.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Js("img");function c(){u(),li.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(h){u(),i&&i(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Of extends Ts{constructor(t){super(t)}load(t,e,n,i){const s=new Ve,o=new Ff(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class oo extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bf extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zo=new te,ul=new U,dl=new U;class pc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(ul),dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dl),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class zf extends pc{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=_s*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class kf extends oo{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new zf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fl=new te,Bs=new U,ko=new U;class Vf extends pc{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),ko.copy(n.position),ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ko),n.updateMatrixWorld(),i.makeTranslation(-Bs.x,-Bs.y,-Bs.z),fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl)}}class Hf extends oo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class mc extends Ah{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gf extends pc{constructor(){super(new mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yh extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Wf extends Ts{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=li.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return li.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),li.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});li.add(t,c),s.manager.itemStart(t)}}class Xf extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yf{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,s=t*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){An.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){const o=this._workIndex*s;An.multiplyQuaternionsFlat(t,o,t,e,t,n),An.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){const a=e+o;t[a]=t[a]+t[n+o]*i}}}const gc="\\[\\]\\.:\\/",qf=new RegExp("["+gc+"]","g"),_c="[^"+gc+"]",Zf="[^"+gc.replace("\\.","")+"]",Kf=/((?:WC+[\/:])*)/.source.replace("WC",_c),jf=/(WCOD+)?/.source.replace("WCOD",Zf),$f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),Qf=new RegExp("^"+Kf+jf+$f+Jf+"$"),tp=["material","materials","bones","map"];class ep{constructor(t,e,n){const i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class be{constructor(t,e,n){this.path=e,this.parsedPath=n||be.parseTrackName(e),this.node=be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new be.Composite(t,e,n):new be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qf,"")}static parseTrackName(t){const e=Qf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);tp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}be.Composite=ep;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class np{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const s=e.tracks,o=s.length,a=new Array(o),c={endingStart:ns,endingEnd:ns};for(let l=0;l!==o;++l){const u=s[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Nu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Fu:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case rc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,s=this._loopCount;const o=n===Uu;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Du){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){const a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=is,i.endingEnd=is):(t?i.endingStart=this.zeroSlopeAtStart?is:ns:i.endingStart=$r,e?i.endingEnd=this.zeroSlopeAtEnd?is:ns:i.endingEnd=$r)}_scheduleFading(t,e,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}}const ip=new Float32Array(1);class sp extends Ii{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==s;++h){const d=i[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const _=e&&e._propertyBindings[h].binding.parsedPath;g=new Yf(be.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,s=this._actionsByClip;let o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],u=t._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Gh(new Float32Array(2),new Float32Array(2),1,ip),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){const i=e||this._root,s=i.uuid;let o=typeof t=="string"?qa.findByName(i,t):t;const a=o!==null?o.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=rc),c!==void 0){const h=c.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new np(this,o,e,n);return this._bindAction(u,l),this._addInactiveAction(u,a,s),u}existingAction(t,e){const n=e||this._root,i=n.uuid,s=typeof t=="string"?qa.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function pl(r,t,e,n){const i=rp(n);switch(e){case hh:return r*t;case dh:return r*t;case fh:return r*t*2;case ec:return r*t/i.components*i.byteLength;case nc:return r*t/i.components*i.byteLength;case ph:return r*t*2/i.components*i.byteLength;case ic:return r*t*2/i.components*i.byteLength;case uh:return r*t*3/i.components*i.byteLength;case yn:return r*t*4/i.components*i.byteLength;case sc:return r*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Yr:case qr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ma:case _a:return Math.max(r,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(r,8)*Math.max(t,8)/2;case xa:case va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ya:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Zr:case Ua:case Fa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case mh:case Oa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ba:case za:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(r){switch(r){case Qn:case ah:return{byteLength:1,components:1};case Ks:case ch:case rr:return{byteLength:2,components:1};case Qa:case tc:return{byteLength:2,components:4};case Ri:case Ja:case En:return{byteLength:4,components:1};case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function op(r){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(r.bindBuffer(l,a),h.length===0)r.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];r.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ip=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,e0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,f0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,p0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,m0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,T0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,A0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,B0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:ap,alphahash_pars_fragment:cp,alphamap_fragment:lp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Tp,color_fragment:Ep,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,cube_uv_reflection_fragment:Ip,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Up,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:zp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Vp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:qp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:$p,lights_pars_begin:Jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:cm,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:wm,normal_fragment_begin:bm,normal_fragment_maps:Tm,normal_pars_fragment:Em,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:Ym,skinning_pars_vertex:qm,skinning_vertex:Zm,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:o0,background_frag:a0,backgroundCube_vert:c0,backgroundCube_frag:l0,cube_vert:h0,cube_frag:u0,depth_vert:d0,depth_frag:f0,distanceRGBA_vert:p0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:_0,linedashed_vert:x0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:M0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:b0,meshmatcap_frag:T0,meshnormal_vert:E0,meshnormal_frag:A0,meshphong_vert:R0,meshphong_frag:C0,meshphysical_vert:P0,meshphysical_frag:I0,meshtoon_vert:L0,meshtoon_frag:D0,points_vert:N0,points_frag:U0,shadow_vert:F0,shadow_frag:O0,sprite_vert:B0,sprite_frag:z0},Rt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Pn={basic:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:en([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:en([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:en([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:en([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:en([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:en([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:en([Rt.common,Rt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:en([Rt.lights,Rt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Pn.physical={uniforms:en([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Br={r:0,b:0,g:0},Mi=new Ln,k0=new te;function V0(r,t,e,n,i,s,o){const a=new Xt(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const C=g(M);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===no)?(u===void 0&&(u=new N(new _t(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:xs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Mi.copy(x.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(Mi)),u.material.toneMapped=fe.getTransfer(C.colorSpace)!==Ae,(h!==C||d!==C.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=r.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new N(new ze(2,2),new di({name:"BackgroundMaterial",uniforms:xs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=fe.getTransfer(C.colorSpace)!==Ae,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=C,d=C.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Br,Eh(r)),n.buffers.color.setClear(Br.r,Br.g,Br.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:y}}function H0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(v,L,V,B,K){let q=!1;const Z=h(B,V,L);s!==Z&&(s=Z,l(s.object)),q=f(v,B,V,K),q&&g(v,B,V,K),K!==null&&t.update(K,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(v,L,V,B),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return r.createVertexArray()}function l(v){return r.bindVertexArray(v)}function u(v){return r.deleteVertexArray(v)}function h(v,L,V){const B=V.wireframe===!0;let K=n[v.id];K===void 0&&(K={},n[v.id]=K);let q=K[L.id];q===void 0&&(q={},K[L.id]=q);let Z=q[B];return Z===void 0&&(Z=d(c()),q[B]=Z),Z}function d(v){const L=[],V=[],B=[];for(let K=0;K<e;K++)L[K]=0,V[K]=0,B[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,L,V,B){const K=s.attributes,q=L.attributes;let Z=0;const st=V.getAttributes();for(const j in st)if(st[j].location>=0){const yt=K[j];let Tt=q[j];if(Tt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Tt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Tt=v.instanceColor)),yt===void 0||yt.attribute!==Tt||Tt&&yt.data!==Tt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==B}function g(v,L,V,B){const K={},q=L.attributes;let Z=0;const st=V.getAttributes();for(const j in st)if(st[j].location>=0){let yt=q[j];yt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor));const Tt={};Tt.attribute=yt,yt&&yt.data&&(Tt.data=yt.data),K[j]=Tt,Z++}s.attributes=K,s.attributesNum=Z,s.index=B}function _(){const v=s.newAttributes;for(let L=0,V=v.length;L<V;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){const V=s.newAttributes,B=s.enabledAttributes,K=s.attributeDivisors;V[v]=1,B[v]===0&&(r.enableVertexAttribArray(v),B[v]=1),K[v]!==L&&(r.vertexAttribDivisor(v,L),K[v]=L)}function y(){const v=s.newAttributes,L=s.enabledAttributes;for(let V=0,B=L.length;V<B;V++)L[V]!==v[V]&&(r.disableVertexAttribArray(V),L[V]=0)}function M(v,L,V,B,K,q,Z){Z===!0?r.vertexAttribIPointer(v,L,V,K,q):r.vertexAttribPointer(v,L,V,B,K,q)}function x(v,L,V,B){_();const K=B.attributes,q=V.getAttributes(),Z=L.defaultAttributeValues;for(const st in q){const j=q[st];if(j.location>=0){let ct=K[st];if(ct===void 0&&(st==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),st==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor)),ct!==void 0){const yt=ct.normalized,Tt=ct.itemSize,Ut=t.get(ct);if(Ut===void 0)continue;const jt=Ut.buffer,G=Ut.type,Y=Ut.bytesPerElement,ft=G===r.INT||G===r.UNSIGNED_INT||ct.gpuType===Ja;if(ct.isInterleavedBufferAttribute){const dt=ct.data,Nt=dt.stride,Gt=ct.offset;if(dt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<j.locationSize;Kt++)p(j.location+Kt,dt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Kt=0;Kt<j.locationSize;Kt++)m(j.location+Kt);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let Kt=0;Kt<j.locationSize;Kt++)M(j.location+Kt,Tt/j.locationSize,G,yt,Nt*Y,(Gt+Tt/j.locationSize*Kt)*Y,ft)}else{if(ct.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)p(j.location+dt,ct.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<j.locationSize;dt++)m(j.location+dt);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let dt=0;dt<j.locationSize;dt++)M(j.location+dt,Tt/j.locationSize,G,yt,Tt*Y,Tt/j.locationSize*dt*Y,ft)}}else if(Z!==void 0){const yt=Z[st];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(j.location,yt);break;case 3:r.vertexAttrib3fv(j.location,yt);break;case 4:r.vertexAttrib4fv(j.location,yt);break;default:r.vertexAttrib1fv(j.location,yt)}}}}y()}function C(){I();for(const v in n){const L=n[v];for(const V in L){const B=L[V];for(const K in B)u(B[K].object),delete B[K];delete L[V]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;const L=n[v.id];for(const V in L){const B=L[V];for(const K in B)u(B[K].object),delete B[K];delete L[V]}delete n[v.id]}function A(v){for(const L in n){const V=n[L];if(V[v.id]===void 0)continue;const B=V[v.id];for(const K in B)u(B[K].object),delete B[K];delete V[v.id]}}function I(){w(),o=!0,s!==i&&(s=i,l(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function G0(r,t,e){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(r.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==yn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!I)}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function X0(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new bi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!i||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:n,M=y*4;let x=p.clippingState||null;c.value=x,x=u(g,d,M,f);for(let C=0;C!==M;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Y0(r){let t=new WeakMap;function e(o,a){return a===da?o.mapping=fs:a===fa&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===fa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ud(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const rs=4,ml=[.125,.215,.35,.446,.526,.582],Ai=20,Vo=new mc,gl=new Xt;let Ho=null,Go=0,Wo=0,Xo=!1;const Ti=(1+Math.sqrt(5))/2,Qi=1/Ti,_l=[new U(-Ti,Qi,0),new U(Ti,Qi,0),new U(-Qi,0,Ti),new U(Qi,0,Ti),new U(0,Ti,-Qi),new U(0,Ti,Qi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Go,Wo),this._renderer.xr.enabled=Xo,t.scissorTest=!1,zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:rr,format:yn,colorSpace:an,depthBuffer:!1},i=vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(s)),this._blurMaterial=Z0(s,t,e)}return i}_compileMaterial(t){const e=new N(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,n,i){const a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(gl),u.toneMapping=ui,u.autoClear=!1;const f=new ae({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new N(new _t,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(gl),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;zr(i,y*M,p>2?M:0,M,M),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===fs||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new N(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_l[(i-s-1)%_l.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new N(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let y=0;for(let A=0;A<Ai;++A){const I=A/_,w=Math.exp(-I*I/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[i],C=3*x*(i>M-rs?i-M+rs:0),T=4*(this._cubeSize-x);zr(e,C,T,3*x,2*x),c.setRenderTarget(e),c.render(h,Vo)}}function q0(r){const t=[],e=[],n=[];let i=r;const s=r-rs+1+ml.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-rs?c=ml[o-r+rs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(w,_*g*T),M.set(d,m*g*T);const v=[T,T,T,T,T,T];x.set(v,p*g*T)}const C=new Ne;C.setAttribute("position",new He(y,_)),C.setAttribute("uv",new He(M,m)),C.setAttribute("faceIndex",new He(x,p)),t.push(C),i>rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vl(r,t,e){const n=new Ci(r,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Z0(r,t,e){const n=new Float32Array(Ai),i=new U(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function yl(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ml(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function K0(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===da||c===fa,u=c===fs||c===ps;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xl(r)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new xl(r)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function j0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ts("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $0(r,t,e,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,x=y.length;M<x;M+=3){const C=y[M+0],T=y[M+1],A=y[M+2];d.push(C,T,T,A,A,C)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){const C=M+0,T=M+1,A=M+2;d.push(C,T,T,A,A,C)}}else return;const m=new(vh(d)?Th:bh)(d,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function J0(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Q0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tg(r,t,e){const n=new WeakMap,i=new Se;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*C*4*h),A=new Mh(T,x,C,h);A.type=En,A.needsUpdate=!0;const I=M*4;for(let v=0;v<h;v++){const L=m[v],V=p[v],B=y[v],K=x*C*4*v;for(let q=0;q<L.count;q++){const Z=q*I;f===!0&&(i.fromBufferAttribute(L,q),T[K+Z+0]=i.x,T[K+Z+1]=i.y,T[K+Z+2]=i.z,T[K+Z+3]=0),g===!0&&(i.fromBufferAttribute(V,q),T[K+Z+4]=i.x,T[K+Z+5]=i.y,T[K+Z+6]=i.z,T[K+Z+7]=0),_===!0&&(i.fromBufferAttribute(B,q),T[K+Z+8]=i.x,T[K+Z+9]=i.y,T[K+Z+10]=i.z,T[K+Z+11]=B.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new ut(x,C)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function eg(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Zh=new Ve,Sl=new Dh(1,1),Kh=new Mh,jh=new vd,$h=new Rh,wl=[],bl=[],Tl=new Float32Array(16),El=new Float32Array(9),Al=new Float32Array(4);function Es(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=wl[i];if(s===void 0&&(s=new Float32Array(i),wl[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ao(r,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ng(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function og(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Al.set(n),r.uniformMatrix2fv(this.addr,!1,Al),We(e,n)}}function ag(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;El.set(n),r.uniformMatrix3fv(this.addr,!1,El),We(e,n)}}function cg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Tl.set(n),r.uniformMatrix4fv(this.addr,!1,Tl),We(e,n)}}function lg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function fg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function pg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function mg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function gg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function _g(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Sl.compareFunction=xh,s=Sl):s=Zh,e.setTexture2D(t||s,i)}function xg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||jh,i)}function vg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$h,i)}function yg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kh,i)}function Mg(r){switch(r){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}function Sg(r,t){r.uniform1fv(this.addr,t)}function wg(r,t){const e=Es(t,this.size,2);r.uniform2fv(this.addr,e)}function bg(r,t){const e=Es(t,this.size,3);r.uniform3fv(this.addr,e)}function Tg(r,t){const e=Es(t,this.size,4);r.uniform4fv(this.addr,e)}function Eg(r,t){const e=Es(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ag(r,t){const e=Es(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Rg(r,t){const e=Es(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Cg(r,t){r.uniform1iv(this.addr,t)}function Pg(r,t){r.uniform2iv(this.addr,t)}function Ig(r,t){r.uniform3iv(this.addr,t)}function Lg(r,t){r.uniform4iv(this.addr,t)}function Dg(r,t){r.uniform1uiv(this.addr,t)}function Ng(r,t){r.uniform2uiv(this.addr,t)}function Ug(r,t){r.uniform3uiv(this.addr,t)}function Fg(r,t){r.uniform4uiv(this.addr,t)}function Og(r,t,e){const n=this.cache,i=t.length,s=ao(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Zh,s[o])}function Bg(r,t,e){const n=this.cache,i=t.length,s=ao(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||jh,s[o])}function zg(r,t,e){const n=this.cache,i=t.length,s=ao(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||$h,s[o])}function kg(r,t,e){const n=this.cache,i=t.length,s=ao(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Kh,s[o])}function Vg(r){switch(r){case 5126:return Sg;case 35664:return wg;case 35665:return bg;case 35666:return Tg;case 35674:return Eg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}class Hg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}}class Gg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}}class Wg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Rl(r,t){r.seq.push(t),r.map[t.id]=t}function Xg(r,t,e){const n=r.name,i=n.length;for(Yo.lastIndex=0;;){const s=Yo.exec(n),o=Yo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Rl(e,l===void 0?new Hg(a,r,t):new Gg(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new Wg(a),Rl(e,h)),e=h}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Xg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Cl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Yg=37297;let qg=0;function Zg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Pl=new ne;function Kg(r){fe._getMatrix(Pl,fe.workingColorSpace,r);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(r)){case Jr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Il(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Zg(r.getShaderSource(t),o)}else return i}function jg(r,t){const e=Kg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $g(r,t){let e;switch(t){case Eu:e="Linear";break;case Au:e="Reinhard";break;case Ru:e="Cineon";break;case sh:e="ACESFilmic";break;case Pu:e="AgX";break;case Iu:e="Neutral";break;case Cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new U;function Jg(){fe.getLuminanceCoefficients(kr);const r=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function t_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Hs(r){return r!==""}function Ll(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(r){return r.replace(n_,s_)}const i_=new Map;function s_(r,t){let e=re[t];if(e===void 0){const n=i_.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}const r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(r){return r.replace(r_,o_)}function o_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ul(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function a_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function h_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ih:t="ENVMAP_BLENDING_MULTIPLY";break;case bu:t="ENVMAP_BLENDING_MIX";break;case Tu:t="ENVMAP_BLENDING_ADD";break}return t}function u_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d_(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=a_(e),l=c_(e),u=l_(e),h=h_(e),d=u_(e),f=Qg(e),g=t_(s),_=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?re.tonemapping_pars_fragment:"",e.toneMapping!==ui?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=Za(o),o=Ll(o,e),o=Dl(o,e),a=Za(a),a=Ll(a,e),a=Dl(a,e),o=Nl(o),a=Nl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,x=y+p+a,C=Cl(i,i.VERTEX_SHADER,M),T=Cl(i,i.FRAGMENT_SHADER,x);i.attachShader(_,C),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(r.debug.checkShaderErrors){const V=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(C).trim(),K=i.getShaderInfoLog(T).trim();let q=!0,Z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,T);else{const st=Il(i,C,"vertex"),j=Il(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+st+`
`+j)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||K==="")&&(Z=!1);Z&&(L.diagnostics={runnable:q,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(C),i.deleteShader(T),I=new Kr(i,_),w=e_(i,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Yg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let f_=0;class p_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new m_(t),e.set(t,n)),n}}class m_{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}}function g_(r,t,e,n,i,s,o){const a=new Sh,c=new p_,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,L,V,B){const K=V.fog,q=B.geometry,Z=w.isMeshStandardMaterial?V.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),j=st&&st.mapping===no?st.image.height:null,ct=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=yt!==void 0?yt.length:0;let Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let jt,G,Y,ft;if(ct){const Bt=Pn[ct];jt=Bt.vertexShader,G=Bt.fragmentShader}else jt=w.vertexShader,G=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),ft=c.getFragmentShaderID(w);const dt=r.getRenderTarget(),Nt=r.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,Kt=B.isBatchedMesh===!0,ge=!!w.map,Wt=!!w.matcap,_e=!!st,O=!!w.aoMap,he=!!w.lightMap,kt=!!w.bumpMap,ie=!!w.normalMap,Ot=!!w.displacementMap,de=!!w.emissiveMap,mt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,nt=w.dispersion>0,at=w.iridescence>0,tt=w.sheen>0,H=w.transmission>0,P=S&&!!w.anisotropyMap,it=X&&!!w.clearcoatMap,Pt=X&&!!w.clearcoatNormalMap,$=X&&!!w.clearcoatRoughnessMap,xt=at&&!!w.iridescenceMap,Dt=at&&!!w.iridescenceThicknessMap,Mt=tt&&!!w.sheenColorMap,St=tt&&!!w.sheenRoughnessMap,Ht=!!w.specularMap,Yt=!!w.specularColorMap,we=!!w.specularIntensityMap,z=H&&!!w.transmissionMap,Et=H&&!!w.thicknessMap,J=!!w.gradientMap,et=!!w.alphaMap,ht=w.alphaTest>0,At=!!w.alphaHash,Qt=!!w.extensions;let Re=ui;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Re=r.toneMapping);const Oe={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:G,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Kt,batchingColor:Kt&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?r.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:an,alphaToCoverage:!!w.alphaToCoverage,map:ge,matcap:Wt,envMap:_e,envMapMode:_e&&st.mapping,envMapCubeUVHeight:j,aoMap:O,lightMap:he,bumpMap:kt,normalMap:ie,displacementMap:d&&Ot,emissiveMap:de,normalMapObjectSpace:ie&&w.normalMapType===ku,normalMapTangentSpace:ie&&w.normalMapType===_h,metalnessMap:mt,roughnessMap:R,anisotropy:S,anisotropyMap:P,clearcoat:X,clearcoatMap:it,clearcoatNormalMap:Pt,clearcoatRoughnessMap:$,dispersion:nt,iridescence:at,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:tt,sheenColorMap:Mt,sheenRoughnessMap:St,specularMap:Ht,specularColorMap:Yt,specularIntensityMap:we,transmission:H,transmissionMap:z,thicknessMap:Et,gradientMap:J,opaque:w.transparent===!1&&w.blending===os&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:ht,alphaHash:At,combine:w.combine,mapUv:ge&&_(w.map.channel),aoMapUv:O&&_(w.aoMap.channel),lightMapUv:he&&_(w.lightMap.channel),bumpMapUv:kt&&_(w.bumpMap.channel),normalMapUv:ie&&_(w.normalMap.channel),displacementMapUv:Ot&&_(w.displacementMap.channel),emissiveMapUv:de&&_(w.emissiveMap.channel),metalnessMapUv:mt&&_(w.metalnessMap.channel),roughnessMapUv:R&&_(w.roughnessMap.channel),anisotropyMapUv:P&&_(w.anisotropyMap.channel),clearcoatMapUv:it&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(w.sheenRoughnessMap.channel),specularMapUv:Ht&&_(w.specularMap.channel),specularColorMapUv:Yt&&_(w.specularColorMap.channel),specularIntensityMapUv:we&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:Et&&_(w.thicknessMap.channel),alphaMapUv:et&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ie||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(ge||et),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Nt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ut,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:ge&&w.map.isVideoTexture===!0&&fe.getTransfer(w.map.colorSpace)===Ae,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&fe.getTransfer(w.emissiveMap.colorSpace)===Ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===De,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&w.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function p(w){const v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)v.push(L),v.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(v,w),M(v,w),v.push(r.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function y(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function M(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const v=g[w.type];let L;if(v){const V=Pn[v];L=Id.clone(V.uniforms)}else L=w.uniforms;return L}function C(w,v){let L;for(let V=0,B=u.length;V<B;V++){const K=u[V];if(K.cacheKey===v){L=K,++L.usedTimes;break}}return L===void 0&&(L=new d_(r,v,w,s),u.push(L)),L}function T(w){if(--w.usedTimes===0){const v=u.indexOf(w);u[v]=u[u.length-1],u.pop(),w.destroy()}}function A(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:I}}function __(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function x_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Fl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ol(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},r[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||x_),n.length>1&&n.sort(d||Fl),i.length>1&&i.sort(d||Fl)}function u(){for(let h=t,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:u,sort:l}}function v_(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Ol,r.set(n,[o])):i>=s.length?(o=new Ol,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function y_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function M_(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let S_=0;function w_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function b_(r){const t=new y_,e=M_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,s=new te,o=new te;function a(l){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,M=0,x=0,C=0,T=0,A=0;l.sort(w_);for(let w=0,v=l.length;w<v;w++){const L=l[w],V=L.color,B=L.intensity,K=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=V.r*B,h+=V.g*B,d+=V.b*B;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(L.sh.coefficients[Z],B);A++}else if(L.isDirectionalLight){const Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const st=L.shadow,j=e.get(L);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=Z,f++}else if(L.isSpotLight){const Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(V).multiplyScalar(B),Z.distance=K,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[_]=Z;const st=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,st.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=st.matrix,L.castShadow){const j=e.get(L);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=q,x++}_++}else if(L.isRectAreaLight){const Z=t.get(L);Z.color.copy(V).multiplyScalar(B),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Z,m++}else if(L.isPointLight){const Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){const st=L.shadow,j=e.get(L);j.shadowIntensity=st.intensity,j.shadowBias=st.bias,j.shadowNormalBias=st.normalBias,j.shadowRadius=st.radius,j.shadowMapSize=st.mapSize,j.shadowCameraNear=st.camera.near,j.shadowCameraFar=st.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=Z,g++}else if(L.isHemisphereLight){const Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(B),Z.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=Z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==x||I.numSpotMaps!==C||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=x,I.numSpotMaps=C,I.numLightProbes=A,n.version=S_++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Bl(r){const t=new b_(r),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function T_(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Bl(r),t.set(i,[a])):s>=o.length?(a=new Bl(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function R_(r,t,e){let n=new cc;const i=new ut,s=new ut,o=new Se,a=new bf({depthPacking:zu}),c=new Tf,l={},u=e.maxTextureSize,h={[Jn]:rn,[rn]:Jn,[De]:De},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:E_,fragmentShader:A_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new N(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=r.getRenderTarget(),v=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),V=r.state;V.setBlending(hi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const B=p!==Xn&&this.type===Xn,K=p===Xn&&this.type!==Xn;for(let q=0,Z=T.length;q<Z;q++){const st=T[q],j=st.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const ct=j.getFrameExtents();if(i.multiply(ct),s.copy(j.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ct.x),i.x=s.x*ct.x,j.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ct.y),i.y=s.y*ct.y,j.mapSize.y=s.y)),j.map===null||B===!0||K===!0){const Tt=this.type!==Xn?{minFilter:on,magFilter:on}:{};j.map!==null&&j.map.dispose(),j.map=new Ci(i.x,i.y,Tt),j.map.texture.name=st.name+".shadowMap",j.camera.updateProjectionMatrix()}r.setRenderTarget(j.map),r.clear();const yt=j.getViewportCount();for(let Tt=0;Tt<yt;Tt++){const Ut=j.getViewport(Tt);o.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),V.viewport(o),j.updateMatrices(st,Tt),n=j.getFrustum(),x(A,I,j.camera,st,this.type)}j.isPointLightShadow!==!0&&this.type===Xn&&y(j,I),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,v,L)};function y(T,A){const I=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ci(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,I,f,_,null)}function M(T,A,I,w){let v=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)v=L;else if(v=I.isPointLight===!0?c:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=v.uuid,B=A.uuid;let K=l[V];K===void 0&&(K={},l[V]=K);let q=K[B];q===void 0&&(q=v.clone(),K[B]=q,A.addEventListener("dispose",C)),v=q}if(v.visible=A.visible,v.wireframe=A.wireframe,w===Xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const V=r.properties.get(v);V.light=I}return v}function x(T,A,I,w,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const B=t.update(T),K=T.material;if(Array.isArray(K)){const q=B.groups;for(let Z=0,st=q.length;Z<st;Z++){const j=q[Z],ct=K[j.materialIndex];if(ct&&ct.visible){const yt=M(T,ct,w,v);T.onBeforeShadow(r,T,A,I,B,yt,j),r.renderBufferDirect(I,null,B,yt,T,j),T.onAfterShadow(r,T,A,I,B,yt,j)}}}else if(K.visible){const q=M(T,K,w,v);T.onBeforeShadow(r,T,A,I,B,q,null),r.renderBufferDirect(I,null,B,q,T,null),T.onAfterShadow(r,T,A,I,B,q,null)}}const V=T.children;for(let B=0,K=V.length;B<K;B++)x(V[B],A,I,w,v)}function C(T){T.target.removeEventListener("dispose",C);for(const I in l){const w=l[I],v=T.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}const C_={[ra]:oa,[aa]:ha,[ca]:ua,[ds]:la,[oa]:ra,[ha]:aa,[ua]:ca,[la]:ds};function P_(r,t){function e(){let z=!1;const Et=new Se;let J=null;const et=new Se(0,0,0,0);return{setMask:function(ht){J!==ht&&!z&&(r.colorMask(ht,ht,ht,ht),J=ht)},setLocked:function(ht){z=ht},setClear:function(ht,At,Qt,Re,Oe){Oe===!0&&(ht*=Re,At*=Re,Qt*=Re),Et.set(ht,At,Qt,Re),et.equals(Et)===!1&&(r.clearColor(ht,At,Qt,Re),et.copy(Et))},reset:function(){z=!1,J=null,et.set(-1,0,0,0)}}}function n(){let z=!1,Et=!1,J=null,et=null,ht=null;return{setReversed:function(At){if(Et!==At){const Qt=t.get("EXT_clip_control");Et?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Re=ht;ht=null,this.setClear(Re)}Et=At},getReversed:function(){return Et},setTest:function(At){At?dt(r.DEPTH_TEST):Nt(r.DEPTH_TEST)},setMask:function(At){J!==At&&!z&&(r.depthMask(At),J=At)},setFunc:function(At){if(Et&&(At=C_[At]),et!==At){switch(At){case ra:r.depthFunc(r.NEVER);break;case oa:r.depthFunc(r.ALWAYS);break;case aa:r.depthFunc(r.LESS);break;case ds:r.depthFunc(r.LEQUAL);break;case ca:r.depthFunc(r.EQUAL);break;case la:r.depthFunc(r.GEQUAL);break;case ha:r.depthFunc(r.GREATER);break;case ua:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=At}},setLocked:function(At){z=At},setClear:function(At){ht!==At&&(Et&&(At=1-At),r.clearDepth(At),ht=At)},reset:function(){z=!1,J=null,et=null,ht=null,Et=!1}}}function i(){let z=!1,Et=null,J=null,et=null,ht=null,At=null,Qt=null,Re=null,Oe=null;return{setTest:function(Bt){z||(Bt?dt(r.STENCIL_TEST):Nt(r.STENCIL_TEST))},setMask:function(Bt){Et!==Bt&&!z&&(r.stencilMask(Bt),Et=Bt)},setFunc:function(Bt,qe,Ze){(J!==Bt||et!==qe||ht!==Ze)&&(r.stencilFunc(Bt,qe,Ze),J=Bt,et=qe,ht=Ze)},setOp:function(Bt,qe,Ze){(At!==Bt||Qt!==qe||Re!==Ze)&&(r.stencilOp(Bt,qe,Ze),At=Bt,Qt=qe,Re=Ze)},setLocked:function(Bt){z=Bt},setClear:function(Bt){Oe!==Bt&&(r.clearStencil(Bt),Oe=Bt)},reset:function(){z=!1,Et=null,J=null,et=null,ht=null,At=null,Qt=null,Re=null,Oe=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,C=null,T=null,A=new Xt(0,0,0),I=0,w=!1,v=null,L=null,V=null,B=null,K=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,st=0;const j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=st>=1):j.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=st>=2);let ct=null,yt={};const Tt=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),jt=new Se().fromArray(Tt),G=new Se().fromArray(Ut);function Y(z,Et,J,et){const ht=new Uint8Array(4),At=r.createTexture();r.bindTexture(z,At),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Qt=0;Qt<J;Qt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(Et,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(Et+Qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return At}const ft={};ft[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),ft[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ft[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(r.DEPTH_TEST),o.setFunc(ds),kt(!1),ie(vc),dt(r.CULL_FACE),O(hi);function dt(z){u[z]!==!0&&(r.enable(z),u[z]=!0)}function Nt(z){u[z]!==!1&&(r.disable(z),u[z]=!1)}function Gt(z,Et){return h[z]!==Et?(r.bindFramebuffer(z,Et),h[z]=Et,z===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Et),z===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Et),!0):!1}function Kt(z,Et){let J=f,et=!1;if(z){J=d.get(Et),J===void 0&&(J=[],d.set(Et,J));const ht=z.textures;if(J.length!==ht.length||J[0]!==r.COLOR_ATTACHMENT0){for(let At=0,Qt=ht.length;At<Qt;At++)J[At]=r.COLOR_ATTACHMENT0+At;J.length=ht.length,et=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,et=!0);et&&r.drawBuffers(J)}function ge(z){return g!==z?(r.useProgram(z),g=z,!0):!1}const Wt={[Ei]:r.FUNC_ADD,[au]:r.FUNC_SUBTRACT,[cu]:r.FUNC_REVERSE_SUBTRACT};Wt[lu]=r.MIN,Wt[hu]=r.MAX;const _e={[uu]:r.ZERO,[du]:r.ONE,[fu]:r.SRC_COLOR,[ia]:r.SRC_ALPHA,[vu]:r.SRC_ALPHA_SATURATE,[_u]:r.DST_COLOR,[mu]:r.DST_ALPHA,[pu]:r.ONE_MINUS_SRC_COLOR,[sa]:r.ONE_MINUS_SRC_ALPHA,[xu]:r.ONE_MINUS_DST_COLOR,[gu]:r.ONE_MINUS_DST_ALPHA,[yu]:r.CONSTANT_COLOR,[Mu]:r.ONE_MINUS_CONSTANT_COLOR,[Su]:r.CONSTANT_ALPHA,[wu]:r.ONE_MINUS_CONSTANT_ALPHA};function O(z,Et,J,et,ht,At,Qt,Re,Oe,Bt){if(z===hi){_===!0&&(Nt(r.BLEND),_=!1);return}if(_===!1&&(dt(r.BLEND),_=!0),z!==ou){if(z!==m||Bt!==w){if((p!==Ei||x!==Ei)&&(r.blendEquation(r.FUNC_ADD),p=Ei,x=Ei),Bt)switch(z){case os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case as:r.blendFunc(r.ONE,r.ONE);break;case yc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case as:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case yc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,C=null,T=null,A.set(0,0,0),I=0,m=z,w=Bt}return}ht=ht||Et,At=At||J,Qt=Qt||et,(Et!==p||ht!==x)&&(r.blendEquationSeparate(Wt[Et],Wt[ht]),p=Et,x=ht),(J!==y||et!==M||At!==C||Qt!==T)&&(r.blendFuncSeparate(_e[J],_e[et],_e[At],_e[Qt]),y=J,M=et,C=At,T=Qt),(Re.equals(A)===!1||Oe!==I)&&(r.blendColor(Re.r,Re.g,Re.b,Oe),A.copy(Re),I=Oe),m=z,w=!1}function he(z,Et){z.side===De?Nt(r.CULL_FACE):dt(r.CULL_FACE);let J=z.side===rn;Et&&(J=!J),kt(J),z.blending===os&&z.transparent===!1?O(hi):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const et=z.stencilWrite;a.setTest(et),et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(r.SAMPLE_ALPHA_TO_COVERAGE):Nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function kt(z){v!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),v=z)}function ie(z){z!==su?(dt(r.CULL_FACE),z!==L&&(z===vc?r.cullFace(r.BACK):z===ru?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Nt(r.CULL_FACE),L=z}function Ot(z){z!==V&&(Z&&r.lineWidth(z),V=z)}function de(z,Et,J){z?(dt(r.POLYGON_OFFSET_FILL),(B!==Et||K!==J)&&(r.polygonOffset(Et,J),B=Et,K=J)):Nt(r.POLYGON_OFFSET_FILL)}function mt(z){z?dt(r.SCISSOR_TEST):Nt(r.SCISSOR_TEST)}function R(z){z===void 0&&(z=r.TEXTURE0+q-1),ct!==z&&(r.activeTexture(z),ct=z)}function S(z,Et,J){J===void 0&&(ct===null?J=r.TEXTURE0+q-1:J=ct);let et=yt[J];et===void 0&&(et={type:void 0,texture:void 0},yt[J]=et),(et.type!==z||et.texture!==Et)&&(ct!==J&&(r.activeTexture(J),ct=J),r.bindTexture(z,Et||ft[z]),et.type=z,et.texture=Et)}function X(){const z=yt[ct];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(z){jt.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),jt.copy(z))}function St(z){G.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function Ht(z,Et){let J=l.get(Et);J===void 0&&(J=new WeakMap,l.set(Et,J));let et=J.get(z);et===void 0&&(et=r.getUniformBlockIndex(Et,z.name),J.set(z,et))}function Yt(z,Et){const et=l.get(Et).get(z);c.get(Et)!==et&&(r.uniformBlockBinding(Et,et,z.__bindingPointIndex),c.set(Et,et))}function we(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ct=null,yt={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,M=null,x=null,C=null,T=null,A=new Xt(0,0,0),I=0,w=!1,v=null,L=null,V=null,B=null,K=null,jt.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:dt,disable:Nt,bindFramebuffer:Gt,drawBuffers:Kt,useProgram:ge,setBlending:O,setMaterial:he,setFlipSided:kt,setCullFace:ie,setLineWidth:Ot,setPolygonOffset:de,setScissorTest:mt,activeTexture:R,bindTexture:S,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:xt,texImage3D:Dt,updateUBOMapping:Ht,uniformBlockBinding:Yt,texStorage2D:Pt,texStorage3D:$,texSubImage2D:tt,texSubImage3D:H,compressedTexSubImage2D:P,compressedTexSubImage3D:it,scissor:Mt,viewport:St,reset:we}}function I_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Js("canvas")}function _(R,S,X){let nt=1;const at=mt(R);if((at.width>X||at.height>X)&&(nt=X/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const tt=Math.floor(nt*at.width),H=Math.floor(nt*at.height);h===void 0&&(h=g(tt,H));const P=S?g(tt,H):h;return P.width=tt,P.height=H,P.getContext("2d").drawImage(R,0,0,tt,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+H+")."),P}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(R,S,X,nt,at=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===r.RED&&(X===r.FLOAT&&(tt=r.R32F),X===r.HALF_FLOAT&&(tt=r.R16F),X===r.UNSIGNED_BYTE&&(tt=r.R8)),S===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(tt=r.R8UI),X===r.UNSIGNED_SHORT&&(tt=r.R16UI),X===r.UNSIGNED_INT&&(tt=r.R32UI),X===r.BYTE&&(tt=r.R8I),X===r.SHORT&&(tt=r.R16I),X===r.INT&&(tt=r.R32I)),S===r.RG&&(X===r.FLOAT&&(tt=r.RG32F),X===r.HALF_FLOAT&&(tt=r.RG16F),X===r.UNSIGNED_BYTE&&(tt=r.RG8)),S===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(tt=r.RG8UI),X===r.UNSIGNED_SHORT&&(tt=r.RG16UI),X===r.UNSIGNED_INT&&(tt=r.RG32UI),X===r.BYTE&&(tt=r.RG8I),X===r.SHORT&&(tt=r.RG16I),X===r.INT&&(tt=r.RG32I)),S===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),X===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),X===r.UNSIGNED_INT&&(tt=r.RGB32UI),X===r.BYTE&&(tt=r.RGB8I),X===r.SHORT&&(tt=r.RGB16I),X===r.INT&&(tt=r.RGB32I)),S===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),X===r.UNSIGNED_INT&&(tt=r.RGBA32UI),X===r.BYTE&&(tt=r.RGBA8I),X===r.SHORT&&(tt=r.RGBA16I),X===r.INT&&(tt=r.RGBA32I)),S===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),S===r.RGBA){const H=at?Jr:fe.getTransfer(nt);X===r.FLOAT&&(tt=r.RGBA32F),X===r.HALF_FLOAT&&(tt=r.RGBA16F),X===r.UNSIGNED_BYTE&&(tt=H===Ae?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,S){let X;return R?S===null||S===Ri||S===ms?X=r.DEPTH24_STENCIL8:S===En?X=r.DEPTH32F_STENCIL8:S===Ks&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===ms?X=r.DEPTH_COMPONENT24:S===En?X=r.DEPTH_COMPONENT32F:S===Ks&&(X=r.DEPTH_COMPONENT16),X}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){const S=R.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&u.delete(S)}function A(R){const S=R.target;S.removeEventListener("dispose",A),v(S)}function I(R){const S=n.get(R);if(S.__webglInit===void 0)return;const X=R.source,nt=d.get(X);if(nt){const at=nt[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(R),Object.keys(nt).length===0&&d.delete(X)}n.remove(R)}function w(R){const S=n.get(R);r.deleteTexture(S.__webglTexture);const X=R.source,nt=d.get(X);delete nt[S.__cacheKey],o.memory.textures--}function v(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let at=0;at<S.__webglFramebuffer[nt].length;at++)r.deleteFramebuffer(S.__webglFramebuffer[nt][at]);else r.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[nt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=R.textures;for(let nt=0,at=X.length;nt<at;nt++){const tt=n.get(X[nt]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(X[nt])}n.remove(R)}let L=0;function V(){L=0}function B(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function K(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){const X=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,R,S);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+S)}function Z(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){G(X,R,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+S)}function st(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){G(X,R,S);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+S)}function j(R,S){const X=n.get(R);if(R.version>0&&X.__version!==R.version){Y(X,R,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+S)}const ct={[un]:r.REPEAT,[Zn]:r.CLAMP_TO_EDGE,[jr]:r.MIRRORED_REPEAT},yt={[on]:r.NEAREST,[oh]:r.NEAREST_MIPMAP_NEAREST,[Vs]:r.NEAREST_MIPMAP_LINEAR,[pn]:r.LINEAR,[Gr]:r.LINEAR_MIPMAP_NEAREST,[Kn]:r.LINEAR_MIPMAP_LINEAR},Tt={[Vu]:r.NEVER,[qu]:r.ALWAYS,[Hu]:r.LESS,[xh]:r.LEQUAL,[Gu]:r.EQUAL,[Yu]:r.GEQUAL,[Wu]:r.GREATER,[Xu]:r.NOTEQUAL};function Ut(R,S){if(S.type===En&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Gr||S.magFilter===Vs||S.magFilter===Kn||S.minFilter===pn||S.minFilter===Gr||S.minFilter===Vs||S.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,ct[S.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,ct[S.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,ct[S.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,yt[S.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,yt[S.minFilter]),S.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==Vs&&S.minFilter!==Kn||S.type===En&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));const nt=S.source;let at=d.get(nt);at===void 0&&(at={},d.set(nt,at));const tt=K(S);if(tt!==R.__cacheKey){at[tt]===void 0&&(at[tt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[tt].usedTimes++;const H=at[R.__cacheKey];H!==void 0&&(at[R.__cacheKey].usedTimes--,H.usedTimes===0&&w(S)),R.__cacheKey=tt,R.__webglTexture=at[tt].texture}return X}function G(R,S,X){let nt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=r.TEXTURE_3D);const at=jt(R,S),tt=S.source;e.bindTexture(nt,R.__webglTexture,r.TEXTURE0+X);const H=n.get(tt);if(tt.version!==H.__version||at===!0){e.activeTexture(r.TEXTURE0+X);const P=fe.getPrimaries(fe.workingColorSpace),it=S.colorSpace===ci?null:fe.getPrimaries(S.colorSpace),Pt=S.colorSpace===ci||P===it?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let $=_(S.image,!1,i.maxTextureSize);$=de(S,$);const xt=s.convert(S.format,S.colorSpace),Dt=s.convert(S.type);let Mt=M(S.internalFormat,xt,Dt,S.colorSpace,S.isVideoTexture);Ut(nt,S);let St;const Ht=S.mipmaps,Yt=S.isVideoTexture!==!0,we=H.__version===void 0||at===!0,z=tt.dataReady,Et=C(S,$);if(S.isDepthTexture)Mt=x(S.format===gs,S.type),we&&(Yt?e.texStorage2D(r.TEXTURE_2D,1,Mt,$.width,$.height):e.texImage2D(r.TEXTURE_2D,0,Mt,$.width,$.height,0,xt,Dt,null));else if(S.isDataTexture)if(Ht.length>0){Yt&&we&&e.texStorage2D(r.TEXTURE_2D,Et,Mt,Ht[0].width,Ht[0].height);for(let J=0,et=Ht.length;J<et;J++)St=Ht[J],Yt?z&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,St.width,St.height,xt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,J,Mt,St.width,St.height,0,xt,Dt,St.data);S.generateMipmaps=!1}else Yt?(we&&e.texStorage2D(r.TEXTURE_2D,Et,Mt,$.width,$.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,$.width,$.height,xt,Dt,$.data)):e.texImage2D(r.TEXTURE_2D,0,Mt,$.width,$.height,0,xt,Dt,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&we&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Mt,Ht[0].width,Ht[0].height,$.depth);for(let J=0,et=Ht.length;J<et;J++)if(St=Ht[J],S.format!==yn)if(xt!==null)if(Yt){if(z)if(S.layerUpdates.size>0){const ht=pl(St.width,St.height,S.format,S.type);for(const At of S.layerUpdates){const Qt=St.data.subarray(At*ht/St.data.BYTES_PER_ELEMENT,(At+1)*ht/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,At,St.width,St.height,1,xt,Qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,St.width,St.height,$.depth,xt,St.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Mt,St.width,St.height,$.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,St.width,St.height,$.depth,xt,Dt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,Mt,St.width,St.height,$.depth,0,xt,Dt,St.data)}else{Yt&&we&&e.texStorage2D(r.TEXTURE_2D,Et,Mt,Ht[0].width,Ht[0].height);for(let J=0,et=Ht.length;J<et;J++)St=Ht[J],S.format!==yn?xt!==null?Yt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,St.width,St.height,xt,St.data):e.compressedTexImage2D(r.TEXTURE_2D,J,Mt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?z&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,St.width,St.height,xt,Dt,St.data):e.texImage2D(r.TEXTURE_2D,J,Mt,St.width,St.height,0,xt,Dt,St.data)}else if(S.isDataArrayTexture)if(Yt){if(we&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Mt,$.width,$.height,$.depth),z)if(S.layerUpdates.size>0){const J=pl($.width,$.height,S.format,S.type);for(const et of S.layerUpdates){const ht=$.data.subarray(et*J/$.data.BYTES_PER_ELEMENT,(et+1)*J/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,$.width,$.height,1,xt,Dt,ht)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xt,Dt,$.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Mt,$.width,$.height,$.depth,0,xt,Dt,$.data);else if(S.isData3DTexture)Yt?(we&&e.texStorage3D(r.TEXTURE_3D,Et,Mt,$.width,$.height,$.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xt,Dt,$.data)):e.texImage3D(r.TEXTURE_3D,0,Mt,$.width,$.height,$.depth,0,xt,Dt,$.data);else if(S.isFramebufferTexture){if(we)if(Yt)e.texStorage2D(r.TEXTURE_2D,Et,Mt,$.width,$.height);else{let J=$.width,et=$.height;for(let ht=0;ht<Et;ht++)e.texImage2D(r.TEXTURE_2D,ht,Mt,J,et,0,xt,Dt,null),J>>=1,et>>=1}}else if(Ht.length>0){if(Yt&&we){const J=mt(Ht[0]);e.texStorage2D(r.TEXTURE_2D,Et,Mt,J.width,J.height)}for(let J=0,et=Ht.length;J<et;J++)St=Ht[J],Yt?z&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,xt,Dt,St):e.texImage2D(r.TEXTURE_2D,J,Mt,xt,Dt,St);S.generateMipmaps=!1}else if(Yt){if(we){const J=mt($);e.texStorage2D(r.TEXTURE_2D,Et,Mt,J.width,J.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Dt,$)}else e.texImage2D(r.TEXTURE_2D,0,Mt,xt,Dt,$);m(S)&&p(nt),H.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Y(R,S,X){if(S.image.length!==6)return;const nt=jt(R,S),at=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);const tt=n.get(at);if(at.version!==tt.__version||nt===!0){e.activeTexture(r.TEXTURE0+X);const H=fe.getPrimaries(fe.workingColorSpace),P=S.colorSpace===ci?null:fe.getPrimaries(S.colorSpace),it=S.colorSpace===ci||H===P?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,$=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let et=0;et<6;et++)!Pt&&!$?xt[et]=_(S.image[et],!0,i.maxCubemapSize):xt[et]=$?S.image[et].image:S.image[et],xt[et]=de(S,xt[et]);const Dt=xt[0],Mt=s.convert(S.format,S.colorSpace),St=s.convert(S.type),Ht=M(S.internalFormat,Mt,St,S.colorSpace),Yt=S.isVideoTexture!==!0,we=tt.__version===void 0||nt===!0,z=at.dataReady;let Et=C(S,Dt);Ut(r.TEXTURE_CUBE_MAP,S);let J;if(Pt){Yt&&we&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Ht,Dt.width,Dt.height);for(let et=0;et<6;et++){J=xt[et].mipmaps;for(let ht=0;ht<J.length;ht++){const At=J[ht];S.format!==yn?Mt!==null?Yt?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,0,0,At.width,At.height,Mt,At.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,0,0,At.width,At.height,Mt,St,At.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht,Ht,At.width,At.height,0,Mt,St,At.data)}}}else{if(J=S.mipmaps,Yt&&we){J.length>0&&Et++;const et=mt(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,Ht,et.width,et.height)}for(let et=0;et<6;et++)if($){Yt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt[et].width,xt[et].height,Mt,St,xt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,xt[et].width,xt[et].height,0,Mt,St,xt[et].data);for(let ht=0;ht<J.length;ht++){const Qt=J[ht].image[et].image;Yt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,0,0,Qt.width,Qt.height,Mt,St,Qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,Ht,Qt.width,Qt.height,0,Mt,St,Qt.data)}}else{Yt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt,St,xt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ht,Mt,St,xt[et]);for(let ht=0;ht<J.length;ht++){const At=J[ht];Yt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,0,0,Mt,St,At.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,ht+1,Ht,Mt,St,At.image[et])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),tt.__version=at.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ft(R,S,X,nt,at,tt){const H=s.convert(X.format,X.colorSpace),P=s.convert(X.type),it=M(X.internalFormat,H,P,X.colorSpace),Pt=n.get(S),$=n.get(X);if($.__renderTarget=S,!Pt.__hasExternalTextures){const xt=Math.max(1,S.width>>tt),Dt=Math.max(1,S.height>>tt);at===r.TEXTURE_3D||at===r.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,it,xt,Dt,S.depth,0,H,P,null):e.texImage2D(at,tt,it,xt,Dt,0,H,P,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),ie(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,at,$.__webglTexture,0,kt(S)):(at===r.TEXTURE_2D||at>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,at,$.__webglTexture,tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(R,S,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),S.depthBuffer){const nt=S.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,tt=x(S.stencilBuffer,at),H=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=kt(S);ie(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P,tt,S.width,S.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,P,tt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,tt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,R)}else{const nt=S.textures;for(let at=0;at<nt.length;at++){const tt=nt[at],H=s.convert(tt.format,tt.colorSpace),P=s.convert(tt.type),it=M(tt.internalFormat,H,P,tt.colorSpace),Pt=kt(S);X&&ie(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,it,S.width,S.height):ie(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pt,it,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,it,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Nt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const at=nt.__webglTexture,tt=kt(S);if(S.depthTexture.format===cs)ie(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,at,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,at,0);else if(S.depthTexture.format===gs)ie(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,at,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Gt(R){const S=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){const at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=nt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,R)}else if(X){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=r.createRenderbuffer(),dt(S.__webglDepthbuffer[nt],R,!1);else{const at=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),dt(S.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,at)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Kt(R,S,X){const nt=n.get(R);S!==void 0&&ft(nt.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Gt(R)}function ge(R){const S=R.texture,X=n.get(R),nt=n.get(S);R.addEventListener("dispose",A);const at=R.textures,tt=R.isWebGLCubeRenderTarget===!0,H=at.length>1;if(H||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=S.version,o.memory.textures++),tt){X.__webglFramebuffer=[];for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[P]=[];for(let it=0;it<S.mipmaps.length;it++)X.__webglFramebuffer[P][it]=r.createFramebuffer()}else X.__webglFramebuffer[P]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let P=0;P<S.mipmaps.length;P++)X.__webglFramebuffer[P]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(H)for(let P=0,it=at.length;P<it;P++){const Pt=n.get(at[P]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&ie(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let P=0;P<at.length;P++){const it=at[P];X.__webglColorRenderbuffer[P]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[P]);const Pt=s.convert(it.format,it.colorSpace),$=s.convert(it.type),xt=M(it.internalFormat,Pt,$,it.colorSpace,R.isXRRenderTarget===!0),Dt=kt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt,xt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,X.__webglColorRenderbuffer[P])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(tt){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,S);for(let P=0;P<6;P++)if(S.mipmaps&&S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ft(X.__webglFramebuffer[P][it],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,it);else ft(X.__webglFramebuffer[P],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(H){for(let P=0,it=at.length;P<it;P++){const Pt=at[P],$=n.get(Pt);e.bindTexture(r.TEXTURE_2D,$.__webglTexture),Ut(r.TEXTURE_2D,Pt),ft(X.__webglFramebuffer,R,Pt,r.COLOR_ATTACHMENT0+P,r.TEXTURE_2D,0),m(Pt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let P=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(P,nt.__webglTexture),Ut(P,S),S.mipmaps&&S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)ft(X.__webglFramebuffer[it],R,S,r.COLOR_ATTACHMENT0,P,it);else ft(X.__webglFramebuffer,R,S,r.COLOR_ATTACHMENT0,P,0);m(S)&&p(P),e.unbindTexture()}R.depthBuffer&&Gt(R)}function Wt(R){const S=R.textures;for(let X=0,nt=S.length;X<nt;X++){const at=S[X];if(m(at)){const tt=y(R),H=n.get(at).__webglTexture;e.bindTexture(tt,H),p(tt),e.unbindTexture()}}}const _e=[],O=[];function he(R){if(R.samples>0){if(ie(R)===!1){const S=R.textures,X=R.width,nt=R.height;let at=r.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=n.get(R),P=S.length>1;if(P)for(let it=0;it<S.length;it++)e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+it,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+it,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let it=0;it<S.length;it++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=r.STENCIL_BUFFER_BIT)),P){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,H.__webglColorRenderbuffer[it]);const Pt=n.get(S[it]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Pt,0)}r.blitFramebuffer(0,0,X,nt,0,0,X,nt,at,r.NEAREST),c===!0&&(_e.length=0,O.length=0,_e.push(r.COLOR_ATTACHMENT0+it),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_e.push(tt),O.push(tt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),P)for(let it=0;it<S.length;it++){e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+it,r.RENDERBUFFER,H.__webglColorRenderbuffer[it]);const Pt=n.get(S[it]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+it,r.TEXTURE_2D,Pt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function kt(R){return Math.min(i.maxSamples,R.samples)}function ie(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(R){const S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function de(R,S){const X=R.colorSpace,nt=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==an&&X!==ci&&(fe.getTransfer(X)===Ae?(nt!==yn||at!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function mt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=Z,this.setTexture3D=st,this.setTextureCube=j,this.rebindTextures=Kt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ie}function L_(r,t){function e(n,i=ci){let s;const o=fe.getTransfer(i);if(n===Qn)return r.UNSIGNED_BYTE;if(n===Qa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return r.BYTE;if(n===ch)return r.SHORT;if(n===Ks)return r.UNSIGNED_SHORT;if(n===Ja)return r.INT;if(n===Ri)return r.UNSIGNED_INT;if(n===En)return r.FLOAT;if(n===rr)return r.HALF_FLOAT;if(n===hh)return r.ALPHA;if(n===uh)return r.RGB;if(n===yn)return r.RGBA;if(n===dh)return r.LUMINANCE;if(n===fh)return r.LUMINANCE_ALPHA;if(n===cs)return r.DEPTH_COMPONENT;if(n===gs)return r.DEPTH_STENCIL;if(n===ec)return r.RED;if(n===nc)return r.RED_INTEGER;if(n===ph)return r.RG;if(n===ic)return r.RG_INTEGER;if(n===sc)return r.RGBA_INTEGER;if(n===Wr||n===Xr||n===Yr||n===qr)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===va||n===ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===xa||n===va)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ya)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===wa||n===ba||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ma)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===Ua||n===Fa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zr)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Oa||n===Ba||n===za)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Zr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const D_={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class F_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O_ extends Ii{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=new F_,m=e.getContextAttributes();let p=null,y=null;const M=[],x=[],C=new ut;let T=null;const A=new sn;A.viewport=new Se;const I=new sn;I.viewport=new Se;const w=[A,I],v=new Xf;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=M[G];return Y===void 0&&(Y=new qo,M[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=M[G];return Y===void 0&&(Y=new qo,M[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=M[G];return Y===void 0&&(Y=new qo,M[G]=Y),Y.getHandSpace()};function B(G){const Y=x.indexOf(G.inputSource);if(Y===-1)return;const ft=M[Y];ft!==void 0&&(ft.update(G.inputSource,G.frame,l||o),ft.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",q);for(let G=0;G<M.length;G++){const Y=x[G];Y!==null&&(x[G]=null,M[G].disconnect(Y))}L=null,V=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,i=null,y=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",K),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ft=null,dt=null,Nt=null;m.depth&&(Nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?gs:cs,dt=m.stencil?ms:Ri);const Gt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ci(d.textureWidth,d.textureHeight,{format:yn,type:Qn,depthTexture:new Dh(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ci(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(G){for(let Y=0;Y<G.removed.length;Y++){const ft=G.removed[Y],dt=x.indexOf(ft);dt>=0&&(x[dt]=null,M[dt].disconnect(ft))}for(let Y=0;Y<G.added.length;Y++){const ft=G.added[Y];let dt=x.indexOf(ft);if(dt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=x.length){x.push(ft),dt=Gt;break}else if(x[Gt]===null){x[Gt]=ft,dt=Gt;break}if(dt===-1)break}const Nt=M[dt];Nt&&Nt.connect(ft)}}const Z=new U,st=new U;function j(G,Y,ft){Z.setFromMatrixPosition(Y.matrixWorld),st.setFromMatrixPosition(ft.matrixWorld);const dt=Z.distanceTo(st),Nt=Y.projectionMatrix.elements,Gt=ft.projectionMatrix.elements,Kt=Nt[14]/(Nt[10]-1),ge=Nt[14]/(Nt[10]+1),Wt=(Nt[9]+1)/Nt[5],_e=(Nt[9]-1)/Nt[5],O=(Nt[8]-1)/Nt[0],he=(Gt[8]+1)/Gt[0],kt=Kt*O,ie=Kt*he,Ot=dt/(-O+he),de=Ot*-O;if(Y.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(de),G.translateZ(Ot),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Nt[10]===-1)G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const mt=Kt+Ot,R=ge+Ot,S=kt-de,X=ie+(dt-de),nt=Wt*ge/R*mt,at=_e*ge/R*mt;G.projectionMatrix.makePerspective(S,X,nt,at,mt,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ct(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let Y=G.near,ft=G.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),v.near=I.near=A.near=Y,v.far=I.far=A.far=ft,(L!==v.near||V!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,V=v.far),A.layers.mask=G.layers.mask|2,I.layers.mask=G.layers.mask|4,v.layers.mask=A.layers.mask|I.layers.mask;const dt=G.parent,Nt=v.cameras;ct(v,dt);for(let Gt=0;Gt<Nt.length;Gt++)ct(Nt[Gt],dt);Nt.length===2?j(v,A,I):v.projectionMatrix.copy(A.projectionMatrix),yt(G,v,dt)};function yt(G,Y,ft){ft===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(ft.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=_s*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Tt=null;function Ut(G,Y){if(u=Y.getViewerPose(l||o),g=Y,u!==null){const ft=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let dt=!1;ft.length!==v.cameras.length&&(v.cameras.length=0,dt=!0);for(let Gt=0;Gt<ft.length;Gt++){const Kt=ft[Gt];let ge=null;if(f!==null)ge=f.getViewport(Kt);else{const _e=h.getViewSubImage(d,Kt);ge=_e.viewport,Gt===0&&(t.setRenderTargetTextures(y,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(y))}let Wt=w[Gt];Wt===void 0&&(Wt=new sn,Wt.layers.enable(Gt),Wt.viewport=new Se,w[Gt]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ge.x,ge.y,ge.width,ge.height),Gt===0&&(v.matrix.copy(Wt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),dt===!0&&v.cameras.push(Wt)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const Gt=h.getDepthInformation(ft[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(t,Gt,i.renderState)}}for(let ft=0;ft<M.length;ft++){const dt=x[ft],Nt=M[ft];dt!==null&&Nt!==void 0&&Nt.update(dt,Y,l||o)}Tt&&Tt(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const jt=new qh;jt.setAnimationLoop(Ut),this.setAnimationLoop=function(G){Tt=G},this.dispose=function(){}}}const Si=new Ln,B_=new te;function z_(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Si.copy(x),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Si)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function k_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const x=M.program;n.uniformBlockBinding(y,x)}function l(y,M){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(y,C);const T=t.render.frame;s[y.id]!==T&&(d(y),s[y.id]=T)}function u(y){const M=h();y.__bindingPointIndex=M;const x=r.createBuffer(),C=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,C,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=i[y.id],x=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,A=x.length;T<A;T++){const I=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,v=I.length;w<v;w++){const L=I[w];if(f(L,T,w,C)===!0){const V=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let K=0;for(let q=0;q<B.length;q++){const Z=B[q],st=_(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,r.bufferSubData(r.UNIFORM_BUFFER,V+K,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,K),K+=st.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,M,x,C){const T=y.value,A=M+"_"+x;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const I=C[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return C[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(y){const M=y.uniforms;let x=0;const C=16;for(let A=0,I=M.length;A<I;A++){const w=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,L=w.length;v<L;v++){const V=w[v],B=Array.isArray(V.value)?V.value:[V.value];for(let K=0,q=B.length;K<q;K++){const Z=B[K],st=_(Z),j=x%C,ct=j%st.boundary,yt=j+ct;x+=ct,yt!==0&&C-yt<st.storage&&(x+=C-yt),V.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=st.storage}}}const T=x%C;return T>0&&(x+=C-T),y.__size=x,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class zl{constructor(t={}){const{canvas:e=hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=ui,this.toneMappingExposure=1;const x=this;let C=!1,T=0,A=0,I=null,w=-1,v=null;const L=new Se,V=new Se;let B=null;const K=new Xt(0);let q=0,Z=e.width,st=e.height,j=1,ct=null,yt=null;const Tt=new Se(0,0,Z,st),Ut=new Se(0,0,Z,st);let jt=!1;const G=new cc;let Y=!1,ft=!1;this.transmissionResolutionScale=1;const dt=new te,Nt=new te,Gt=new U,Kt=new Se,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function _e(){return I===null?j:1}let O=n;function he(b,D){return e.getContext(b,D)}try{const b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){const D="webgl2";if(O=he(D,b),O===null)throw he(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let kt,ie,Ot,de,mt,R,S,X,nt,at,tt,H,P,it,Pt,$,xt,Dt,Mt,St,Ht,Yt,we,z;function Et(){kt=new j0(O),kt.init(),Yt=new L_(O,kt),ie=new W0(O,kt,t,Yt),Ot=new P_(O,kt),ie.reverseDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),de=new Q0(O),mt=new __,R=new I_(O,kt,Ot,mt,ie,Yt,de),S=new Y0(x),X=new K0(x),nt=new op(O),we=new H0(O,nt),at=new $0(O,nt,de,we),tt=new eg(O,at,nt,de),Mt=new tg(O,ie,R),$=new X0(mt),H=new g_(x,S,X,kt,ie,we,$),P=new z_(x,mt),it=new v_,Pt=new T_(kt),Dt=new V0(x,S,X,Ot,tt,f,c),xt=new R_(x,tt,ie),z=new k_(O,de,ie,Ot),St=new G0(O,kt,de),Ht=new J0(O,kt,de),de.programs=H.programs,x.capabilities=ie,x.extensions=kt,x.properties=mt,x.renderLists=it,x.shadowMap=xt,x.state=Ot,x.info=de}Et();const J=new O_(x,O);this.xr=J,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(Z,st,!1))},this.getSize=function(b){return b.set(Z,st)},this.setSize=function(b,D,k=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,st=D,e.width=Math.floor(b*j),e.height=Math.floor(D*j),k===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Z*j,st*j).floor()},this.setDrawingBufferSize=function(b,D,k){Z=b,st=D,j=k,e.width=Math.floor(b*k),e.height=Math.floor(D*k),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,D,k,W){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,D,k,W),Ot.viewport(L.copy(Tt).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(Ut)},this.setScissor=function(b,D,k,W){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,D,k,W),Ot.scissor(V.copy(Ut).multiplyScalar(j).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){Ot.setScissorTest(jt=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){yt=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,D=!0,k=!0){let W=0;if(b){let F=!1;if(I!==null){const ot=I.texture.format;F=ot===sc||ot===ic||ot===nc}if(F){const ot=I.texture.type,vt=ot===Qn||ot===Ri||ot===Ks||ot===ms||ot===Qa||ot===tc,bt=Dt.getClearColor(),Ct=Dt.getClearAlpha(),qt=bt.r,Zt=bt.g,zt=bt.b;vt?(g[0]=qt,g[1]=Zt,g[2]=zt,g[3]=Ct,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=qt,_[1]=Zt,_[2]=zt,_[3]=Ct,O.clearBufferiv(O.COLOR,0,_))}else W|=O.COLOR_BUFFER_BIT}D&&(W|=O.DEPTH_BUFFER_BIT),k&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Dt.dispose(),it.dispose(),Pt.dispose(),mt.dispose(),S.dispose(),X.dispose(),tt.dispose(),we.dispose(),z.dispose(),H.dispose(),J.dispose(),J.removeEventListener("sessionstart",fi),J.removeEventListener("sessionend",Di),Xe.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=de.autoReset,D=xt.enabled,k=xt.autoUpdate,W=xt.needsUpdate,F=xt.type;Et(),de.autoReset=b,xt.enabled=D,xt.autoUpdate=k,xt.needsUpdate=W,xt.type=F}function At(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){const D=b.target;D.removeEventListener("dispose",Qt),Re(D)}function Re(b){Oe(b),mt.remove(b)}function Oe(b){const D=mt.get(b).programs;D!==void 0&&(D.forEach(function(k){H.releaseProgram(k)}),b.isShaderMaterial&&H.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,k,W,F,ot){D===null&&(D=ge);const vt=F.isMesh&&F.matrixWorld.determinant()<0,bt=Lt(b,D,k,W,F);Ot.setMaterial(W,vt);let Ct=k.index,qt=1;if(W.wireframe===!0){if(Ct=at.getWireframeAttribute(k),Ct===void 0)return;qt=2}const Zt=k.drawRange,zt=k.attributes.position;let ce=Zt.start*qt,se=(Zt.start+Zt.count)*qt;ot!==null&&(ce=Math.max(ce,ot.start*qt),se=Math.min(se,(ot.start+ot.count)*qt)),Ct!==null?(ce=Math.max(ce,0),se=Math.min(se,Ct.count)):zt!=null&&(ce=Math.max(ce,0),se=Math.min(se,zt.count));const xe=se-ce;if(xe<0||xe===1/0)return;we.setup(F,W,bt,k,Ct);let Pe,ue=St;if(Ct!==null&&(Pe=nt.get(Ct),ue=Ht,ue.setIndex(Pe)),F.isMesh)W.wireframe===!0?(Ot.setLineWidth(W.wireframeLinewidth*_e()),ue.setMode(O.LINES)):ue.setMode(O.TRIANGLES);else if(F.isLine){let Vt=W.linewidth;Vt===void 0&&(Vt=1),Ot.setLineWidth(Vt*_e()),F.isLineSegments?ue.setMode(O.LINES):F.isLineLoop?ue.setMode(O.LINE_LOOP):ue.setMode(O.LINE_STRIP)}else F.isPoints?ue.setMode(O.POINTS):F.isSprite&&ue.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ue.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Vt=F._multiDrawStarts,Ue=F._multiDrawCounts,me=F._multiDrawCount,ln=Ct?nt.get(Ct).bytesPerElement:1,Cn=mt.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<me;Ke++)Cn.setValue(O,"_gl_DrawID",Ke),ue.render(Vt[Ke]/ln,Ue[Ke])}else if(F.isInstancedMesh)ue.renderInstances(ce,xe,F.count);else if(k.isInstancedBufferGeometry){const Vt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ue=Math.min(k.instanceCount,Vt);ue.renderInstances(ce,xe,Ue)}else ue.render(ce,xe)};function Bt(b,D,k){b.transparent===!0&&b.side===De&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,pt(b,D,k),b.side=Jn,b.needsUpdate=!0,pt(b,D,k),b.side=De):pt(b,D,k)}this.compile=function(b,D,k=null){k===null&&(k=b),p=Pt.get(k),p.init(D),M.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const bt=ot[vt];Bt(bt,k,F),W.add(bt)}else Bt(ot,k,F),W.add(ot)}),M.pop(),p=null,W},this.compileAsync=function(b,D,k=null){const W=this.compile(b,D,k);return new Promise(F=>{function ot(){if(W.forEach(function(vt){mt.get(vt).currentProgram.isReady()&&W.delete(vt)}),W.size===0){F(b);return}setTimeout(ot,10)}kt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let qe=null;function Ze(b){qe&&qe(b)}function fi(){Xe.stop()}function Di(){Xe.start()}const Xe=new qh;Xe.setAnimationLoop(Ze),typeof self!="undefined"&&Xe.setContext(self),this.setAnimationLoop=function(b){qe=b,J.setAnimationLoop(b),b===null?Xe.stop():Xe.start()},J.addEventListener("sessionstart",fi),J.addEventListener("sessionend",Di),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(D),D=J.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,D,I),p=Pt.get(b,M.length),p.init(D),M.push(p),Nt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G.setFromProjectionMatrix(Nt),ft=this.localClippingEnabled,Y=$.init(this.clippingPlanes,ft),m=it.get(b,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Je(ot,D,-1/0,x.sortObjects)}Je(b,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,yt),Wt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Wt&&Dt.addToRenderList(m,b),this.info.render.frame++,Y===!0&&$.beginShadows();const k=p.state.shadowsArray;xt.render(k,b,D),Y===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,F=m.transmissive;if(p.setupLights(),D.isArrayCamera){const ot=D.cameras;if(F.length>0)for(let vt=0,bt=ot.length;vt<bt;vt++){const Ct=ot[vt];Ni(W,F,b,Ct)}Wt&&Dt.render(b);for(let vt=0,bt=ot.length;vt<bt;vt++){const Ct=ot[vt];Bn(m,b,Ct,Ct.viewport)}}else F.length>0&&Ni(W,F,b,D),Wt&&Dt.render(b),Bn(m,b,D);I!==null&&A===0&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,D),we.resetDefaultState(),w=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],Y===!0&&$.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Je(b,D,k,W){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){W&&Kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);const vt=tt.update(b),bt=b.material;bt.visible&&m.push(b,vt,bt,k,Kt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const vt=tt.update(b),bt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Kt.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Kt.copy(vt.boundingSphere.center)),Kt.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(bt)){const Ct=vt.groups;for(let qt=0,Zt=Ct.length;qt<Zt;qt++){const zt=Ct[qt],ce=bt[zt.materialIndex];ce&&ce.visible&&m.push(b,vt,ce,k,Kt.z,zt)}}else bt.visible&&m.push(b,vt,bt,k,Kt.z,null)}}const ot=b.children;for(let vt=0,bt=ot.length;vt<bt;vt++)Je(ot[vt],D,k,W)}function Bn(b,D,k,W){const F=b.opaque,ot=b.transmissive,vt=b.transparent;p.setupLightsView(k),Y===!0&&$.setGlobalState(x.clippingPlanes,k),W&&Ot.viewport(L.copy(W)),F.length>0&&E(F,D,k),ot.length>0&&E(ot,D,k),vt.length>0&&E(vt,D,k),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Ni(b,D,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ci(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?rr:Qn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ot=p.state.transmissionRenderTarget[W.id],vt=W.viewport||L;ot.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);const bt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(K),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Wt&&Dt.render(k);const Ct=x.toneMapping;x.toneMapping=ui;const qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Y===!0&&$.setGlobalState(x.clippingPlanes,W),E(b,k,W),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let zt=0,ce=D.length;zt<ce;zt++){const se=D[zt],xe=se.object,Pe=se.geometry,ue=se.material,Vt=se.group;if(ue.side===De&&xe.layers.test(W.layers)){const Ue=ue.side;ue.side=rn,ue.needsUpdate=!0,Q(xe,k,W,Pe,ue,Vt),ue.side=Ue,ue.needsUpdate=!0,Zt=!0}}Zt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}x.setRenderTarget(bt),x.setClearColor(K,q),qt!==void 0&&(W.viewport=qt),x.toneMapping=Ct}function E(b,D,k){const W=D.isScene===!0?D.overrideMaterial:null;for(let F=0,ot=b.length;F<ot;F++){const vt=b[F],bt=vt.object,Ct=vt.geometry,qt=W===null?vt.material:W,Zt=vt.group;bt.layers.test(k.layers)&&Q(bt,D,k,Ct,qt,Zt)}}function Q(b,D,k,W,F,ot){b.onBeforeRender(x,D,k,W,F,ot),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(x,D,k,W,b,ot),F.transparent===!0&&F.side===De&&F.forceSinglePass===!1?(F.side=rn,F.needsUpdate=!0,x.renderBufferDirect(k,D,W,F,b,ot),F.side=Jn,F.needsUpdate=!0,x.renderBufferDirect(k,D,W,F,b,ot),F.side=De):x.renderBufferDirect(k,D,W,F,b,ot),b.onAfterRender(x,D,k,W,F,ot)}function pt(b,D,k){D.isScene!==!0&&(D=ge);const W=mt.get(b),F=p.state.lights,ot=p.state.shadowsArray,vt=F.state.version,bt=H.getParameters(b,F.state,ot,D,k),Ct=H.getProgramCacheKey(bt);let qt=W.programs;W.environment=b.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(b.isMeshStandardMaterial?X:S).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,qt===void 0&&(b.addEventListener("dispose",Qt),qt=new Map,W.programs=qt);let Zt=qt.get(Ct);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===vt)return It(b,bt),Zt}else bt.uniforms=H.getUniforms(b),b.onBeforeCompile(bt,x),Zt=H.acquireProgram(bt,Ct),qt.set(Ct,Zt),W.uniforms=bt.uniforms;const zt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=$.uniform),It(b,bt),W.needsLights=wt(b),W.lightsStateVersion=vt,W.needsLights&&(zt.ambientLightColor.value=F.state.ambient,zt.lightProbe.value=F.state.probe,zt.directionalLights.value=F.state.directional,zt.directionalLightShadows.value=F.state.directionalShadow,zt.spotLights.value=F.state.spot,zt.spotLightShadows.value=F.state.spotShadow,zt.rectAreaLights.value=F.state.rectArea,zt.ltc_1.value=F.state.rectAreaLTC1,zt.ltc_2.value=F.state.rectAreaLTC2,zt.pointLights.value=F.state.point,zt.pointLightShadows.value=F.state.pointShadow,zt.hemisphereLights.value=F.state.hemi,zt.directionalShadowMap.value=F.state.directionalShadowMap,zt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,zt.spotShadowMap.value=F.state.spotShadowMap,zt.spotLightMatrix.value=F.state.spotLightMatrix,zt.spotLightMap.value=F.state.spotLightMap,zt.pointShadowMap.value=F.state.pointShadowMap,zt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function gt(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Kr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function It(b,D){const k=mt.get(b);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.batchingColor=D.batchingColor,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.instancingMorph=D.instancingMorph,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function Lt(b,D,k,W,F){D.isScene!==!0&&(D=ge),R.resetTextureUnits();const ot=D.fog,vt=W.isMeshStandardMaterial?D.environment:null,bt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:an,Ct=(W.isMeshStandardMaterial?X:S).get(W.envMap||vt),qt=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Zt=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!k.morphAttributes.position,ce=!!k.morphAttributes.normal,se=!!k.morphAttributes.color;let xe=ui;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=x.toneMapping);const Pe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=Pe!==void 0?Pe.length:0,Vt=mt.get(W),Ue=p.state.lights;if(Y===!0&&(ft===!0||b!==v)){const Qe=b===v&&W.id===w;$.setState(W,b,Qe)}let me=!1;W.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ue.state.version||Vt.outputColorSpace!==bt||F.isBatchedMesh&&Vt.batching===!1||!F.isBatchedMesh&&Vt.batching===!0||F.isBatchedMesh&&Vt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Vt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Vt.instancing===!1||!F.isInstancedMesh&&Vt.instancing===!0||F.isSkinnedMesh&&Vt.skinning===!1||!F.isSkinnedMesh&&Vt.skinning===!0||F.isInstancedMesh&&Vt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Vt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Vt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Vt.instancingMorph===!1&&F.morphTexture!==null||Vt.envMap!==Ct||W.fog===!0&&Vt.fog!==ot||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==$.numPlanes||Vt.numIntersection!==$.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Zt||Vt.morphTargets!==zt||Vt.morphNormals!==ce||Vt.morphColors!==se||Vt.toneMapping!==xe||Vt.morphTargetsCount!==ue)&&(me=!0):(me=!0,Vt.__version=W.version);let ln=Vt.currentProgram;me===!0&&(ln=pt(W,D,F));let Cn=!1,Ke=!1,pi=!1;const Le=ln.getUniforms(),mn=Vt.uniforms;if(Ot.useProgram(ln.program)&&(Cn=!0,Ke=!0,pi=!0),W.id!==w&&(w=W.id,Ke=!0),Cn||v!==b){Ot.buffers.depth.getReversed()?(dt.copy(b.projectionMatrix),dd(dt),fd(dt),Le.setValue(O,"projectionMatrix",dt)):Le.setValue(O,"projectionMatrix",b.projectionMatrix),Le.setValue(O,"viewMatrix",b.matrixWorldInverse);const hn=Le.map.cameraPosition;hn!==void 0&&hn.setValue(O,Gt.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&Le.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Le.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Ke=!0,pi=!0)}if(F.isSkinnedMesh){Le.setOptional(O,F,"bindMatrix"),Le.setOptional(O,F,"bindMatrixInverse");const Qe=F.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Le.setValue(O,"boneTexture",Qe.boneTexture,R))}F.isBatchedMesh&&(Le.setOptional(O,F,"batchingTexture"),Le.setValue(O,"batchingTexture",F._matricesTexture,R),Le.setOptional(O,F,"batchingIdTexture"),Le.setValue(O,"batchingIdTexture",F._indirectTexture,R),Le.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&Le.setValue(O,"batchingColorTexture",F._colorsTexture,R));const gn=k.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Mt.update(F,k,ln),(Ke||Vt.receiveShadow!==F.receiveShadow)&&(Vt.receiveShadow=F.receiveShadow,Le.setValue(O,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(mn.envMap.value=Ct,mn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&D.environment!==null&&(mn.envMapIntensity.value=D.environmentIntensity),Ke&&(Le.setValue(O,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&$t(mn,pi),ot&&W.fog===!0&&P.refreshFogUniforms(mn,ot),P.refreshMaterialUniforms(mn,W,j,st,p.state.transmissionRenderTarget[b.id]),Kr.upload(O,gt(Vt),mn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(O,gt(Vt),mn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Le.setValue(O,"center",F.center),Le.setValue(O,"modelViewMatrix",F.modelViewMatrix),Le.setValue(O,"normalMatrix",F.normalMatrix),Le.setValue(O,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Qe=W.uniformsGroups;for(let hn=0,lo=Qe.length;hn<lo;hn++){const mi=Qe[hn];z.update(mi,ln),z.bind(mi,ln)}}return ln}function $t(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function wt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,D,k){mt.get(b.texture).__webglTexture=D,mt.get(b.depthTexture).__webglTexture=k;const W=mt.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const k=mt.get(b);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0};const Ft=O.createFramebuffer();this.setRenderTarget=function(b,D=0,k=0){I=b,T=D,A=k;let W=!0,F=null,ot=!1,vt=!1;if(b){const Ct=mt.get(b);if(Ct.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Ct.__hasExternalTextures)R.rebindTextures(b,mt.get(b.texture).__webglTexture,mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const zt=b.depthTexture;if(Ct.__boundDepthTexture!==zt){if(zt!==null&&mt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const qt=b.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(vt=!0);const Zt=mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[D])?F=Zt[D][k]:F=Zt[D],ot=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?F=mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?F=Zt[k]:F=Zt,L.copy(b.viewport),V.copy(b.scissor),B=b.scissorTest}else L.copy(Tt).multiplyScalar(j).floor(),V.copy(Ut).multiplyScalar(j).floor(),B=jt;if(k!==0&&(F=Ft),Ot.bindFramebuffer(O.FRAMEBUFFER,F)&&W&&Ot.drawBuffers(b,F),Ot.viewport(L),Ot.scissor(V),Ot.setScissorTest(B),ot){const Ct=mt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ct.__webglTexture,k)}else if(vt){const Ct=mt.get(b.texture),qt=D;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,k,qt)}else if(b!==null&&k!==0){const Ct=mt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(b,D,k,W,F,ot,vt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){Ot.bindFramebuffer(O.FRAMEBUFFER,bt);try{const Ct=b.texture,qt=Ct.format,Zt=Ct.type;if(!ie.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-W&&k>=0&&k<=b.height-F&&O.readPixels(D,k,W,F,Yt.convert(qt),Yt.convert(Zt),ot)}finally{const Ct=I!==null?mt.get(I).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,D,k,W,F,ot,vt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){const Ct=b.texture,qt=Ct.format,Zt=Ct.type;if(!ie.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-W&&k>=0&&k<=b.height-F){Ot.bindFramebuffer(O.FRAMEBUFFER,bt);const zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,zt),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),O.readPixels(D,k,W,F,Yt.convert(qt),Yt.convert(Zt),0);const ce=I!==null?mt.get(I).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,ce);const se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ud(O,se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(zt),O.deleteSync(se),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,k=0){b.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-k),F=Math.floor(b.image.width*W),ot=Math.floor(b.image.height*W),vt=D!==null?D.x:0,bt=D!==null?D.y:0;R.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,vt,bt,F,ot),Ot.unbindTexture()};const ee=O.createFramebuffer(),Ce=O.createFramebuffer();this.copyTextureToTexture=function(b,D,k=null,W=null,F=0,ot=null){b.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],D=arguments[2],ot=arguments[3]||0,k=null),ot===null&&(F!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=F,F=0):ot=0);let vt,bt,Ct,qt,Zt,zt,ce,se,xe;const Pe=b.isCompressedTexture?b.mipmaps[ot]:b.image;if(k!==null)vt=k.max.x-k.min.x,bt=k.max.y-k.min.y,Ct=k.isBox3?k.max.z-k.min.z:1,qt=k.min.x,Zt=k.min.y,zt=k.isBox3?k.min.z:0;else{const gn=Math.pow(2,-F);vt=Math.floor(Pe.width*gn),bt=Math.floor(Pe.height*gn),b.isDataArrayTexture?Ct=Pe.depth:b.isData3DTexture?Ct=Math.floor(Pe.depth*gn):Ct=1,qt=0,Zt=0,zt=0}W!==null?(ce=W.x,se=W.y,xe=W.z):(ce=0,se=0,xe=0);const ue=Yt.convert(D.format),Vt=Yt.convert(D.type);let Ue;D.isData3DTexture?(R.setTexture3D(D,0),Ue=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(R.setTexture2DArray(D,0),Ue=O.TEXTURE_2D_ARRAY):(R.setTexture2D(D,0),Ue=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);const me=O.getParameter(O.UNPACK_ROW_LENGTH),ln=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Cn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ke=O.getParameter(O.UNPACK_SKIP_ROWS),pi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);const Le=b.isDataArrayTexture||b.isData3DTexture,mn=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const gn=mt.get(b),Qe=mt.get(D),hn=mt.get(gn.__renderTarget),lo=mt.get(Qe.__renderTarget);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let mi=0;mi<Ct;mi++)Le&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(b).__webglTexture,F,zt+mi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mt.get(D).__webglTexture,ot,xe+mi)),O.blitFramebuffer(qt,Zt,vt,bt,ce,se,vt,bt,O.DEPTH_BUFFER_BIT,O.NEAREST);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||mt.has(b)){const gn=mt.get(b),Qe=mt.get(D);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,ee),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce);for(let hn=0;hn<Ct;hn++)Le?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,gn.__webglTexture,F,zt+hn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gn.__webglTexture,F),mn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,ot,xe+hn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,ot),F!==0?O.blitFramebuffer(qt,Zt,vt,bt,ce,se,vt,bt,O.COLOR_BUFFER_BIT,O.NEAREST):mn?O.copyTexSubImage3D(Ue,ot,ce,se,xe+hn,qt,Zt,vt,bt):O.copyTexSubImage2D(Ue,ot,ce,se,qt,Zt,vt,bt);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mn?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Ue,ot,ce,se,xe,vt,bt,Ct,ue,Vt,Pe.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Ue,ot,ce,se,xe,vt,bt,Ct,ue,Pe.data):O.texSubImage3D(Ue,ot,ce,se,xe,vt,bt,Ct,ue,Vt,Pe):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ot,ce,se,vt,bt,ue,Vt,Pe.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ot,ce,se,Pe.width,Pe.height,ue,Pe.data):O.texSubImage2D(O.TEXTURE_2D,ot,ce,se,vt,bt,ue,Vt,Pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,me),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ln),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),O.pixelStorei(O.UNPACK_SKIP_IMAGES,pi),ot===0&&D.generateMipmaps&&O.generateMipmap(Ue),Ot.unbindTexture()},this.copyTextureToTexture3D=function(b,D,k=null,W=null,F=0){return b.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,W=arguments[1]||null,b=arguments[2],D=arguments[3],F=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,k,W,F)},this.initRenderTarget=function(b){mt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),Ot.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,Ot.reset(),we.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class V_{constructor(t){lt(this,"ctx",null);lt(this,"noiseBuffer",null);lt(this,"settings");lt(this,"engineOsc",null);lt(this,"engineGain",null);lt(this,"sirenOsc",null);lt(this,"sirenGain",null);lt(this,"rainGain",null);lt(this,"rainSource",null);lt(this,"bgmTimer",null);lt(this,"bgmStep",0);lt(this,"sirenPhase",0);lt(this,"initialized",!1);this.settings=t}updateSettings(t){if(this.settings=t,!this.initialized||!this.ctx)return;const e=t.masterSound?t.masterVolume:0;this.engineGain&&e===0&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.sirenGain&&e===0&&this.sirenGain.gain.setTargetAtTime(0,this.ctx.currentTime,.05),this.updateAmbientWeather(t.weather),t.masterSound&&t.bgmEnabled?this.startBgm():this.stopBgm()}unlock(){var t;if(this.initialized){((t=this.ctx)==null?void 0:t.state)==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;const n=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const i=this.noiseBuffer.getChannelData(0);for(let a=0;a<n;a++)i[a]=Math.random()*2-1;this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth";const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=190,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc.connect(s),s.connect(this.engineGain),this.engineGain.connect(this.ctx.destination),this.engineOsc.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.ctx.destination),this.sirenOsc.start(),this.rainSource=this.ctx.createBufferSource(),this.rainSource.buffer=this.noiseBuffer,this.rainSource.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1100,o.Q.value=.6,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainSource.connect(o),o.connect(this.rainGain),this.rainGain.connect(this.ctx.destination),this.rainSource.start(),this.initialized=!0,this.updateAmbientWeather(this.settings.weather),this.settings.masterSound&&this.settings.bgmEnabled&&this.startBgm()}catch{}}get masterGain(){return this.settings.masterSound?this.settings.masterVolume:0}updateAmbientWeather(t){if(!this.ctx||!this.rainGain)return;const e=this.masterGain*this.settings.ambientVolume*(t==="monsoon"?.2:t==="rain"?.11:.025);this.rainGain.gain.setTargetAtTime(e,this.ctx.currentTime,.25)}updateLoops(t,e,n,i,s,o){if(!this.ctx||!this.engineOsc||!this.engineGain||!this.sirenOsc||!this.sirenGain)return;const a=this.ctx.currentTime,c=this.masterGain;if(e&&n&&c>0){let l=58;n==="bike"?l=115:n==="cng"?l=86:n==="sports"?l=72:n==="bus"||n==="pickup"?l=44:n==="boat"&&(l=64);const u=l+Math.abs(i)*l*1.65;this.engineOsc.frequency.setTargetAtTime(u,a,.06),this.engineGain.gain.setTargetAtTime(c*this.settings.engineVolume*(.045+Math.abs(i)*.065),a,.06)}else this.engineGain.gain.setTargetAtTime(0,a,.08);if(o>0&&s<120&&c>0){this.sirenPhase+=t*3.1;const l=690+Math.sin(this.sirenPhase)*230,u=Math.max(0,1-s/120);this.sirenOsc.frequency.setTargetAtTime(l,a,.03),this.sirenGain.gain.setTargetAtTime(c*this.settings.sfxVolume*u*.04,a,.05)}else this.sirenGain.gain.setTargetAtTime(0,a,.08)}playWeapon(t){if(!this.ctx||!this.noiseBuffer)return;const e=this.masterGain*this.settings.sfxVolume;if(e<=.01)return;const n=this.ctx.currentTime;if(t==="fist"){this.playTone(130,55,.09,"sine",e*.2);return}const i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type=t==="shotgun"?"lowpass":"bandpass",s.frequency.value=t==="shotgun"?900:t==="smg"?2100:t==="ar"?1600:1900;const o=this.ctx.createGain(),a=t==="shotgun"?.24:t==="smg"?.075:t==="ar"?.12:.1;o.gain.setValueAtTime(e*(t==="shotgun"?.36:.2),n),o.gain.exponentialRampToValueAtTime(.001,n+a),i.connect(s),s.connect(o),o.connect(this.ctx.destination),i.start(n),i.stop(n+a),this.playTone(t==="shotgun"?120:t==="ar"?185:220,48,a*.85,"triangle",e*.18)}playExplosion(){if(!this.ctx||!this.noiseBuffer)return;const t=this.masterGain*this.settings.sfxVolume;if(t<=.01)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(620,e),i.frequency.exponentialRampToValueAtTime(70,e+.85);const s=this.ctx.createGain();s.gain.setValueAtTime(t*.55,e),s.gain.exponentialRampToValueAtTime(.001,e+.9),n.connect(i),i.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.92),this.playTone(95,28,.7,"sawtooth",t*.28)}playClick(){const t=this.masterGain*this.settings.sfxVolume;t<=.01||this.playTone(540,320,.055,"triangle",t*.12)}playCash(){const t=this.masterGain*this.settings.sfxVolume;t<=.01||(this.playTone(660,880,.11,"sine",t*.16),setTimeout(()=>this.playTone(990,1320,.14,"sine",t*.14),85))}playMissionComplete(){const t=this.masterGain*this.settings.sfxVolume;if(t<=.01)return;[440,554,659,880].forEach((n,i)=>{setTimeout(()=>this.playTone(n,n*1.01,.22,"triangle",t*.16),i*100)})}playWantedUp(){const t=this.masterGain*this.settings.sfxVolume;t<=.01||this.playTone(260,410,.18,"sawtooth",t*.12)}playThunder(){if(!this.ctx||!this.noiseBuffer)return;const t=this.masterGain*this.settings.ambientVolume;if(t<=.01)return;const e=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=180;const s=this.ctx.createGain();s.gain.setValueAtTime(t*.42,e),s.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i),i.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+1.45)}playCrash(t=.6){if(!this.ctx||!this.noiseBuffer)return;const e=Math.max(.1,Math.min(1,t)),n=this.masterGain*this.settings.sfxVolume*e;if(n<=.01)return;const i=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(980+e*620,i),o.frequency.exponentialRampToValueAtTime(220,i+.24),o.Q.value=1.4;const a=this.ctx.createGain(),c=.16+e*.22;a.gain.setValueAtTime(n*.42,i),a.gain.exponentialRampToValueAtTime(.001,i+c),s.connect(o),o.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+c+.02),this.playTone(340+e*160,92,.14+e*.08,"sawtooth",n*.16),this.playTone(135,36,.18+e*.1,"sine",n*.28)}playHorn(t="sports"){if(!this.ctx)return;const e=this.masterGain*this.settings.sfxVolume;e<=.01||(t==="bus"?(this.playTone(185,182,.34,"sawtooth",e*.11),this.playTone(233,230,.34,"sawtooth",e*.1)):t==="cng"?this.playTone(620,600,.16,"square",e*.065):t==="bike"?this.playTone(540,520,.14,"square",e*.06):t==="police"?this.playTone(520,760,.16,"triangle",e*.09):(this.playTone(415,410,.24,"sawtooth",e*.075),this.playTone(523,518,.24,"sawtooth",e*.065)))}playHumanHit(t=.6){if(!this.ctx||!this.noiseBuffer)return;const e=Math.max(.15,Math.min(1,t)),n=this.masterGain*this.settings.sfxVolume*e;if(n<=.01)return;const i=this.ctx.currentTime;this.playTone(115,38,.15,"sine",n*.34);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=460;const a=this.ctx.createGain();a.gain.setValueAtTime(n*.22,i),a.gain.exponentialRampToValueAtTime(.001,i+.11),s.connect(o),o.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.12)}playBrakeScreech(t=.5){if(!this.ctx||!this.noiseBuffer)return;const e=Math.max(.1,Math.min(1,t)),n=this.masterGain*this.settings.sfxVolume*e*.09;if(n<=.004)return;const i=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1480,o.Q.value=4.2;const a=this.ctx.createGain();a.gain.setValueAtTime(n,i),a.gain.exponentialRampToValueAtTime(.001,i+.2),s.connect(o),o.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.22)}playTone(t,e,n,i,s){if(!this.ctx||s<=.001)return;const o=this.ctx.currentTime,a=this.ctx.createOscillator();a.type=i,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n);const c=this.ctx.createGain();c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+n+.02)}startBgm(){if(this.bgmTimer!==null||!this.ctx)return;const t=[82.41,82.41,98,82.41,110,98,73.42,65.41],e=[329.63,0,392,329.63,440,0,293.66,329.63];this.bgmTimer=window.setInterval(()=>{if(!this.ctx||!this.settings.masterSound||!this.settings.bgmEnabled)return;const n=this.masterGain*.045;if(n<=.002)return;const i=this.bgmStep%t.length;this.playTone(t[i],t[i]*.98,.28,"sawtooth",n),e[i]>0&&this.playTone(e[i],e[i],.16,"triangle",n*.45),this.bgmStep++},340)}stopBgm(){this.bgmTimer!==null&&(clearInterval(this.bgmTimer),this.bgmTimer=null)}}function kl(r,t){if(t===Ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===ka||t===gh){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===ka)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class H_ extends Ts{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new q_(e)}),this.register(function(e){return new Z_(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new sx(e)}),this.register(function(e){return new rx(e)}),this.register(function(e){return new j_(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new J_(e)}),this.register(function(e){return new Q_(e)}),this.register(function(e){return new Y_(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new K_(e)}),this.register(function(e){return new nx(e)}),this.register(function(e){return new ex(e)}),this.register(function(e){return new W_(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new ax(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Zs.extractUrlBase(t);o=Zs.resolveURL(l,this.path)}else o=Zs.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new Xh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(u){e(u),s.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Jh){try{o[le.KHR_BINARY_GLTF]=new cx(t)}catch(h){i&&i(h);return}s=JSON.parse(o[le.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Mx(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case le.KHR_MATERIALS_UNLIT:o[h]=new X_;break;case le.KHR_DRACO_MESH_COMPRESSION:o[h]=new lx(s,this.dracoLoader);break;case le.KHR_TEXTURE_TRANSFORM:o[h]=new hx;break;case le.KHR_MESH_QUANTIZATION:o[h]=new ux;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function G_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const le={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class W_{constructor(t){this.parser=t,this.name=le.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const u=new Xt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],an);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yh(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hf(u),l.distance=h;break;case"spot":l=new kf(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class X_{constructor(){this.name=le.KHR_MATERIALS_UNLIT}getMaterialType(){return ae}extendParams(t,e,n){const i=[];t.color=new Xt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],an),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Me))}return Promise.all(i)}}class Y_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class q_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ut(a,a)}return Promise.all(s)}}class Z_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class K_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class j_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],an)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class $_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class J_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(a[0],a[1],a[2],an),Promise.all(s)}}class Q_{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class tx{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(a[0],a[1],a[2],an),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(s)}}class ex{constructor(t){this.parser=t,this.name=le.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class nx{constructor(t){this.parser=t,this.name=le.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class ix{constructor(t){this.parser=t,this.name=le.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class sx{constructor(t){this.parser=t,this.name=le.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class rx{constructor(t){this.parser=t,this.name=le.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class ox{constructor(t){this.name=le.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class ax{constructor(t){this.name=le.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==xn.TRIANGLES&&l.mode!==xn.TRIANGLE_STRIP&&l.mode!==xn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const _=new te,m=new U,p=new An,y=new U(1,1,1),M=new Vd(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,_.compose(m,p,y));for(const x in c)if(x==="_COLOR_0"){const C=c[x];M.instanceColor=new Ha(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);Ie.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Jh="glTF",zs=12,Vl={JSON:1313821514,BIN:5130562};class cx{constructor(t){this.name=le.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Jh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-zs,s=new DataView(t,zs);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Vl.JSON){const l=new Uint8Array(t,zs+o,a);this.content=n.decode(l)}else if(c===Vl.BIN){const l=zs+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=le.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Ka[u]||u.toLowerCase();a[h]=o[u]}for(const u in t.attributes){const h=Ka[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[t.attributes[u]],f=us[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(f)},a,l,an,d)})})}}class hx{constructor(){this.name=le.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class ux{constructor(){this.name=le.KHR_MESH_QUANTIZATION}}class Qh extends or{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-e,h=(n-e)/u,d=h*h,f=d*h,g=t*l,_=g-l,m=-2*f+3*d,p=f-d,y=1-m,M=p-d+h;for(let x=0;x!==a;x++){const C=o[_+x+a],T=o[_+x+c]*u,A=o[g+x+a],I=o[g+x]*u;s[x]=y*C+M*T+m*A+p*I}return s}}const dx=new An;class fx extends Qh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return dx.fromArray(s).normalize().toArray(s),s}}const xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hl={9728:on,9729:pn,9984:oh,9985:Gr,9986:Vs,9987:Kn},Gl={33071:Zn,33648:jr,10497:un},Zo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ka={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},px={CUBICSPLINE:void 0,LINEAR:$s,STEP:js},Ko={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),r.DefaultMaterial}function wi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function qn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function gx(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,u=t.length;l<u;l++){const h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];if(n){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):r.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function _x(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xx(r){let t;const e=r.extensions&&r.extensions[le.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+jo(e.attributes):t=r.indices+":"+jo(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+jo(r.targets[n]);return t}function jo(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function ja(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yx=new te;class Mx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new G_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator!="undefined"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||s&&o<98?this.textureLoader=new Of(this.options.manager):this.textureLoader=new Wf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return wi(s,a,i),qn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())s(u,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[le.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Zs.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Zo[i.type],a=us[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new He(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Zo[i.type],l=us[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=e.cache.get(y);M||(_=new l(a,p*f,i.count*f/u),M=new Ch(_,f/u),e.cache.add(y,M)),m=new tr(M,c,d%f/u,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new He(_,c,g);if(i.sparse!==void 0){const p=Zo.SCALAR,y=us[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,C=new y(o[1],M,i.sparse.count*p),T=new l(o[2],x,i.sparse.count*c);a!==null&&(m=new He(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,I=C.length;A<I;A++){const w=C[A];if(m.setX(w,T[A*c]),c>=2&&m.setY(w,T[A*c+1]),c>=3&&m.setZ(w,T[A*c+2]),c>=4&&m.setW(w,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Hl[d.magFilter]||pn,u.minFilter=Hl[d.minFilter]||Kn,u.wrapS=Gl[d.wrapS]||un,u.wrapT=Gl[d.wrapT]||un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==pn,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(_){const m=new Ve(_);m.needsUpdate=!0,d(m)}),e.load(Zs.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),qn(h,o),h.userData.mimeType=o.mimeType||vx(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[le.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[le.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[le.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new so,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new er,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return rt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},c=s.extensions||{},l=[];if(c[le.KHR_MATERIALS_UNLIT]){const h=i[le.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,e))}else{const h=s.pbrMetallicRoughness||{};if(a.color=new Xt(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],an),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",h.baseColorTexture,Me)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=De);const u=s.alphaMode||Ko.OPAQUE;if(u===Ko.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ko.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ae&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ut(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==ae&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ae){const h=s.emissiveFactor;a.emissive=new Xt().setRGB(h[0],h[1],h[2],an)}return s.emissiveTexture!==void 0&&o!==ae&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Me)),Promise.all(l).then(function(){const h=new o(a);return s.name&&(h.name=s.name),qn(h,s),e.associations.set(h,{materials:t}),s.extensions&&wi(i,h,s),h})}createUniqueName(t){const e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[le.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Wl(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],u=xx(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[le.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Wl(new Ne,l,e),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?mx(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],m=o[f];let p;const y=l[f];if(m.mode===xn.TRIANGLES||m.mode===xn.TRIANGLE_STRIP||m.mode===xn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Bd(_,y):new N(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===xn.TRIANGLE_STRIP?p.geometry=kl(p.geometry,gh):m.mode===xn.TRIANGLE_FAN&&(p.geometry=kl(p.geometry,ka));else if(m.mode===xn.LINES)p=new Wd(_,y);else if(m.mode===xn.LINE_STRIP)p=new vs(_,y);else if(m.mode===xn.LINE_LOOP)p=new Xd(_,y);else if(m.mode===xn.POINTS)p=new lc(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&_x(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),qn(p,s),m.extensions&&wi(i,p,m),e.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return s.extensions&&wi(i,h[0],s),h[0];const d=new pe;s.extensions&&wi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new sn(Ee.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new mc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),qn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new te;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new ac(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let y=0,M=d.length;y<M;y++){const x=d[y],C=f[y],T=g[y],A=_[y],I=m[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=n._createAnimationTracks(x,C,T,A,I);if(w)for(let v=0;v<w.length;v++)p.push(w[v])}return new qa(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yx)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ih:l.length>1?u=new pe:l.length===1?u=l[0]:u=new Ie,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),qn(u,s),s.extensions&&wi(n,u,s),s.matrix!==void 0){const h=new te;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new pe;n.name&&(s.name=i.createUniqueName(n.name)),qn(s,n),n.extensions&&wi(e,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof Rn||d instanceof Ve)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,c=[];ai[s.path]===ai.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ai[s.path]){case ai.weights:l=ys;break;case ai.rotation:l=Ms;break;case ai.position:case ai.scale:l=Ss;break;default:switch(n.itemSize){case 1:l=ys;break;case 2:case 3:default:l=Ss;break}break}const u=i.interpolation!==void 0?px[i.interpolation]:$s,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+ai[s.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=ja(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ms?fx:Qh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sx(r,t,e){const n=t.attributes,i=new ti;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const u=ja(us[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new U,c=new U;for(let l=0,u=s.length;l<u;l++){const h=s[l];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=ja(us[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Wl(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=Ka[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return fe.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),qn(r,t),Sx(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?gx(r,t.targets,e):r})}const wx={player:"./models/player.glb",police:"./models/police.glb",civilian:"./models/civilian.glb",rival:"./models/rival.glb"},bx=new H_,$o=new Map,Xl=new Map;async function Tx(r){var e,n;const t=wx[r];if(!t)return null;try{let i=$o.get(t);if(i===void 0){const l=await fetch(t,{method:"HEAD"}),u=(e=l.headers.get("content-type"))!=null?e:"";i=l.ok&&!u.includes("text/html")&&Number((n=l.headers.get("content-length"))!=null?n:"1")>0,$o.set(t,i)}if(!i)return null;let s=Xl.get(t);s||(s=await bx.loadAsync(t),Xl.set(t,s));const o=s.scene.clone(!0);o.traverse(l=>{if(l.isMesh){const u=l;u.castShadow=!0,u.receiveShadow=!0}});const a=new sp(o),c={};for(const l of s.animations)c[l.name.toLowerCase()]=a.clipAction(l);return{scene:o,mixer:a,actions:c}}catch{return $o.set(t,!1),null}}const Yl=[{shirt:"#5b6f86",accent:"#3f5166",pants:"#7e785c",skin:"#c88f5d",hair:"#161210",hat:null,outfit:"shirt",footwear:"sneaker",plaidColor:"#485a6f"},{shirt:"#f8fafc",accent:"#0f766e",pants:"#1e293b",skin:"#bc804d",hair:"#141110",hat:"#e2e8f0",outfit:"panjabi",footwear:"sandal"},{shirt:"#16a34a",accent:"#15803d",pants:"#1d4ed8",skin:"#b97c48",hair:"#111010",hat:null,outfit:"lungi",plaidColor:"#0f4c5c",footwear:"sandal"},{shirt:"#d97706",accent:"#92400e",pants:"#475569",skin:"#d49a6a",hair:"#201812",hat:"#1e293b",outfit:"shirt",footwear:"sneaker"},{shirt:"#2563eb",accent:"#1d4ed8",pants:"#334155",skin:"#c98e5b",hair:"#181412",hat:"#eab308",outfit:"polo",footwear:"sneaker"},{shirt:"#e2e8f0",accent:"#334155",pants:"#374151",skin:"#c18653",hair:"#161311",hat:null,outfit:"lungi",plaidColor:"#7c2d12",footwear:"sandal"},{shirt:"#0d9488",accent:"#115e59",pants:"#1f2937",skin:"#d29969",hair:"#1f1916",hat:null,outfit:"panjabi",footwear:"sandal"},{shirt:"#4f46e5",accent:"#3730a3",pants:"#3a4250",skin:"#b87b47",hair:"#12100e",hat:null,outfit:"shirt",footwear:"sneaker",plaidColor:"#3730a3"}],ql=new Map,Zl=new Map,Kl=new Map,jl=new Map;let Jo=null;function Ex(){if(Jo)return Jo;const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=4)t.fillStyle=n%8===0?"#909090":"#707070",t.fillRect(0,n,128,2);for(let n=0;n<128;n+=4)t.fillStyle=n%8===0?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.12)",t.fillRect(n,0,2,128);t.strokeStyle="rgba(0,0,0,0.14)",t.lineWidth=3;for(let n=-32;n<160;n+=34)t.beginPath(),t.moveTo(n,0),t.quadraticCurveTo(n+18,64,n-6,128),t.stroke();const e=new cn(r);return e.wrapS=un,e.wrapT=un,e.repeat.set(2,2),Jo=e,e}function Ax(r){const t=jl.get(r);if(t)return t;const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n.fillStyle=r,n.fillRect(0,0,128,128);for(let s=0;s<320;s++)n.fillStyle=s%2===0?"rgba(255,232,208,0.05)":"rgba(70,34,14,0.055)",n.fillRect(s*37%128,s*53%128,4,4);const i=new cn(e);return i.colorSpace=Me,jl.set(r,i),i}function Vr(r,t,e,n,i,s){r.beginPath(),r.moveTo(t+s,e),r.lineTo(t+n-s,e),r.quadraticCurveTo(t+n,e,t+n,e+s),r.lineTo(t+n,e+i-s),r.quadraticCurveTo(t+n,e+i,t+n-s,e+i),r.lineTo(t+s,e+i),r.quadraticCurveTo(t,e+i,t,e+i-s),r.lineTo(t,e+s),r.quadraticCurveTo(t,e,t+s,e),r.closePath()}function Rx(r,t,e,n){const i=`v2_${r}_${t}_${e}_${n}`,s=ql.get(i);if(s)return s;const o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d");a.fillStyle=r,a.fillRect(0,0,512,512);for(let h=0;h<620;h++)a.fillStyle=h%2===0?"rgba(255,232,208,0.045)":"rgba(62,30,14,0.045)",a.fillRect(h*71%512,h*97%512,4,4);const c=a.createRadialGradient(256,250,26,256,258,178);c.addColorStop(0,"rgba(255, 232, 206, 0.22)"),c.addColorStop(.65,"rgba(182, 114, 70, 0.08)"),c.addColorStop(1,"rgba(64, 30, 14, 0.28)"),a.fillStyle=c,a.fillRect(0,0,512,512),a.fillStyle=t,a.fillRect(0,0,512,152),a.beginPath(),a.moveTo(0,140),a.lineTo(132,148),a.quadraticCurveTo(176,156,198,196),a.quadraticCurveTo(256,156,314,196),a.quadraticCurveTo(336,156,380,148),a.lineTo(512,140),a.lineTo(512,0),a.lineTo(0,0),a.closePath(),a.fill(),a.beginPath(),a.moveTo(0,130),a.lineTo(108,148),a.quadraticCurveTo(118,260,96,344),a.lineTo(0,368),a.closePath(),a.fill(),a.beginPath(),a.moveTo(512,130),a.lineTo(404,148),a.quadraticCurveTo(394,260,416,344),a.lineTo(512,368),a.closePath(),a.fill(),a.fillStyle=t,a.globalAlpha=.85,a.fillRect(156,224,12,74),a.fillRect(344,224,12,74),a.globalAlpha=1;for(const h of[206,306]){const d=a.createRadialGradient(h,286,6,h,286,32);d.addColorStop(0,"rgba(182, 78, 56, 0.16)"),d.addColorStop(1,"rgba(182, 78, 56, 0)"),a.fillStyle=d,a.beginPath(),a.arc(h,286,32,0,Math.PI*2),a.fill()}if(!n&&e!=="none"){if(e==="beard"||e==="stubble"){const h=e==="beard"?.42:.22,d=a.createRadialGradient(256,354,18,256,352,76);d.addColorStop(0,`rgba(24, 18, 15, ${h})`),d.addColorStop(.75,`rgba(24, 18, 15, ${h*.58})`),d.addColorStop(1,"rgba(24, 18, 15, 0)"),a.fillStyle=d,a.beginPath(),a.ellipse(256,356,68,58,0,0,Math.PI*2),a.fill(),a.fillStyle=`rgba(20, 15, 12, ${e==="beard"?.45:.24})`;const f=e==="beard"?320:180;for(let g=0;g<f;g++){const _=202+g*29%108,m=322+g*23%72,p=(_-256)/58,y=(m-356)/48;p*p+y*y<=1.05&&a.fillRect(_,m,2.2,2.6)}e==="beard"&&(a.fillStyle="rgba(22, 16, 14, 0.58)",a.beginPath(),a.ellipse(256,326,20,7,0,0,Math.PI*2),a.fill())}else if(e==="mustache"){a.fillStyle="#181310",a.beginPath(),a.moveTo(234,330),a.quadraticCurveTo(246,317,256,321),a.quadraticCurveTo(266,317,278,330),a.quadraticCurveTo(267,335,256,331),a.quadraticCurveTo(245,335,234,330),a.closePath(),a.fill();const h=a.createRadialGradient(256,362,10,256,362,52);h.addColorStop(0,"rgba(24, 18, 15, 0.16)"),h.addColorStop(1,"rgba(24, 18, 15, 0)"),a.fillStyle=h,a.beginPath(),a.ellipse(256,362,52,34,0,0,Math.PI*2),a.fill()}}for(const h of[230,282]){const d=a.createRadialGradient(h,248,6,h,248,28);d.addColorStop(0,"rgba(72, 38, 20, 0.24)"),d.addColorStop(1,"rgba(72, 38, 20, 0)"),a.fillStyle=d,a.beginPath(),a.arc(h,248,28,0,Math.PI*2),a.fill()}a.strokeStyle=t,a.lineWidth=8,a.lineCap="round",a.beginPath(),a.moveTo(212,226),a.quadraticCurveTo(228,215,244,224),a.moveTo(268,224),a.quadraticCurveTo(284,215,300,226),a.stroke();const l=h=>{a.strokeStyle="rgba(58, 28, 14, 0.5)",a.lineWidth=3,a.beginPath(),a.moveTo(h-15,240),a.quadraticCurveTo(h,230,h+15,240),a.stroke(),a.fillStyle="#f8fafc",a.beginPath(),a.ellipse(h,250,12.5,11.5,0,0,Math.PI*2),a.fill(),a.fillStyle="#331e11",a.beginPath(),a.ellipse(h,250,5.8,10.5,0,0,Math.PI*2),a.fill(),a.fillStyle="#09090b",a.beginPath(),a.ellipse(h,250,2.9,5.4,0,0,Math.PI*2),a.fill(),a.fillStyle="#ffffff",a.beginPath(),a.ellipse(h+2.2,250-3.6,1.8,2.8,0,0,Math.PI*2),a.fill(),a.strokeStyle="#18110d",a.lineWidth=3.2,a.beginPath(),a.ellipse(h,250,12.8,11.8,0,Math.PI*1.06,Math.PI*1.94),a.stroke(),a.lineWidth=1.6,a.beginPath(),a.ellipse(h,250,12.5,11.5,0,Math.PI*.12,Math.PI*.88),a.stroke()};if(l(230),l(282),a.fillStyle="rgba(255, 236, 214, 0.22)",a.fillRect(253,250,6,46),a.strokeStyle="rgba(72, 36, 16, 0.36)",a.lineWidth=3,a.beginPath(),a.moveTo(246,304),a.quadraticCurveTo(256,314,266,304),a.stroke(),a.fillStyle="rgba(54, 24, 12, 0.56)",a.beginPath(),a.ellipse(249,305,3.6,4.4,0,0,Math.PI*2),a.ellipse(263,305,3.6,4.4,0,0,Math.PI*2),a.fill(),n){a.fillStyle="#7f1d1d",a.beginPath(),a.moveTo(154,296),a.quadraticCurveTo(256,316,358,296),a.lineTo(358,456),a.lineTo(154,456),a.closePath(),a.fill(),a.strokeStyle="rgba(248, 250, 252, 0.28)",a.lineWidth=3;for(let h=188;h<=324;h+=34)a.beginPath(),a.moveTo(h,322),a.lineTo(h+17,348),a.lineTo(h,374),a.lineTo(h-17,348),a.closePath(),a.stroke();a.strokeStyle="rgba(20, 6, 6, 0.42)",a.lineWidth=5,a.beginPath(),a.moveTo(174,336),a.quadraticCurveTo(256,358,338,336),a.moveTo(182,376),a.quadraticCurveTo(256,398,330,376),a.stroke()}else a.fillStyle="rgba(148, 72, 62, 0.62)",a.beginPath(),a.ellipse(256,345,22,10.5,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(68, 28, 22, 0.72)",a.lineWidth=3,a.beginPath(),a.moveTo(234,344),a.quadraticCurveTo(256,351,278,344),a.stroke(),a.fillStyle="rgba(255, 220, 208, 0.22)",a.beginPath(),a.ellipse(256,350,11,3.6,0,0,Math.PI*2),a.fill();const u=new cn(o);return u.colorSpace=Me,ql.set(i,u),u}function Cx(r,t,e,n="shirt",i){const s=`v2_${t}_${r}_${e}_${n}_${i!=null?i:"none"}`,o=Zl.get(s);if(o)return o;const a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");if(c.fillStyle=r,c.fillRect(0,0,512,512),i&&t==="civilian"&&n==="shirt"){c.strokeStyle=i,c.lineWidth=4;for(let h=0;h<512;h+=28)c.beginPath(),c.moveTo(h,0),c.lineTo(h,512),c.stroke();for(let h=0;h<512;h+=28)c.beginPath(),c.moveTo(0,h),c.lineTo(512,h),c.stroke();c.strokeStyle="rgba(255,255,255,0.12)",c.lineWidth=2;for(let h=14;h<512;h+=28)c.beginPath(),c.moveTo(h,0),c.lineTo(h,512),c.moveTo(0,h),c.lineTo(512,h),c.stroke()}else{c.fillStyle="rgba(255,255,255,0.035)";for(let h=0;h<512;h+=6)c.fillRect(0,h,512,1.5);c.fillStyle="rgba(0,0,0,0.04)";for(let h=0;h<512;h+=8)c.fillRect(h,0,1.5,512)}const l=c.createLinearGradient(0,0,0,512);l.addColorStop(0,"rgba(0,0,0,0.18)"),l.addColorStop(.26,"rgba(255,255,255,0.08)"),l.addColorStop(.75,"rgba(0,0,0,0.05)"),l.addColorStop(1,"rgba(0,0,0,0.24)"),c.fillStyle=l,c.fillRect(0,0,512,512),c.strokeStyle="rgba(0,0,0,0.12)",c.lineWidth=4;for(const h of[336,376,418])c.beginPath(),c.moveTo(64,h),c.quadraticCurveTo(256,h+12,448,h-4),c.stroke();if(t==="player"){c.strokeStyle="rgba(24, 14, 10, 0.55)",c.lineWidth=4,c.beginPath(),c.moveTo(0,138),c.lineTo(120,138),c.moveTo(392,138),c.lineTo(512,138),c.stroke();for(let h=0;h<420;h++)c.fillStyle=h%2===0?"rgba(255,230,200,0.04)":"rgba(18,10,6,0.08)",c.fillRect(h*59%512,h*83%512,6,4);c.fillStyle="#5a5238",c.fillRect(216,0,80,512),c.fillStyle="#c88f5d",c.beginPath(),c.moveTo(234,0),c.lineTo(278,0),c.lineTo(256,86),c.closePath(),c.fill(),c.fillStyle="#47402b",c.fillRect(249,80,14,432),c.fillStyle="#b9ad84";for(let h=112;h<460;h+=56)c.beginPath(),c.arc(256,h,4.2,0,Math.PI*2),c.fill();c.fillStyle="#332219",c.fillRect(202,0,16,512),c.fillRect(294,0,16,512),c.strokeStyle="#9ca3af",c.lineWidth=3.2,c.beginPath(),c.moveTo(216,0),c.lineTo(216,512),c.moveTo(296,0),c.lineTo(296,512),c.stroke(),c.strokeStyle="rgba(20, 12, 8, 0.55)",c.lineWidth=3,c.strokeRect(148,178,44,64),c.strokeRect(320,178,44,64),c.fillStyle="#3a281d",c.fillRect(148,178,44,16),c.fillRect(320,178,44,16)}else if(t==="police"){c.fillStyle="#253954",c.fillRect(246,0,20,118),c.fillStyle="#e2e8f0";for(const h of[28,62,94])c.beginPath(),c.arc(256,h,4.2,0,Math.PI*2),c.fill();c.fillStyle="#1b232e",Vr(c,164,96,184,344,16),c.fill(),c.strokeStyle="#2c3849",c.lineWidth=5,c.stroke(),c.fillStyle="#131a24",c.fillRect(184,0,32,118),c.fillRect(296,0,32,118),c.fillStyle="#283445";for(let h=196;h<=340;h+=32)c.fillRect(174,h,164,14);c.fillStyle="#090f18",c.fillRect(178,134,68,28),c.strokeStyle="#64748b",c.lineWidth=2,c.strokeRect(178,134,68,28),c.fillStyle="#f8fafc",c.font="bold 14px sans-serif",c.textAlign="center",c.fillText("POLICE",212,153),c.fillStyle="#facc15",c.beginPath(),c.moveTo(294,122),c.lineTo(316,130),c.lineTo(312,156),c.lineTo(294,172),c.lineTo(276,156),c.lineTo(272,130),c.closePath(),c.fill(),c.strokeStyle="#92400e",c.lineWidth=2.5,c.stroke(),c.fillStyle="#101620",Vr(c,174,290,48,86,8),c.fill(),Vr(c,232,290,48,86,8),c.fill(),Vr(c,290,290,48,86,8),c.fill(),c.strokeStyle="#334155",c.lineWidth=2,c.strokeRect(178,304,40,24),c.strokeRect(236,304,40,24),c.strokeRect(294,304,40,24),c.fillStyle="#1b232e",c.fillRect(0,102,92,336),c.fillRect(420,102,92,336),c.fillStyle="#283445";for(let h=160;h<=380;h+=36)c.fillRect(0,h,86,14),c.fillRect(426,h,86,14)}else if(t==="rival")c.fillStyle="#1e2024",c.fillRect(218,0,76,512),c.fillStyle="#c0824f",c.beginPath(),c.moveTo(234,0),c.lineTo(278,0),c.lineTo(256,72),c.closePath(),c.fill(),c.strokeStyle="#cbd5e1",c.lineWidth=4,c.beginPath(),c.moveTo(218,0),c.lineTo(218,512),c.moveTo(294,0),c.lineTo(294,512),c.stroke(),c.fillStyle=e,c.fillRect(0,140,130,36),c.fillRect(382,140,130,36),c.strokeStyle="rgba(0,0,0,0.45)",c.lineWidth=4,c.strokeRect(156,290,40,62),c.strokeRect(316,290,40,62);else if(n==="panjabi"){c.fillStyle=e,c.fillRect(238,0,36,210),c.strokeStyle="#facc15",c.lineWidth=3,c.strokeRect(242,6,28,198),c.fillStyle="#f8fafc";for(const h of[44,84,124,164])c.beginPath(),c.arc(256,h,4.5,0,Math.PI*2),c.fill()}else if(n==="polo"){c.fillStyle=e,c.fillRect(240,0,32,146),c.fillStyle="rgba(255,255,255,0.22)",c.fillRect(140,178,232,22),c.fillStyle="#f8fafc";for(const h of[48,92])c.beginPath(),c.arc(256,h,4.5,0,Math.PI*2),c.fill()}else{c.fillStyle=e,c.fillRect(244,0,24,512),c.fillStyle="rgba(0,0,0,0.16)",c.fillRect(288,152,54,62),c.strokeStyle="rgba(255,255,255,0.26)",c.lineWidth=2.5,c.strokeRect(288,152,54,62),c.fillStyle="#c88f5d",c.beginPath(),c.moveTo(234,0),c.lineTo(278,0),c.lineTo(256,54),c.closePath(),c.fill(),c.fillStyle="#f1f5f9";for(let h=78;h<460;h+=58)c.beginPath(),c.arc(256,h,4,0,Math.PI*2),c.fill();c.strokeStyle="rgba(0,0,0,0.2)",c.lineWidth=3,c.beginPath(),c.moveTo(0,118),c.lineTo(96,118),c.moveTo(416,118),c.lineTo(512,118),c.stroke()}const u=new cn(a);return u.colorSpace=Me,Zl.set(s,u),u}function Px(r,t){const e=`${r}_${t!=null?t:"plain"}`,n=Kl.get(e);if(n)return n;const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");if(s.fillStyle=r,s.fillRect(0,0,256,256),t){s.fillStyle=t;for(let a=0;a<256;a+=32)s.fillRect(0,a,256,12);for(let a=0;a<256;a+=32)s.fillStyle="rgba(15, 23, 42, 0.36)",s.fillRect(a,0,10,256);s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=2;for(let a=16;a<256;a+=32)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.moveTo(a,0),s.lineTo(a,256),s.stroke()}else{s.fillStyle="rgba(255,255,255,0.035)";for(let a=0;a<256;a+=4)s.fillRect(a,0,1.5,256);s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(62,0,6,256),s.fillRect(190,0,6,256)}const o=new cn(i);return o.colorSpace=Me,o.wrapS=un,o.wrapT=un,Kl.set(e,o),o}function Ix(){const r=[new ut(.01,-.02),new ut(.19,.02),new ut(.195,.16),new ut(.225,.34),new ut(.255,.46),new ut(.275,.56),new ut(.19,.63),new ut(.095,.665),new ut(.01,.68)],t=new Li(r,18);return t.scale(1.1,1,.72),t.computeVertexNormals(),t}function co(r,t,e,n){const i=[new ut(.01,-n),new ut(e,-n+.035),new ut(e*1.04,-n*.72),new ut(t,-n*.42),new ut(r,-.03),new ut(.01,.01)],s=new Li(i,14);return s.computeVertexNormals(),s}function Lx(){const r=[new ut(.21,.02),new ut(.225,-.14),new ut(.235,-.34),new ut(.245,-.58),new ut(.25,-.68)],t=new Li(r,18);return t.scale(1.06,1,.86),t.computeVertexNormals(),t}function Dx(){const r=[new ut(.2,.08),new ut(.225,-.06),new ut(.24,-.22),new ut(.25,-.36)],t=new Li(r,16);return t.scale(1.08,1,.78),t.computeVertexNormals(),t}const Nx=Ix(),Ux=co(.092,.082,.069,.31),Fx=co(.071,.064,.049,.27),Ox=co(.122,.11,.086,.41),Bx=co(.088,.086,.058,.38),zx=Lx(),kx=Dx();function Vx(r,t,e){const n=new pe,i=new pe,s=new N(new _t(.048,.062,.24),r);s.position.set(0,.032,.08),i.add(s);const o=new N(new nn(.022,.09,6,8),t);o.rotation.x=.26,o.position.set(0,-.04,-.01),i.add(o);const a=new N(new Jt(.013,.013,.08,8),r);a.rotation.x=Math.PI/2,a.position.set(0,.04,.21),i.add(a),n.add(i);const c=new pe,l=new N(new _t(.065,.095,.36),t);l.position.set(0,.035,.14),c.add(l);const u=new N(new Jt(.016,.018,.2,8),r);u.rotation.x=Math.PI/2,u.position.set(0,.048,.38),c.add(u);const h=new N(new _t(.032,.16,.05),r);h.rotation.x=-.18,h.position.set(0,-.06,.15),c.add(h);const d=new N(new Jt(.018,.018,.095,8),t);d.position.set(0,-.04,.27),c.add(d);const f=new N(new nn(.022,.095,6,8),t);f.rotation.x=.28,f.position.set(0,-.04,0),c.add(f);const g=new N(new _t(.04,.035,.075),r);g.position.set(0,.1,.12),c.add(g),n.add(c);const _=new pe,m=new N(new _t(.062,.088,.3),r);m.position.set(0,.03,.1),_.add(m);const p=new N(new Jt(.02,.02,.56,10),r);p.rotation.x=Math.PI/2,p.position.set(0,.055,.44),_.add(p);const y=new N(new Jt(.017,.017,.42,8),r);y.rotation.x=Math.PI/2,y.position.set(0,.02,.37),_.add(y);const M=new N(new Jt(.032,.03,.18,10),e);M.rotation.x=Math.PI/2,M.position.set(0,.015,.34),_.add(M);const x=new N(new _t(.05,.1,.28),e);x.rotation.x=.16,x.position.set(0,0,-.14),_.add(x),n.add(_);const C=new pe,T=new N(new _t(.062,.092,.36),r);T.position.set(0,.038,.12),C.add(T);const A=new N(new Jt(.033,.033,.28,10),t);A.rotation.x=Math.PI/2,A.position.set(0,.044,.42),C.add(A);const I=new N(new Jt(.014,.016,.22,8),r);I.rotation.x=Math.PI/2,I.position.set(0,.044,.63),C.add(I);const w=new N(new _t(.034,.165,.062),r);w.rotation.x=.22,w.position.set(0,-.07,.18),C.add(w);const v=new N(new _t(.046,.1,.24),t);v.position.set(0,.02,-.18),C.add(v);const L=new N(new nn(.022,.095,6,8),t);L.rotation.x=.28,L.position.set(0,-.04,0),C.add(L);const V=new N(new nn(.018,.07,6,8),t);V.position.set(0,-.02,.37),C.add(V);const B=new N(new _t(.038,.042,.11),r);B.position.set(0,.105,.13),C.add(B),n.add(C);const K={fist:i,pistol:i,smg:c,shotgun:_,ar:C,grenade:i},q={fist:.24,pistol:.28,smg:.51,shotgun:.75,ar:.76,grenade:.28},Z=new N(new In(.11,.32,6),new ae({color:"#fef08a",transparent:!0,opacity:.94,depthWrite:!1}));Z.rotation.x=Math.PI/2,Z.position.set(0,.042,.28);const st=new N(new ve(.11,8,8),new ae({color:"#fb923c",transparent:!0,opacity:.72,depthWrite:!1}));st.position.set(0,-.08,0),Z.add(st),Z.visible=!1,n.add(Z);const j=ct=>{var yt;i.visible=ct==="pistol"||ct==="grenade",c.visible=ct==="smg",_.visible=ct==="shotgun",C.visible=ct==="ar",Z.position.z=(yt=q[ct])!=null?yt:.28};return j("pistol"),{gunMesh:n,muzzleFlash:Z,setActiveWeapon:j,models:K}}function $l(r,t=0){const e=new pe,n=new pe;n.position.y=.9,e.add(n);const i=new pe;i.position.y=.04,n.add(i);let s="#473327",o="#5a5238",a="#283952",c="#c88f5c",l="#161210",u=null,h=!1,d="stubble",f="shirt",g,_="boot",m="pistol";if(r==="player")s="#4a3529",o="#5a5238",a="#293c56",c="#cc915e",l="#14100e",d="beard",_="boot",m="pistol";else if(r==="police")s="#3a5577",o="#1b232e",a="#162235",c="#be824f",l="#12100f",u="#162336",d=t%2===0?"mustache":"stubble",_="boot",m=t%3===0?"smg":"pistol";else if(r==="rival")s=t%2===0?"#7c1f24":"#262930",o=t%2===0?"#1f2937":"#991b1b",a="#20242c",c="#c0824f",l="#141110",h=t%2===1,d=h?"none":"stubble",_="boot",m=t%3===0?"shotgun":t%3===1?"ar":"smg";else{const P=Yl[t%Yl.length];s=P.shirt,o=P.accent,a=P.pants,c=P.skin,l=P.hair,u=P.hat,f=P.outfit,g=P.plaidColor,_=P.footwear,d=t%3===0?"stubble":t%3===1?"none":"mustache"}const p=Ex(),y=new rt({map:Cx(s,r,o,f,g),bumpMap:p,bumpScale:.016,roughness:r==="player"?.56:.78,metalness:r==="player"?.12:.04}),M=new rt({color:s,bumpMap:p,bumpScale:.012,roughness:r==="player"?.58:.8,metalness:r==="player"?.1:.03}),x=new rt({map:Px(a,f==="lungi"?g:void 0),bumpMap:p,bumpScale:.015,roughness:.84,metalness:.03}),C=new rt({map:Ax(c),roughness:.62,metalness:.02}),T=new rt({map:Rx(c,l,d,h),roughness:.56,metalness:.02}),A=new rt({color:l,roughness:.74}),I=new rt({color:r==="player"?"#3b281e":_==="sneaker"?"#3c4149":_==="sandal"?"#6b4226":"#14171e",roughness:_==="boot"?.44:.68,metalness:_==="boot"?.16:.04}),w=new rt({color:_==="sneaker"?"#cbd5e1":"#262930",roughness:.82}),v=new N(Nx,y);if(v.rotation.y=Math.PI,v.castShadow=!0,v.receiveShadow=!0,i.add(v),r==="police"||r==="player"||f!=="polo"){const P=new N(new Yn(.11,.028,8,16),r==="player"?new rt({color:"#1a1a1c",roughness:.55}):M);P.rotation.x=Math.PI*.48,P.position.set(0,.655,0),i.add(P)}const L=new N(new ve(.205,16,12),x);if(L.scale.set(1.06,.74,.78),L.position.y=-.04,L.castShadow=!0,n.add(L),r==="civilian"&&f==="panjabi"){const P=new N(kx,y);P.position.y=-.02,P.castShadow=!0,n.add(P)}else if(r==="civilian"&&f==="lungi"){const P=new N(zx,x);P.position.y=-.01,P.castShadow=!0,n.add(P)}const V=new N(new Yn(.2,.03,8,18),new rt({color:"#111827",roughness:.42}));V.rotation.x=Math.PI/2,V.scale.set(1.08,.8,1),V.position.y=.035,n.add(V);const B=new N(new _t(.068,.042,.024),new rt({color:"#facc15",metalness:.82,roughness:.25}));if(B.position.set(0,.035,.172),n.add(B),r==="player"){const P=new N(new Yn(.088,.009,8,18),new rt({color:"#eab308",metalness:.92,roughness:.18}));P.rotation.x=.48,P.position.set(0,.59,.105),i.add(P);const it=new N(new nn(.042,.13,6,10),new rt({color:"#111827",roughness:.45}));it.position.set(.235,-.09,.03),n.add(it)}else if(r==="police"){const P=new rt({color:"#0f1621",roughness:.52}),it=new N(new nn(.042,.14,6,10),P);it.position.set(.235,-.08,.02),n.add(it);for(const[Dt,Mt]of[[-.22,.04],[-.14,-.14],[.14,-.14]]){const St=new N(new nn(.03,.06,5,8),P);St.position.set(Dt,.02,Mt),n.add(St)}for(const Dt of[-.09,0,.09]){const Mt=new N(new _t(.068,.105,.042),P);Mt.position.set(Dt,.25,.2),i.add(Mt)}const Pt=new rt({color:"#122138",roughness:.5});for(const Dt of[-1,1]){const Mt=new N(new nn(.028,.08,5,8),Pt);Mt.rotation.z=Math.PI/2-Dt*.22,Mt.position.set(Dt*.215,.625,0),i.add(Mt)}const $=new N(new Jt(.008,.012,.15,6),new rt({color:"#0b1120",roughness:.4}));$.position.set(-.15,.66,.09),i.add($);const xt=new N(new Jt(.032,.026,.018,6),new rt({color:"#facc15",metalness:.85,roughness:.2}));xt.rotation.x=Math.PI/2,xt.position.set(.11,.45,.195),i.add(xt)}else if(r==="rival"){const P=new N(new Yn(.125,.044,8,16),new rt({color:h?"#7f1d1d":"#b91c1c",roughness:.78}));P.rotation.x=Math.PI/2,P.position.y=.625,i.add(P)}const K=new N(new Jt(.07,.086,.16,12),C);K.position.y=.69,i.add(K);const q=new pe;q.position.y=.875,i.add(q);const Z=new N(new ve(.18,24,20),T);Z.scale.set(.9,1.07,.96),Z.rotation.y=-Math.PI/2,Z.castShadow=!0,q.add(Z);const st=new N(new ve(.115,14,12),h?new rt({color:"#7f1d1d",roughness:.82}):C);st.scale.set(.92,.86,.96),st.position.set(0,-.098,.058),q.add(st);const j=new N(new nn(.022,.135,5,8),C);j.rotation.z=Math.PI/2,j.scale.set(.75,1,.85),j.position.set(0,.048,.156),q.add(j);const ct=new N(new _t(.028,.058,.046),C);ct.rotation.x=-.22,ct.position.set(0,-.002,.172),q.add(ct);const yt=new N(new ve(.024,10,8),C);yt.scale.set(1.02,.78,1.18),yt.position.set(0,-.032,.194),q.add(yt);for(const P of[-1,1]){const it=new N(new ve(.04,10,8),C);it.scale.set(.45,1.08,.72),it.position.set(P*.164,-.006,-.015),q.add(it)}const Tt=new N(new ve(.189,20,14,0,Math.PI*2,0,Math.PI*.56),A);Tt.scale.set(.92,1.05,1),Tt.position.set(0,.024,-.022),q.add(Tt);const Ut=new N(new ve(.145,14,10),A);if(Ut.scale.set(1.02,.92,.78),Ut.position.set(0,-.028,-.088),q.add(Ut),!u){const P=new N(new nn(.046,.145,6,10),A);P.rotation.z=Math.PI*.45,P.rotation.y=.22,P.position.set(.015,.168,.068),q.add(P);const it=new N(new nn(.036,.095,5,8),A);it.rotation.z=Math.PI*.36,it.position.set(-.078,.148,.056),q.add(it)}if(u){const P=new rt({color:u,roughness:.46,metalness:r==="police"?.16:.05});if(r==="police"){const it=new N(new Jt(.224,.184,.098,22),P);it.scale.set(.96,1,1.08),it.position.set(0,.172,-.005),q.add(it);const Pt=new N(new Yn(.184,.02,8,22),new rt({color:"#090b10",roughness:.34}));Pt.rotation.x=Math.PI/2,Pt.scale.set(.96,1.04,1),Pt.position.set(0,.128,0),q.add(Pt);const $=new N(new ve(.174,18,10,0,Math.PI,0,Math.PI*.34),new rt({color:"#070a10",roughness:.2,metalness:.28,side:De}));$.rotation.x=Math.PI*.5,$.scale.set(1.06,1.25,.28),$.position.set(0,.132,.055),q.add($);const xt=new N(new Jt(.033,.026,.018,8),new rt({color:"#facc15",metalness:.88,roughness:.2}));xt.rotation.x=Math.PI/2,xt.position.set(0,.186,.205),q.add(xt)}else{const it=new N(new ve(.195,16,10,0,Math.PI*2,0,Math.PI*.48),P);if(it.scale.set(.95,.92,1.02),it.position.set(0,.055,0),q.add(it),f!=="panjabi"){const Pt=new N(new ve(.16,14,8,0,Math.PI,0,Math.PI*.32),new rt({color:u,roughness:.55,side:De}));Pt.rotation.x=Math.PI*.5,Pt.scale.set(1.04,1.18,.28),Pt.position.set(0,.104,.058),q.add(Pt)}}}const jt=P=>{const it=new pe;it.position.set(P*.292,.555,0);const Pt=new N(new ve(.094,12,10),M);Pt.castShadow=!0,it.add(Pt);const $=new N(Ux,M);$.castShadow=!0,it.add($);const xt=new pe;xt.position.set(0,-.305,0);const Dt=r==="civilian"&&f!=="panjabi",Mt=new N(new ve(.068,10,8),Dt?C:M);xt.add(Mt);const St=new N(Fx,Dt?C:M);St.castShadow=!0,xt.add(St);const Ht=new N(new Yn(.052,.012,6,12),Dt?C:M);Ht.rotation.x=Math.PI/2,Ht.position.y=-.255,xt.add(Ht);const Yt=new N(new ve(.052,10,8),C);return Yt.scale.set(.88,1.15,.78),Yt.position.y=-.29,xt.add(Yt),it.add(xt),i.add(it),{shoulderPivot:it,elbowPivot:xt}},G=jt(-1),Y=jt(1),ft=G.shoulderPivot,dt=Y.shoulderPivot,Nt=new rt({color:"#1f2937",metalness:.82,roughness:.28}),Gt=new rt({color:"#111827",metalness:.25,roughness:.56}),Kt=new rt({color:"#784421",roughness:.62}),ge=Vx(Nt,Gt,Kt),{gunMesh:Wt,muzzleFlash:_e}=ge;Wt.position.set(0,-.29,.03),Wt.rotation.x=Math.PI/2,Y.elbowPivot.add(Wt);const O=P=>{const it=new pe;it.position.set(P*.12,-.04,0);const Pt=new N(Ox,x);Pt.castShadow=!0,it.add(Pt);const $=new pe;$.position.set(0,-.405,0);const xt=new N(new ve(.084,10,8),x);$.add(xt);const Dt=new N(Bx,x);if(Dt.castShadow=!0,$.add(Dt),_==="sandal"){const Mt=new N(new nn(.056,.145,6,10),C);Mt.rotation.x=Math.PI/2,Mt.scale.set(.94,1,.72),Mt.position.set(0,-.395,.075),$.add(Mt);const St=new N(new Yn(.058,.014,6,10,Math.PI),I);St.position.set(0,-.382,.082),$.add(St);const Ht=new N(new Jt(.068,.068,.022,10),w);Ht.scale.set(.88,1,1.98),Ht.position.set(0,-.435,.072),$.add(Ht)}else{const Mt=new N(new nn(.065,.16,6,10),I);Mt.rotation.x=Math.PI/2,Mt.position.set(0,-.39,.082),Mt.castShadow=!0,$.add(Mt);const St=new N(new _t(.098,.055,.075),w);St.position.set(0,-.415,-.025),$.add(St);const Ht=new N(new Jt(.062,.068,.075,10),I);Ht.position.set(0,-.355,.004),$.add(Ht);const Yt=new N(new Jt(.071,.071,.028,10),w);Yt.scale.set(.9,1,2.08),Yt.position.set(0,-.438,.078),$.add(Yt)}return it.add($),n.add(it),{hipPivot:it,kneePivot:$}},he=O(-1),kt=O(1),ie=he.hipPivot,Ot=kt.hipPivot,de=new N(new dc(.54,18),new ae({color:"#000000",transparent:!0,opacity:.34,depthWrite:!1}));de.rotation.x=-Math.PI/2,de.position.y=.04,e.add(de);let mt=null;(r==="rival"||r==="police")&&(mt=new N(new In(.36,.65,4),new ae({color:"#ef4444",transparent:!0,opacity:.92})),mt.rotation.x=Math.PI,mt.position.y=2.65,mt.visible=!1,e.add(mt));let R=null;Tx(r).then(P=>{P&&(R=P,n.visible=!1,e.add(P.scene))});let S=Math.random()*Math.PI*2,X=e.position.x,nt=e.position.z,at=!1,tt=0;const H=(P,it,Pt,$)=>Ee.lerp(P,it,Math.min(1,$*Pt));return{root:e,body:n,head:q,leftArm:ft,rightArm:dt,leftLeg:ie,rightLeg:Ot,gunMesh:Wt,muzzleFlash:_e,blobShadow:de,enemyMarker:mt,updateAnim(P,it,Pt,$,xt,Dt){if(mt&&mt.visible&&(mt.position.y=2.65+Math.sin(it*5.2)*.16,mt.rotation.y=it*2.2),R){R.mixer.update(P);return}const Mt=Dt!=null?Dt:m,St=Mt==="smg"||Mt==="shotgun"||Mt==="ar",Ht=xt&&Mt!=="fist"&&Pt!=="die"&&Pt!=="sit";if(Wt.visible=Ht,Ht&&ge.setActiveWeapon(Mt),Ht&&$>.58&&Mt!=="grenade"){_e.visible=!0;const ht=.72+$*.55+(Mt==="shotgun"?.55:Mt==="ar"?.25:0);_e.scale.set(ht,ht*1.15,ht),_e.rotation.z=it*47}else _e.visible=!1;at||(X=e.position.x,nt=e.position.z,at=!0);const Yt=e.position.x-X,we=e.position.z-nt;X=e.position.x,nt=e.position.z;const z=Math.hypot(Yt,we),Et=P>5e-4&&z<4.5?z/P:tt;if(tt=H(tt,Et,12,P),Pt==="die"){n.rotation.x=H(n.rotation.x,-Math.PI*.48,8.5,P),n.position.y=H(n.position.y,.24,8.5,P),i.rotation.set(H(i.rotation.x,0,8,P),H(i.rotation.y,0,8,P),H(i.rotation.z,0,8,P)),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.3,8,P),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.3,8,P),he.kneePivot.rotation.x=H(he.kneePivot.rotation.x,.25,8,P),kt.kneePivot.rotation.x=H(kt.kneePivot.rotation.x,.15,8,P);return}if(n.rotation.x=H(n.rotation.x,0,12,P),Pt==="sit"){n.position.y=H(n.position.y,.5,14,P),n.rotation.y=H(n.rotation.y,0,10,P),n.rotation.z=H(n.rotation.z,0,10,P),i.rotation.set(H(i.rotation.x,.06,10,P),H(i.rotation.y,0,10,P),H(i.rotation.z,0,10,P)),he.hipPivot.rotation.x=H(he.hipPivot.rotation.x,-1.42,12,P),kt.hipPivot.rotation.x=H(kt.hipPivot.rotation.x,-1.42,12,P),he.kneePivot.rotation.x=H(he.kneePivot.rotation.x,1.38,12,P),kt.kneePivot.rotation.x=H(kt.kneePivot.rotation.x,1.38,12,P),G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,-.82,12,P),H(G.shoulderPivot.rotation.y,.16,12,P),H(G.shoulderPivot.rotation.z,-.1,12,P)),Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-.82,12,P),H(Y.shoulderPivot.rotation.y,-.16,12,P),H(Y.shoulderPivot.rotation.z,.1,12,P)),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.62,12,P),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.62,12,P);return}const J=Pt==="walk"||Pt==="run"||Pt==="panic",et=Ht&&$>.08;if(J){const ht=Pt==="run"||Pt==="panic",At=ht?7.6:3.4,Qt=tt>.35?tt:At,Re=ht?2.15:1.42,Oe=Ee.clamp(Qt*Math.PI/Re,ht?8:4.2,16.5);S+=P*Oe;const Bt=Math.sin(S),qe=Math.cos(S),Ze=ht?.78:.48;he.hipPivot.rotation.x=-Bt*Ze,kt.hipPivot.rotation.x=Bt*Ze;const fi=Math.max(.06,(-qe*.55+.52)*(ht?1.18:.68)),Di=Math.max(.06,(qe*.55+.52)*(ht?1.18:.68));he.kneePivot.rotation.x=H(he.kneePivot.rotation.x,fi,18,P),kt.kneePivot.rotation.x=H(kt.kneePivot.rotation.x,Di,18,P);const Xe=Math.abs(Bt)*(ht?.068:.036)-(ht?.025:.01);if(n.position.y=H(n.position.y,.9+Xe,18,P),n.rotation.y=H(n.rotation.y,-Bt*(ht?.075:.045),14,P),n.rotation.z=H(n.rotation.z,Bt*(ht?.04:.02),14,P),Pt==="panic")i.rotation.set(H(i.rotation.x,.2,12,P),H(i.rotation.y,Bt*.14,14,P),H(i.rotation.z,-Bt*.03,14,P)),G.shoulderPivot.rotation.set(-2.1+Bt*.28,.18,-.22),Y.shoulderPivot.rotation.set(-2.1-Bt*.28,-.18,.22),G.elbowPivot.rotation.x=-1.25,Y.elbowPivot.rotation.x=-1.25,q.rotation.set(H(q.rotation.x,-.1,10,P),Math.sin(it*7.5)*.35,0);else if(Ht)if(St){const Je=et?.06:ht?.14:.05;i.rotation.set(H(i.rotation.x,Je-$*.06,14,P),H(i.rotation.y,-.22+Bt*.03,14,P),H(i.rotation.z,0,12,P));const Bn=et?.34:0;Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-.32-Bn-$*.16,18,P),H(Y.shoulderPivot.rotation.y,-.1,14,P),H(Y.shoulderPivot.rotation.z,.08,14,P)),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-1.24+$*.12,18,P),G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,-.62-Bn*.9-$*.1,18,P),H(G.shoulderPivot.rotation.y,.68,14,P),H(G.shoulderPivot.rotation.z,-.15,14,P)),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.82,18,P),Wt.rotation.x=Math.PI/2-$*.14,q.rotation.set(H(q.rotation.x,-Je*.6,12,P),H(q.rotation.y,.2,12,P),0)}else{const Je=et?.05:ht?.15:.05;i.rotation.set(H(i.rotation.x,Je-$*.04,14,P),H(i.rotation.y,et?-.14:Bt*.08,14,P),H(i.rotation.z,0,12,P)),et?(Y.shoulderPivot.rotation.set(-1.38-$*.16,-.06,.04),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.18+$*.1,20,P),G.shoulderPivot.rotation.set(-1.26-$*.12,.44,-.08),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.35,18,P)):(Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-.58+Bt*.08,15,P),H(Y.shoulderPivot.rotation.y,-.12,14,P),H(Y.shoulderPivot.rotation.z,.12,14,P)),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.96,15,P),G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,Bt*(ht?.62:.34),15,P),H(G.shoulderPivot.rotation.y,.12,12,P),H(G.shoulderPivot.rotation.z,-.12,12,P)),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,ht?-1.42:-.45,15,P)),Wt.rotation.x=Math.PI/2-$*.22,q.rotation.set(H(q.rotation.x,-Je*.65,12,P),H(q.rotation.y,et?.12:0,12,P),0)}else{const Je=ht?.23:.06;i.rotation.set(H(i.rotation.x,Je,12,P),H(i.rotation.y,Bt*(ht?.17:.09),15,P),H(i.rotation.z,-Bt*.03,14,P));const Bn=ht?.86:.45;G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,Bt*Bn,16,P),H(G.shoulderPivot.rotation.y,.12,12,P),H(G.shoulderPivot.rotation.z,-.12,12,P)),Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-Bt*Bn,16,P),H(Y.shoulderPivot.rotation.y,-.12,12,P),H(Y.shoulderPivot.rotation.z,.12,12,P));const Ni=ht?-1.56:-.45,E=ht?.16:.2;G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,Ni+Math.min(0,-Bt)*E,16,P),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,Ni+Math.min(0,Bt)*E,16,P),q.rotation.set(H(q.rotation.x,-Je*.72,12,P),H(q.rotation.y,-Bt*.05,10,P),0)}}else if(Pt==="aim")n.position.y=H(n.position.y,.885,12,P),n.rotation.y=H(n.rotation.y,0,10,P),n.rotation.z=H(n.rotation.z,0,10,P),he.hipPivot.rotation.x=H(he.hipPivot.rotation.x,-.16,12,P),kt.hipPivot.rotation.x=H(kt.hipPivot.rotation.x,.18,12,P),he.kneePivot.rotation.x=H(he.kneePivot.rotation.x,.18,12,P),kt.kneePivot.rotation.x=H(kt.kneePivot.rotation.x,.12,12,P),St&&Ht?(i.rotation.set(H(i.rotation.x,.08-$*.07,14,P),H(i.rotation.y,-.28,12,P),H(i.rotation.z,0,12,P)),Y.shoulderPivot.rotation.set(-.66-$*.16,-.06,.08),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.92+$*.12,18,P),G.shoulderPivot.rotation.set(-.98-$*.1,.72,-.12),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.62,18,P),Wt.rotation.x=Math.PI/2-$*.14,q.rotation.set(.04,.25,.06)):(i.rotation.set(H(i.rotation.x,.04-$*.05,14,P),H(i.rotation.y,-.15,12,P),H(i.rotation.z,0,12,P)),Y.shoulderPivot.rotation.set(-1.42-$*.18,-.06,.05),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.16+$*.12,20,P),G.shoulderPivot.rotation.set(-1.28-$*.14,.45,-.08),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.34,18,P),Wt.rotation.x=Math.PI/2-$*.24,q.rotation.set(0,.14,0));else{const ht=Math.sin(it*2.1);n.position.y=H(n.position.y,.9+ht*.014,10,P),n.rotation.y=H(n.rotation.y,0,8,P),n.rotation.z=H(n.rotation.z,0,8,P),i.rotation.set(H(i.rotation.x,.02+ht*.01,8,P),H(i.rotation.y,0,8,P),H(i.rotation.z,0,8,P)),he.hipPivot.rotation.x=H(he.hipPivot.rotation.x,.02,10,P),kt.hipPivot.rotation.x=H(kt.hipPivot.rotation.x,-.02,10,P),he.kneePivot.rotation.x=H(he.kneePivot.rotation.x,.04,10,P),kt.kneePivot.rotation.x=H(kt.kneePivot.rotation.x,.04,10,P),Ht&&St?(Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-.18-$*.14,10,P),-.08,.1),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-1.16,10,P),G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,-.52,10,P),.62,-.14),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.84,10,P),Wt.rotation.x=Math.PI/2-$*.14):Ht?(Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-.34-$*.16,10,P),-.06,.1),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.78,10,P),G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,.04+ht*.025,10,P),.06,-.08),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.22,10,P),Wt.rotation.x=Math.PI/2-$*.22):(G.shoulderPivot.rotation.set(H(G.shoulderPivot.rotation.x,ht*.035,10,P),.05,-.07),Y.shoulderPivot.rotation.set(H(Y.shoulderPivot.rotation.x,-ht*.035,10,P),-.05,.07),G.elbowPivot.rotation.x=H(G.elbowPivot.rotation.x,-.2,10,P),Y.elbowPivot.rotation.x=H(Y.elbowPivot.rotation.x,-.2,10,P)),q.rotation.set(H(q.rotation.x,0,8,P),Math.sin(it*.8)*.16,0)}}}}function Hx(r,t){const e=ke[r],n=new pe,i=new pe;n.add(i);const s=[],o=[],a=[],c=[],l=new rt({color:"#111827",roughness:.88}),u=new rt({color:"#cbd5e1",metalness:.7,roughness:.3}),h=new rt({color:"#0f172a",metalness:.8,roughness:.15,transparent:!0,opacity:.78}),d=(T,A,I,w,v,L)=>{const V=new pe;V.position.set(T,A,I);const B=new N(new Jt(w,w,v,12),l);B.rotation.z=Math.PI/2;const K=new N(new Jt(w*.56,w*.56,v+.03,8),u);K.rotation.z=Math.PI/2,B.add(K),V.add(B),n.add(V),s.push(B),L&&o.push(V)},f=(T,A,I)=>{const w=new N(new _t(.32,.18,.08),new ae({color:"#fef9c3"}));w.position.set(T,A,I),i.add(w);const v=new N(new In(1.7,9.5,10,1,!0),new ae({color:"#fef08a",transparent:!0,opacity:.14,side:De,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(T,A-.12,I+4.9),i.add(v),a.push(v)};let g,_;if(r==="cng"){const T=new rt({color:t!=null?t:"#15803d",roughness:.48}),A=new rt({color:"#eab308",roughness:.5});c.push(T);const I=new N(new _t(1.7,.65,3),T);I.position.set(0,.65,0),I.castShadow=!0,i.add(I);const w=new N(new _t(1.05,.85,.9),T);w.position.set(0,.82,1.25),i.add(w);const v=new N(new _t(1.25,.65,.08),h);v.position.set(0,1.38,1.05),v.rotation.x=-.18,i.add(v);const L=new N(new _t(1.62,.28,2.3),A);L.position.set(0,1.72,-.15),i.add(L);for(const V of[-.72,.72]){const B=new N(new _t(.08,.85,.08),A);B.position.set(V,1.32,.95),i.add(B);const K=new N(new _t(.08,.85,.08),A);K.position.set(V,1.32,-1.2),i.add(K)}d(0,.32,1.25,.32,.22,!0),d(-.85,.32,-.95,.32,.24,!1),d(.85,.32,-.95,.32,.24,!1),f(0,.75,1.72)}else if(r==="bike"){const T=new rt({color:t!=null?t:"#ef4444",metalness:.6,roughness:.3});c.push(T);const A=new N(new _t(.36,.52,1.6),T);A.position.set(0,.68,0),i.add(A);const I=new N(new _t(.46,.42,.58),T);I.position.set(0,.95,.58),I.rotation.x=.28,i.add(I);const w=new N(new _t(.32,.14,.8),new rt({color:"#111827"}));w.position.set(0,.92,-.25),i.add(w);const v=new N(new Jt(.03,.03,.78,6),u);v.rotation.z=Math.PI/2,v.position.set(0,1.15,.48),i.add(v);const L=new N(new Jt(.06,.07,.95,6),u);L.rotation.x=Math.PI*.44,L.position.set(.24,.52,-.68),i.add(L),d(0,.34,.78,.34,.16,!0),d(0,.34,-.78,.34,.18,!1),f(0,.94,.88)}else if(r==="police"){const T=new rt({color:"#0f2557",roughness:.45,metalness:.35}),A=new rt({color:"#f8fafc",roughness:.45});c.push(T);const I=new N(new _t(2.15,.85,4.7),T);I.position.set(0,.86,0),I.castShadow=!0,i.add(I);const w=new N(new _t(2.02,.88,2),A);w.position.set(0,1.68,.35),i.add(w);const v=new N(new _t(1.88,.65,.08),h);v.position.set(0,1.72,1.38),v.rotation.x=-.18,i.add(v);const L=new rt({color:"#cbd5e1",metalness:.6});for(const B of[-.88,.88]){const K=new N(new _t(.1,.1,1.65),L);K.position.set(B,1.62,-1.45),i.add(K)}const V=new N(new _t(1.35,.12,.34),l);V.position.set(0,2.18,.42),i.add(V),g=new N(new _t(.55,.18,.3),new ae({color:"#ef4444"})),g.position.set(-.36,2.26,.42),i.add(g),_=new N(new _t(.55,.18,.3),new ae({color:"#3b82f6"})),_.position.set(.36,2.26,.42),i.add(_),d(-1.05,.42,1.48,.42,.3,!0),d(1.05,.42,1.48,.42,.3,!0),d(-1.05,.42,-1.48,.42,.3,!1),d(1.05,.42,-1.48,.42,.3,!1),f(-.72,.92,2.38),f(.72,.92,2.38)}else if(r==="bus"){const T=new rt({color:t!=null?t:"#0284c7",roughness:.5}),A=new rt({color:"#facc15",roughness:.45});c.push(T);const I=new N(new _t(2.75,2.55,9.4),T);I.position.set(0,1.85,0),I.castShadow=!0,i.add(I);const w=new N(new _t(2.8,.42,9.46),A);w.position.set(0,1.25,0),i.add(w);const v=new N(new _t(2.55,1.1,.1),h);v.position.set(0,2.25,4.72),i.add(v);const L=new N(new _t(2.82,.9,8.2),h);L.position.set(0,2.25,-.1),i.add(L);const V=new N(new _t(2.2,.35,6.2),new rt({color:"#334155",roughness:.8}));V.position.set(0,3.25,-.4),i.add(V),d(-1.35,.54,3,.54,.38,!0),d(1.35,.54,3,.54,.38,!0),d(-1.35,.54,-2.9,.54,.38,!1),d(1.35,.54,-2.9,.54,.38,!1),f(-.92,.95,4.74),f(.92,.95,4.74)}else if(r==="sports"){const T=new rt({color:t!=null?t:"#ef4444",metalness:.65,roughness:.22});c.push(T);const A=new N(new _t(2.08,.58,4.45),T);A.position.set(0,.62,0),A.castShadow=!0,i.add(A);const I=new N(new _t(1.74,.55,2.05),h);I.position.set(0,1.15,-.12),i.add(I);const w=new N(new _t(1.7,.1,1.4),T);w.position.set(0,1.44,-.15),i.add(w);const v=new N(new _t(1.98,.08,.38),l);v.position.set(0,1.2,-2.06),i.add(v);for(const L of[-.68,.68]){const V=new N(new _t(.08,.35,.18),l);V.position.set(L,1,-2.06),i.add(V)}d(-1.02,.36,1.38,.36,.28,!0),d(1.02,.36,1.38,.36,.28,!0),d(-1.02,.36,-1.38,.36,.3,!1),d(1.02,.36,-1.38,.36,.3,!1),f(-.68,.68,2.25),f(.68,.68,2.25)}else if(r==="pickup"){const T=new rt({color:t!=null?t:"#4b5563",roughness:.6,metalness:.25});c.push(T);const A=new N(new _t(2.22,.9,5),T);A.position.set(0,.88,0),A.castShadow=!0,i.add(A);const I=new N(new _t(2.05,.9,2.1),T);I.position.set(0,1.72,.52),i.add(I);const w=new N(new _t(1.9,.68,.08),h);w.position.set(0,1.75,1.58),w.rotation.x=-.14,i.add(w);const v=new N(new _t(1.88,.45,2.05),new rt({color:"#78350f",roughness:.9}));v.position.set(0,1.3,-1.3),i.add(v),d(-1.08,.46,1.62,.46,.34,!0),d(1.08,.46,1.62,.46,.34,!0),d(-1.08,.46,-1.6,.46,.34,!1),d(1.08,.46,-1.6,.46,.34,!1),f(-.76,.95,2.52),f(.76,.95,2.52)}else if(r==="boat"){const T=new rt({color:t!=null?t:"#f8fafc",roughness:.28,metalness:.25}),A=new rt({color:"#0284c7",roughness:.4});c.push(T);const I=new N(new _t(2.35,.95,5.2),T);I.position.set(0,.45,0),i.add(I);const w=new N(new In(1.65,2.2,4),T);w.rotation.x=Math.PI/2,w.rotation.y=Math.PI/4,w.scale.set(1,1,.55),w.position.set(0,.45,3.3),i.add(w);const v=new N(new _t(2.4,.22,5.2),A);v.position.set(0,.65,0),i.add(v);const L=new N(new _t(1.9,.62,.14),h);L.position.set(0,1.22,.95),L.rotation.x=-.35,i.add(L);const V=new N(new _t(.55,.95,.65),l);V.position.set(0,.65,-2.75),i.add(V)}const m=new N(new ve(.75,8,8),new ae({color:"#374151",transparent:!0,opacity:.55}));m.position.set(0,1.45,e.halfLength*.55),m.visible=!1,i.add(m);const p=new pe;p.position.set(0,e.seatHeight,0),i.add(p);const y=new N(new ze(e.halfWidth*2.5,e.halfLength*2.4),new ae({color:"#000000",transparent:!0,opacity:e.isWater?.18:.36,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=.06,n.add(y);let M=0,x=0,C=!1;return{root:n,chassis:i,wheels:s,frontWheelPivots:o,headlightCones:a,sirenRed:g,sirenBlue:_,damageSmoke:m,driverAnchor:p,blobShadow:y,paintMaterials:c,applyImpactJolt(T,A){M=Ee.clamp(M+T,-.26,.26),x=Ee.clamp(x+A,-.26,.26)},updateVisuals(T,A,I,w,v,L,V){M*=Math.max(0,1-T*8.5),x*=Math.max(0,1-T*8.5);for(const B of s)B.rotation.x+=I*T*2.1;for(const B of o)B.rotation.y=w*.42;r==="bike"?(i.rotation.x=M,i.rotation.z=Ee.lerp(i.rotation.z,-w*Math.min(1,Math.abs(I)/14)*.38+x,Math.min(1,T*8))):r==="boat"?(i.rotation.x=-Math.min(.14,Math.abs(I)*.004)+Math.sin(A*2.6)*.03+M,i.rotation.z=Math.sin(A*1.9)*.035-w*.14+x):(i.rotation.x=M,i.rotation.z=Ee.lerp(i.rotation.z,w*Math.min(1,Math.abs(I)/18)*.06,Math.min(1,T*8))+x,i.position.y=Math.abs(I)>1?Math.sin(A*24)*.015:0);for(const B of a)B.visible=L&&v>0;if(g&&_){const B=Math.floor(A*10)%2===0;g.material.color.set(V&&v>0?B?"#ff2a2a":"#450a0a":"#991b1b"),_.material.color.set(V&&v>0?B?"#172554":"#3b82f6":"#1d4ed8")}if(v<=0&&!C){C=!0;for(const B of c)B.color.set("#1f2937"),B.roughness=.96,B.metalness=.08}if(v<.6){m.visible=!0;const B=v<=0,q=(B?1.15:v<.28?.95:.72)+Math.sin(A*12)*.22;m.scale.set(q,q*1.25,q),m.position.y=1.45+Math.sin(A*(B?9:6))*.28,m.material.color.set(B?Math.floor(A*16)%2===0?"#f97316":"#1f2937":v<.28?Math.floor(A*14)%2===0?"#f97316":"#ef4444":v<.42?"#374151":"#94a3b8")}else m.visible=!1}}}function Hr(r,t){const e=document.createElement("canvas");e.width=64,e.height=512;const n=e.getContext("2d");if(n){const s=n.createLinearGradient(0,0,0,512);for(const o of r)s.addColorStop(o.pos,o.color);if(n.fillStyle=s,n.fillRect(0,0,64,512),t){const o=n.createLinearGradient(0,212,0,296);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.45,t),o.addColorStop(.58,t),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,212,64,84)}}const i=new cn(e);return i.colorSpace=Me,i.wrapS=un,i.wrapT=Zn,i}function Qo(r,t,e,n=256){const i=document.createElement("canvas");i.width=n,i.height=n;const s=i.getContext("2d");if(s){const a=n*.5,c=s.createRadialGradient(a,a,0,a,a,a);c.addColorStop(0,r),c.addColorStop(.24,t),c.addColorStop(.62,e),c.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=c,s.fillRect(0,0,n,n)}const o=new cn(i);return o.colorSpace=Me,o}function Gx(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d");if(t){const n=t.createRadialGradient(64,64,4,64,64,64);n.addColorStop(0,"#ffffff"),n.addColorStop(.55,"#fff6cc"),n.addColorStop(.85,"#ffd478"),n.addColorStop(1,"#ffb347"),t.fillStyle=n,t.fillRect(0,0,128,128)}const e=new cn(r);return e.colorSpace=Me,e}function Wx(){const r=document.createElement("canvas");r.width=256,r.height=256;const t=r.getContext("2d");if(t){t.fillStyle="#d7e0ec",t.fillRect(0,0,256,256);const n=t.createRadialGradient(112,112,24,128,128,148);n.addColorStop(0,"rgba(248, 251, 255, 0.55)"),n.addColorStop(.68,"rgba(185, 200, 222, 0.12)"),n.addColorStop(1,"rgba(72, 88, 116, 0.45)"),t.fillStyle=n,t.fillRect(0,0,256,256);const i=[[88,92,42,34,.24],[148,86,36,28,.2],[112,142,38,26,.16],[166,134,28,22,.22],[74,152,24,18,.15]];for(const[o,a,c,l,u]of i){const h=t.createRadialGradient(o,a,2,o,a,c);h.addColorStop(0,`rgba(92, 108, 132, ${u})`),h.addColorStop(1,"rgba(92, 108, 132, 0)"),t.fillStyle=h,t.beginPath(),t.ellipse(o,a,c,l,.25,0,Math.PI*2),t.fill()}const s=[[126,110,12],[158,156,10],[86,122,9],[104,178,8],[172,106,7],[68,84,6],[142,66,6],[122,194,11],[190,142,6],[56,136,7]];for(const[o,a,c]of s)t.fillStyle="rgba(70, 84, 108, 0.25)",t.beginPath(),t.arc(o,a,c,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(244, 248, 255, 0.36)",t.lineWidth=1.6,t.beginPath(),t.arc(o-1.2,a-1.2,c,Math.PI*.85,Math.PI*1.9),t.stroke()}const e=new cn(r);return e.colorSpace=Me,e}function Xx(){const r=document.createElement("canvas");r.width=64,r.height=64;const t=r.getContext("2d");if(t){const n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(232,242,255,0.82)"),n.addColorStop(.62,"rgba(180,210,255,0.2)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64)}const e=new cn(r);return e.colorSpace=Me,e}function ta(r){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");if(e){e.clearRect(0,0,256,128);const i=[[[68,76,38,26],[106,62,46,34],[148,56,48,36],[188,74,38,26],[128,78,72,22]],[[72,78,36,24],[104,60,42,32],[134,48,46,36],[168,64,40,28],[194,78,32,22],[128,82,74,20]],[[58,72,40,20],[104,64,52,24],[152,62,50,24],[198,72,38,18]]],s=i[r%i.length];for(const[o,a,c,l]of s){const u=e.createRadialGradient(o,a+l*.34,c*.1,o,a+l*.32,c);u.addColorStop(0,"rgba(148, 168, 198, 0.52)"),u.addColorStop(.58,"rgba(165, 184, 212, 0.24)"),u.addColorStop(1,"rgba(165, 184, 212, 0)"),e.save(),e.translate(o,a+l*.24),e.scale(1,l/c),e.fillStyle=u,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill(),e.restore()}for(const[o,a,c,l]of s){const u=e.createRadialGradient(o,a,c*.08,o,a,c);u.addColorStop(0,"rgba(244, 248, 255, 0.86)"),u.addColorStop(.55,"rgba(232, 239, 248, 0.52)"),u.addColorStop(1,"rgba(232, 239, 248, 0)"),e.save(),e.translate(o,a),e.scale(1,l/c),e.fillStyle=u,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill(),e.restore()}for(const[o,a,c,l]of s){const u=a-l*.28,h=c*.72,d=e.createRadialGradient(o-c*.08,u,2,o,u,h);d.addColorStop(0,"rgba(255, 255, 255, 0.92)"),d.addColorStop(.6,"rgba(255, 252, 246, 0.36)"),d.addColorStop(1,"rgba(255, 255, 255, 0)"),e.save(),e.translate(o,u),e.scale(1,l*.76/h),e.fillStyle=d,e.beginPath(),e.arc(0,0,h,0,Math.PI*2),e.fill(),e.restore()}}const n=new cn(t);return n.colorSpace=Me,n}function Jl(r,t,e,n,i){const s=new Float32Array(r*3),o=new Float32Array(r*3);let a=n;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646),l=[new Xt("#ffffff"),new Xt("#dbeafe"),new Xt("#fef3c7"),new Xt("#e0e7ff")];for(let f=0;f<r;f++){const g=c()*Math.PI*2,_=.08+c()*.92,m=Math.acos(_);s[f*3]=t*Math.sin(m)*Math.cos(g),s[f*3+1]=t*Math.cos(m),s[f*3+2]=t*Math.sin(m)*Math.sin(g);const p=l[Math.floor(c()*l.length)],y=.65+c()*.35;o[f*3]=p.r*y,o[f*3+1]=p.g*y,o[f*3+2]=p.b*y}const u=new Ne;u.setAttribute("position",new He(s,3)),u.setAttribute("color",new He(o,3));const h=new so({map:i,size:e,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,blending:as,fog:!1}),d=new lc(u,h);return d.frustumCulled=!1,{points:d,material:h}}function Yx(r,t){const e=new Bf(12246271,7044949,1.2);r.add(e);const n=new Yh(16774362,1.95);n.position.set(140,190,95),n.castShadow=t==="soft",n.shadow.mapSize.width=1024,n.shadow.mapSize.height=1024,n.shadow.camera.near=20,n.shadow.camera.far=420;const i=145;n.shadow.camera.left=-i,n.shadow.camera.right=i,n.shadow.camera.top=i,n.shadow.camera.bottom=-i,n.shadow.bias=-4e-4,n.shadow.normalBias=.04,r.add(n),r.add(n.target);const s={day:Hr([{pos:0,color:"#1b5eb0"},{pos:.24,color:"#3b82d6"},{pos:.41,color:"#79b7eb"},{pos:.5,color:"#cfe6f7"},{pos:.58,color:"#dbeefa"},{pos:1,color:"#9fc5de"}],"rgba(226, 243, 255, 0.32)"),sunset:Hr([{pos:0,color:"#21305c"},{pos:.22,color:"#454878"},{pos:.38,color:"#b4626a"},{pos:.47,color:"#ee8858"},{pos:.53,color:"#f9c27d"},{pos:.62,color:"#d48e66"},{pos:1,color:"#6b4d4f"}],"rgba(255, 198, 128, 0.36)"),night:Hr([{pos:0,color:"#030815"},{pos:.26,color:"#071329"},{pos:.43,color:"#112546"},{pos:.52,color:"#1f3961"},{pos:.62,color:"#12243f"},{pos:1,color:"#081222"}],"rgba(78, 118, 168, 0.22)"),monsoon:Hr([{pos:0,color:"#2d3b4c"},{pos:.3,color:"#4d6073"},{pos:.48,color:"#788a9d"},{pos:.62,color:"#687b8c"},{pos:1,color:"#415160"}],"rgba(148, 166, 184, 0.25)")};let o="day";const a=new ae({map:s.day,side:rn,fog:!1,depthWrite:!1}),c=new N(new ve(860,32,20),a);c.renderOrder=-20,c.frustumCulled=!1,r.add(c);const l=Xx(),u=Jl(680,760,12.5,4109,l),h=Jl(460,748,17.5,8821,l);u.points.renderOrder=-15,h.points.renderOrder=-14,r.add(u.points),r.add(h.points);const d=Gx(),f=new ae({map:d,color:"#fffbe6",fog:!1,transparent:!0,opacity:1,depthWrite:!1}),g=new N(new ve(22,20,16),f);g.renderOrder=-12,r.add(g);const _=new es({map:Qo("rgba(255,252,232,0.92)","rgba(255,220,130,0.42)","rgba(255,175,80,0.08)"),transparent:!0,opacity:.9,blending:as,depthWrite:!1,fog:!1}),m=new Tr(_);m.scale.set(145,145,1),m.renderOrder=-11,r.add(m);const p=new es({map:Qo("rgba(255,244,200,0.5)","rgba(255,204,128,0.22)","rgba(255,148,74,0.04)"),transparent:!0,opacity:.65,blending:as,depthWrite:!1,fog:!1}),y=new Tr(p);y.scale.set(340,340,1),y.renderOrder=-11,r.add(y);const M=Wx(),x=new ae({map:M,color:"#f0f5fc",fog:!1,transparent:!0,opacity:0,depthWrite:!1}),C=new N(new ve(20,20,16),x);C.renderOrder=-12,C.visible=!1,r.add(C);const T=new es({map:Qo("rgba(220,235,255,0.65)","rgba(150,185,235,0.25)","rgba(90,130,200,0.04)"),transparent:!0,opacity:0,blending:as,depthWrite:!1,fog:!1}),A=new Tr(T);A.scale.set(165,165,1),A.renderOrder=-11,A.visible=!1,r.add(A);const I=[ta(0),ta(1),ta(2)],w=[],v=new es({map:I[0],color:"#ffffff",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),L=new es({map:I[2],color:"#f8fafc",transparent:!0,opacity:.62,depthWrite:!1,fog:!1});let V=7331;const B=()=>(V=V*16807%2147483647,(V-1)/2147483646);for(let Z=0;Z<26;Z++){const st=Z>=16,j=st?L.clone():v.clone();j.map=I[st?2:Z%2];const ct=new Tr(j),yt=st?130+B()*90:110+B()*85,Tt=yt*(st?.36:.48);ct.scale.set(yt,Tt,1);const Ut=(B()-.5)*920,jt=(B()-.5)*920,G=st?185+B()*48:118+B()*42;ct.position.set(Ut,G,jt),ct.renderOrder=st?-9:-8,r.add(ct),w.push({sprite:ct,offsetX:Ut,offsetZ:jt,y:G,speed:st?2.1+B()*2:3.8+B()*3.4,layer:st?"high":"low",baseScaleX:yt,baseScaleY:Tt})}let K=7+Math.random()*10,q=0;return{skyMesh:c,sunOrb:g,cloudSprites:w,sunLight:n,hemiLight:e,update(Z,st,j,ct,yt,Tt,Ut){c.position.set(Tt,0,Ut),u.points.position.set(Tt,0,Ut),h.points.position.set(Tt,0,Ut);let jt=.25,G="DAY";j==="day"?(jt=.25,G="DAY"):j==="sunset"?(jt=.64,G="SUNSET"):j==="night"?(jt=.92,G="NIGHT"):(jt=(st*.008+.24)%1,G=jt<.48?"DAY":jt<.74?"SUNSET":"NIGHT");const Y=jt>=.74||jt<.06,ft=jt>=.48&&jt<.74,dt=ct==="rain"||ct==="monsoon";let Nt="#6fb0e8",Gt="#fff5d8",Kt=1.98,ge=1.24,Wt="#cde5f7";if(ft){Nt="#e69463",Gt="#ffba70",Kt=1.72,ge=1.04,Wt="#e7b184";const mt=Tt-490,R=92,S=Ut-260;g.visible=!dt,m.visible=!dt,y.visible=!dt,g.position.set(mt,R,S),m.position.set(mt,R,S),y.position.set(mt,R,S),f.color.set("#ffd08a"),f.opacity=1,_.color.set("#ffb067"),_.opacity=.95,p.color.set("#ff8f52"),p.opacity=.82,y.scale.set(420,420,1),C.visible=!1,A.visible=!1,u.material.opacity=.14,h.material.opacity=.1}else if(Y){Nt="#0c1c36",Gt="#b7d2f8",Kt=.92,ge=.76,Wt="#152a4a",g.visible=!1,m.visible=!1,y.visible=!1;const mt=Tt+340,R=265,S=Ut-320;C.visible=!dt,A.visible=!dt,C.position.set(mt,R,S),A.position.set(mt,R,S),x.opacity=dt?.15:1,T.opacity=dt?.08:.78;const X=dt?0:.72+Math.sin(st*1.9)*.18,nt=dt?0:.62+Math.sin(st*2.7+1.4)*.24;u.material.opacity=X,h.material.opacity=nt}else{const mt=Tt+260,R=390,S=Ut-290;g.visible=!dt,m.visible=!dt,y.visible=!dt,g.position.set(mt,R,S),m.position.set(mt,R,S),y.position.set(mt,R,S),f.color.set("#fffbe8"),f.opacity=1,_.color.set("#fff2bd"),_.opacity=.88,p.color.set("#ffe7a8"),p.opacity=.52,y.scale.set(320,320,1),C.visible=!1,A.visible=!1,u.material.opacity=0,h.material.opacity=0}let _e=!1;dt&&(Nt=Y?"#0e1b2f":"#657a8f",Wt=Y?"#132238":"#7b8ea0",Kt*=ct==="monsoon"?.65:.78,ct==="monsoon"&&(K-=Z,K<=0&&(K=6+Math.random()*11,q=.16,_e=!0),q>0&&(q-=Z,Kt+=3,Nt="#cbd5e1")));const O=dt?"monsoon":Y?"night":ft?"sunset":"day";O!==o&&(o=O,a.map=s[O],a.needsUpdate=!0),a.color.set(q>0?"#e2e8f0":"#ffffff");const he=dt?Y?"#2c3a4f":"#7c8ea3":Y?"#4f6d94":ft?"#ffbe92":"#ffffff",kt=dt?Y?"#36465c":"#94a3b8":Y?"#6784ab":ft?"#f49984":"#f8fafc",ie=dt?Y?.42:.78:Y?.34:ft?.88:.86,Ot=dt?.52:Y?.24:ft?.68:.62,de=ct==="monsoon"?2.1:ct==="rain"?1.4:1;for(const mt of w){mt.offsetX+=mt.speed*de*Z,mt.offsetX>460&&(mt.offsetX=-460),mt.sprite.position.set(Tt+mt.offsetX,mt.y,Ut+mt.offsetZ);const R=mt.sprite.material;R.color.set(mt.layer==="low"?he:kt),R.opacity=mt.layer==="low"?ie:Ot}return r.fog instanceof Qs&&r.fog.color.set(Wt),n.color.set(Gt),n.intensity=Kt,n.castShadow=yt==="soft",n.position.set(Tt+(ft?-135:Y?105:88),ft?56:Y?128:148,Ut+(ft?-72:Y?-92:-62)),n.target.position.set(Tt,0,Ut),e.color.set(Y?"#4c6fa3":ft?"#ffcfb0":"#badcff"),e.groundColor.set(Y?"#1b2838":ft?"#6b5344":"#6b7f55"),e.intensity=ge,{timeLabel:G,isNight:Y,isSunset:ft,wet:dt,lightningFlash:_e,sunInt:Kt,skyHex:Nt,fogHex:Wt}}}}function Dn(r,t,e,n=1,i=1){const s=document.createElement("canvas");s.width=Math.max(1,Math.floor(r)),s.height=Math.max(1,Math.floor(t));const o=s.getContext("2d");o&&e(o,s.width,s.height);const a=new cn(s);return a.wrapS=un,a.wrapT=un,a.repeat.set(n,i),a.colorSpace=Me,a}function Ql(r,t,e){const n=document.createElement("canvas");n.width=512,n.height=96;const i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,512,96),i.strokeStyle="#facc15",i.lineWidth=6,i.strokeRect(4,4,504,88),i.fillStyle=e,i.font="bold 32px system-ui, -apple-system, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(r.toUpperCase(),256,50);const s=new cn(n);return s.colorSpace=Me,s}function qx(){return Dn(256,256,(r,t,e)=>{r.fillStyle="#5c9449",r.fillRect(0,0,t,e);for(let n=0;n<820;n++){const i=Math.random();r.fillStyle=i>.66?"#6ca456":i>.33?"#4f853e":"#77ad5c",r.fillRect(Math.random()*t,Math.random()*e,4+Math.random()*10,4+Math.random()*10)}r.fillStyle="rgba(182, 168, 92, 0.16)";for(let n=0;n<24;n++)r.beginPath(),r.arc(Math.random()*t,Math.random()*e,10+Math.random()*20,0,Math.PI*2),r.fill()},22,22)}function ea(r){const t=r==="gold"?"#b8a94a":r==="fresh"?"#6db34a":"#4a8c3f",e=r==="gold"?"#c8ba58":r==="fresh"?"#7ec459":"#589d4c",n=r==="gold"?"#9c8f3b":r==="fresh"?"#5ea03e":"#3e7735";return Dn(256,256,(i,s,o)=>{i.fillStyle=t,i.fillRect(0,0,s,o);for(let a=0;a<o;a+=16)i.fillStyle=a/16%2===0?e:n,i.fillRect(0,a,s,9);i.strokeStyle="#7a6845",i.lineWidth=8,i.strokeRect(4,4,s-8,o-8)},2,2)}function Zx(){return Dn(256,256,(r,t,e)=>{const n=r.createLinearGradient(0,0,0,e);n.addColorStop(0,"#197996"),n.addColorStop(.5,"#2296b5"),n.addColorStop(1,"#166c87"),r.fillStyle=n,r.fillRect(0,0,t,e),r.strokeStyle="rgba(225, 248, 255, 0.34)",r.lineWidth=2.5;for(let i=0;i<48;i++){const s=Math.random()*e,o=Math.random()*t;r.beginPath(),r.moveTo(o,s),r.quadraticCurveTo(o+20,s-5,o+42,s),r.stroke()}},8,14)}function th(r,t,e,n="asphalt"){const i=Math.max(1,Math.round(t/18));return Dn(256,256,(s,o,a)=>{if(n==="brick"){s.fillStyle="#a07a5c",s.fillRect(0,0,o,a);for(let c=0;c<a;c+=16){const l=c/16%2===0?0:16;for(let u=-16;u<o+16;u+=32)s.fillStyle=(u+c)%3===0?"#b28765":"#967052",s.fillRect(u+l+1,c+1,30,14)}s.fillStyle="#7c8266",s.fillRect(0,0,14,a),s.fillRect(o-14,0,14,a);return}s.fillStyle="#40464f",s.fillRect(0,0,o,a),s.fillStyle="#4e5560",s.fillRect(54,0,42,a),s.fillRect(160,0,42,a),s.strokeStyle="rgba(30, 34, 40, 0.35)",s.lineWidth=3,s.beginPath(),s.moveTo(42,34),s.lineTo(106,68),s.moveTo(188,148),s.lineTo(148,208),s.stroke();for(let c=0;c<950;c++){const l=54+Math.floor(Math.random()*48);s.fillStyle=`rgb(${l},${l+2},${l+5})`,s.fillRect(Math.random()*o,Math.random()*a,2.2,2.2)}s.fillStyle="#8b8d87",s.fillRect(0,0,14,a),s.fillRect(o-14,0,14,a),s.fillStyle="#cbd0d4",s.fillRect(10,0,4,a),s.fillRect(o-14,0,4,a),s.fillStyle="#f8fafc",s.fillRect(20,0,6,a),s.fillRect(o-26,0,6,a),e&&(s.fillStyle=r>=13?"#facc15":"#f1f5f9",s.fillRect(o/2-4,20,8,94),s.fillRect(o/2-4,148,8,94))},1,i)}function Kx(){return Dn(128,256,(r,t,e)=>{r.fillStyle="#75533a",r.fillRect(0,0,t,e);for(let n=0;n<e;n+=14)r.fillStyle=n%28===0?"#5c3f2b":"#896346",r.fillRect(0,n,t,5),r.fillStyle="rgba(255,255,255,0.06)",r.fillRect(0,n+5,t,2)},1,3)}function jx(){const e=[],n=[],i=[];for(let o=0;o<=7;o++){const a=o/7,c=a*4.9,l=Math.sin(a*Math.PI*.68)*.72-a*a*1.65,u=Math.sin(Math.pow(a,.72)*Math.PI)*.62+.04;e.push(-u,l-.14*a,c),n.push(0,a),e.push(0,l+.08,c),n.push(.5,a),e.push(u,l-.14*a,c),n.push(1,a)}for(let o=0;o<7;o++){const a=o*3,c=(o+1)*3;i.push(a,c,a+1),i.push(a+1,c,c+1),i.push(a+1,c+1,a+2),i.push(a+2,c+1,c+2)}const s=new Ne;return s.setAttribute("position",new ye(e,3)),s.setAttribute("uv",new ye(n,2)),s.setIndex(i),s.computeVertexNormals(),s}function na(r,t=!1){return Dn(256,256,(e,n,i)=>{e.fillStyle=r,e.fillRect(0,0,n,i);for(let s=0;s<n;s+=12)e.fillStyle="rgba(0,0,0,0.08)",e.fillRect(s,0,4,i),e.fillStyle="rgba(255,255,255,0.1)",e.fillRect(s+4,0,3,i);if(t){e.fillStyle="#334155",e.fillRect(28,38,84,52),e.fillRect(144,38,84,52),e.strokeStyle="#94a3b8",e.lineWidth=3;for(let s=46;s<88;s+=8)e.beginPath(),e.moveTo(30,s),e.lineTo(110,s),e.moveTo(146,s),e.lineTo(226,s),e.stroke();e.fillStyle="#475569",e.fillRect(96,156,64,100),e.strokeStyle="#facc15",e.lineWidth=4,e.strokeRect(96,156,64,100)}})}function $x(r){return Dn(256,256,(t,e,n)=>{t.fillStyle=r,t.fillRect(0,0,e,n),t.fillStyle="rgba(0,0,0,0.07)";for(let i=0;i<n;i+=32)t.fillRect(0,i,e,2);for(let i=0;i<4;i++)for(let s=0;s<4;s++){const o=18+s*58,a=24+i*58;t.fillStyle="#243447",t.fillRect(o,a,28,32),t.fillStyle=Math.random()>.3?"rgba(125, 211, 252, 0.48)":"rgba(253, 230, 138, 0.5)",t.fillRect(o+3,a+3,22,26)}})}function Jx(){return Dn(128,128,(r,t,e)=>{r.clearRect(0,0,t,e),r.strokeStyle="rgba(255,255,255,0.78)",r.lineWidth=3;for(let n=0;n<=t;n+=16)r.beginPath(),r.moveTo(n,0),r.lineTo(n,e),r.moveTo(0,n),r.lineTo(t,n),r.stroke()})}function Qx(r,t,e){const n=new pe,i=[],s=[],o=[],a=[],c=[],l=[],u=[],h=[],d=Yx(r,e),{skyMesh:f,sunOrb:g,sunLight:_,hemiLight:m}=d,p=t.water.tetuliaMaxX,y=t.water.meghnaMinX,M=y-p,x=t.worldHalfSize*1.95,C=qx(),T=new ze(M,x,40,48);T.rotateX(-Math.PI/2);const A=T.attributes.position,I=new Float32Array(A.count*3),w=new Xt("#d9e8d2"),v=new Xt("#c9b58e"),L=new Xt("#2c6b70"),V=new Xt;for(let E=0;E<A.count;E++){const Q=A.getX(E)+(p+y)*.5,pt=A.getZ(E),gt=t.water.canalCenterZ(Q),It=Math.abs(pt-gt),Lt=Q-p,$t=y-Q;let wt=0;if(V.copy(w),It<t.water.canalHalfWidth+5){const Ft=Math.max(0,Math.min(1,(It-t.water.canalHalfWidth)/5));wt=-1.9*(1-Ft),V.copy(L).lerp(v,Ft)}else if(Lt<10){const Ft=Lt/10;wt=-1.3*(1-Ft),V.copy(v).lerp(w,Ft)}else if($t<10){const Ft=$t/10;wt=-1.3*(1-Ft),V.copy(v).lerp(w,Ft)}A.setY(E,wt),I[E*3]=V.r,I[E*3+1]=V.g,I[E*3+2]=V.b}T.setAttribute("color",new He(I,3)),T.computeVertexNormals();const B=new rt({map:C,vertexColors:!0,roughness:.9,metalness:.02}),K=new N(T,B);K.position.set((p+y)*.5,0,0),K.receiveShadow=!0,n.add(K);const q={green:ea("green"),gold:ea("gold"),fresh:ea("fresh")};for(const E of t.paddyPlots){const Q=new N(new ze(E.width,E.depth),new rt({map:q[E.variant],roughness:.92}));Q.rotation.x=-Math.PI/2,Q.position.set(E.x,.025,E.z),Q.receiveShadow=!0,n.add(Q)}const Z=Zx(),st=new rt({map:Z,color:"#2596b8",roughness:.16,metalness:.32,transparent:!0,opacity:.92}),j=new rt({color:"#b5a27b",roughness:.9});for(const E of t.ponds){const Q=new N(new ze(E.width+4.5,E.depth+4.5),j);Q.rotation.x=-Math.PI/2,Q.position.set(E.x,.02,E.z),n.add(Q);const pt=new N(new ze(E.width,E.depth),st);pt.rotation.x=-Math.PI/2,pt.position.set(E.x,.04,E.z),n.add(pt)}const ct=new rt({color:"#b5bac0",roughness:.85}),yt=new N(new _t(6,1.8,560),ct);yt.position.set(p+3,-.7,-15),yt.receiveShadow=!0,n.add(yt);const Tt=new N(new _t(6,1.8,560),ct);Tt.position.set(y-3,-.7,-15),Tt.receiveShadow=!0,n.add(Tt);const Ut=(E,Q,pt,gt)=>{const It=new ze(E,Q,8,12);It.rotateX(-Math.PI/2);const Lt=new N(It,st);Lt.position.set(pt,t.waterLevel,gt),Lt.receiveShadow=!0,n.add(Lt),s.push(Lt)};Ut(360,t.worldHalfSize*2.6,p-180,0),Ut(360,t.worldHalfSize*2.6,y+180,0),Ut(M+60,46,(p+y)*.5,44);const jt=E=>{const Q=new pe,pt=new N(new _t(2.6,.9,8.2),new rt({color:E,roughness:.78}));pt.position.y=.25,Q.add(pt);const gt=new N(new Jt(1.35,1.35,4,10,1,!1,0,Math.PI),new rt({color:"#92400e",roughness:.85}));return gt.rotation.z=Math.PI/2,gt.rotation.y=Math.PI/2,gt.position.set(0,.9,-.3),Q.add(gt),Q};for(let E=0;E<6;E++){const pt=E<3?p-45-E*32:y+45+(E-3)*36,gt=-180+E%3*165,It=jt(E%2===0?"#6b4226":"#253549");It.position.set(pt,t.waterLevel+.14,gt),n.add(It),a.push({mesh:It,baseX:pt,baseZ:gt,speed:.22+Math.random()*.18,range:45+Math.random()*35,phase:Math.random()*Math.PI*2})}const G=new rt({color:"#8a6747",roughness:.88}),Y=(E,Q,pt)=>{const gt=new N(new _t(Math.abs(pt),.45,9),G);gt.position.set(E+pt*.5,.18,Q),gt.receiveShadow=!0,n.add(gt);for(let It=0;It<4;It++){const Lt=E+pt*((It+.5)/4);for(const $t of[Q-3.6,Q+3.6]){const wt=new N(new Jt(.26,.28,3,8),G);wt.position.set(Lt,-.7,$t),n.add(wt)}}};Y(p+4,18,-32),Y(p+4,-130,-26),Y(y-4,22,34),Y(y-4,-48,28);const ft=(E,Q,pt=0)=>{for(const gt of t.exclusionZones)if(E>=gt.minX-pt&&E<=gt.maxX+pt&&Q>=gt.minZ-pt&&Q<=gt.maxZ+pt)return!0;return!1},dt=new rt({color:"#475569",metalness:.5,roughness:.4}),Nt=new ae({color:"#fef08a"});o.push(Nt);const Gt=new rt({color:"#a7acb2",roughness:.85}),Kt=new rt({color:"#c4c9cf",roughness:.72}),ge=new ae({color:"#f8fafc"}),Wt=new rt({color:"#6b7280",roughness:.72}),_e=new er({color:"#1f2937",transparent:!0,opacity:.72}),O=new rt({color:"#bae6fd",roughness:.28}),he=new Jt(.11,.19,8.6,7),kt=new Jt(.08,.1,.3,6),ie=new Jt(.11,.15,6.2,7),Ot=new ve(.28,7,6);t.roads.forEach(E=>{var Q;for(let pt=0;pt<E.points.length-1;pt++){const gt=E.points[pt],It=E.points[pt+1],Lt=It.x-gt.x,$t=It.z-gt.z,wt=Math.hypot(Lt,$t),Ft=th(E.width,wt,E.hasCenterLine,(Q=E.surface)!=null?Q:"asphalt");Ft.anisotropy=2;const ee=new rt({map:Ft,roughness:E.surface==="brick"?.94:.78,metalness:E.surface==="brick"?.02:.08});u.push(ee);const Ce=new N(new ze(E.width,wt),ee);if(Ce.rotation.x=-Math.PI/2,Ce.rotation.z=Math.atan2(Lt,$t),Ce.position.set((gt.x+It.x)*.5,.08,(gt.z+It.z)*.5),Ce.receiveShadow=!0,n.add(Ce),E.hasSidewalks){const b=-$t/wt,D=Lt/wt,k=28,W=Math.floor(wt/k);for(let F=0;F<W;F++){const ot=(F+.5)/W,vt=gt.x+Lt*ot,bt=gt.z+$t*ot;if(!(Math.abs(bt-t.water.canalCenterZ(vt))<t.water.canalHalfWidth+6))for(const Ct of[-1,1]){const qt=vt+b*Ct*(E.width*.5+1.4),Zt=bt+D*Ct*(E.width*.5+1.4);if(ft(qt,Zt,1))continue;const zt=new N(new _t(Math.abs(Lt)<1?2.4:k-1,.16,Math.abs(Lt)<1?k-1:2.4),Gt);zt.position.set(qt,.08,Zt),zt.receiveShadow=!0,n.add(zt);const ce=vt+b*Ct*(E.width*.5+.18),se=bt+D*Ct*(E.width*.5+.18),xe=new N(new _t(Math.abs(Lt)<1?.34:k-.5,.24,Math.abs(Lt)<1?k-.5:.34),Kt);xe.position.set(ce,.12,se),xe.receiveShadow=!0,n.add(xe)}}}if(E.hasStreetlamps){const b=Math.floor(wt/58),D=-$t/wt,k=Lt/wt;let W=null;for(let F=1;F<b;F++){const ot=F/b,vt=gt.x+Lt*ot,bt=gt.z+$t*ot;if(Math.abs(bt-t.water.canalCenterZ(vt))<t.water.canalHalfWidth+6){W=null;continue}const Ct=F%2===0?1:-1,qt=vt+D*Ct*(E.width*.5+2),Zt=bt+k*Ct*(E.width*.5+2);if(ft(qt,Zt,1)){W=null;continue}const zt=new N(ie,dt);zt.position.set(qt,3.1,Zt),n.add(zt);const ce=new N(Ot,Nt);ce.position.set(qt-D*Ct*.65,6.1,Zt-k*Ct*.65),n.add(ce);const se=vt+D*(E.width*.5+3.2),xe=bt+k*(E.width*.5+3.2);if(ft(se,xe,1.5))W=null;else{const Pe=new N(he,Wt);Pe.position.set(se,4.3,xe),n.add(Pe);const ue=new N(new _t(Math.abs(Lt)<1?2.2:.2,.2,Math.abs(Lt)<1?.2:2.2),Wt);ue.position.set(se,8.15,xe),n.add(ue);for(const Vt of[-.85,.85]){const Ue=new N(kt,O);Ue.position.set(se+(Math.abs(Lt)<1?Vt:0),8.35,xe+(Math.abs(Lt)<1?0:Vt)),n.add(Ue)}if(W&&Math.hypot(se-W.x,xe-W.z)<75)for(const Vt of[-.85,.85]){const Ue=Math.abs(Lt)<1?Vt:0,me=Math.abs(Lt)<1?0:Vt,ln=[];for(let Cn=0;Cn<=6;Cn++){const Ke=Cn/6,pi=Math.sin(Ke*Math.PI)*1.15;ln.push(new U(Ee.lerp(W.x+Ue,se+Ue,Ke),8.4-pi,Ee.lerp(W.z+me,xe+me,Ke)))}n.add(new vs(new Ne().setFromPoints(ln),_e))}W={x:se,z:xe}}}}}});const de=[{x:-40,z:-61,rot:0},{x:-40,z:-83,rot:0},{x:-40,z:-174,rot:0},{x:-40,z:109,rot:0},{x:122,z:-61,rot:0},{x:122,z:109,rot:0}];for(const E of de)for(let Q=-4;Q<=4;Q+=2){const pt=new N(new ze(1.1,3.6),ge);pt.rotation.x=-Math.PI/2,pt.rotation.z=E.rot,pt.position.set(E.x+Q*1.1,.1,E.z),n.add(pt)}const mt=new rt({color:"#b8bec5",roughness:.72}),R=new rt({color:"#f59e0b",roughness:.45}),S=new rt({color:"#0284c7",metalness:.55,roughness:.42});t.bridges.forEach(E=>{const Q=new pe;Q.position.set(E.x,0,E.z),Q.rotation.y=E.rotationY;const pt=E.length*.52,gt=E.length*.24,It=th(E.width-2,E.length,!0,"asphalt"),Lt=new rt({map:It,roughness:.78}),$t=new N(new _t(E.width,.7,pt),mt);$t.position.y=E.deckHeight-.35,$t.receiveShadow=!0,Q.add($t);const wt=new N(new ze(E.width-2,pt),Lt);wt.rotation.x=-Math.PI/2,wt.position.y=E.deckHeight+.04,wt.receiveShadow=!0,Q.add(wt);const Ft=Math.atan2(E.deckHeight,gt),ee=Math.hypot(gt,E.deckHeight);[-1,1].forEach(b=>{const D=new N(new _t(E.width,.65,ee),mt);D.position.set(0,E.deckHeight*.5-.22,b*(pt*.5+gt*.5)),D.rotation.x=b*Ft,D.receiveShadow=!0,Q.add(D)});for(const b of[-pt*.38,0,pt*.38])for(const D of[-E.width*.36,E.width*.36]){const k=new N(new Jt(.9,1.1,E.deckHeight+3,10),mt);k.position.set(D,(E.deckHeight-3)*.5,b),Q.add(k)}for(const b of[-E.width*.48,E.width*.48]){const D=new N(new _t(.45,1.15,pt),E.style==="truss"?S:R);if(D.position.set(b,E.deckHeight+.6,0),Q.add(D),E.style==="truss"){const k=new N(new _t(.55,.55,pt),S);k.position.set(b,E.deckHeight+4.4,0),Q.add(k);for(let W=-pt*.45;W<=pt*.45;W+=7){const F=new N(new _t(.45,4.4,.45),S);F.position.set(b,E.deckHeight+2.2,W),Q.add(F)}}}const Ce=new N(new ze(11.5,2),new ae({map:Ql(E.name,"#0f172a","#fde047"),side:De}));Ce.position.set(0,E.deckHeight+5.6,pt*.48),Q.add(Ce),n.add(Q)});const X=Jx(),nt=new ae({map:X,transparent:!0,side:De,opacity:.85}),at=new rt({color:"#f8fafc",roughness:.4}),tt=new rt({color:"#94a3b8",roughness:.6}),H=new rt({color:"#cbd5e1",metalness:.5});for(const E of t.footballFields){const Q=Dn(256,384,(gt,It,Lt)=>{for(let $t=0;$t<10;$t++)gt.fillStyle=$t%2===0?"#2b8a3e":"#37a14d",gt.fillRect(0,$t*Lt/10,It,Lt/10);gt.strokeStyle="#ffffff",gt.lineWidth=5,gt.strokeRect(12,12,It-24,Lt-24),gt.beginPath(),gt.moveTo(12,Lt/2),gt.lineTo(It-12,Lt/2),gt.stroke(),gt.beginPath(),gt.arc(It/2,Lt/2,34,0,Math.PI*2),gt.stroke(),gt.strokeRect(It*.25,12,It*.5,48),gt.strokeRect(It*.25,Lt-60,It*.5,48)}),pt=new N(new ze(E.width,E.length),new rt({map:Q,roughness:.88}));pt.rotation.x=-Math.PI/2,pt.position.set(E.x,.05,E.z),pt.receiveShadow=!0,n.add(pt),[-1,1].forEach(gt=>{const It=E.z+gt*(E.length*.5-1.5);for(const wt of[E.x-4.2,E.x+4.2]){const Ft=new N(new Jt(.12,.12,2.8,8),at);Ft.position.set(wt,1.4,It),n.add(Ft)}const Lt=new N(new Jt(.12,.12,8.5,8),at);Lt.rotation.z=Math.PI/2,Lt.position.set(E.x,2.8,It),n.add(Lt);const $t=new N(new ze(8.4,2.8),nt);$t.position.set(E.x,1.4,It+gt*1.4),n.add($t)});for(const gt of[-1,1])for(const It of[-1,1]){const Lt=E.x+gt*(E.width*.5-1.2),$t=E.z+It*(E.length*.5-1.2),wt=new N(new Jt(.05,.05,1.6,6),at);wt.position.set(Lt,.8,$t),n.add(wt);const Ft=new N(new ze(.65,.4),new ae({color:"#facc15",side:De}));Ft.position.set(Lt+.3,1.4,$t),n.add(Ft)}for(const gt of[-1,1]){const It=E.x+gt*(E.width*.5+2.4),Lt=new N(new _t(.2,.9,E.length+4),H);Lt.position.set(It,.45,E.z),n.add(Lt)}if(E.hasBleachers)for(let gt=0;gt<2;gt++){const It=new N(new _t(1.1,.45+gt*.45,16),tt);It.position.set(E.x-E.width*.5-4.2-gt*1.2,.22+gt*.22,E.z),n.add(It)}}const P=t.gasFlare,it=new N(new Jt(.38,.72,P.height,10),new rt({color:"#94a3b8",metalness:.7,roughness:.35}));it.position.set(P.x,P.height*.5,P.z),n.add(it);const Pt=new N(new In(2,5.8,10),new ae({color:"#fb923c"}));Pt.position.set(P.x,P.height+2.6,P.z),n.add(Pt);const $=new rt({color:"#cbd5e1",roughness:.85}),xt=(E,Q,pt,gt)=>{const It=new N(new _t(pt,2.8,gt),$);It.position.set(E,1.4,Q),n.add(It)};xt(52,-268,138,.9),xt(121,-234,.9,68),xt(-18,-234,.9,68),xt(8,-200,52,.9),xt(86,-200,68,.9);const Dt=new rt({color:"#e2e8f0",metalness:.65,roughness:.35});for(let E=3.2;E<=4.4;E+=1.2){const Q=new N(new Jt(.32,.32,62,8),Dt);Q.rotation.z=Math.PI/2,Q.position.set(82,E,-232),n.add(Q)}let Mt=null;const St=E=>{var pt,gt,It,Lt,$t;const Q=new pe;if(Q.position.set(E.x,0,E.z),Q.rotation.y=(pt=E.rotationY)!=null?pt:0,E.style==="helipad"){const wt=Dn(256,256,(ee,Ce,b)=>{ee.fillStyle="#475569",ee.fillRect(0,0,Ce,b),ee.strokeStyle="#facc15",ee.lineWidth=10,ee.beginPath(),ee.arc(Ce/2,b/2,102,0,Math.PI*2),ee.stroke(),ee.fillStyle="#ffffff",ee.font="bold 138px sans-serif",ee.textAlign="center",ee.textBaseline="middle",ee.fillText("H",Ce/2,b/2+6)}),Ft=new N(new _t(E.width,.25,E.depth),new rt({map:wt,roughness:.8}));Ft.position.y=.08,Ft.receiveShadow=!0,Q.add(Ft),n.add(Q);return}if(E.style==="hrsg_stack"){const wt=new N(new Jt(E.width*.42,E.width*.52,E.height,16),new rt({color:"#f1f5f9",metalness:.55,roughness:.35}));wt.position.y=E.height*.5,wt.castShadow=e==="soft",Q.add(wt);const Ft=new rt({color:"#dc2626",roughness:.45});for(const D of[E.height-3,E.height-9]){const k=new N(new Jt(E.width*.44,E.width*.46,3,16),Ft);k.position.y=D,Q.add(k)}const ee=new N(new ve(.45,8,8),new ae({color:"#ff3b3b"}));ee.position.y=E.height+.6,Q.add(ee);const Ce=new ae({color:"#e2e8f0",transparent:!0,opacity:.34,depthWrite:!1});for(let D=0;D<3;D++){const k=new N(new ve(1.4+D*.55,10,8),Ce);k.position.set(0,E.height+1.5+D*3,0),Q.add(k),h.push({mesh:k,baseY:E.height+1.4,phase:D*.33+E.x*.01})}const b=new N(new _t(7.2,11.5,9.5),new rt({map:na("#94a3b8",!0),roughness:.55}));b.position.set(0,5.75,-5.2),Q.add(b)}else if(E.style==="fin_fan"){const wt=new N(new _t(E.width,E.height,E.depth),new rt({map:na("#b0b8c2",!1),roughness:.55,metalness:.35}));wt.position.y=E.height*.5,Q.add(wt);const Ft=new rt({color:"#1e293b",roughness:.6});for(let ee=-E.width*.35;ee<=E.width*.35;ee+=E.width*.35){const Ce=new N(new Jt(2.8,3,.9,14),Ft);Ce.position.set(ee,E.height+.45,0),Q.add(Ce)}}else if(E.style==="turbine_hall"){const wt=new N(new _t(E.width,E.height,E.depth),new rt({map:na(E.color,!0),roughness:.52,metalness:.25}));wt.position.y=E.height*.5,wt.castShadow=e==="soft",wt.receiveShadow=!0,Q.add(wt);const Ft=new N(new _t(E.width+1.2,.9,E.depth+1.2),new rt({color:(gt=E.roofColor)!=null?gt:"#3b6d9c",roughness:.48,metalness:.3}));Ft.position.y=E.height+.45,Q.add(Ft)}else if(E.style==="switchyard"){const wt=new N(new _t(E.width,.22,E.depth),new rt({color:"#9ca3af",roughness:.9}));wt.position.y=.1,Q.add(wt);const Ft=new rt({color:"#475569",metalness:.55,roughness:.4});for(const D of[-10,0,10]){const k=new N(new _t(5.5,4.8,4.2),Ft);k.position.set(-5,2.4,D),Q.add(k)}const ee=new rt({color:"#cbd5e1",metalness:.72,roughness:.35}),Ce=new rt({color:"#0ea5e9",roughness:.25});for(const D of[-11,11]){const k=new N(new Jt(.45,1.8,E.height,4),ee);k.position.set(6,E.height*.5,D),Q.add(k);const W=new N(new _t(9.5,.45,.45),ee);W.position.set(6,E.height-2.6,D),Q.add(W);for(const F of[-3.5,0,3.5]){const ot=new N(new Jt(.18,.22,1.2,6),Ce);ot.position.set(6+F,E.height-3.3,D),Q.add(ot)}}const b=new er({color:"#1e293b"});for(const D of[-3.5,0,3.5]){const k=new Ne().setFromPoints([new U(6+D,E.height-3.8,-11),new U(6+D,E.height-4.8,0),new U(6+D,E.height-3.8,11)]);Q.add(new vs(k,b))}}else if(E.style==="fuel_tank"){const wt=new N(new Jt(E.width*.48,E.width*.48,E.height,18),new rt({color:E.color,metalness:.35,roughness:.38}));wt.position.y=E.height*.5,Q.add(wt);const Ft=new N(new Jt(E.width*.49,E.width*.49,1.2,18),new rt({color:"#0284c7"}));Ft.position.y=E.height*.72,Q.add(Ft);const ee=new N(new ve(E.width*.48,16,8,0,Math.PI*2,0,Math.PI*.5),new rt({color:"#cbd5e1",metalness:.45}));ee.position.y=E.height,Q.add(ee)}else if(E.style==="gatehouse"){const wt=new N(new _t(E.width,E.height,E.depth),new rt({color:E.color,roughness:.7}));wt.position.y=E.height*.5,Q.add(wt);const Ft=new N(new _t(E.width+6,.55,E.depth+3),new rt({color:(It=E.roofColor)!=null?It:"#0284c7"}));Ft.position.y=E.height+.28,Q.add(Ft)}else{const wt=E.style==="modern"||E.style==="college"||E.style==="police_station",Ft=new rt({map:wt?$x(E.color):void 0,color:wt?"#ffffff":E.color,roughness:.76}),ee=new N(new _t(E.width,E.height,E.depth),Ft);ee.position.y=E.height*.5,ee.castShadow=e==="soft",ee.receiveShadow=!0,Q.add(ee);const Ce=(Lt=E.roofColor)!=null?Lt:"#64748b",b=new N(new _t(E.width+1,.85,E.depth+1),new rt({color:Ce,roughness:.68}));if(b.position.y=E.height+.42,Q.add(b),E.style==="mosque"){const D=new N(new ve(Math.min(E.width,E.depth)*.28,16,12,0,Math.PI*2,0,Math.PI*.5),new rt({color:"#059669",roughness:.42}));D.position.y=E.height+.8,Q.add(D);const k=new N(new Jt(.65,.9,E.height+10,12),new rt({color:"#f8fafc",roughness:.55}));k.position.set(E.width*.45,(E.height+10)*.5,E.depth*.4),Q.add(k)}else if(E.style==="temple"){const D=new N(new In(E.width*.36,7.5,4),new rt({color:"#ea580c",roughness:.55}));D.rotation.y=Math.PI*.25,D.position.y=E.height+4.4,Q.add(D);const k=new N(new In(E.width*.16,4.5,4),new rt({color:"#facc15",roughness:.4}));k.rotation.y=Math.PI*.25,k.position.y=E.height+9.2,Q.add(k)}else if(E.style==="police_station"){const D=new N(new _t(E.width+.4,1.4,E.depth+.4),new rt({color:"#dc2626"}));D.position.y=E.height*.65,Q.add(D)}else if(E.style==="garage"){const D=new N(new _t(.5,5,8.2),new ae({color:"#0891b2"}));D.position.set(E.width*.5+.1,2.5,0),Q.add(D)}else if(E.style==="bazaar"){const D=new N(new _t(E.width+.8,.25,3),new rt({color:($t=E.roofColor)!=null?$t:"#dc2626",roughness:.68}));D.position.set(0,3.1,E.depth*.5+1.3),D.rotation.x=.22,Q.add(D)}}if(E.shortLabel){const wt=new N(new ze(Math.min(18,Math.max(10,E.width*.85)),2.5),new ae({map:Ql(E.shortLabel,E.style==="police_station"?"#1e3a8a":E.style==="garage"?"#0891b2":"#0f172a","#fef08a"),side:De}));wt.position.set(0,E.height+2.8,E.depth*.5+.45),Q.add(wt)}n.add(Q),E.collides!==!1&&i.push({minX:E.x-E.width*.5,maxX:E.x+E.width*.5,minZ:E.z-E.depth*.5,maxZ:E.z+E.depth*.5,height:E.height,isProtected:E.isProtectedCivic})};if(t.landmarks.forEach(St),t.garages.length>0){const E=t.garages[0];Mt=new N(new hs(4.2,5.4,28),new ae({color:"#22d3ee",side:De,transparent:!0,opacity:.88})),Mt.rotation.x=-Math.PI/2,Mt.position.set(E.x,.16,E.z),n.add(Mt)}const Ht=Kx(),Yt=new rt({map:Ht,color:"#8f694c",roughness:.9}),we=new rt({color:"#2b7d39",roughness:.68,side:De}),z=new rt({color:"#3f9644",roughness:.72,side:De}),Et=new rt({color:"#3a8839",roughness:.78}),J=new rt({color:"#4da348",roughness:.8}),et=new rt({color:"#6b4a26",roughness:.65}),ht=new ve(.24,6,5),At=jx(),Qt=(E,Q)=>{if(E<p+12||E>y-12||Math.abs(Q-t.water.canalCenterZ(E))<t.water.canalHalfWidth+9||ft(E,Q,4))return!1;for(const pt of t.roads)for(let gt=0;gt<pt.points.length-1;gt++){const It=pt.points[gt],Lt=pt.points[gt+1];if(Math.abs(It.x-Lt.x)<1){if(Math.abs(E-It.x)<pt.width*.8+3&&Q>=Math.min(It.z,Lt.z)-4&&Q<=Math.max(It.z,Lt.z)+4)return!1}else if(Math.abs(Q-It.z)<pt.width*.8+3&&E>=Math.min(It.x,Lt.x)-4&&E<=Math.max(It.x,Lt.x)+4)return!1}for(const pt of i)if(E>pt.minX-6&&E<pt.maxX+6&&Q>pt.minZ-6&&Q<pt.maxZ+6)return!1;return!0};let Re=0,Oe=2026;const Bt=()=>(Oe=Oe*16807%2147483647,(Oe-1)/2147483646);for(let E=0;E<900&&Re<128;E++){const Q=p+16+Bt()*(M-32),pt=-335+Bt()*655;if(!Qt(Q,pt))continue;const gt=new pe;if(gt.position.set(Q,0,pt),Bt()>.42){const It=8.5+Bt()*4.5,Lt=new N(new Jt(.18,.42,It,8),Yt);Lt.position.y=It*.5,Lt.rotation.z=(Bt()-.5)*.14,Lt.castShadow=e==="soft",gt.add(Lt);const $t=new pe;$t.position.y=It;for(let wt=0;wt<3;wt++){const Ft=new N(ht,et),ee=wt*Math.PI*2/3;Ft.position.set(Math.cos(ee)*.34,-.35,Math.sin(ee)*.34),$t.add(Ft)}for(let wt=0;wt<8;wt++){const Ft=new N(At,wt%2===0?we:z);Ft.rotation.y=wt*Math.PI*2/8,Ft.rotation.x=.08,$t.add(Ft)}for(let wt=0;wt<4;wt++){const Ft=new N(At,z);Ft.scale.set(.76,.78,.72),Ft.rotation.y=wt*Math.PI*2/4+.39,Ft.rotation.x=-.38,$t.add(Ft)}gt.add($t),c.push({group:$t,phase:Bt()*Math.PI*2})}else{const It=5.4+Bt()*2.8,Lt=new N(new Jt(.3,.48,It,8),Yt);Lt.position.y=It*.5,Lt.castShadow=e==="soft",gt.add(Lt);const $t=3.4+Bt()*1.4,wt=new N(new ve($t,12,10),Et);wt.scale.set(1.25,.65,1.25),wt.position.y=It+1.1,wt.castShadow=e==="soft",gt.add(wt);const Ft=new N(new ve($t*.68,10,8),J);Ft.scale.set(1.18,.7,1.12),Ft.position.set($t*.3,It+1.9,-$t*.18),gt.add(Ft)}n.add(gt),Re++}const qe=900,Ze=new Float32Array(qe*3);for(let E=0;E<qe;E++)Ze[E*3]=(Math.random()-.5)*120,Ze[E*3+1]=Math.random()*44,Ze[E*3+2]=(Math.random()-.5)*120;const fi=new Ne;fi.setAttribute("position",new He(Ze,3));const Di=new so({color:"#bae6fd",size:.42,transparent:!0,opacity:.68,depthWrite:!1}),Xe=new lc(fi,Di);Xe.visible=!1,r.add(Xe),r.add(n);const Je=(E,Q)=>{for(const pt of t.bridges)if(Math.abs(E-pt.x)<=pt.width*.5+.5&&Math.abs(Q-pt.z)<=pt.length*.5+1.5)return!0;return!1};return{group:n,colliders:i,waterMeshes:s,streetlampMaterials:o,garageRing:Mt,flareFlame:Pt,ambientBoats:a,palmCrowns:c,clouds:l,roadMaterials:u,rainPoints:Xe,sunLight:_,hemiLight:m,skyMesh:f,sunOrb:g,getGroundHeight:(E,Q)=>{for(const pt of t.bridges)if(Math.abs(E-pt.x)<=pt.width*.5+.5&&Math.abs(Q-pt.z)<=pt.length*.5+1){const gt=Math.abs(Q-pt.z),It=pt.length*.26;if(gt<=It)return pt.deckHeight;const Lt=pt.length*.24,$t=Math.max(0,Math.min(1,1-(gt-It)/Lt));return pt.deckHeight*$t}return 0},isWaterAt:(E,Q)=>{if(Je(E,Q))return!1;if(E<t.water.tetuliaMaxX+2||E>t.water.meghnaMinX-2||Math.abs(Q-t.water.canalCenterZ(E))<t.water.canalHalfWidth-1.5)return!0;for(const pt of t.ponds)if(Math.abs(E-pt.x)<pt.width*.46&&Math.abs(Q-pt.z)<pt.depth*.46)return!0;return!1},isOnBridge:Je,update(E,Q,pt,gt,It,Lt,$t){Z.offset.y=Q*.045%1,Z.offset.x=Math.sin(Q*.28)*.05;const wt=gt==="monsoon"?.14:.055;for(const F of c)F.group.rotation.z=Math.sin(Q*1.9+F.phase)*wt,F.group.rotation.x=Math.cos(Q*1.5+F.phase)*wt*.6;for(const F of a)F.mesh.position.z=F.baseZ+Math.sin(Q*F.speed+F.phase)*F.range,F.mesh.rotation.z=Math.sin(Q*1.8+F.phase)*.04;if(Mt){const F=1+Math.sin(Q*4)*.09;Mt.scale.set(F,F,1)}if(Pt){const F=.85+Math.sin(Q*18)*.25;Pt.scale.set(F,.9+Math.cos(Q*15)*.22,F)}for(const F of h){const ot=(Q*.16+F.phase)%1;F.mesh.position.y=F.baseY+ot*14,F.mesh.position.x=ot*3.8;const vt=.75+ot*1.65;F.mesh.scale.set(vt,vt*.85,vt)}const Ft=d.update(E,Q,pt,gt,It,Lt,$t),{timeLabel:ee,isNight:Ce,isSunset:b,wet:D,lightningFlash:k}=Ft;let W="CLEAR";for(const F of u)F.roughness=D?.34:.78,F.metalness=D?.25:.08;if(D){W=gt==="monsoon"?"MONSOON":"RAIN",Xe.visible=!0,Xe.position.set(Lt,0,$t);const F=Xe.geometry.attributes.position,ot=gt==="monsoon"?68:48;for(let vt=0;vt<F.count;vt++){let bt=F.getY(vt)-ot*E;bt<0&&(bt=44),F.setY(vt,bt)}F.needsUpdate=!0,Xe.material.opacity=gt==="monsoon"?.84:.52}else Xe.visible=!1;return Nt.color.set(Ce||b||gt==="monsoon"?"#fde047":"#cbd5e1"),{timeLabel:ee,weatherLabel:W,isNight:Ce,lightningFlash:k}}}}const ks={gold:16436245,cyan:2282478,red:15680580,green:2278750};class tv{constructor(t){lt(this,"scene");lt(this,"overheadArrow");lt(this,"overheadMat");lt(this,"beaconGroup");lt(this,"beaconBeamMat");lt(this,"beaconRing");lt(this,"beaconRingMat");lt(this,"pathChevrons",[]);lt(this,"pathMat");lt(this,"active",!1);lt(this,"currentRole","gold");lt(this,"chevronCount",7);this.scene=t,this.overheadArrow=new pe,this.overheadMat=new ae({color:ks.gold,transparent:!0,opacity:.94});const e=new N(new In(.48,1.15,4),this.overheadMat);e.rotation.x=Math.PI/2,e.position.z=.65,this.overheadArrow.add(e);const n=new N(new Jt(.18,.22,.85,8),this.overheadMat);n.rotation.x=Math.PI/2,n.position.z=-.18,this.overheadArrow.add(n);const i=new N(new hs(.58,.72,18),new ae({color:16777215,transparent:!0,opacity:.45,side:De}));i.rotation.x=Math.PI/2,this.overheadArrow.add(i),this.overheadArrow.visible=!1,this.scene.add(this.overheadArrow),this.beaconGroup=new pe,this.beaconBeamMat=new ae({color:ks.gold,transparent:!0,opacity:.34,side:De,depthWrite:!1});const s=new N(new Jt(1.15,2.5,72,16,1,!0),this.beaconBeamMat);s.position.y=36,this.beaconGroup.add(s),this.beaconRingMat=new ae({color:ks.gold,side:De,transparent:!0,opacity:.88}),this.beaconRing=new N(new hs(3.2,4.8,28),this.beaconRingMat),this.beaconRing.rotation.x=-Math.PI/2,this.beaconRing.position.y=.24,this.beaconGroup.add(this.beaconRing);const o=new N(new hs(1.4,2,24),this.beaconRingMat);o.rotation.x=-Math.PI/2,o.position.y=.26,this.beaconGroup.add(o),this.beaconGroup.visible=!1,this.scene.add(this.beaconGroup),this.pathMat=new ae({color:ks.gold,transparent:!0,opacity:.72,side:De,depthWrite:!1});const a=new Bh;a.moveTo(0,1.3),a.lineTo(1.25,-.5),a.lineTo(.65,-.9),a.lineTo(0,.25),a.lineTo(-.65,-.9),a.lineTo(-1.25,-.5),a.closePath();const c=new fc(a);c.rotateX(-Math.PI/2);for(let l=0;l<this.chevronCount;l++){const u=new pe,h=new N(c,this.pathMat);u.add(h),u.visible=!1,this.scene.add(u),this.pathChevrons.push(u)}}hide(){this.active=!1,this.overheadArrow.visible=!1,this.beaconGroup.visible=!1;for(const t of this.pathChevrons)t.visible=!1}update(t,e,n,i,s,o,a,c,l,u,h){if(this.active=!0,l!==this.currentRole){this.currentRole=l;const M=ks[l];this.overheadMat.color.setHex(M),this.beaconBeamMat.color.setHex(M),this.beaconRingMat.color.setHex(M),this.pathMat.color.setHex(M)}const d=o-e,f=c-i,g=Math.hypot(d,f),_=Math.atan2(d,f),m=s?4.4:2.95;this.overheadArrow.visible=g>5,this.overheadArrow.position.set(e,n+m+Math.sin(t*4.5)*.22,i),this.overheadArrow.rotation.set(.18,_,0);const p=s?1.25:.92;if(this.overheadArrow.scale.setScalar(p),this.beaconGroup.visible=u,u){this.beaconGroup.position.set(o,a,c),this.beaconRing.rotation.z=t*1.4;const M=1+Math.sin(t*4.2)*.1;this.beaconRing.scale.set(M,M,1),this.beaconBeamMat.opacity=.24+Math.sin(t*3.2)*.08}const y=Math.min(g-4,56);if(y>8){const M=t*1.4%1;for(let x=0;x<this.chevronCount;x++){const T=6+(x+M)/this.chevronCount*y,A=e+d/g*T,I=i+f/g*T,w=h(A,I)+.22,v=this.pathChevrons[x];v.visible=!0,v.position.set(A,w,I),v.rotation.y=_}}else for(const M of this.pathChevrons)M.visible=!1;return g}isActive(){return this.active}}class iv{constructor(t,e,n,i,s){lt(this,"canvas");lt(this,"renderer");lt(this,"scene");lt(this,"camera");lt(this,"sound");lt(this,"settings");lt(this,"save");lt(this,"map");lt(this,"world");lt(this,"screen","splash");lt(this,"cameraMode","live");lt(this,"elapsed",0);lt(this,"lastTime",0);lt(this,"rafId",0);lt(this,"entityCounter",1);lt(this,"fpsFrames",0);lt(this,"fpsAccum",0);lt(this,"currentFps",60);lt(this,"playerRig");lt(this,"playerX",-40);lt(this,"playerY",0);lt(this,"playerZ",-26);lt(this,"playerVelY",0);lt(this,"playerYaw",Math.PI);lt(this,"playerHp",100);lt(this,"playerMaxHp",100);lt(this,"playerArmor",60);lt(this,"playerMaxArmor",100);lt(this,"playerEnergy",1);lt(this,"playerRecoil",0);lt(this,"playerDead",!1);lt(this,"playerVehicle",null);lt(this,"currentWeaponIdx",1);lt(this,"ammoMap",{fist:-1,pistol:-1,smg:180,shotgun:48,ar:150,grenade:8});lt(this,"fireCooldown",0);lt(this,"damageFlash",0);lt(this,"shakeAmount",0);lt(this,"hitstopTimer",0);lt(this,"playerKnockVx",0);lt(this,"playerKnockVz",0);lt(this,"playerStaggerTimer",0);lt(this,"playerTumbleTimer",0);lt(this,"playerHitCooldown",0);lt(this,"globalHornCooldown",0);lt(this,"globalCrashCooldown",0);lt(this,"camYaw",Math.PI);lt(this,"camPitch",.28);lt(this,"camCurrentPos",new U(-40,8,-14));lt(this,"camCurrentLook",new U(-40,2,-26));lt(this,"wantedHeat",0);lt(this,"wantedEvadeTimer",0);lt(this,"policeSpawnTimer",0);lt(this,"npcs",[]);lt(this,"vehicles",[]);lt(this,"tracers",[]);lt(this,"particles",[]);lt(this,"grenades",[]);lt(this,"unionBarriers",[]);lt(this,"extraColliders",[]);lt(this,"activeMission",null);lt(this,"missionStartTime",0);lt(this,"nav3d");lt(this,"contrabandCrate");lt(this,"statusBanner",null);lt(this,"statusBannerTimer",0);lt(this,"toastMessage",null);lt(this,"toastType","info");lt(this,"toastTimer",0);lt(this,"input",{moveX:0,moveY:0,steerButtons:0,throttleButtons:0,firing:!1,sprinting:!1,drifting:!1,jumpRequested:!1,rideRequested:!1,weaponSwitchRequested:!1,cameraDeltaYaw:0,cameraDeltaPitch:0});lt(this,"onHudUpdate");lt(this,"onFirstFrame");lt(this,"firstFrameFired",!1);lt(this,"hudEmitAccum",0);lt(this,"particleGeo",new ve(.45,6,6));lt(this,"projVec",new U);lt(this,"loop",t=>{var i,s;if(this.rafId=requestAnimationFrame(this.loop),!this.world)return;const e=(t-this.lastTime)/1e3;this.lastTime=t;const n=Math.min(e,.05);this.elapsed+=n,this.fpsFrames++,this.fpsAccum+=e,this.fpsAccum>=.5&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0);try{const o=this.screen==="playing"?this.playerX:-20,a=this.screen==="playing"?this.playerZ:-30,c=this.world.update(n,this.elapsed,this.settings.timeOfDay,this.settings.weather,this.settings.dynamicShadows,o,a);if(c.lightningFlash&&this.sound.playThunder(),this.screen==="playing")this.stepSimulation(n,c.isNight);else if(this.screen==="splash"||this.screen==="menu"){const l=this.elapsed*.14,u=-18+Math.sin(l)*95,h=-45+Math.cos(l)*95;this.camera.position.set(u,48+Math.sin(this.elapsed*.35)*6,h),this.camera.lookAt(-12,4,-55);for(const d of this.vehicles)d.rig.updateVisuals(n,this.elapsed,6,0,d.hp/d.maxHp,c.isNight,d.isPolice)}this.renderer.render(this.scene,this.camera),this.firstFrameFired||(this.firstFrameFired=!0,(i=this.onFirstFrame)==null||i.call(this)),this.hudEmitAccum+=n,this.hudEmitAccum>=.05&&(this.hudEmitAccum=0,this.emitHud(c.timeLabel,c.weatherLabel))}catch(o){const a=o instanceof Error?`${o.message}
${(s=o.stack)!=null?s:""}`:String(o);this.reportRuntimeError("FRAME LOOP ERROR",a),cancelAnimationFrame(this.rafId)}});var o;this.canvas=t,this.settings=e,this.save={...nu,...n},this.cameraMode=e.defaultCameraMode,this.onHudUpdate=i,this.onFirstFrame=s,this.sound=new V_(e),this.map=iu(this.save.selectedMapId),this.renderer=this.createSafeRenderer(t),this.renderer.shadowMap.enabled=e.dynamicShadows==="soft",this.renderer.shadowMap.type=nh,this.renderer.outputColorSpace=Me,this.renderer.toneMapping=sh,this.renderer.toneMappingExposure=1.24,t.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.reportRuntimeError("WEBGL CONTEXT LOST","WebGL context was interrupted on this device.")},!1),this.scene=new Fd,this.scene.fog=new Qs("#b3d4f0",130,e.drawDistance+40),this.camera=new sn(62,window.innerWidth/Math.max(1,window.innerHeight),.6,e.drawDistance+420),this.nav3d=new tv(this.scene),this.contrabandCrate=new N(new _t(2.2,1.4,2.2),new rt({color:"#06b6d4",emissive:"#0891b2",emissiveIntensity:.65})),this.contrabandCrate.visible=!1,this.scene.add(this.contrabandCrate);try{this.buildWorld()}catch(a){const c=a instanceof Error?`${a.message}
${(o=a.stack)!=null?o:""}`:String(a);this.reportRuntimeError("WORLD INIT ERROR",c)}this.resize(),window.addEventListener("resize",()=>this.resize()),this.lastTime=performance.now(),this.loop(this.lastTime)}reportRuntimeError(t,e){window.__bootDebug&&typeof window.__bootDebug.error=="function"?window.__bootDebug.error(t,e):typeof window.__showRuntimeError=="function"?window.__showRuntimeError(t,e):console.error(`[${t}] ${e}`)}createSafeRenderer(t){const e={antialias:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1},n=t.getContext("webgl2",e)||t.getContext("webgl",e)||t.getContext("experimental-webgl",e);if(!n)throw new Error("WebGL is unavailable on this device or emulator GPU.");try{return new zl({canvas:t,context:n,antialias:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1})}catch{return new zl({canvas:t,antialias:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1})}}buildWorld(){this.world=Qx(this.scene,this.map,this.settings.dynamicShadows),this.playerRig=$l("player"),this.playerX=this.map.playerSpawn.x,this.playerZ=this.map.playerSpawn.z,this.playerYaw=this.map.playerSpawn.yaw,this.camYaw=this.playerYaw,this.playerY=this.world.getGroundHeight(this.playerX,this.playerZ),this.playerRig.root.position.set(this.playerX,this.playerY,this.playerZ),this.scene.add(this.playerRig.root);for(const i of this.map.vehicleSpawns)this.spawnVehicle(i.type,i.x,i.z,i.yaw,{color:i.color,isPolice:i.isPolice,isTraffic:!i.isParked&&i.type!=="boat"});[[-32,-62],[-50,-76],[-28,-32],[-66,-18],[42,114],[62,128],[-146,-64],[-138,112],[160,116],[156,-64],[-22,238],[-58,250],[-216,-128],[-218,24],[216,16],[218,-50],[24,-84],[30,-90],[-86,-42],[14,-14]].forEach(([i,s],o)=>{this.spawnNpc("civilian",i,s,o)}),[[-68,-94],[-86,-88],[-46,-98],[-34,-112]].forEach(([i,s],o)=>{this.spawnNpc("police",i,s,o)}),[[34,-206],[56,-204],[72,-214],[176,-206],[-20,234],[8,238],[212,8],[228,28],[234,4]].forEach(([i,s],o)=>{this.spawnNpc("rival",i,s,o)}),this.buildUnionBarriers(),this.buildExtraWorldColliders()}getVehicleMass(t){switch(t){case"bike":return .38;case"cng":return .72;case"sports":return 1.15;case"boat":return 1.35;case"police":return 1.55;case"pickup":return 1.9;case"bus":return 3.5}}getRoadLaneOffset(t){return t>=14?3.35:t>=12?2.85:t>=11?2.55:2.3}computeLeftLanePos(t,e,n,i){return n==="z"?t+i*e:t-i*e}findClosestRoadSegment(t,e,n){let i=1/0,s={center:n==="z"?t:e,halfOffset:2.6,min:n==="z"?-280:-210,max:n==="z"?280:210};for(const o of this.map.roads)for(let a=0;a<o.points.length-1;a++){const c=o.points[a],l=o.points[a+1],u=Math.abs(c.x-l.x)<1;if(n==="z"&&u){const h=Math.min(c.z,l.z),d=Math.max(c.z,l.z);if(e<h-12||e>d+12)continue;const f=Math.abs(t-c.x);f<i&&(i=f,s={center:c.x,halfOffset:this.getRoadLaneOffset(o.width),min:h+18,max:d-18})}else if(n==="x"&&!u){const h=Math.min(c.x,l.x),d=Math.max(c.x,l.x);if(t<h-12||t>d+12)continue;const f=Math.abs(e-c.z);f<i&&(i=f,s={center:c.z,halfOffset:this.getRoadLaneOffset(o.width),min:h+18,max:d-18})}}return s}buildExtraWorldColliders(){this.extraColliders=[];const t=(u,h,d,f)=>{this.extraColliders.push({minX:u-d*.5,maxX:u+d*.5,minZ:h-f*.5,maxZ:h+f*.5})};for(const u of this.map.bridges){const h=u.length*.52,d=u.length*.24;for(const f of[-1,1]){const g=u.x+f*(u.width*.48);t(g,u.z,.75,h+d*2)}}t(52,-268,138,.9),t(121,-234,.9,68),t(-18,-234,.9,68),t(8,-200,52,.9),t(86,-200,68,.9),t(this.map.gasFlare.x,this.map.gasFlare.z,2.2,2.2);for(const u of this.map.footballFields){for(const h of[-1,1])t(u.x+h*(u.width*.5+2.4),u.z,.45,u.length+4);u.hasBleachers&&t(u.x-u.width*.5-4.8,u.z,2.6,16);for(const h of[-1,1]){const d=u.z+h*(u.length*.5-1.5);t(u.x-4.2,d,.55,.55),t(u.x+4.2,d,.55,.55)}}const e=this.map.water.tetuliaMaxX,n=this.map.water.meghnaMinX,i=n-e,s=(u,h,d=0)=>{for(const f of this.map.exclusionZones)if(u>=f.minX-d&&u<=f.maxX+d&&h>=f.minZ-d&&h<=f.maxZ+d)return!0;return!1},o=(u,h)=>{if(u<e+12||u>n-12||Math.abs(h-this.map.water.canalCenterZ(u))<this.map.water.canalHalfWidth+9||s(u,h,4))return!1;for(const d of this.map.roads)for(let f=0;f<d.points.length-1;f++){const g=d.points[f],_=d.points[f+1];if(Math.abs(g.x-_.x)<1){if(Math.abs(u-g.x)<d.width*.8+3&&h>=Math.min(g.z,_.z)-4&&h<=Math.max(g.z,_.z)+4)return!1}else if(Math.abs(h-g.z)<d.width*.8+3&&u>=Math.min(g.x,_.x)-4&&u<=Math.max(g.x,_.x)+4)return!1}for(const d of this.world.colliders)if(u>d.minX-6&&u<d.maxX+6&&h>d.minZ-6&&h<d.maxZ+6)return!1;return!0};let a=0,c=2026;const l=()=>(c=c*16807%2147483647,(c-1)/2147483646);for(let u=0;u<900&&a<128;u++){const h=e+16+l()*(i-32),d=-335+l()*655;o(h,d)&&(l()>.42?(l(),l(),l()):(l(),l()),t(h,d,1,1),a++)}}buildUnionBarriers(){const t=document.createElement("canvas");t.width=256,t.height=32;const e=t.getContext("2d");for(let a=0;a<8;a++)e.fillStyle=a%2===0?"#ef4444":"#facc15",e.fillRect(a*32,0,32,32);const n=new cn(t);n.wrapS=un,n.repeat.set(3,1);const i=new rt({map:n,roughness:.45,metalness:.15}),s=new rt({color:"#334155",roughness:.65,metalness:.35}),o=new rt({color:"#94a3b8",roughness:.85});for(const a of this.map.unions)if(!(a.defaultUnlocked||a.barriers.length===0))for(const c of a.barriers){const l=new pe,u=this.world.getGroundHeight(c.x,c.z);l.position.set(c.x,u,c.z),l.rotation.y=c.rotationY;const h=c.width*.5,d=new N(new _t(1.4,.9,1.4),o);d.position.set(-h,.45,0);const f=new N(new _t(1.4,.9,1.4),o);f.position.set(h,.45,0);const g=new N(new _t(.45,3.6,.45),s);g.position.set(-h,2.25,0);const _=new N(new _t(.45,3.6,.45),s);_.position.set(h,2.25,0);const m=new N(new _t(c.width+.2,.42,.32),i);m.position.set(0,1.25,0);const p=document.createElement("canvas");p.width=512,p.height=112;const y=p.getContext("2d");y.fillStyle="#0f172a",y.fillRect(0,0,512,112),y.strokeStyle="#facc15",y.lineWidth=6,y.strokeRect(4,4,504,104),y.fillStyle="#facc15",y.font="bold 34px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(a.name.toUpperCase(),256,38),y.fillStyle="#38bdf8",y.font="bold 30px sans-serif",y.fillText(`LOCKED • ৳ ${a.unlockCost.toLocaleString()}`,256,78);const M=new cn(p);M.colorSpace=Me;const x=new ae({map:M}),C=new N(new ze(Math.min(c.width-1,9.2),2),x);C.position.set(0,3.9,.26);const T=new N(new ze(Math.min(c.width-1,9.2),2),x);T.position.set(0,3.9,-.26),T.rotation.y=Math.PI;const A=new N(new _t(Math.min(c.width-1,9.2)+.3,2.2,.48),s);A.position.set(0,3.9,0);const I=new N(new ve(.32,10,10),new ae({color:"#ef4444"}));I.position.set(0,5.25,0),l.add(d,f,g,_,m,A,C,T,I),this.scene.add(l);const w=Math.abs(Math.sin(c.rotationY))>.7,v=w?.9:h+.5,L=w?h+.5:.9;this.unionBarriers.push({unionId:a.id,unionName:a.name,cost:a.unlockCost,unlockMissionId:a.unlockMissionId,def:c,group:l,barMesh:m,beaconLight:I,minX:c.x-v,maxX:c.x+v,minZ:c.z-L,maxZ:c.z+L})}this.refreshBarrierVisibility()}isUnionUnlocked(t){return t==="borhanuddin_pourashava"?!0:this.save.unlockedUnions.includes(t)}isBarrierBlocking(t){return!(this.isUnionUnlocked(t.unionId)||this.activeMission&&t.unlockMissionId===this.activeMission.id)}refreshBarrierVisibility(){for(const t of this.unionBarriers){const e=this.isBarrierBlocking(t);t.barMesh.visible=e,t.beaconLight.visible=e,this.isUnionUnlocked(t.unionId)?t.group.visible=!1:t.group.visible=!0}}unlockUnion(t){const e=this.map.unions.find(n=>n.id===t);return!e||this.isUnionUnlocked(t)?!1:this.save.cash<e.unlockCost?(this.sound.playClick(),this.showToast(`NEED ৳ ${e.unlockCost.toLocaleString()} FOR ${e.name.toUpperCase()}`,"warn"),!1):(this.save.cash-=e.unlockCost,this.save.unlockedUnions.push(t),gi(this.save),this.refreshBarrierVisibility(),this.sound.playCash(),this.haptic(65),this.showToast(`${e.name.toUpperCase()} UNLOCKED!`,"cash"),!0)}resetUnions(){this.save.unlockedUnions=["borhanuddin_pourashava"],gi(this.save),this.refreshBarrierVisibility(),this.showToast("UNIONS RESET TO POURASHAVA","info")}getNearbyLockedUnion(){if(this.screen!=="playing")return null;let t=null,e=14.5;for(const n of this.unionBarriers){if(!this.isBarrierBlocking(n))continue;const i=Math.hypot(this.playerX-n.def.x,this.playerZ-n.def.z);i<e&&(e=i,t=n)}return t?{id:t.unionId,name:t.unionName,cost:t.cost,canAfford:this.save.cash>=t.cost,roadName:t.def.roadName}:null}spawnVehicle(t,e,n,i,s){const o=ke[t],a=Hx(t,s==null?void 0:s.color),c=Math.abs(Math.sin(i))>.7?"x":"z",l=c==="x"?Math.sin(i)>=0?1:-1:Math.cos(i)>=0?1:-1,u=!!(s!=null&&s.isTraffic),h=!!(s!=null&&s.isConvoy);let d=e,f=n,g=c==="z"?e:n,_=2.6,m=c==="z"?-280:-210,p=c==="z"?280:210,y=c==="z"?e:n;if(u||h){const T=this.findClosestRoadSegment(e,n,c);g=T.center,_=T.halfOffset,m=T.min,p=T.max,y=this.computeLeftLanePos(g,_,c,l),c==="z"?d=y:f=y}const M=o.isWater?this.map.waterLevel:this.world.getGroundHeight(d,f);a.root.position.set(d,M,f),a.root.rotation.y=i,this.scene.add(a.root);const x=t==="bus"?8.2:t==="pickup"?9.4:t==="cng"?7.8:t==="sports"?11.8:9.8,C={id:this.entityCounter++,type:t,rig:a,x:d,y:M,z:f,yaw:i,speed:0,steer:0,hp:o.maxHp,maxHp:o.maxHp,mass:this.getVehicleMass(t),isPolice:!!(s!=null&&s.isPolice||t==="police"),isTraffic:u,isConvoy:h,trafficDir:l,trafficAxis:c,lanePos:y,roadCenter:g,roadHalfOffset:_,roadMin:m,roadMax:p,cruiseSpeed:x,knockVx:0,knockVz:0,angularVel:0,hornCooldown:.8+Math.random()*1.2,crashCooldown:0,destroyed:!1,sirenActive:!1,occupiedByPlayer:!1,shootCooldown:1.5};return this.vehicles.push(C),C}spawnNpc(t,e,n,i=0,s){const o=$l(t,i),a=this.world.getGroundHeight(e,n);o.root.position.set(e,a,n),this.scene.add(o.root);const c=t==="rival"?85:t==="police"?95:45,l={id:this.entityCounter++,role:t,rig:o,x:e,y:a,z:n,yaw:Math.random()*Math.PI*2,hp:c,maxHp:c,speed:t==="civilian"?2.4:4.2,alive:!0,panicTimer:0,shootCooldown:.9+Math.random()*1.1,patrolTargetX:e+(Math.random()-.5)*26,patrolTargetZ:n+(Math.random()-.5)*26,recoil:0,missionTag:s,respawnTimer:0,knockVx:0,knockVz:0,velY:0,staggerTimer:0,tumbleTimer:0,hitCooldown:0};return this.npcs.push(l),l}setScreen(t){this.screen=t,t==="playing"&&(this.sound.unlock(),this.sound.playClick())}toggleCameraMode(){return this.cameraMode=this.cameraMode==="live"?"drone":"live",this.sound.playClick(),this.haptic(25),this.showToast(this.cameraMode==="live"?"CAMERA: LIVE 3RD-PERSON":"CAMERA: DRONE OVERHEAD","info"),this.cameraMode}updateSettings(t){this.settings=t,this.sound.updateSettings(t),this.renderer.shadowMap.enabled=t.dynamicShadows==="soft",this.camera.far=t.drawDistance+380,this.camera.updateProjectionMatrix(),this.scene.fog instanceof Qs&&(this.scene.fog.far=t.drawDistance),this.resize()}getSave(){return this.save}updateInput(t){Object.assign(this.input,t)}requestRide(){this.input.rideRequested=!0}requestJump(){this.input.jumpRequested=!0}requestWeaponSwitch(){this.input.weaponSwitchRequested=!0}addCameraDrag(t,e){const n=this.settings.cameraSensitivity*.006;this.input.cameraDeltaYaw-=t*n,this.input.cameraDeltaPitch=Ee.clamp(this.input.cameraDeltaPitch+e*n,-.8,.8)}startFreeRoam(){this.activeMission=null,this.nav3d.hide(),this.contrabandCrate.visible=!1,this.statusBanner=null,this.clearMissionEntities(),this.refreshBarrierVisibility(),this.screen="playing",this.sound.unlock(),this.showToast("BORHANUDDIN FREE ROAM — PRESS RIDE NEAR VEHICLES","info")}startMission(t){var n,i,s,o,a,c;const e=this.map.missions.find(l=>l.id===t);if(e){if(this.sound.unlock(),this.clearMissionEntities(),this.statusBanner=null,this.missionStartTime=this.elapsed,this.screen="playing",this.playerVehicle&&(this.playerVehicle.occupiedByPlayer=!1,this.playerVehicle=null),this.playerDead=!1,this.playerHp=this.playerMaxHp,this.playerArmor=85,this.playerX=e.startX,this.playerZ=e.startZ,this.playerYaw=e.startYaw,this.camYaw=e.startYaw,this.playerY=this.world.getGroundHeight(this.playerX,this.playerZ),e.startVehicle){const l=this.spawnVehicle(e.startVehicle,e.startX,e.startZ,e.startYaw,{color:t===1?"#f59e0b":t===4?"#ef4444":"#38bdf8"});this.enterVehicle(l)}this.wantedHeat=t===2?3:0,this.wantedEvadeTimer=0,t===1?this.activeMission={id:1,title:e.title,subtitle:e.subtitle,objectiveText:"Cross Deula Talukder Hat Bridge",timerRemaining:(n=e.timerSeconds)!=null?n:80,timerTotal:(i=e.timerSeconds)!=null?i:80,progressCurrent:0,progressTarget:2,stepIndex:1,stepTotal:2,distanceMeters:0,waypointRole:"gold",targetX:-40,targetZ:44,targetLabel:"DEULA BRIDGE",phase:0}:t===2?(this.spawnPoliceChaser(-225,-180),this.spawnPoliceChaser(-225,-70),this.activeMission={id:2,title:e.title,subtitle:e.subtitle,objectiveText:"Escape to Gangapur Ghat safe zone",timerRemaining:(s=e.timerSeconds)!=null?s:95,timerTotal:(o=e.timerSeconds)!=null?o:95,progressCurrent:0,progressTarget:1,stepIndex:1,stepTotal:1,distanceMeters:0,waypointRole:"green",targetX:-242,targetZ:18,targetLabel:"GANGAPUR GHAT",phase:0}):t===3?(this.spawnNpc("rival",30,-210,0,3),this.spawnNpc("rival",52,-212,1,3),this.spawnNpc("rival",68,-206,2,3),this.spawnNpc("rival",46,-238,3,3),this.contrabandCrate.position.set(62,.8,-230),this.contrabandCrate.visible=!0,this.activeMission={id:3,title:e.title,subtitle:e.subtitle,objectiveText:"Eliminate Power Plant guards (0/4)",timerRemaining:null,timerTotal:null,progressCurrent:0,progressTarget:4,stepIndex:1,stepTotal:2,distanceMeters:0,waypointRole:"red",targetX:52,targetZ:-214,targetLabel:"POWER PLANT YARD",phase:0}):t===4?(this.spawnVehicle("pickup",-40,-125,0,{color:"#991b1b",isConvoy:!0}),this.spawnVehicle("pickup",-40,-108,0,{color:"#7f1d1d",isConvoy:!0}),this.activeMission={id:4,title:e.title,subtitle:e.subtitle,objectiveText:"Destroy rival convoy trucks (0/2)",timerRemaining:(a=e.timerSeconds)!=null?a:120,timerTotal:(c=e.timerSeconds)!=null?c:120,progressCurrent:0,progressTarget:2,stepIndex:1,stepTotal:1,distanceMeters:0,waypointRole:"red",targetX:-40,targetZ:-115,targetLabel:"CONVOY",phase:0}):t===5&&(this.spawnNpc("rival",226,4,0,5),this.spawnNpc("rival",238,18,1,5),this.spawnNpc("rival",228,34,2,5),this.spawnNpc("rival",240,-8,3,5),this.spawnNpc("rival",244,28,4,5),this.activeMission={id:5,title:e.title,subtitle:e.subtitle,objectiveText:"Eliminate Mirzakalu Syndicate (0/5)",timerRemaining:null,timerTotal:null,progressCurrent:0,progressTarget:5,stepIndex:1,stepTotal:2,distanceMeters:0,waypointRole:"red",targetX:235,targetZ:18,targetLabel:"MIRZAKALU PORT",phase:0}),this.refreshBarrierVisibility(),this.showToast(`MISSION ${t}: ${e.title.toUpperCase()}`,"mission")}}restartActiveMission(){this.activeMission?this.startMission(this.activeMission.id):this.respawnPlayer()}respawnPlayer(){this.playerDead=!1,this.playerHp=this.playerMaxHp,this.playerArmor=60,this.wantedHeat=0,this.statusBanner=null,this.playerVehicle&&(this.playerVehicle.occupiedByPlayer=!1,this.playerVehicle=null),this.playerX=this.map.playerSpawn.x,this.playerZ=this.map.playerSpawn.z,this.playerY=this.world.getGroundHeight(this.playerX,this.playerZ),this.playerYaw=this.map.playerSpawn.yaw,this.camYaw=this.playerYaw,this.showToast("RESPAWNED AT TALUKDER HAT","info")}clearMissionEntities(){this.contrabandCrate.visible=!1,this.npcs=this.npcs.filter(t=>t.missionTag?(this.scene.remove(t.rig.root),!1):!0),this.vehicles=this.vehicles.filter(t=>t.isConvoy?(this.scene.remove(t.rig.root),!1):!0)}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=Math.min(window.devicePixelRatio||1,1.25)*this.settings.resolutionScale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}showToast(t,e){this.toastMessage=t,this.toastType=e,this.toastTimer=3.1}haptic(t){var e;if(this.settings.vibrationHaptics)try{(e=window.AndroidBridge)!=null&&e.vibrate?window.AndroidBridge.vibrate(t):navigator.vibrate&&navigator.vibrate(t)}catch{}}raiseWanted(t){const e=Math.floor(this.wantedHeat);this.wantedHeat=Math.min(5,this.wantedHeat+t),this.wantedEvadeTimer=14+this.wantedHeat*3.5,Math.floor(this.wantedHeat)>e&&(this.sound.playWantedUp(),this.haptic(60),this.showToast(`WANTED LEVEL: ${Math.floor(this.wantedHeat)} STAR`,"warn"))}spawnPoliceChaser(t,e){const n=this.spawnVehicle("police",t,e,0,{isPolice:!0});n.sirenActive=!0,this.spawnNpc("police",t+2.5,e,0)}enterVehicle(t){t.destroyed||(this.playerVehicle=t,t.occupiedByPlayer=!0,this.playerX=t.x,this.playerZ=t.z,this.playerY=t.y,this.playerYaw=t.yaw,this.playerRig.root.visible=t.type==="bike"||t.type==="boat"||t.type==="cng",this.haptic(35),this.sound.playClick(),t.isPolice&&this.raiseWanted(1.1))}exitVehicle(){if(!this.playerVehicle)return;const t=this.playerVehicle;t.occupiedByPlayer=!1;const e=ke[t.type];let n=t.x+Math.cos(t.yaw)*(e.halfWidth+1.6),i=t.z-Math.sin(t.yaw)*(e.halfWidth+1.6);if(e.isWater)n=t.x<0?Math.max(t.x,this.map.water.tetuliaMaxX+4):Math.min(t.x,this.map.water.meghnaMinX-4),i=t.z;else{const s=this.resolveStaticCollisions(n,i,.72);if(n=s.x,i=s.z,this.world.isWaterAt(n,i)){const o=t.x-Math.cos(t.yaw)*(e.halfWidth+1.6),a=t.z+Math.sin(t.yaw)*(e.halfWidth+1.6);this.world.isWaterAt(o,a)||(n=o,i=a)}}this.playerX=n,this.playerZ=i,this.playerY=this.world.getGroundHeight(n,i),this.playerKnockVx=0,this.playerKnockVz=0,this.playerStaggerTimer=0,this.playerTumbleTimer=0,this.playerRig.root.visible=!0,this.playerVehicle=null,this.haptic(25),this.sound.playClick()}findNearestEnterableVehicle(){let t=null,e=6.2;for(const n of this.vehicles){if(n.destroyed||n.occupiedByPlayer)continue;const i=Math.hypot(n.x-this.playerX,n.z-this.playerZ),s=n.type==="boat"?11.5:6.2;i<s&&i<e+(n.type==="boat"?5.5:0)&&(t=n,e=i)}return t}findAutoAimTarget(){const t=As[this.currentWeaponIdx];let n=Math.max(22,t.range+6),i=null;for(const s of this.npcs){if(!s.alive||s.role==="civilian"||s.role==="police"&&this.wantedHeat<.8&&!this.input.firing)continue;const o=Math.hypot(s.x-this.playerX,s.z-this.playerZ);o<n&&(n=o,i={x:s.x,y:s.y+1.25,z:s.z,role:s.role,hpRatio:s.hp/s.maxHp,npc:s})}for(const s of this.vehicles){if(!s.isConvoy||s.destroyed)continue;const o=Math.hypot(s.x-this.playerX,s.z-this.playerZ);o<n+16&&(n=o,i={x:s.x,y:s.y+1.2,z:s.z,role:"convoy",hpRatio:s.hp/s.maxHp,vehicle:s})}return i}fireWeapon(){const t=As[this.currentWeaponIdx];if(this.fireCooldown>0)return;const e=this.ammoMap[t.id];if(e===0){this.showToast(`${t.name.toUpperCase()} EMPTY — SWITCHING`,"warn"),this.currentWeaponIdx=1;return}e>0&&(this.ammoMap[t.id]=e-1),this.fireCooldown=1/t.fireRate,this.playerRecoil=1,this.shakeAmount=Math.min(.45,this.shakeAmount+(t.id==="shotgun"?.28:.1)),this.sound.playWeapon(t.id),this.haptic(t.id==="shotgun"?55:22);for(const o of this.npcs)o.alive&&o.role==="civilian"&&Math.hypot(o.x-this.playerX,o.z-this.playerZ)<38&&(o.panicTimer=6.5);const n=this.settings.autoAim?this.findAutoAimTarget():null;let i=this.playerYaw;n&&(i=Math.atan2(n.x-this.playerX,n.z-this.playerZ),this.playerVehicle||(this.playerYaw=i));const s=new U(this.playerX,this.playerY+1.32,this.playerZ);if(t.id==="grenade"){const o=new N(new ve(.22,8,8),new rt({color:"#15803d"}));o.position.copy(s),this.scene.add(o),this.grenades.push({mesh:o,x:s.x,y:s.y,z:s.z,vx:Math.sin(i)*20,vy:8.5,vz:Math.cos(i)*20,fuse:1.55});return}for(let o=0;o<t.pellets;o++){const a=i+(Math.random()-.5)*t.spread,c=Math.sin(a),l=Math.cos(a);let u=s.x+c*t.range,h=s.z+l*t.range,d=t.range,f=null,g=null;for(const _ of this.npcs){if(!_.alive)continue;const m=_.x-s.x,p=_.z-s.z,y=m*c+p*l;if(y<0||y>d)continue;Math.abs(m*-l+p*c)<1.15&&(d=y,f=_,g=null)}for(const _ of this.vehicles){if(_.occupiedByPlayer||_.destroyed)continue;const m=_.x-s.x,p=_.z-s.z,y=m*c+p*l;if(y<0||y>d)continue;Math.abs(m*-l+p*c)<ke[_.type].halfWidth+.9&&(d=y,g=_,f=null)}u=s.x+c*d,h=s.z+l*d,t.id!=="fist"&&this.spawnTracer(s,new U(u,s.y-.12,h),t.color),f?(this.damageNpc(f,t.damage),this.spawnBurst(f.x,f.y+1.1,f.z,"#ef4444",5)):g&&(this.damageVehicle(g,t.damage),this.spawnBurst(u,s.y-.2,h,"#facc15",4))}}damageNpc(t,e){t.alive&&(t.hp-=e,t.role==="police"?this.raiseWanted(.85):t.role==="civilian"&&this.raiseWanted(.5),t.hp<=0&&(t.alive=!1,t.hp=0,t.respawnTimer=28,this.save.totalTakedowns++,this.spawnBurst(t.x,t.y+1,t.z,"#ef4444",10),t.role==="rival"?(this.addCash(350),this.sound.playCash(),this.showToast("+৳350 SYNDICATE TAKEDOWN","cash")):t.role==="police"?(this.raiseWanted(1),this.addCash(200)):this.raiseWanted(.95),gi(this.save)))}damageVehicle(t,e){t.destroyed||(t.hp-=e,t.isPolice&&this.raiseWanted(.45),t.hp<=0&&(t.hp=0,t.destroyed=!0,this.triggerExplosion(t.x,t.y+1,t.z,10.5),t.isConvoy&&(this.addCash(1200),this.showToast("CONVOY TRUCK DESTROYED! +৳1,200","cash")),t.occupiedByPlayer&&(this.exitVehicle(),this.damagePlayer(45))))}damagePlayer(t,e){if(!(this.playerDead||this.screen!=="playing")){if(this.damageFlash=Math.min(1,this.damageFlash+Math.max(.35,Math.min(.95,t/45))),this.haptic(Math.min(160,Math.round(40+t*1.6))),this.playerArmor>0){const n=Math.min(this.playerArmor,t*.7);this.playerArmor-=n,this.playerHp-=t-n}else this.playerHp-=t;if(this.playerHp<=0){this.playerHp=0,this.playerDead=!0;const n=Math.min(this.save.cash,500);n>0&&(this.save.cash-=n,gi(this.save)),this.statusBanner={kind:"wasted",title:"WASTED",subtitle:n>0?`${e?e+" • ":""}Hospital Fee: -৳${n.toLocaleString()}`:`${e?e+" • ":""}Respawning at Talukder Hat...`},this.statusBannerTimer=3.2,this.sound.playExplosion()}}}triggerExplosion(t,e,n,i){this.sound.playExplosion(),this.shakeAmount=.85,this.haptic(140),this.spawnBurst(t,e,n,"#f97316",22),this.spawnBurst(t,e+.6,n,"#facc15",14),this.spawnBurst(t,e+1.2,n,"#374151",12);for(const o of this.npcs){if(!o.alive)continue;const a=Math.hypot(o.x-t,o.z-n);a<i&&this.damageNpc(o,140*(1-a/i))}for(const o of this.vehicles){if(o.destroyed)continue;const a=Math.hypot(o.x-t,o.z-n);a>.2&&a<i&&this.damageVehicle(o,110*(1-a/i))}const s=Math.hypot(this.playerX-t,this.playerZ-n);s<i*.85&&this.damagePlayer(55*(1-s/i))}spawnTracer(t,e,n){const i=new Ne().setFromPoints([t,e]),s=new er({color:n,transparent:!0,opacity:.9}),o=new vs(i,s);this.scene.add(o),this.tracers.push({line:o,life:.08})}spawnBurst(t,e,n,i,s){for(let o=0;o<s;o++){const a=new ae({color:i,transparent:!0,opacity:.9}),c=new N(this.particleGeo,a);c.position.set(t,e,n);const l=Math.random()*Math.PI*2,u=2.5+Math.random()*8.5;this.scene.add(c),this.particles.push({mesh:c,vx:Math.cos(l)*u,vy:2.5+Math.random()*7.5,vz:Math.sin(l)*u,life:.45+Math.random()*.4,maxLife:.85,scaleRate:1.5})}}addCash(t){this.save.cash+=t,gi(this.save)}resolveStaticCollisions(t,e,n){let i=t,s=e;const o=(c,l,u,h)=>{const d=Math.max(c,Math.min(i,l)),f=Math.max(u,Math.min(s,h)),g=i-d,_=s-f,m=g*g+_*_;if(m<n*n){const p=Math.sqrt(m);if(p>.001){const y=n-p;i+=g/p*y,s+=_/p*y}else{const y=Math.abs(i-c),M=Math.abs(l-i),x=Math.abs(s-u),C=Math.abs(h-s),T=Math.min(y,M,x,C);T===y?i=c-n:T===M?i=l+n:T===x?s=u-n:s=h+n}}};for(const c of this.world.colliders)o(c.minX,c.maxX,c.minZ,c.maxZ);for(const c of this.extraColliders)o(c.minX,c.maxX,c.minZ,c.maxZ);for(const c of this.unionBarriers)this.isBarrierBlocking(c)&&o(c.minX,c.maxX,c.minZ,c.maxZ);const a=this.map.worldHalfSize-12;return i=Ee.clamp(i,-a,a),s=Ee.clamp(s,-a,a),{x:i,z:s}}getCurrentLocation(){let t="Borhanuddin Upazila",e="Region",n=1/0;for(const i of this.map.zones){const s=Math.hypot(this.playerX-i.x,this.playerZ-i.z);s<i.radius&&s<n&&(n=s,t=i.name,e=i.type)}if(this.playerX<this.map.water.tetuliaMaxX)return{name:"Tetulia River",type:"Waterway"};if(this.playerX>this.map.water.meghnaMinX)return{name:"Meghna River",type:"Waterway"};if(this.world.isOnBridge(this.playerX,this.playerZ)){const i=this.map.bridges.find(s=>Math.abs(this.playerX-s.x)<16);if(i)return{name:i.name,type:"Bridge"}}return{name:t,type:e}}stepSimulation(t,e){var o,a,c;if(this.fireCooldown=Math.max(0,this.fireCooldown-t),this.playerRecoil=Math.max(0,this.playerRecoil-t*5.2),this.damageFlash=Math.max(0,this.damageFlash-t*2.2),this.shakeAmount=Math.max(0,this.shakeAmount-t*2.4),this.globalHornCooldown=Math.max(0,this.globalHornCooldown-t),this.globalCrashCooldown=Math.max(0,this.globalCrashCooldown-t),this.playerHitCooldown=Math.max(0,this.playerHitCooldown-t),this.playerStaggerTimer=Math.max(0,this.playerStaggerTimer-t),this.playerTumbleTimer=Math.max(0,this.playerTumbleTimer-t),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-t),this.updateCamera(t*.25);return}if(this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&(this.toastMessage=null)),this.statusBannerTimer>0&&(this.statusBannerTimer-=t,this.statusBannerTimer<=0)){const l=(o=this.statusBanner)==null?void 0:o.kind;this.statusBanner=null,l==="wasted"&&this.respawnPlayer()}if(this.input.weaponSwitchRequested&&(this.input.weaponSwitchRequested=!1,this.currentWeaponIdx=(this.currentWeaponIdx+1)%As.length,this.sound.playClick(),this.haptic(18),this.showToast(`WEAPON: ${As[this.currentWeaponIdx].name.toUpperCase()}`,"info")),this.input.rideRequested)if(this.input.rideRequested=!1,this.playerVehicle)this.exitVehicle();else{const l=this.findNearestEnterableVehicle();l?this.enterVehicle(l):this.tryUseGarage()}this.camYaw+=this.input.cameraDeltaYaw,this.camPitch=Ee.clamp(this.camPitch+this.input.cameraDeltaPitch,.14,.72),this.input.cameraDeltaYaw=0,this.input.cameraDeltaPitch=0;let n="idle";if(this.playerDead?n="die":this.playerVehicle?(this.stepPlayerVehicle(t),n="sit"):n=this.stepPlayerOnFoot(t),this.playerVehicle&&this.map.garages.length>0){const l=this.map.garages[0];Math.hypot(this.playerX-l.x,this.playerZ-l.z)<6.2&&(this.wantedHeat>0||this.playerVehicle.hp<this.playerVehicle.maxHp*.95)&&this.tryUseGarage()}!this.playerDead&&this.input.firing&&(this.fireWeapon(),this.playerVehicle||(n="aim")),this.playerVehicle?(this.playerRig.root.position.set(this.playerVehicle.x,this.playerVehicle.y+ke[this.playerVehicle.type].seatHeight*.65,this.playerVehicle.z),this.playerRig.root.rotation.y=this.playerVehicle.yaw,this.playerRig.blobShadow.visible=!1):(this.playerRig.root.position.set(this.playerX,this.playerY,this.playerZ),this.playerRig.root.rotation.y=this.playerYaw,this.playerRig.blobShadow.visible=this.settings.dynamicShadows==="blob"),this.playerRig.updateAnim(t,this.elapsed,n,this.playerRecoil,this.currentWeaponIdx>0&&!this.playerVehicle);const i=this.stepNpcs(t);this.stepVehicles(t,e),this.resolveAllVehicleCollisions(t),this.resolveAllVehicleHumanCollisions(t),this.stepWantedSystem(t,i),this.stepMissionLogic(t),this.stepFX(t),this.updateCamera(t);const s=this.playerVehicle?this.playerVehicle.speed/ke[this.playerVehicle.type].maxSpeed:0;this.sound.updateLoops(t,!!this.playerVehicle,(c=(a=this.playerVehicle)==null?void 0:a.type)!=null?c:null,s,i,Math.floor(this.wantedHeat))}tryUseGarage(){const t=this.map.garages[0];if(!t||Math.hypot(this.playerX-t.x,this.playerZ-t.z)>t.radius)return;const e=this.save.cash>=t.cost?t.cost:0;if(e>0&&this.addCash(-e),this.playerHp=this.playerMaxHp,this.playerArmor=this.playerMaxArmor,this.playerVehicle){this.playerVehicle.hp=this.playerVehicle.maxHp;const i=["#ef4444","#06b6d4","#facc15","#22c55e","#f8fafc","#a855f7"],s=i[Math.floor(Math.random()*i.length)];this.playerVehicle.rig.paintMaterials.forEach(o=>o.color.set(s))}const n=Math.floor(this.wantedHeat);this.wantedHeat=0,this.wantedEvadeTimer=0,this.sound.playCash(),this.showToast(n>0?"RESPRAYED! HEAT CLEARED & REPAIRED":"VEHICLE REPAIRED & ARMOR FULL","cash")}stepPlayerOnFoot(t){const e=this.input.moveX,n=this.input.moveY,i=Math.min(1,Math.hypot(e,n)),s=this.input.sprinting&&this.playerEnergy>.05&&i>.1;s?this.playerEnergy=Math.max(0,this.playerEnergy-t*.28):this.playerEnergy=Math.min(1,this.playerEnergy+t*.2);const o=s?11.2:6.4;if(i>.08&&this.playerTumbleTimer<=.15){const c=this.cameraMode==="live"?this.camYaw:Math.PI,l=-Math.sin(c),u=-Math.cos(c),h=Math.cos(c),d=-Math.sin(c),f=h*e+l*n,g=d*e+u*n,_=Math.hypot(f,g)||1,m=this.playerStaggerTimer>0?o*.45:o,p=this.playerX+f/_*i*m*t,y=this.playerZ+g/_*i*m*t;if(!this.world.isWaterAt(p,y)){const M=this.resolveStaticCollisions(p,y,.72);this.playerX=M.x,this.playerZ=M.z}this.playerYaw=Math.atan2(f,g)}if(Math.hypot(this.playerKnockVx,this.playerKnockVz)>.12){const c=this.playerX+this.playerKnockVx*t,l=this.playerZ+this.playerKnockVz*t;if(!this.world.isWaterAt(c,l)){const h=this.resolveStaticCollisions(c,l,.72);this.playerX=h.x,this.playerZ=h.z}const u=Math.max(0,1-t*5.2);this.playerKnockVx*=u,this.playerKnockVz*=u}const a=this.world.getGroundHeight(this.playerX,this.playerZ);return this.input.jumpRequested&&(this.input.jumpRequested=!1,this.playerY<=a+.1&&this.playerTumbleTimer<=0&&(this.playerVelY=8.4,this.haptic(20))),this.playerVelY-=21*t,this.playerY+=this.playerVelY*t,this.playerY<a&&(this.playerY=a,this.playerVelY=0),this.playerTumbleTimer>.1?"die":i>.08?s?"run":"walk":"idle"}stepPlayerVehicle(t){const e=this.playerVehicle,n=ke[e.type],i=this.settings.drivingControls==="buttons",s=i?this.input.throttleButtons:this.input.moveY,o=i?this.input.steerButtons:this.input.moveX,a=this.input.sprinting&&this.playerEnergy>.04&&s>.05;a?this.playerEnergy=Math.max(0,this.playerEnergy-t*.34):this.playerEnergy=Math.min(1,this.playerEnergy+t*.18);const c=n.maxSpeed*(a?1.38:1);if(Math.abs(s)>.06?e.speed+=s*n.accel*(a?1.45:1)*t:e.speed*=Math.max(0,1-t*(this.input.drifting?2.4:1.7)),this.input.drifting&&(e.speed*=Math.max(0,1-t*1.4),Math.abs(e.speed)>8&&!n.isWater&&this.spawnBurst(e.x,e.y+.15,e.z,"#94a3b8",1)),e.speed=Ee.clamp(e.speed,-c*.45,c),e.steer=Ee.lerp(e.steer,-o,Math.min(1,t*10)),Math.abs(e.speed)>.4){const g=e.speed>=0?1:-1,_=this.input.drifting?1.42:1;e.yaw+=e.steer*n.turnRate*_*g*Math.min(1,Math.abs(e.speed)/9)*t}e.yaw+=e.angularVel*t,e.angularVel*=Math.max(0,1-t*5.5);const l=(Math.sin(e.yaw)*e.speed+e.knockVx)*t,u=(Math.cos(e.yaw)*e.speed+e.knockVz)*t,h=e.x+l,d=e.z+u;if(n.isWater)h<this.map.water.tetuliaMaxX-1||h>this.map.water.meghnaMinX+1?(e.x=Ee.clamp(h,-this.map.worldHalfSize+15,this.map.worldHalfSize-15),e.z=Ee.clamp(d,-this.map.worldHalfSize+15,this.map.worldHalfSize-15)):e.speed*=-.25,e.y=this.map.waterLevel;else{const g=e.x+l*.5,_=e.z+u*.5;if(!this.world.isWaterAt(g,_)&&!this.world.isWaterAt(h,d)){const m=Math.max(n.halfWidth,n.halfLength*.55)+.15,p=this.resolveStaticCollisions(h,d,m);if(Math.hypot(p.x-h,p.z-d)>.12){const M=Math.abs(e.speed);if(M>3.5&&this.globalCrashCooldown<=0){const x=Math.min(1,M/28);this.sound.playCrash(x),this.globalCrashCooldown=.16,this.haptic(Math.round(30+x*75)),this.shakeAmount=Math.max(this.shakeAmount,.14+x*.36),this.spawnBurst(p.x,e.y+.9,p.z,"#fef08a",6),e.rig.applyImpactJolt(-x*.16,(Math.random()-.5)*x*.12),M>7&&this.damageVehicle(e,(M-6)*1.45)}e.speed*=.38,e.knockVx*=-.25,e.knockVz*=-.25}e.x=p.x,e.z=p.z}else Math.abs(e.speed)>4&&this.globalCrashCooldown<=0&&(this.sound.playBrakeScreech(.6),this.globalCrashCooldown=.25),e.speed*=-.28,e.knockVx*=-.2,e.knockVz*=-.2,this.showToast("RIVER EDGE — FIND A BRIDGE OR BOAT!","warn");e.y=this.world.getGroundHeight(e.x,e.z)}const f=Math.max(0,1-t*4.8);if(e.knockVx*=f,e.knockVz*=f,this.playerX=e.x,this.playerY=e.y,this.playerZ=e.z,this.playerYaw=e.yaw,this.cameraMode==="live"&&Math.abs(e.speed)>4&&Math.abs(this.input.cameraDeltaYaw)<.001){let _=e.yaw+Math.PI-this.camYaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.camYaw+=_*Math.min(1,t*2.8)}}stepNpcs(t){let e=1/0;for(const n of this.npcs){if(!n.alive){n.rig.updateAnim(t,this.elapsed,"die",0,!1),n.missionTag||(n.respawnTimer-=t,n.respawnTimer<=0&&(n.alive=!0,n.hp=n.maxHp,n.x=n.patrolTargetX,n.z=n.patrolTargetZ));continue}if(n.recoil=Math.max(0,n.recoil-t*5),n.staggerTimer=Math.max(0,n.staggerTimer-t),n.tumbleTimer=Math.max(0,n.tumbleTimer-t),n.hitCooldown=Math.max(0,n.hitCooldown-t),Math.hypot(n.knockVx,n.knockVz)>.1){const h=n.x+n.knockVx*t,d=n.z+n.knockVz*t;if(!this.world.isWaterAt(h,d)){const g=this.resolveStaticCollisions(h,d,.65);n.x=g.x,n.z=g.z}const f=Math.max(0,1-t*4.6);n.knockVx*=f,n.knockVz*=f}const s=this.world.getGroundHeight(n.x,n.z);n.y>s||n.velY>0?(n.velY-=22*t,n.y+=n.velY*t,n.y<=s&&(n.y=s,n.velY=0)):n.y=s;const o=this.playerX-n.x,a=this.playerZ-n.z,c=Math.hypot(o,a);n.role==="police"&&(e=Math.min(e,c));let l="walk";const u=n.role==="rival"||n.role==="police"&&this.wantedHeat>=.8;if(n.tumbleTimer>.15)l="die";else if(n.staggerTimer>0)l="panic";else if(n.role==="civilian"&&n.panicTimer>0){n.panicTimer-=t;const h=-o/(c||1),d=-a/(c||1),f=n.x+h*6.2*t,g=n.z+d*6.2*t;if(!this.world.isWaterAt(f,g)){const _=this.resolveStaticCollisions(f,g,.65);n.x=_.x,n.z=_.z}n.yaw=Math.atan2(h,d),l="panic"}else if(u&&c<52&&!this.playerDead){if(n.yaw=Math.atan2(o,a),c>14){const h=n.x+o/c*n.speed*t,d=n.z+a/c*n.speed*t;if(!this.world.isWaterAt(h,d)){const f=this.resolveStaticCollisions(h,d,.7);n.x=f.x,n.z=f.z}l="run"}else l="aim";n.shootCooldown-=t,n.shootCooldown<=0&&c<38&&(n.shootCooldown=n.role==="police"?1.25:1.05,n.recoil=1,this.spawnTracer(new U(n.x,n.y+1.25,n.z),new U(this.playerX,this.playerY+1.1,this.playerZ),n.role==="police"?"#38bdf8":"#ef4444"),Math.random()<(c<18?.65:.4)&&this.damagePlayer(n.role==="police"?7:9))}else{const h=n.patrolTargetX-n.x,d=n.patrolTargetZ-n.z,f=Math.hypot(h,d);if(f<2)n.patrolTargetX=n.x+(Math.random()-.5)*30,n.patrolTargetZ=n.z+(Math.random()-.5)*30;else{const g=n.x+h/f*n.speed*.55*t,_=n.z+d/f*n.speed*.55*t;if(this.world.isWaterAt(g,_))n.patrolTargetX=n.x-h*.5,n.patrolTargetZ=n.z-d*.5;else{const m=this.resolveStaticCollisions(g,_,.65);n.x=m.x,n.z=m.z}n.yaw=Math.atan2(h,d)}}n.rig.root.position.set(n.x,n.y,n.z),n.rig.root.rotation.y=n.yaw,n.rig.blobShadow.visible=this.settings.dynamicShadows==="blob",n.rig.updateAnim(t,this.elapsed,l,n.recoil,n.role!=="civilian")}return e}computeTrafficObstacleGap(t){const e=ke[t.type],n=Math.sin(t.yaw),i=Math.cos(t.yaw),s=i,o=-n,a=Math.max(16,Math.abs(t.speed)*2+e.halfLength+6);let c=1/0,l=4.2,u="none";for(const h of this.vehicles){if(h.id===t.id||h.type==="boat")continue;const d=ke[h.type],f=h.x-t.x,g=h.z-t.z,_=f*n+g*i;if(_<=.2||_>a+d.halfLength||Math.abs(f*s+g*o)>e.halfWidth+d.halfWidth+.85)continue;const p=_-e.halfLength-d.halfLength;p<c&&(c=p,l=3.6,u="vehicle")}for(const h of this.unionBarriers){if(!this.isBarrierBlocking(h))continue;const d=h.def.x-t.x,f=h.def.z-t.z,g=d*n+f*i;if(g<=.2||g>a+2||Math.abs(d*s+f*o)>h.def.width*.55+e.halfWidth)continue;const m=g-e.halfLength-1;m<c&&(c=m,l=4,u="barrier")}if(!this.playerVehicle&&!this.playerDead){const h=this.playerX-t.x,d=this.playerZ-t.z,f=h*n+d*i;if(f>.2&&f<a&&Math.abs(h*s+d*o)<e.halfWidth+1.05){const _=f-e.halfLength-.65;_<c&&(c=_,l=3.2,u="human")}}for(const h of this.npcs){if(!h.alive)continue;const d=h.x-t.x,f=h.z-t.z,g=d*n+f*i;if(g<=.2||g>a||Math.abs(d*s+f*o)>e.halfWidth+.95)continue;const m=g-e.halfLength-.6;m<c&&(c=m,l=3,u="human")}return{nearestGap:c,safeGap:l,lookAhead:a,obstacleKind:u}}stepVehicles(t,e){for(const n of this.vehicles){if(n.hornCooldown=Math.max(0,n.hornCooldown-t),n.crashCooldown=Math.max(0,n.crashCooldown-t),n.destroyed){n.speed*=Math.max(0,1-t*6),n.knockVx*=Math.max(0,1-t*6),n.knockVz*=Math.max(0,1-t*6),n.angularVel*=Math.max(0,1-t*6),n.rig.root.position.set(n.x,n.y,n.z),n.rig.root.rotation.y=n.yaw,n.rig.updateVisuals(t,this.elapsed,0,0,0,e,!1);continue}if(n.occupiedByPlayer)n.sirenActive=n.isPolice&&this.wantedHeat>=1;else{const i=ke[n.type],s=Math.max(i.halfWidth,i.halfLength*.52);if(Math.hypot(n.knockVx,n.knockVz)>.08){const o=n.x+n.knockVx*t,a=n.z+n.knockVz*t;if(!i.isWater&&!this.world.isWaterAt(o,a)){const l=this.resolveStaticCollisions(o,a,s);n.x=l.x,n.z=l.z}const c=Math.max(0,1-t*4.8);n.knockVx*=c,n.knockVz*=c}if(n.yaw+=n.angularVel*t,n.angularVel*=Math.max(0,1-t*5.2),n.isConvoy){n.yaw=0;const o=this.computeLeftLanePos(-40,this.getRoadLaneOffset(15),"z",1);n.x=Ee.lerp(n.x,o,Math.min(1,t*4)),n.speed=Ee.lerp(n.speed,11.5,Math.min(1,t*3));const a=n.z+n.speed*t;if(!this.world.isWaterAt(n.x,a)){const l=this.resolveStaticCollisions(n.x,a,s);n.x=l.x,n.z=l.z}n.z>245&&this.failMission("CONVOY REACHED AKOTA BAZAR!"),n.y=this.world.getGroundHeight(n.x,n.z),n.shootCooldown-=t,Math.hypot(n.x-this.playerX,n.z-this.playerZ)<42&&n.shootCooldown<=0&&(n.shootCooldown=1.6,this.spawnTracer(new U(n.x,n.y+1.5,n.z),new U(this.playerX,this.playerY+1.2,this.playerZ),"#ef4444"),this.damagePlayer(8))}else if(n.isPolice&&this.wantedHeat>=1){n.sirenActive=!0;const o=this.playerX-n.x,a=this.playerZ-n.z,c=Math.hypot(o,a);if(c>14&&c<220){let u=Math.atan2(o,a)-n.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;n.yaw+=u*Math.min(1,t*4.5);const h=n.x+Math.sin(n.yaw)*14*t,d=n.z+Math.cos(n.yaw)*14*t;if(!this.world.isWaterAt(h,d)){const f=this.resolveStaticCollisions(h,d,s);n.x=f.x,n.z=f.z}n.speed=14,n.y=this.world.getGroundHeight(n.x,n.z)}else n.speed*=Math.max(0,1-t*5)}else if(n.isTraffic){n.sirenActive=!1;const o=this.computeTrafficObstacleGap(n);let a=n.cruiseSpeed;if(o.nearestGap<=o.safeGap)a=0;else if(o.nearestGap<o.lookAhead){const d=Ee.clamp((o.nearestGap-o.safeGap)/Math.max(.5,o.lookAhead-o.safeGap),0,1);a=n.cruiseSpeed*d}a<n.speed?n.speed=Math.max(a,n.speed-18.5*t):n.speed=Math.min(a,n.speed+6.5*t),o.obstacleKind!=="none"&&o.nearestGap<o.safeGap+7.5&&n.hornCooldown<=0&&this.globalHornCooldown<=0&&Math.hypot(n.x-this.playerX,n.z-this.playerZ)<62&&(this.sound.playHorn(n.type),n.hornCooldown=2.8+Math.random()*2.4,this.globalHornCooldown=.65);let l=(n.trafficAxis==="z"?n.trafficDir>0?0:Math.PI:n.trafficDir>0?Math.PI*.5:-Math.PI*.5)-n.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;n.yaw+=l*Math.min(1,t*6);let u=n.x,h=n.z;if(n.trafficAxis==="z"?(u=Ee.lerp(n.x,n.lanePos,Math.min(1,t*5)),h=n.z+n.trafficDir*n.speed*t,(h>n.roadMax||h<n.roadMin)&&(n.trafficDir*=-1,n.lanePos=this.computeLeftLanePos(n.roadCenter,n.roadHalfOffset,"z",n.trafficDir),h=Ee.clamp(h,n.roadMin,n.roadMax))):(h=Ee.lerp(n.z,n.lanePos,Math.min(1,t*5)),u=n.x+n.trafficDir*n.speed*t,(u>n.roadMax||u<n.roadMin)&&(n.trafficDir*=-1,n.lanePos=this.computeLeftLanePos(n.roadCenter,n.roadHalfOffset,"x",n.trafficDir),u=Ee.clamp(u,n.roadMin,n.roadMax))),this.world.isWaterAt(u,h))n.speed=0;else{const d=this.resolveStaticCollisions(u,h,s);n.x=d.x,n.z=d.z}n.y=this.world.getGroundHeight(n.x,n.z)}else n.sirenActive=!1,n.speed*=Math.max(0,1-t*3.2)}n.rig.root.position.set(n.x,n.y,n.z),n.rig.root.rotation.y=n.yaw,n.rig.blobShadow.visible=this.settings.dynamicShadows==="blob",n.rig.updateVisuals(t,this.elapsed,n.speed,n.steer,n.hp/n.maxHp,e,n.sirenActive)}}testVehicleOBB(t,e){const n=ke[t.type],i=ke[e.type];if(!!n.isWater!=!!i.isWater)return null;const s=Math.hypot(n.halfWidth,n.halfLength),o=Math.hypot(i.halfWidth,i.halfLength),a=e.x-t.x,c=e.z-t.z;if(a*a+c*c>(s+o)*(s+o))return null;const l=Math.sin(t.yaw),u=Math.cos(t.yaw),h=u,d=-l,f=Math.sin(e.yaw),g=Math.cos(e.yaw),_=g,m=-f,p=[[h,d],[l,u],[_,m],[f,g]];let y=1/0,M=1,x=0;for(const[C,T]of p){const A=a*C+c*T,I=n.halfWidth*Math.abs(h*C+d*T)+n.halfLength*Math.abs(l*C+u*T),w=i.halfWidth*Math.abs(_*C+m*T)+i.halfLength*Math.abs(f*C+g*T),v=I+w-Math.abs(A);if(v<=0)return null;if(v<y){y=v;const L=A>=0?1:-1;M=C*L,x=T*L}}return{nx:M,nz:x,overlap:y,cx:(t.x+e.x)*.5,cz:(t.z+e.z)*.5}}resolveAllVehicleCollisions(t){const e=this.vehicles.length;for(let n=0;n<e;n++){const i=this.vehicles[n];for(let s=n+1;s<e;s++){const o=this.vehicles[s],a=this.testVehicleOBB(i,o);if(!a)continue;const c=ke[i.type],l=ke[o.type],u=1/(i.destroyed?i.mass*1.25:i.mass),h=1/(o.destroyed?o.mass*1.25:o.mass),d=u+h,f=a.overlap*(u/d)*1.02,g=a.overlap*(h/d)*1.02;if(i.x-=a.nx*f,i.z-=a.nz*f,o.x+=a.nx*g,o.z+=a.nz*g,!c.isWater){const ft=this.resolveStaticCollisions(i.x,i.z,Math.max(c.halfWidth,c.halfLength*.45));i.x=ft.x,i.z=ft.z}if(!l.isWater){const ft=this.resolveStaticCollisions(o.x,o.z,Math.max(l.halfWidth,l.halfLength*.45));o.x=ft.x,o.z=ft.z}const _=Math.sin(i.yaw),m=Math.cos(i.yaw),p=Math.sin(o.yaw),y=Math.cos(o.yaw),M=_*i.speed+i.knockVx,x=m*i.speed+i.knockVz,C=p*o.speed+o.knockVx,T=y*o.speed+o.knockVz,A=C-M,I=T-x,w=A*a.nx+I*a.nz;if(w>=0)continue;const v=-w,L=-1.24*w/d,V=L*a.nx,B=L*a.nz,K=-V*u,q=-B*u,Z=V*h,st=B*h,j=K*_+q*m,ct=Z*p+st*y;i.speed+=j*.72,o.speed+=ct*.72,i.knockVx+=K-j*_*.72,i.knockVz+=q-j*m*.72,o.knockVx+=Z-ct*p*.72,o.knockVz+=st-ct*y*.72;const yt=a.cx-i.x,Tt=a.cz-i.z,Ut=a.cx-o.x,jt=a.cz-o.z,G=yt*-B-Tt*-V,Y=Ut*B-jt*V;if(i.angularVel=Ee.clamp(i.angularVel+G*u*.018,-2.6,2.6),o.angularVel=Ee.clamp(o.angularVel+Y*h*.018,-2.6,2.6),v>1.8&&(i.crashCooldown<=0||o.crashCooldown<=0)){i.crashCooldown=.22,o.crashCooldown=.22;const ft=Math.min(1,v/26),dt=i.occupiedByPlayer||o.occupiedByPlayer,Nt=Math.hypot(a.cx-this.playerX,a.cz-this.playerZ),Gt=v*(o.mass/i.mass)*1.45,Kt=v*(i.mass/o.mass)*1.45;v>4.5&&(this.damageVehicle(i,Gt),this.damageVehicle(o,Kt)),i.rig.applyImpactJolt(-Math.sign(a.nx*_+a.nz*m)*ft*.14,(Math.random()-.5)*ft*.14),o.rig.applyImpactJolt(Math.sign(a.nx*p+a.nz*y)*ft*.14,(Math.random()-.5)*ft*.14),this.spawnBurst(a.cx,Math.max(i.y,o.y)+.9,a.cz,"#fef08a",dt?7:3),dt?(this.shakeAmount=Math.max(this.shakeAmount,.16+ft*.42),this.haptic(Math.round(35+ft*90)),this.globalCrashCooldown<=0&&(this.sound.playCrash(ft),this.globalCrashCooldown=.14),v>16&&(this.hitstopTimer=Math.max(this.hitstopTimer,.045)),(i.isPolice&&o.occupiedByPlayer||o.isPolice&&i.occupiedByPlayer)&&v>5&&this.raiseWanted(.65)):Nt<65&&this.globalCrashCooldown<=0&&(this.sound.playCrash(ft*(1-Nt/75)*.7),this.globalCrashCooldown=.25)}}}}resolveVehicleHumanCircle(t,e,n,i){const s=ke[t.type],o=Math.sin(t.yaw),a=Math.cos(t.yaw),c=a,l=-o,u=e-t.x,h=n-t.z,d=u*c+h*l,f=u*o+h*a,g=Math.max(-s.halfWidth,Math.min(d,s.halfWidth)),_=Math.max(-s.halfLength,Math.min(f,s.halfLength));let m=d-g,p=f-_,y=m*m+p*p;if(y>=i*i)return null;let M=0,x=1,C=i;if(y>1e-4){const L=Math.sqrt(y);M=m/L,x=p/L,C=i-L}else{const L=s.halfWidth-Math.abs(d),V=s.halfLength-Math.abs(f);L<V?(M=d>=0?1:-1,x=0,C=L+i):(M=0,x=f>=0?1:-1,C=V+i)}const T=M*c+x*o,A=M*l+x*a,I=o*t.speed+t.knockVx,w=a*t.speed+t.knockVz,v=Math.max(0,I*T+w*A);return{nx:T,nz:A,overlap:C,impactSpeed:v}}resolveAllVehicleHumanCollisions(t){if(!this.playerVehicle&&!this.playerDead)for(const n of this.vehicles){if(ke[n.type].isWater)continue;const i=this.resolveVehicleHumanCircle(n,this.playerX,this.playerZ,.62);if(!i)continue;const s=this.resolveStaticCollisions(this.playerX+i.nx*i.overlap,this.playerZ+i.nz*i.overlap,.72);if(this.world.isWaterAt(s.x,s.z)||(this.playerX=s.x,this.playerZ=s.z),i.impactSpeed>1.8&&this.playerHitCooldown<=0){this.playerHitCooldown=.45;const o=Math.min(1,i.impactSpeed/22),a=Math.min(18,4+i.impactSpeed*.85);this.playerKnockVx+=i.nx*a,this.playerKnockVz+=i.nz*a,this.sound.playHumanHit(o),this.damageFlash=Math.min(1,.35+o*.6),this.shakeAmount=Math.max(this.shakeAmount,.16+o*.35),this.haptic(Math.round(50+o*120)),i.impactSpeed>=7.5?(this.playerTumbleTimer=Math.min(1.6,.85+o*.7),this.playerVelY=4+o*2.8,this.hitstopTimer=Math.max(this.hitstopTimer,.06),this.damagePlayer(12+i.impactSpeed*2.1,"Hit by Vehicle")):(this.playerStaggerTimer=.45,this.damagePlayer(Math.max(3,i.impactSpeed*1.1),"Struck by Vehicle"))}}for(const n of this.npcs)if(n.alive)for(const i of this.vehicles){if(ke[i.type].isWater)continue;const s=this.resolveVehicleHumanCircle(i,n.x,n.z,.62);if(!s)continue;const o=this.resolveStaticCollisions(n.x+s.nx*s.overlap,n.z+s.nz*s.overlap,.65);if(this.world.isWaterAt(o.x,o.z)||(n.x=o.x,n.z=o.z),s.impactSpeed>1.8&&n.hitCooldown<=0){n.hitCooldown=.42;const a=Math.min(1,s.impactSpeed/22),c=Math.min(20,4.2+s.impactSpeed*.9);n.knockVx+=s.nx*c,n.knockVz+=s.nz*c;for(const l of this.npcs)l.alive&&l.role==="civilian"&&Math.hypot(l.x-n.x,l.z-n.z)<32&&(l.panicTimer=6.5);s.impactSpeed>=7.5?(n.tumbleTimer=Math.min(1.8,.9+a*.8),n.velY=3.6+a*3,this.damageNpc(n,16+s.impactSpeed*3.4)):(n.staggerTimer=.5,this.damageNpc(n,Math.max(4,s.impactSpeed*1.4))),i.occupiedByPlayer?(this.sound.playHumanHit(a),this.shakeAmount=Math.max(this.shakeAmount,.1+a*.28),this.haptic(Math.round(35+a*85)),s.impactSpeed>=9.5&&(this.hitstopTimer=Math.max(this.hitstopTimer,.045),this.damageFlash=Math.min(1,this.damageFlash+.22)),n.role==="civilian"?this.raiseWanted(s.impactSpeed>=7.5?.95:.45):n.role==="police"&&this.raiseWanted(s.impactSpeed>=7.5?1.25:.75)):Math.hypot(n.x-this.playerX,n.z-this.playerZ)<48&&this.sound.playHumanHit(a*.6)}}}stepWantedSystem(t,e){if(this.wantedHeat<=0)return;if(e>56){if(this.wantedEvadeTimer-=t,this.wantedEvadeTimer<=0){const i=Math.floor(this.wantedHeat);i>this.save.highestWantedSurvived&&(this.save.highestWantedSurvived=i,gi(this.save)),this.wantedHeat=0,this.showToast("HEAT EVADED — CLEAR","cash")}}else this.wantedEvadeTimer=Math.max(this.wantedEvadeTimer,10);this.policeSpawnTimer-=t;const n=this.npcs.filter(i=>i.alive&&i.role==="police").length;if(this.policeSpawnTimer<=0&&n<3+Math.floor(this.wantedHeat)*2){this.policeSpawnTimer=11;const i=this.map.policeStation.x+(Math.random()-.5)*18,s=this.map.policeStation.z+16;this.spawnNpc("police",i,s,0)}}stepMissionLogic(t){var o;const e=this.activeMission;for(const a of this.npcs)a.rig.enemyMarker&&(a.rig.enemyMarker.visible=!!(a.alive&&(e&&a.missionTag===e.id||a.role==="police"&&this.wantedHeat>=1)));if(!e){this.nav3d.hide();return}if(e.timerRemaining!==null&&(e.timerRemaining-=t,e.timerRemaining<=0)){this.failMission("TIME EXPIRED");return}const n=Math.hypot(this.playerX-e.targetX,this.playerZ-e.targetZ);let i=!0;if(e.id===1){if(e.phase===0)e.waypointRole="gold",n<18&&(e.phase=1,e.stepIndex=2,e.targetX=42,e.targetZ=120,e.targetLabel="DORUN BAZAR",e.waypointRole="cyan",e.objectiveText="Deliver briefcase to Dorun Bazar drop zone",this.showToast("CHECKPOINT REACHED — HEAD TO DORUN BAZAR!","mission"));else if(n<14){this.completeMission();return}}else if(e.id===2){if(e.waypointRole="green",n<16){this.completeMission();return}}else if(e.id===3){const a=this.npcs.filter(c=>c.missionTag===3&&c.alive);if(e.progressCurrent=4-a.length,a.length>0)e.stepIndex=1,e.waypointRole="red",e.objectiveText=`Eliminate Power Plant guards (${e.progressCurrent}/4)`,e.targetX=a[0].x,e.targetZ=a[0].z,i=!1;else if(e.stepIndex=2,e.waypointRole="cyan",e.objectiveText="Recover the contraband crate",e.targetX=62,e.targetZ=-230,e.targetLabel="CONTRABAND",this.contrabandCrate.rotation.y+=t*2.2,Math.hypot(this.playerX-62,this.playerZ- -230)<6.8){this.completeMission();return}}else if(e.id===4){const a=this.vehicles.filter(c=>c.isConvoy&&!c.destroyed);if(e.progressCurrent=2-a.length,e.objectiveText=`Destroy rival convoy trucks (${e.progressCurrent}/2)`,e.waypointRole="red",a.length>0)e.targetX=a[0].x,e.targetZ=a[0].z;else{this.completeMission();return}}else if(e.id===5){const a=this.npcs.filter(c=>c.missionTag===5&&c.alive);if(e.progressCurrent=5-a.length,a.length>0)e.stepIndex=1,e.waypointRole="red",e.objectiveText=`Eliminate Mirzakalu Syndicate (${e.progressCurrent}/5)`,e.targetX=a[0].x,e.targetZ=a[0].z,i=!1;else if(e.stepIndex=2,e.waypointRole="green",e.objectiveText="Board speedboat & extract east on Meghna River!",e.targetX=330,e.targetZ=22,e.targetLabel="EXTRACTION",Math.hypot(this.playerX-330,this.playerZ-22)<28&&((o=this.playerVehicle)==null?void 0:o.type)==="boat"){this.completeMission();return}}const s=e.id===5&&e.stepIndex===2?this.map.waterLevel:this.world.getGroundHeight(e.targetX,e.targetZ);e.distanceMeters=this.nav3d.update(this.elapsed,this.playerX,this.playerY,this.playerZ,!!this.playerVehicle,e.targetX,s,e.targetZ,e.waypointRole,i,(a,c)=>this.world.getGroundHeight(a,c))}completeMission(){var o,a,c;const t=this.activeMission;if(!t)return;const e=this.map.missions.find(l=>l.id===t.id),n=(o=e==null?void 0:e.reward)!=null?o:5e3,i=Math.max(1,Math.round(this.elapsed-this.missionStartTime));this.addCash(n),this.wantedHeat=0,this.wantedEvadeTimer=0,this.save.completedMissions.includes(t.id)||this.save.completedMissions.push(t.id);const s=this.map.unions.find(l=>l.unlockMissionId===t.id&&!this.isUnionUnlocked(l.id));s&&(this.save.unlockedUnions.push(s.id),this.showToast(`${s.name.toUpperCase()} UNLOCKED!`,"cash")),gi(this.save),this.sound.playMissionComplete(),this.haptic(120),this.statusBanner={kind:"mission_complete",title:"MISSION PASSED",subtitle:s?`${(a=e==null?void 0:e.title)!=null?a:""} • ${s.name} Unlocked`:(c=e==null?void 0:e.title)!=null?c:"",missionId:t.id,reward:n,durationSec:i},this.statusBannerTimer=0,this.activeMission=null,this.contrabandCrate.visible=!1,this.nav3d.hide(),this.clearMissionEntities(),this.refreshBarrierVisibility()}failMission(t){const e=this.activeMission;e&&(this.statusBanner={kind:"mission_failed",title:"MISSION FAILED",subtitle:t,missionId:e.id},this.statusBannerTimer=0,this.activeMission=null,this.contrabandCrate.visible=!1,this.nav3d.hide(),this.clearMissionEntities(),this.refreshBarrierVisibility())}stepFX(t){this.tracers=this.tracers.filter(e=>(e.life-=t,e.life<=0?(this.scene.remove(e.line),e.line.geometry.dispose(),!1):!0)),this.particles=this.particles.filter(e=>{if(e.life-=t,e.life<=0)return this.scene.remove(e.mesh),!1;e.vy-=14*t,e.mesh.position.x+=e.vx*t,e.mesh.position.y=Math.max(.1,e.mesh.position.y+e.vy*t),e.mesh.position.z+=e.vz*t;const n=e.life/e.maxLife;return e.mesh.scale.setScalar(.5+(1-n)*e.scaleRate),e.mesh.material.opacity=n,!0}),this.grenades=this.grenades.filter(e=>{e.fuse-=t,e.vy-=21*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;const n=this.world.getGroundHeight(e.x,e.z)+.2;return e.y<n&&(e.y=n,e.vy*=-.35,e.vx*=.6,e.vz*=.6),e.mesh.position.set(e.x,e.y,e.z),e.fuse<=0?(this.scene.remove(e.mesh),this.triggerExplosion(e.x,e.y,e.z,11.5),!1):!0})}updateCamera(t){const e=new U,n=new U;if(this.cameraMode==="drone"){const a=this.playerVehicle?56:46;e.set(this.playerX,this.playerY+a,this.playerZ+22),n.set(this.playerX,this.playerY+1,this.playerZ-2),this.camera.fov=Ee.lerp(this.camera.fov,54,Math.min(1,t*6))}else{const a=!!this.playerVehicle,c=this.playerVehicle?Math.abs(this.playerVehicle.speed):0,l=a?this.playerVehicle.type==="bus"?16.5:10.5+c*.14:6.8,u=a?this.playerVehicle.type==="bus"?6.5:3.8+this.camPitch*4.5:2.9+this.camPitch*3.8;e.set(this.playerX+Math.sin(this.camYaw)*l,this.playerY+u,this.playerZ+Math.cos(this.camYaw)*l),n.set(this.playerX-Math.sin(this.camYaw)*(a?4.5:1.5),this.playerY+(a?1.8:1.6),this.playerZ-Math.cos(this.camYaw)*(a?4.5:1.5));const h=a?62+Math.min(14,c*.35):this.input.sprinting?68:62;this.camera.fov=Ee.lerp(this.camera.fov,h,Math.min(1,t*5))}this.camera.updateProjectionMatrix();const i=Math.min(1,t*(this.cameraMode==="drone"?6:9));this.camCurrentPos.lerp(e,i),this.camCurrentLook.lerp(n,i);const s=(Math.random()-.5)*this.shakeAmount,o=(Math.random()-.5)*this.shakeAmount;this.camera.position.set(this.camCurrentPos.x+s,this.camCurrentPos.y+o,this.camCurrentPos.z),this.camera.lookAt(this.camCurrentLook)}emitHud(t,e){var h,d;const n=this.getCurrentLocation(),i=this.playerVehicle?null:this.findNearestEnterableVehicle(),s=this.map.garages[0],o=!!(s&&Math.hypot(this.playerX-s.x,this.playerZ-s.z)<s.radius),a=[];s&&a.push({x:s.x,z:s.z,kind:"garage"});for(const f of this.vehicles)f.destroyed||f.occupiedByPlayer||(f.type==="boat"?a.push({x:f.x,z:f.z,kind:"boat"}):f.isPolice?a.push({x:f.x,z:f.z,kind:"police",flashing:this.wantedHeat>=1}):f.isConvoy?a.push({x:f.x,z:f.z,kind:"rival",flashing:!0}):a.push({x:f.x,z:f.z,kind:"vehicle"}));for(const f of this.npcs)f.alive&&(f.role==="police"&&this.wantedHeat>=1?a.push({x:f.x,z:f.z,kind:"police"}):f.role==="rival"&&a.push({x:f.x,z:f.z,kind:"rival"}));this.activeMission&&a.push({x:this.activeMission.targetX,z:this.activeMission.targetZ,kind:"mission",flashing:!0});let c=null;if(this.screen==="playing"&&this.settings.autoAim&&!this.playerDead){const f=this.findAutoAimTarget();f&&(this.projVec.set(f.x,f.y,f.z).project(this.camera),this.projVec.z<1&&(c={x:(this.projVec.x+1)*.5,y:(1-this.projVec.y)*.5,role:f.role,hpRatio:f.hpRatio}))}let l=null;if(this.screen==="playing"&&this.activeMission){const f=this.activeMission,g=f.waypointRole==="red"?"#ef4444":f.waypointRole==="green"?"#22c55e":f.waypointRole==="cyan"?"#22d3ee":"#facc15";this.projVec.set(f.targetX,1.8,f.targetZ).project(this.camera);let _=(this.projVec.x+1)*.5,m=(1-this.projVec.y)*.5;const p=this.projVec.z>1;if(p&&(_=1-_,m=1-m),p||_<.06||_>.94||m<.1||m>.9){const M=_-.5,x=m-.5,C=Math.atan2(x,M),T=.42,A=.36,I=.5+Math.cos(C)*T,w=.5+Math.sin(C)*A;l={x:I,y:w,angleDeg:C*180/Math.PI+90,distanceMeters:f.distanceMeters,color:g}}}const u=As[this.currentWeaponIdx];this.onHudUpdate({health:Math.round(this.playerHp),maxHealth:this.playerMaxHp,armor:Math.round(this.playerArmor),maxArmor:this.playerMaxArmor,cash:this.save.cash,wantedStars:Math.floor(this.wantedHeat),wantedEvadeRatio:this.wantedHeat>0?Math.max(0,Math.min(1,this.wantedEvadeTimer/22)):0,energy:this.playerEnergy,inVehicle:!!this.playerVehicle,vehicleLabel:this.playerVehicle?ke[this.playerVehicle.type].label:"",vehicleHpRatio:this.playerVehicle?this.playerVehicle.hp/this.playerVehicle.maxHp:1,speedKmh:this.playerVehicle?Math.round(Math.abs(this.playerVehicle.speed)*3.6):0,isBoat:((h=this.playerVehicle)==null?void 0:h.type)==="boat",canEnterVehicle:!!i,nearbyVehicleLabel:i?ke[i.type].label:"",nearGarage:o,garageCost:(d=s==null?void 0:s.cost)!=null?d:1e3,nearbyLockedUnion:this.getNearbyLockedUnion(),unlockedUnionsCount:this.save.unlockedUnions.length,totalUnionsCount:this.map.unions.length,weapon:u,ammo:this.ammoMap[u.id],locationName:n.name,zoneType:n.type,cameraMode:this.cameraMode,fps:this.currentFps,timeLabel:t,weatherLabel:e,playerX:this.playerX,playerZ:this.playerZ,playerYaw:this.playerYaw,cameraYaw:this.camYaw,blips:a,mission:this.activeMission?{...this.activeMission}:null,edgePointer:l,lockOn:c,damageFlash:this.damageFlash,toastMessage:this.toastMessage,toastType:this.toastType,statusBanner:this.statusBanner})}getMapConfig(){return this.map}dispose(){cancelAnimationFrame(this.rafId),this.renderer.dispose()}}export{iv as RiverSyndicateEngine};
