var Th=Object.defineProperty;var Ah=(i,t,e)=>t in i?Th(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Wi=(i,t,e)=>(Ah(i,typeof t!="symbol"?t+"":t,e),e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="156",ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rh=0,jo=1,Ch=2,hc=1,Ph=2,un=3,Pn=0,Pe=1,Re=2,An=0,Ci=1,Zo=2,$o=3,Ko=4,Lh=5,bi=100,Ih=101,Dh=102,Jo=103,Qo=104,Uh=200,Nh=201,Oh=202,Fh=203,uc=204,fc=205,zh=206,Bh=207,kh=208,Vh=209,Hh=210,Gh=0,Wh=1,Xh=2,Jr=3,qh=4,Yh=5,jh=6,Zh=7,vo=0,$h=1,Kh=2,Rn=0,Jh=1,Qh=2,tu=3,eu=4,nu=5,dc=300,Li=301,Ii=302,Qr=303,to=304,sr=306,eo=1e3,Ye=1001,no=1002,me=1003,ta=1004,pr=1005,Be=1006,iu=1007,as=1008,Cn=1009,su=1010,ru=1011,yo=1012,pc=1013,Tn=1014,fn=1015,ls=1016,mc=1017,gc=1018,Wn=1020,ou=1021,ke=1023,au=1024,lu=1025,Xn=1026,Di=1027,cu=1028,_c=1029,hu=1030,xc=1031,Mc=1033,mr=33776,gr=33777,_r=33778,xr=33779,ea=35840,na=35841,ia=35842,sa=35843,uu=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,ua=37812,fa=37813,da=37814,pa=37815,ma=37816,ga=37817,_a=37818,xa=37819,Ma=37820,va=37821,Mr=36492,ya=36494,Sa=36495,fu=36283,ba=36284,Ea=36285,wa=36286,js=2300,Zs=2301,vr=2302,Ta=2400,Aa=2401,Ra=2402,du=2500,O_=0,F_=1,z_=2,vc=3e3,qn=3001,pu=3200,mu=3201,So=0,gu=1,Yn="",Kt="srgb",Qe="srgb-linear",rr="display-p3",yr=7680,_u=519,xu=512,Mu=513,vu=514,yu=515,Su=516,bu=517,Eu=518,wu=519,io=35044,Ca=35048,Pa="300 es",so=1035,dn=2e3,$s=2001;class Qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const _e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let La=1234567;const is=Math.PI/180,Ui=180/Math.PI;function je(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function bo(i,t){return(i%t+t)%t}function Tu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Au(i,t,e){return i!==t?(e-i)/(t-i):0}function ss(i,t,e){return(1-e)*i+e*t}function Ru(i,t,e,n){return ss(i,t,1-Math.exp(-e*n))}function Cu(i,t=1){return t-Math.abs(bo(i,t*2)-t)}function Pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Iu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Du(i,t){return i+Math.random()*(t-i)}function Uu(i){return i*(.5-Math.random())}function Nu(i){i!==void 0&&(La=i);let t=La+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ou(i){return i*is}function Fu(i){return i*Ui}function ro(i){return(i&i-1)===0&&i!==0}function yc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ks(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),p=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bu={DEG2RAD:is,RAD2DEG:Ui,generateUUID:je,clamp:ge,euclideanModulo:bo,mapLinear:Tu,inverseLerp:Au,lerp:ss,damp:Ru,pingpong:Cu,smoothstep:Pu,smootherstep:Lu,randInt:Iu,randFloat:Du,randFloatSpread:Uu,seededRandom:Nu,degToRad:Ou,radToDeg:Fu,isPowerOfTwo:ro,ceilPowerOfTwo:yc,floorPowerOfTwo:Ks,setQuaternionFromProperEuler:zu,normalize:Wt,denormalize:Ke};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,s,r,o,a,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],M=s[0],m=s[3],d=s[6],b=s[1],g=s[4],v=s[7],S=s[2],w=s[5],y=s[8];return r[0]=o*M+a*b+l*S,r[3]=o*m+a*g+l*w,r[6]=o*d+a*v+l*y,r[1]=c*M+u*b+f*S,r[4]=c*m+u*g+f*w,r[7]=c*d+u*v+f*y,r[2]=h*M+p*b+x*S,r[5]=h*m+p*g+x*w,r[8]=h*d+p*v+x*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,p=c*r-o*l,x=e*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sr=new Nt;function Sc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){const i=cs("canvas");return i.style.display="block",i}const Ia={};function rs(i){i in Ia||(Ia[i]=!0,console.warn(i))}function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Vu=new Nt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),Hu=new Nt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function Gu(i){return i.convertSRGBToLinear().applyMatrix3(Hu)}function Wu(i){return i.applyMatrix3(Vu).convertLinearToSRGB()}const Xu={[Qe]:i=>i,[Kt]:i=>i.convertSRGBToLinear(),[rr]:Gu},qu={[Qe]:i=>i,[Kt]:i=>i.convertLinearToSRGB(),[rr]:Wu},Ve={enabled:!0,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return Qe},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Xu[t],s=qu[e];if(n===void 0||s===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)}};let ni;class bc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=cs("canvas")),ni.width=t.width,ni.height=t.height;const n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=je(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Er(s[o].image)):r.push(Er(s[o]))}else r=Er(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ju=0;class Ee extends Qn{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,n=Ye,s=Ye,r=Be,o=as,a=ke,l=Cn,c=Ee.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=je(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===qn?Kt:Yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Kt?qn:vc}set encoding(t){rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===qn?Kt:Yn}}Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=dc;Ee.DEFAULT_ANISOTROPY=1;class qt{constructor(t=0,e=0,n=0,s=1){qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],x=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const g=(c+1)/2,v=(p+1)/2,S=(d+1)/2,w=(u+h)/4,y=(f+M)/4,A=(x+m)/4;return g>v&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=w/n,r=y/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(f-M)/b,this.z=(h-u)/b,this.w=Math.acos((c+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zu extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===qn?Kt:Yn),this.texture=new Ee(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Be,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends Zu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wc extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $u extends Ee{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3];const h=r[o+0],p=r[o+1],x=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=p,t[e+2]=x,t[e+3]=M;return}if(f!==M||l!==h||c!==p||u!==x){let m=1-a;const d=l*h+c*p+u*x+f*M,b=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){const S=Math.sqrt(g),w=Math.atan2(S,d*b);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}const v=a*b;if(l=l*m+h*v,c=c*m+p*v,u=u*m+x*v,f=f*m+M*v,m===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+l*p-c*h,t[e+1]=l*x+u*h+c*f-a*p,t[e+2]=c*x+u*p+a*h-l*f,t[e+3]=u*x-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f+h*p*x;break;case"YZX":this._x=h*u*f+c*p*x,this._y=c*p*f+h*u*x,this._z=c*u*x-h*p*f,this._w=c*u*f-h*p*x;break;case"XZY":this._x=h*u*f-c*p*x,this._y=c*p*f-h*u*x,this._z=c*u*x+h*p*f,this._w=c*u*f+h*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Da.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Da.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=l*e+o*s-a*n,u=l*n+a*e-r*s,f=l*s+r*n-o*e,h=-r*e-o*n-a*s;return this.x=c*l+h*-r+u*-a-f*-o,this.y=u*l+h*-o+f*-r-c*-a,this.z=f*l+h*-a+c*-o-u*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new O,Da=new Ln;class pn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){if(t.updateWorldMatrix(!1,!1),t.boundingBox!==void 0)t.boundingBox===null&&t.computeBoundingBox(),ii.copy(t.boundingBox),ii.applyMatrix4(t.matrixWorld),this.union(ii);else{const s=t.geometry;if(s!==void 0)if(e&&s.attributes!==void 0&&s.attributes.position!==void 0){const r=s.attributes.position;for(let o=0,a=r.count;o<a;o++)rn.fromBufferAttribute(r,o).applyMatrix4(t.matrixWorld),this.expandByPoint(rn)}else s.boundingBox===null&&s.computeBoundingBox(),ii.copy(s.boundingBox),ii.applyMatrix4(t.matrixWorld),this.union(ii)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),_s.subVectors(this.max,Xi),si.subVectors(t.a,Xi),ri.subVectors(t.b,Xi),oi.subVectors(t.c,Xi),gn.subVectors(ri,si),_n.subVectors(oi,ri),Nn.subVectors(si,oi);let e=[0,-gn.z,gn.y,0,-_n.z,_n.y,0,-Nn.z,Nn.y,gn.z,0,-gn.x,_n.z,0,-_n.x,Nn.z,0,-Nn.x,-gn.y,gn.x,0,-_n.y,_n.x,0,-Nn.y,Nn.x,0];return!Tr(e,si,ri,oi,_s)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,si,ri,oi,_s))?!1:(xs.crossVectors(gn,_n),e=[xs.x,xs.y,xs.z],Tr(e,si,ri,oi,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const sn=[new O,new O,new O,new O,new O,new O,new O,new O],rn=new O,ii=new pn,si=new O,ri=new O,oi=new O,gn=new O,_n=new O,Nn=new O,Xi=new O,_s=new O,xs=new O,On=new O;function Tr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){On.fromArray(i,r);const a=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),u=n.dot(On);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ku=new pn,qi=new O,Ar=new O;class tn{constructor(t=new O,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(Ar)),this.expandByPoint(qi.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const on=new O,Rr=new O,Ms=new O,xn=new O,Cr=new O,vs=new O,Pr=new O;class zi{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rr.copy(t).add(e).multiplyScalar(.5),Ms.copy(e).sub(t).normalize(),xn.copy(this.origin).sub(Rr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ms),a=xn.dot(this.direction),l=-xn.dot(Ms),c=xn.lengthSq(),u=Math.abs(1-o*o);let f,h,p,x;if(u>0)if(f=o*l-a,h=o*a-l,x=r*u,f>=0)if(h>=-x)if(h<=x){const M=1/u;f*=M,h*=M,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rr).addScaledVector(Ms,h),p}intersectSphere(t,e){on.subVectors(t.center,this.origin);const n=on.dot(this.direction),s=on.dot(on)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,s,r){Cr.subVectors(e,t),vs.subVectors(n,t),Pr.crossVectors(Cr,vs);let o=this.direction.dot(Pr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xn.subVectors(this.origin,t);const l=a*this.direction.dot(vs.crossVectors(xn,vs));if(l<0)return null;const c=a*this.direction.dot(Cr.cross(xn));if(c<0||l+c>o)return null;const u=-a*xn.dot(Pr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(t,e,n,s,r,o,a,l,c,u,f,h,p,x,M,m){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,p,x,M,m)}set(t,e,n,s,r,o,a,l,c,u,f,h,p,x,M,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ai.setFromMatrixColumn(t,0).length(),r=1/ai.setFromMatrixColumn(t,1).length(),o=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*u,p=o*f,x=a*u,M=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=h-M*c,e[9]=-a*l,e[2]=M-h*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,p=l*f,x=c*u,M=c*f;e[0]=h+M*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=M+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,p=l*f,x=c*u,M=c*f;e[0]=h-M*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=M-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,p=o*f,x=a*u,M=a*f;e[0]=l*u,e[4]=x*c-p,e[8]=h*c+M,e[1]=l*f,e[5]=M*c+h,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,p=o*c,x=a*l,M=a*c;e[0]=l*u,e[4]=M-h*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=h-M*f}else if(t.order==="XZY"){const h=o*l,p=o*c,x=a*l,M=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+M,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=M*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Qu)}lookAt(t,e,n){const s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),Mn.crossVectors(n,De),Mn.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),Mn.crossVectors(n,De)),Mn.normalize(),ys.crossVectors(De,Mn),s[0]=Mn.x,s[4]=ys.x,s[8]=De.x,s[1]=Mn.y,s[5]=ys.y,s[9]=De.y,s[2]=Mn.z,s[6]=ys.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],M=n[6],m=n[10],d=n[14],b=n[3],g=n[7],v=n[11],S=n[15],w=s[0],y=s[4],A=s[8],_=s[12],E=s[1],L=s[5],N=s[9],P=s[13],D=s[2],F=s[6],j=s[10],Y=s[14],q=s[3],J=s[7],K=s[11],z=s[15];return r[0]=o*w+a*E+l*D+c*q,r[4]=o*y+a*L+l*F+c*J,r[8]=o*A+a*N+l*j+c*K,r[12]=o*_+a*P+l*Y+c*z,r[1]=u*w+f*E+h*D+p*q,r[5]=u*y+f*L+h*F+p*J,r[9]=u*A+f*N+h*j+p*K,r[13]=u*_+f*P+h*Y+p*z,r[2]=x*w+M*E+m*D+d*q,r[6]=x*y+M*L+m*F+d*J,r[10]=x*A+M*N+m*j+d*K,r[14]=x*_+M*P+m*Y+d*z,r[3]=b*w+g*E+v*D+S*q,r[7]=b*y+g*L+v*F+S*J,r[11]=b*A+g*N+v*j+S*K,r[15]=b*_+g*P+v*Y+S*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],x=t[3],M=t[7],m=t[11],d=t[15];return x*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*p-n*l*p)+M*(+e*l*p-e*c*h+r*o*h-s*o*p+s*c*u-r*l*u)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*u-n*c*u)+d*(-s*a*u-e*l*f+e*a*h+s*o*f-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],x=t[12],M=t[13],m=t[14],d=t[15],b=f*m*c-M*h*c+M*l*p-a*m*p-f*l*d+a*h*d,g=x*h*c-u*m*c-x*l*p+o*m*p+u*l*d-o*h*d,v=u*M*c-x*f*c+x*a*p-o*M*p-u*a*d+o*f*d,S=x*f*l-u*M*l-x*a*h+o*M*h+u*a*m-o*f*m,w=e*b+n*g+s*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/w;return t[0]=b*y,t[1]=(M*h*r-f*m*r-M*s*p+n*m*p+f*s*d-n*h*d)*y,t[2]=(a*m*r-M*l*r+M*s*c-n*m*c-a*s*d+n*l*d)*y,t[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*p-n*l*p)*y,t[4]=g*y,t[5]=(u*m*r-x*h*r+x*s*p-e*m*p-u*s*d+e*h*d)*y,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*d-e*l*d)*y,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*p+e*l*p)*y,t[8]=v*y,t[9]=(x*f*r-u*M*r-x*n*p+e*M*p+u*n*d-e*f*d)*y,t[10]=(o*M*r-x*a*r+x*n*c-e*M*c-o*n*d+e*a*d)*y,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*p-e*a*p)*y,t[12]=S*y,t[13]=(u*M*s-x*f*s+x*n*h-e*M*h-u*n*m+e*f*m)*y,t[14]=(x*a*s-o*M*s-x*n*l+e*M*l+o*n*m-e*a*m)*y,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*h+e*a*h)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,p=r*u,x=r*f,M=o*u,m=o*f,d=a*f,b=l*c,g=l*u,v=l*f,S=n.x,w=n.y,y=n.z;return s[0]=(1-(M+d))*S,s[1]=(p+v)*S,s[2]=(x-g)*S,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(h+d))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(x+g)*y,s[9]=(m-b)*y,s[10]=(1-(h+M))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ai.set(s[0],s[1],s[2]).length();const o=ai.set(s[4],s[5],s[6]).length(),a=ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],He.copy(this);const c=1/r,u=1/o,f=1/a;return He.elements[0]*=c,He.elements[1]*=c,He.elements[2]*=c,He.elements[4]*=u,He.elements[5]*=u,He.elements[6]*=u,He.elements[8]*=f,He.elements[9]*=f,He.elements[10]*=f,e.setFromRotationMatrix(He),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=dn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s);let p,x;if(a===dn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=dn){const l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(o-r),h=(e+t)*c,p=(n+s)*u;let x,M;if(a===dn)x=(o+r)*f,M=-2*f;else if(a===$s)x=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ai=new O,He=new kt,Ju=new O(0,0,0),Qu=new O(1,1,1),Mn=new O,ys=new O,De=new O,Ua=new kt,Na=new Ln;class or{constructor(t=0,e=0,n=0,s=or.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ua.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ua,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Na.setFromEuler(this),this.setFromQuaternion(Na,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}or.DEFAULT_ORDER="XYZ";class Eo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tf=0;const Oa=new O,li=new Ln,an=new kt,Ss=new O,Yi=new O,ef=new O,nf=new Ln,Fa=new O(1,0,0),za=new O(0,1,0),Ba=new O(0,0,1),sf={type:"added"},rf={type:"removed"};class ee extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=je(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ee.DEFAULT_UP.clone();const t=new O,e=new or,n=new Ln,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Nt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.multiply(li),this}rotateOnWorldAxis(t,e){return li.setFromAxisAngle(t,e),this.quaternion.premultiply(li),this}rotateX(t){return this.rotateOnAxis(Fa,t)}rotateY(t){return this.rotateOnAxis(za,t)}rotateZ(t){return this.rotateOnAxis(Ba,t)}translateOnAxis(t,e){return Oa.copy(t).applyQuaternion(this.quaternion),this.position.add(Oa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fa,t)}translateY(t){return this.translateOnAxis(za,t)}translateZ(t){return this.translateOnAxis(Ba,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(Yi,Ss,this.up):an.lookAt(Ss,Yi,this.up),this.quaternion.setFromRotationMatrix(an),s&&(an.extractRotation(s.matrixWorld),li.setFromRotationMatrix(an),this.quaternion.premultiply(li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(sf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),an.multiply(t.parent.matrixWorld)),t.applyMatrix4(an),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){const o=this.children[s].getObjectsByProperty(t,e);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ee.DEFAULT_UP=new O(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ge=new O,ln=new O,Lr=new O,cn=new O,ci=new O,hi=new O,ka=new O,Ir=new O,Dr=new O,Ur=new O;let bs=!1;class qe{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ge.subVectors(t,e),s.cross(Ge);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ge.subVectors(s,e),ln.subVectors(n,e),Lr.subVectors(t,e);const o=Ge.dot(Ge),a=Ge.dot(ln),l=Ge.dot(Lr),c=ln.dot(ln),u=ln.dot(Lr),f=o*c-a*a;if(f===0)return r.set(-2,-1,-1);const h=1/f,p=(c*l-a*u)*h,x=(o*u-a*l)*h;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cn),cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getUV(t,e,n,s,r,o,a,l){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,cn),l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(o,cn.y),l.addScaledVector(a,cn.z),l}static isFrontFacing(t,e,n,s){return Ge.subVectors(n,e),ln.subVectors(t,e),Ge.cross(ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ge.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Ge.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qe.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ci.subVectors(s,n),hi.subVectors(r,n),Ir.subVectors(t,n);const l=ci.dot(Ir),c=hi.dot(Ir);if(l<=0&&c<=0)return e.copy(n);Dr.subVectors(t,s);const u=ci.dot(Dr),f=hi.dot(Dr);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ci,o);Ur.subVectors(t,r);const p=ci.dot(Ur),x=hi.dot(Ur);if(x>=0&&p<=x)return e.copy(r);const M=p*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(hi,a);const m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return ka.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(ka,a);const d=1/(m+M+h);return o=M*d,a=h*d,e.copy(n).addScaledVector(ci,o).addScaledVector(hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let of=0;class In extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=je(),this.name="",this.type="Material",this.blending=Ci,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=this.alphaHash),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},We={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=bo(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nr(o,r,t+1/3),this.g=Nr(o,r,t),this.b=Nr(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kt){const n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kt){return Ve.fromWorkingColorSpace(xe.copy(this),t),Math.round(ge(xe.r*255,0,255))*65536+Math.round(ge(xe.g*255,0,255))*256+Math.round(ge(xe.b*255,0,255))}getHexString(t=Kt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(xe.copy(this),e);const n=xe.r,s=xe.g,r=xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=Kt){Ve.fromWorkingColorSpace(xe.copy(this),t);const e=xe.r,n=xe.g,s=xe.b;return t!==Kt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(We),We.h+=t,We.s+=e,We.l+=n,this.setHSL(We.h,We.s,We.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(We),t.getHSL(Es);const n=ss(We.h,Es.h,e),s=ss(We.s,Es.s,e),r=ss(We.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xe=new At;At.NAMES=Tc;class Ac extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oe=new O,ws=new wt;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=io,this.updateRange={offset:0,count:-1},this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ke(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==io&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}}class Rc extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cc extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let af=0;const Fe=new kt,Or=new ee,ui=new O,Ue=new pn,ji=new pn,de=new O;class Te extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=je(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sc(t)?Cc:Rc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fe.makeRotationFromQuaternion(t),this.applyMatrix4(Fe),this}rotateX(t){return Fe.makeRotationX(t),this.applyMatrix4(Fe),this}rotateY(t){return Fe.makeRotationY(t),this.applyMatrix4(Fe),this}rotateZ(t){return Fe.makeRotationZ(t),this.applyMatrix4(Fe),this}translate(t,e,n){return Fe.makeTranslation(t,e,n),this.applyMatrix4(Fe),this}scale(t,e,n){return Fe.makeScale(t,e,n),this.applyMatrix4(Fe),this}lookAt(t){return Or.lookAt(t),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new pe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(de.addVectors(Ue.min,ji.min),Ue.expandByPoint(de),de.addVectors(Ue.max,ji.max),Ue.expandByPoint(de)):(Ue.expandByPoint(ji.min),Ue.expandByPoint(ji.max))}Ue.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)de.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(de));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)de.fromBufferAttribute(a,c),l&&(ui.fromBufferAttribute(t,c),de.add(ui)),s=Math.max(s,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let E=0;E<a;E++)c[E]=new O,u[E]=new O;const f=new O,h=new O,p=new O,x=new wt,M=new wt,m=new wt,d=new O,b=new O;function g(E,L,N){f.fromArray(s,E*3),h.fromArray(s,L*3),p.fromArray(s,N*3),x.fromArray(o,E*2),M.fromArray(o,L*2),m.fromArray(o,N*2),h.sub(f),p.sub(f),M.sub(x),m.sub(x);const P=1/(M.x*m.y-m.x*M.y);isFinite(P)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(p,-M.y).multiplyScalar(P),b.copy(p).multiplyScalar(M.x).addScaledVector(h,-m.x).multiplyScalar(P),c[E].add(d),c[L].add(d),c[N].add(d),u[E].add(b),u[L].add(b),u[N].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let E=0,L=v.length;E<L;++E){const N=v[E],P=N.start,D=N.count;for(let F=P,j=P+D;F<j;F+=3)g(n[F+0],n[F+1],n[F+2])}const S=new O,w=new O,y=new O,A=new O;function _(E){y.fromArray(r,E*3),A.copy(y);const L=c[E];S.copy(L),S.sub(y.multiplyScalar(y.dot(L))).normalize(),w.crossVectors(A,L);const P=w.dot(u[E])<0?-1:1;l[E*4]=S.x,l[E*4+1]=S.y,l[E*4+2]=S.z,l[E*4+3]=P}for(let E=0,L=v.length;E<L;++E){const N=v[E],P=N.start,D=N.count;for(let F=P,j=P+D;F<j;F+=3)_(n[F+0]),_(n[F+1]),_(n[F+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,p=t.count;h<p;h+=3){const x=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)de.fromBufferAttribute(t,e),de.normalize(),t.setXYZ(e,de.x,de.y,de.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,x=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let d=0;d<u;d++)h[x++]=c[p++]}return new we(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Va=new kt,Fn=new zi,Ts=new tn,Ha=new O,fi=new O,di=new O,pi=new O,Fr=new O,As=new O,Rs=new wt,Cs=new wt,Ps=new wt,Ga=new O,Wa=new O,Xa=new O,Ls=new O,Is=new O;class Ce extends ee{constructor(t=new Te,e=new Ac){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){As.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&(Fr.fromBufferAttribute(f,t),o?As.addScaledVector(Fr,u):As.addScaledVector(Fr.sub(e),u))}e.add(As)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(r),Fn.copy(t.ray).recast(t.near),!(Ts.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(Ts,Ha)===null||Fn.origin.distanceToSquared(Ha)>(t.far-t.near)**2))&&(Va.copy(r).invert(),Fn.copy(t.ray).applyMatrix4(Va),!(n.boundingBox!==null&&Fn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const m=h[x],d=o[m.materialIndex],b=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=g;v<S;v+=3){const w=a.getX(v),y=a.getX(v+1),A=a.getX(v+2);s=Ds(this,d,t,n,c,u,f,w,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){const b=a.getX(m),g=a.getX(m+1),v=a.getX(m+2);s=Ds(this,o,t,n,c,u,f,b,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const m=h[x],d=o[m.materialIndex],b=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,S=g;v<S;v+=3){const w=v,y=v+1,A=v+2;s=Ds(this,d,t,n,c,u,f,w,y,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){const b=m,g=m+1,v=m+2;s=Ds(this,o,t,n,c,u,f,b,g,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lf(i,t,e,n,s,r,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pn,a),l===null)return null;Is.copy(a),Is.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:i}}function Ds(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fi),i.getVertexPosition(l,di),i.getVertexPosition(c,pi);const u=lf(i,t,e,n,fi,di,pi,Ls);if(u){s&&(Rs.fromBufferAttribute(s,a),Cs.fromBufferAttribute(s,l),Ps.fromBufferAttribute(s,c),u.uv=qe.getInterpolation(Ls,fi,di,pi,Rs,Cs,Ps,new wt)),r&&(Rs.fromBufferAttribute(r,a),Cs.fromBufferAttribute(r,l),Ps.fromBufferAttribute(r,c),u.uv1=qe.getInterpolation(Ls,fi,di,pi,Rs,Cs,Ps,new wt),u.uv2=u.uv1),o&&(Ga.fromBufferAttribute(o,a),Wa.fromBufferAttribute(o,l),Xa.fromBufferAttribute(o,c),u.normal=qe.getInterpolation(Ls,fi,di,pi,Ga,Wa,Xa,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new O,materialIndex:0};qe.getNormal(fi,di,pi,f.normal),u.face=f}return u}class Bi extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function x(M,m,d,b,g,v,S,w,y,A,_){const E=v/y,L=S/A,N=v/2,P=S/2,D=w/2,F=y+1,j=A+1;let Y=0,q=0;const J=new O;for(let K=0;K<j;K++){const z=K*L-P;for(let G=0;G<F;G++){const et=G*E-N;J[M]=et*b,J[m]=z*g,J[d]=D,c.push(J.x,J.y,J.z),J[M]=0,J[m]=0,J[d]=w>0?1:-1,u.push(J.x,J.y,J.z),f.push(G/y),f.push(1-K/A),Y+=1}}for(let K=0;K<A;K++)for(let z=0;z<y;z++){const G=h+z+F*K,et=h+z+F*(K+1),ht=h+(z+1)+F*(K+1),lt=h+(z+1)+F*K;l.push(G,et,lt),l.push(et,ht,lt),q+=6}a.addGroup(p,q,_),p+=q,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function be(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const s in n)t[s]=n[s]}return t}function cf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pc(i){return i.getRenderTarget()===null?i.outputColorSpace:Qe}const hf={clone:Ni,merge:be};var uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wo extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ne extends wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ui*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ui*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mi=-90,gi=1;class df extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null;const s=new Ne(mi,gi,t,e);s.layers=this.layers,this.add(s);const r=new Ne(mi,gi,t,e);r.layers=this.layers,this.add(r);const o=new Ne(mi,gi,t,e);o.layers=this.layers,this.add(o);const a=new Ne(mi,gi,t,e);a.layers=this.layers,this.add(a);const l=new Ne(mi,gi,t,e);l.layers=this.layers,this.add(l);const c=new Ne(mi,gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,a,l,c]=this.children,u=t.getRenderTarget(),f=t.xr.enabled;t.xr.enabled=!1;const h=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,s),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,o),t.setRenderTarget(n,3),t.render(e,a),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=h,t.setRenderTarget(n,5),t.render(e,c),t.setRenderTarget(u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Lc extends Ee{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Li,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pf extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===qn?Kt:Yn),this.texture=new Lc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:An});r.uniforms.tEquirect.value=e;const o=new Ce(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Be),new df(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const zr=new O,mf=new O,gf=new Nt;class bn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=zr.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gf.getNormalMatrix(t),s=this.coplanarPoint(zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new tn,Us=new O;class To{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],p=s[8],x=s[9],M=s[10],m=s[11],d=s[12],b=s[13],g=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,m-p,v-d).normalize(),n[1].setComponents(l+r,h+c,m+p,v+d).normalize(),n[2].setComponents(l+o,h+u,m+x,v+b).normalize(),n[3].setComponents(l-o,h-u,m-x,v-b).normalize(),n[4].setComponents(l-a,h-f,m-M,v-g).normalize(),e===dn)n[5].setComponents(l+a,h+f,m+M,v+g).normalize();else if(e===$s)n[5].setComponents(a,f,M,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Us.x=s.normal.x>0?t.max.x:t.min.x,Us.y=s.normal.y>0?t.max.y:t.min.y,Us.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Us)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ic(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,u){const f=c.array,h=c.usage,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,f,h),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function r(c,u,f){const h=u.array,p=u.updateRange;i.bindBuffer(f,c),p.count===-1?i.bufferSubData(f,0,h):(e?i.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):i.bufferSubData(f,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f===void 0?n.set(c,s(c,u)):f.version<c.version&&(r(f.buffer,c,u),f.version=c.version)}return{get:o,remove:a,update:l}}class Ao extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,p=[],x=[],M=[],m=[];for(let d=0;d<u;d++){const b=d*h-o;for(let g=0;g<c;g++){const v=g*f-r;x.push(v,-b,0),M.push(0,0,1),m.push(g/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){const g=b+c*d,v=b+c*(d+1),S=b+1+c*(d+1),w=b+1+c*d;p.push(g,v,w),p.push(v,S,w)}this.setIndex(p),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.width,t.height,t.widthSegments,t.heightSegments)}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bf=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ld=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,cd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,md=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,gd=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometry.viewDir, geometry.normal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Md=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Td=`#if defined( USE_POINTS_UV )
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
#endif`,Ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zd=`#ifdef USE_NORMALMAP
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
#endif`,Bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,bp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Ep=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cp=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,Pp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,Ip=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Dp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Up=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Np=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Op=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,zp=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Bp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,kp=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Hp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xp=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,jp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,It={alphahash_fragment:xf,alphahash_pars_fragment:Mf,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:Ef,aomap_pars_fragment:wf,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:Nf,color_pars_fragment:Of,color_pars_vertex:Ff,color_vertex:zf,common:Bf,cube_uv_reflection_fragment:kf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:jf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:$f,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:cd,envmap_vertex:Jf,fog_vertex:Qf,fog_pars_vertex:td,fog_fragment:ed,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_fragment:sd,lightmap_pars_fragment:rd,lights_lambert_fragment:od,lights_lambert_pars_fragment:ad,lights_pars_begin:ld,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:fd,lights_phong_pars_fragment:dd,lights_physical_fragment:pd,lights_physical_pars_fragment:md,lights_fragment_begin:gd,lights_fragment_maps:_d,lights_fragment_end:xd,logdepthbuf_fragment:Md,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Sd,map_fragment:bd,map_pars_fragment:Ed,map_particle_fragment:wd,map_particle_pars_fragment:Td,metalnessmap_fragment:Ad,metalnessmap_pars_fragment:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Ld,morphtarget_vertex:Id,normal_fragment_begin:Dd,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Od,normal_vertex:Fd,normalmap_pars_fragment:zd,clearcoat_normal_fragment_begin:Bd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Hd,opaque_fragment:Gd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:jd,roughnessmap_fragment:Zd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Jd,shadowmap_vertex:Qd,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:op,tonemapping_fragment:ap,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:dp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:xp,cube_vert:Mp,cube_frag:vp,depth_vert:yp,depth_frag:Sp,distanceRGBA_vert:bp,distanceRGBA_frag:Ep,equirect_vert:wp,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Ip,meshmatcap_vert:Dp,meshmatcap_frag:Up,meshnormal_vert:Np,meshnormal_frag:Op,meshphong_vert:Fp,meshphong_frag:zp,meshphysical_vert:Bp,meshphysical_frag:kp,meshtoon_vert:Vp,meshtoon_frag:Hp,points_vert:Gp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:jp},ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},$e={basic:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:be([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:be([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:be([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:be([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:be([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:be([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:be([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:be([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:be([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:be([ct.lights,ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};$e.physical={uniforms:be([$e.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Ns={r:0,b:0,g:0};function Zp(i,t,e,n,s,r,o){const a=new At(0);let l=r===!0?0:1,c,u,f=null,h=0,p=null;function x(m,d){let b=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?e:t).get(g)),g===null?M(a,l):g&&g.isColor&&(M(g,1),b=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===sr)?(u===void 0&&(u=new Ce(new Bi(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ni($e.backgroundCube.uniforms),vertexShader:$e.backgroundCube.vertexShader,fragmentShader:$e.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=g.colorSpace!==Kt,(f!==g||h!==g.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=g,h=g.version,p=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ce(new Ao(2,2),new $n({name:"BackgroundMaterial",uniforms:Ni($e.background.uniforms),vertexShader:$e.background.vertexShader,fragmentShader:$e.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=g.colorSpace!==Kt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||h!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,h=g.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function M(m,d){m.getRGB(Ns,Pc(i)),n.buffers.color.setClear(Ns.r,Ns.g,Ns.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,M(a,l)},render:x}}function $p(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null);let c=l,u=!1;function f(D,F,j,Y,q){let J=!1;if(o){const K=M(Y,j,F);c!==K&&(c=K,p(c.object)),J=d(D,Y,j,q),J&&b(D,Y,j,q)}else{const K=F.wireframe===!0;(c.geometry!==Y.id||c.program!==j.id||c.wireframe!==K)&&(c.geometry=Y.id,c.program=j.id,c.wireframe=K,J=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(J||u)&&(u=!1,A(D,F,j,Y),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function h(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function x(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function M(D,F,j){const Y=j.wireframe===!0;let q=a[D.id];q===void 0&&(q={},a[D.id]=q);let J=q[F.id];J===void 0&&(J={},q[F.id]=J);let K=J[Y];return K===void 0&&(K=m(h()),J[Y]=K),K}function m(D){const F=[],j=[],Y=[];for(let q=0;q<s;q++)F[q]=0,j[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:j,attributeDivisors:Y,object:D,attributes:{},index:null}}function d(D,F,j,Y){const q=c.attributes,J=F.attributes;let K=0;const z=j.getAttributes();for(const G in z)if(z[G].location>=0){const ht=q[G];let lt=J[G];if(lt===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor)),ht===void 0||ht.attribute!==lt||lt&&ht.data!==lt.data)return!0;K++}return c.attributesNum!==K||c.index!==Y}function b(D,F,j,Y){const q={},J=F.attributes;let K=0;const z=j.getAttributes();for(const G in z)if(z[G].location>=0){let ht=J[G];ht===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));const lt={};lt.attribute=ht,ht&&ht.data&&(lt.data=ht.data),q[G]=lt,K++}c.attributes=q,c.attributesNum=K,c.index=Y}function g(){const D=c.newAttributes;for(let F=0,j=D.length;F<j;F++)D[F]=0}function v(D){S(D,0)}function S(D,F){const j=c.newAttributes,Y=c.enabledAttributes,q=c.attributeDivisors;j[D]=1,Y[D]===0&&(i.enableVertexAttribArray(D),Y[D]=1),q[D]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,F),q[D]=F)}function w(){const D=c.newAttributes,F=c.enabledAttributes;for(let j=0,Y=F.length;j<Y;j++)F[j]!==D[j]&&(i.disableVertexAttribArray(j),F[j]=0)}function y(D,F,j,Y,q,J,K){K===!0?i.vertexAttribIPointer(D,F,j,q,J):i.vertexAttribPointer(D,F,j,Y,q,J)}function A(D,F,j,Y){if(n.isWebGL2===!1&&(D.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();const q=Y.attributes,J=j.getAttributes(),K=F.defaultAttributeValues;for(const z in J){const G=J[z];if(G.location>=0){let et=q[z];if(et===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){const ht=et.normalized,lt=et.itemSize,mt=e.get(et);if(mt===void 0)continue;const xt=mt.buffer,_t=mt.type,Dt=mt.bytesPerElement,Jt=n.isWebGL2===!0&&(_t===i.INT||_t===i.UNSIGNED_INT||et.gpuType===pc);if(et.isInterleavedBufferAttribute){const Pt=et.data,k=Pt.stride,ae=et.offset;if(Pt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<G.locationSize;Mt++)S(G.location+Mt,Pt.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)v(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Mt=0;Mt<G.locationSize;Mt++)y(G.location+Mt,lt/G.locationSize,_t,ht,k*Dt,(ae+lt/G.locationSize*Mt)*Dt,Jt)}else{if(et.isInstancedBufferAttribute){for(let Pt=0;Pt<G.locationSize;Pt++)S(G.location+Pt,et.meshPerAttribute);D.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)v(G.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Pt=0;Pt<G.locationSize;Pt++)y(G.location+Pt,lt/G.locationSize,_t,ht,lt*Dt,lt/G.locationSize*Pt*Dt,Jt)}}else if(K!==void 0){const ht=K[z];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}w()}function _(){N();for(const D in a){const F=a[D];for(const j in F){const Y=F[j];for(const q in Y)x(Y[q].object),delete Y[q];delete F[j]}delete a[D]}}function E(D){if(a[D.id]===void 0)return;const F=a[D.id];for(const j in F){const Y=F[j];for(const q in Y)x(Y[q].object),delete Y[q];delete F[j]}delete a[D.id]}function L(D){for(const F in a){const j=a[F];if(j[D.id]===void 0)continue;const Y=j[D.id];for(const q in Y)x(Y[q].object),delete Y[q];delete j[D.id]}}function N(){P(),u=!0,c!==l&&(c=l,p(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:N,resetDefaultState:P,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:v,disableUnusedAttributes:w}}function Kp(i,t,e,n){const s=n.isWebGL2;let r;function o(c){r=c}function a(c,u){i.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,f){if(f===0)return;let h,p;if(s)h=i,p="drawArraysInstanced";else if(h=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[p](r,c,u,f),e.update(u,r,f)}this.setMode=o,this.render=a,this.renderInstances=l}function Jp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=h>0,v=o||t.has("OES_texture_float"),S=g&&v,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:p,maxCubemapSize:x,maxAttributes:M,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:b,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:S,maxSamples:w}}function Qp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){const x=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{const b=r?0:n,g=b*4;let v=d.clippingState||null;l.value=v,v=u(x,h,g,p);for(let S=0;S!==g;++S)v[S]=e[S];d.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,x){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,x!==!0||m===null){const d=p+M*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,v=p;g!==M;++g,v+=4)o.copy(f[g]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function tm(i){let t=new WeakMap;function e(o,a){return a===Qr?o.mapping=Li:a===to&&(o.mapping=Ii),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Qr||a===to)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pf(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dc extends wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const wi=4,qa=[.125,.215,.35,.446,.526,.582],kn=20,Br=new Dc,Ya=new At;let kr=null;const Bn=(1+Math.sqrt(5))/2,_i=1/Bn,ja=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,Bn,_i),new O(0,Bn,-_i),new O(_i,0,Bn),new O(-_i,0,Bn),new O(Bn,_i,0),new O(-Bn,_i,0)];class Za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kr=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ka(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kr),t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Ii?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kr=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:ls,format:ke,colorSpace:Qe,depthBuffer:!1},s=$a(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$a(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(r)),this._blurMaterial=nm(r,t,e)}return s}_compileMaterial(t){const e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,n,s){const a=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ya),u.toneMapping=Rn,u.autoClear=!1;const p=new Ac({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),x=new Ce(new Bi,p);let M=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(Ya),M=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):b===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const g=this._cubeSize;Os(s,b*g,d>2?g:0,g,g),u.setRenderTarget(s),M&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Li||t.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ka());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Os(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ja[(s-1)%ja.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Ce(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*kn-1),M=r/x,m=isFinite(r)?1+Math.floor(u*M):kn;m>kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kn}`);const d=[];let b=0;for(let y=0;y<kn;++y){const A=y/M,_=Math.exp(-A*A/2);d.push(_),y===0?b+=_:y<m&&(b+=2*_)}for(let y=0;y<d.length;y++)d[y]=d[y]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:g}=this;h.dTheta.value=x,h.mipInt.value=g-n;const v=this._sizeLods[s],S=3*v*(s>g-wi?s-g+wi:0),w=4*(this._cubeSize-v);Os(e,S,w,3*v,2*v),l.setRenderTarget(e),l.render(f,Br)}}function em(i){const t=[],e=[],n=[];let s=i;const r=i-wi+1+qa.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-wi?l=qa[o-i+wi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,M=3,m=2,d=1,b=new Float32Array(M*x*p),g=new Float32Array(m*x*p),v=new Float32Array(d*x*p);for(let w=0;w<p;w++){const y=w%3*2/3-1,A=w>2?0:-1,_=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];b.set(_,M*x*w),g.set(h,m*x*w);const E=[w,w,w,w,w,w];v.set(E,d*x*w)}const S=new Te;S.setAttribute("position",new we(b,M)),S.setAttribute("uv",new we(g,m)),S.setAttribute("faceIndex",new we(v,d)),t.push(S),s>wi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $a(i,t,e){const n=new Zn(i,t,e);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nm(i,t,e){const n=new Float32Array(kn),s=new O(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ka(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ja(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function im(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Qr||l===to,u=l===Li||l===Ii;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Za(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{const f=a.image;if(c&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Za(i));const h=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,h),a.addEventListener("dispose",r),h.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rm(i,t,e,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const x in h.attributes)t.remove(h.attributes[x]);for(const x in h.morphAttributes){const M=h.morphAttributes[x];for(let m=0,d=M.length;m<d;m++)t.remove(M[m])}h.removeEventListener("dispose",o),delete s[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const x in h)t.update(h[x],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const x in p){const M=p[x];for(let m=0,d=M.length;m<d;m++)t.update(M[m],i.ARRAY_BUFFER)}}function c(f){const h=[],p=f.index,x=f.attributes.position;let M=0;if(p!==null){const b=p.array;M=p.version;for(let g=0,v=b.length;g<v;g+=3){const S=b[g+0],w=b[g+1],y=b[g+2];h.push(S,w,w,y,y,S)}}else if(x!==void 0){const b=x.array;M=x.version;for(let g=0,v=b.length/3-1;g<v;g+=3){const S=g+0,w=g+1,y=g+2;h.push(S,w,w,y,y,S)}}else return;const m=new(Sc(h)?Cc:Rc)(h,1);m.version=M;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function om(i,t,e,n){const s=n.isWebGL2;let r;function o(h){r=h}let a,l;function c(h){a=h.type,l=h.bytesPerElement}function u(h,p){i.drawElements(r,p,a,h*l),e.update(p,r,1)}function f(h,p,x){if(x===0)return;let M,m;if(s)M=i,m="drawElementsInstanced";else if(M=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",M===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[m](r,p,a,h*l,x),e.update(p,r,x)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f}function am(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lm(i,t){return i[0]-t[0]}function cm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function hm(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,o=new qt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){const h=c.morphTargetInfluences;if(t.isWebGL2===!0){const p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0;let M=r.get(u);if(M===void 0||M.count!==x){let D=function(){N.dispose(),r.delete(u),u.removeEventListener("dispose",D)};M!==void 0&&M.texture.dispose();const b=u.morphAttributes.position!==void 0,g=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let A=0;b===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let _=u.attributes.position.count*A,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const L=new Float32Array(_*E*4*x),N=new wc(L,_,E,x);N.type=fn,N.needsUpdate=!0;const P=A*4;for(let F=0;F<x;F++){const j=S[F],Y=w[F],q=y[F],J=_*E*4*F;for(let K=0;K<j.count;K++){const z=K*P;b===!0&&(o.fromBufferAttribute(j,K),L[J+z+0]=o.x,L[J+z+1]=o.y,L[J+z+2]=o.z,L[J+z+3]=0),g===!0&&(o.fromBufferAttribute(Y,K),L[J+z+4]=o.x,L[J+z+5]=o.y,L[J+z+6]=o.z,L[J+z+7]=0),v===!0&&(o.fromBufferAttribute(q,K),L[J+z+8]=o.x,L[J+z+9]=o.y,L[J+z+10]=o.z,L[J+z+11]=q.itemSize===4?o.w:1)}}M={count:x,texture:N,size:new wt(_,E)},r.set(u,M),u.addEventListener("dispose",D)}let m=0;for(let b=0;b<h.length;b++)m+=h[b];const d=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",h),f.getUniforms().setValue(i,"morphTargetsTexture",M.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",M.size)}else{const p=h===void 0?0:h.length;let x=n[u.id];if(x===void 0||x.length!==p){x=[];for(let g=0;g<p;g++)x[g]=[g,0];n[u.id]=x}for(let g=0;g<p;g++){const v=x[g];v[0]=g,v[1]=h[g]}x.sort(cm);for(let g=0;g<8;g++)g<p&&x[g][1]?(a[g][0]=x[g][0],a[g][1]=x[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(lm);const M=u.morphAttributes.position,m=u.morphAttributes.normal;let d=0;for(let g=0;g<8;g++){const v=a[g],S=v[0],w=v[1];S!==Number.MAX_SAFE_INTEGER&&w?(M&&u.getAttribute("morphTarget"+g)!==M[S]&&u.setAttribute("morphTarget"+g,M[S]),m&&u.getAttribute("morphNormal"+g)!==m[S]&&u.setAttribute("morphNormal"+g,m[S]),s[g]=w,d+=w):(M&&u.hasAttribute("morphTarget"+g)===!0&&u.deleteAttribute("morphTarget"+g),m&&u.hasAttribute("morphNormal"+g)===!0&&u.deleteAttribute("morphNormal"+g),s[g]=0)}const b=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",b),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function um(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Uc=new Ee,Nc=new wc,Oc=new $u,Fc=new Lc,Qa=[],tl=[],el=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function ki(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Qa[s];if(r===void 0&&(r=new Float32Array(s),Qa[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function he(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ar(i,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2fv(this.addr,t),ue(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;i.uniform3fv(this.addr,t),ue(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4fv(this.addr,t),ue(e,t)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;il.set(n),i.uniformMatrix2fv(this.addr,!1,il),ue(e,n)}}function _m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;nl.set(n),i.uniformMatrix3fv(this.addr,!1,nl),ue(e,n)}}function xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),ue(e,n)}}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2iv(this.addr,t),ue(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;i.uniform3iv(this.addr,t),ue(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4iv(this.addr,t),ue(e,t)}}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;i.uniform2uiv(this.addr,t),ue(e,t)}}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;i.uniform3uiv(this.addr,t),ue(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;i.uniform4uiv(this.addr,t),ue(e,t)}}function Am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2D(t||Uc,s)}function Rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oc,s)}function Cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fc,s)}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nc,s)}function Lm(i){switch(i){case 5126:return fm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return Mm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Em;case 36295:return wm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Im(i,t){i.uniform1fv(this.addr,t)}function Dm(i,t){const e=ki(t,this.size,2);i.uniform2fv(this.addr,e)}function Um(i,t){const e=ki(t,this.size,3);i.uniform3fv(this.addr,e)}function Nm(i,t){const e=ki(t,this.size,4);i.uniform4fv(this.addr,e)}function Om(i,t){const e=ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fm(i,t){const e=ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){const e=ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function km(i,t){i.uniform2iv(this.addr,t)}function Vm(i,t){i.uniform3iv(this.addr,t)}function Hm(i,t){i.uniform4iv(this.addr,t)}function Gm(i,t){i.uniform1uiv(this.addr,t)}function Wm(i,t){i.uniform2uiv(this.addr,t)}function Xm(i,t){i.uniform3uiv(this.addr,t)}function qm(i,t){i.uniform4uiv(this.addr,t)}function Ym(i,t,e){const n=this.cache,s=t.length,r=ar(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uc,r[o])}function jm(i,t,e){const n=this.cache,s=t.length,r=ar(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Oc,r[o])}function Zm(i,t,e){const n=this.cache,s=t.length,r=ar(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fc,r[o])}function $m(i,t,e){const n=this.cache,s=t.length,r=ar(e,s);he(n,r)||(i.uniform1iv(this.addr,r),ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nc,r[o])}function Km(i){switch(i){case 5126:return Im;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Om;case 35675:return Fm;case 35676:return zm;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return $m}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=Lm(e.type)}}class Qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=Km(e.type)}}class tg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Vr=/(\w+)(\])?(\[|\.)?/g;function sl(i,t){i.seq.push(t),i.map[t.id]=t}function eg(i,t,e){const n=i.name,s=n.length;for(Vr.lastIndex=0;;){const r=Vr.exec(n),o=Vr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sl(e,c===void 0?new Jm(a,i,t):new Qm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new tg(a),sl(e,f)),e=f}}}class Ys{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);eg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function rl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}let ng=0;function ig(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function sg(i){switch(i){case Qe:return["Linear","( value )"];case Kt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),["Linear","( value )"]}}function ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(t),o)}else return s}function rg(i,t){const e=sg(t);return"vec4 "+i+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function og(i,t){let e;switch(t){case Jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="OptimizedCineon";break;case eu:e="ACESFilmic";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ag(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)}function lg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function es(i){return i!==""}function al(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(hg,fg)}const ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fg(i,t){let e=It[t];if(e===void 0){const n=ug.get(t);if(n!==void 0)e=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oo(e)}const dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(i){return i.replace(dg,pg)}function pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ii:t="ENVMAP_TYPE_CUBE";break;case sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ii:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case $h:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function Mg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=mg(e),c=gg(e),u=_g(e),f=xg(e),h=Mg(e),p=e.isWebGL2?"":ag(e),x=lg(r),M=s.createProgram();let m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(es).join(`
`),m.length>0&&(m+=`
`),d=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(es).join(`
`),d.length>0&&(d+=`
`)):(m=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),d=[p,hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?It.tonemapping_pars_fragment:"",e.toneMapping!==Rn?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),o=oo(o),o=al(o,e),o=ll(o,e),a=oo(a),a=al(a,e),a=ll(a,e),o=cl(o),a=cl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const g=b+m+o,v=b+d+a,S=rl(s,s.VERTEX_SHADER,g),w=rl(s,s.FRAGMENT_SHADER,v);if(s.attachShader(M,S),s.attachShader(M,w),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M),i.debug.checkShaderErrors){const _=s.getProgramInfoLog(M).trim(),E=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(w).trim();let N=!0,P=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,w);else{const D=ol(s,S,"vertex"),F=ol(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Program Info Log: `+_+`
`+D+`
`+F)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(E===""||L==="")&&(P=!1);P&&(this.diagnostics={runnable:N,programLog:_,vertexShader:{log:E,prefix:m},fragmentShader:{log:L,prefix:d}})}s.deleteShader(S),s.deleteShader(w);let y;this.getUniforms=function(){return y===void 0&&(y=new Ys(s,M)),y};let A;return this.getAttributes=function(){return A===void 0&&(A=cg(s,M)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=w,this}let yg=0;class Sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bg(t),e.set(t,n)),n}}class bg{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}}function Eg(i,t,e,n,s,r,o){const a=new Eo,l=new Sg,c=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return _===0?"uv":`uv${_}`}function m(_,E,L,N,P){const D=N.fog,F=P.geometry,j=_.isMeshStandardMaterial?N.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||j),q=Y&&Y.mapping===sr?Y.image.height:null,J=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,z=K!==void 0?K.length:0;let G=0;F.morphAttributes.position!==void 0&&(G=1),F.morphAttributes.normal!==void 0&&(G=2),F.morphAttributes.color!==void 0&&(G=3);let et,ht,lt,mt;if(J){const Zt=$e[J];et=Zt.vertexShader,ht=Zt.fragmentShader}else et=_.vertexShader,ht=_.fragmentShader,l.update(_),lt=l.getVertexShaderID(_),mt=l.getFragmentShaderID(_);const xt=i.getRenderTarget(),_t=P.isInstancedMesh===!0,Dt=!!_.map,Jt=!!_.matcap,Pt=!!Y,k=!!_.aoMap,ae=!!_.lightMap,Mt=!!_.bumpMap,Rt=!!_.normalMap,St=!!_.displacementMap,jt=!!_.emissiveMap,Ut=!!_.metalnessMap,Ct=!!_.roughnessMap,Vt=_.anisotropy>0,le=_.clearcoat>0,fe=_.iridescence>0,C=_.sheen>0,T=_.transmission>0,H=Vt&&!!_.anisotropyMap,it=le&&!!_.clearcoatMap,tt=le&&!!_.clearcoatNormalMap,st=le&&!!_.clearcoatRoughnessMap,gt=fe&&!!_.iridescenceMap,rt=fe&&!!_.iridescenceThicknessMap,W=C&&!!_.sheenColorMap,I=C&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,at=!!_.specularIntensityMap,ft=T&&!!_.transmissionMap,Tt=T&&!!_.thicknessMap,Bt=!!_.gradientMap,U=!!_.alphaMap,ut=_.alphaTest>0,X=!!_.alphaHash,nt=!!_.extensions,ot=!!F.attributes.uv1,Ot=!!F.attributes.uv2,Ht=!!F.attributes.uv3;let Yt=Rn;return _.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Yt=i.toneMapping),{isWebGL2:u,shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ht,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,instancing:_t,instancingColor:_t&&P.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Qe,map:Dt,matcap:Jt,envMap:Pt,envMapMode:Pt&&Y.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:ae,bumpMap:Mt,normalMap:Rt,displacementMap:h&&St,emissiveMap:jt,normalMapObjectSpace:Rt&&_.normalMapType===gu,normalMapTangentSpace:Rt&&_.normalMapType===So,metalnessMap:Ut,roughnessMap:Ct,anisotropy:Vt,anisotropyMap:H,clearcoat:le,clearcoatMap:it,clearcoatNormalMap:tt,clearcoatRoughnessMap:st,iridescence:fe,iridescenceMap:gt,iridescenceThicknessMap:rt,sheen:C,sheenColorMap:W,sheenRoughnessMap:I,specularMap:Q,specularColorMap:dt,specularIntensityMap:at,transmission:T,transmissionMap:ft,thicknessMap:Tt,gradientMap:Bt,opaque:_.transparent===!1&&_.blending===Ci,alphaMap:U,alphaTest:ut,alphaHash:X,combine:_.combine,mapUv:Dt&&M(_.map.channel),aoMapUv:k&&M(_.aoMap.channel),lightMapUv:ae&&M(_.lightMap.channel),bumpMapUv:Mt&&M(_.bumpMap.channel),normalMapUv:Rt&&M(_.normalMap.channel),displacementMapUv:St&&M(_.displacementMap.channel),emissiveMapUv:jt&&M(_.emissiveMap.channel),metalnessMapUv:Ut&&M(_.metalnessMap.channel),roughnessMapUv:Ct&&M(_.roughnessMap.channel),anisotropyMapUv:H&&M(_.anisotropyMap.channel),clearcoatMapUv:it&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:W&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:I&&M(_.sheenRoughnessMap.channel),specularMapUv:Q&&M(_.specularMap.channel),specularColorMapUv:dt&&M(_.specularColorMap.channel),specularIntensityMapUv:at&&M(_.specularIntensityMap.channel),transmissionMapUv:ft&&M(_.transmissionMap.channel),thicknessMapUv:Tt&&M(_.thicknessMap.channel),alphaMapUv:U&&M(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Rt||Vt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:ot,vertexUv2s:Ot,vertexUv3s:Ht,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Dt||U),fog:!!D,useFog:_.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:G,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&_.map.colorSpace===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===Pe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:nt&&_.extensions.derivatives===!0,extensionFragDepth:nt&&_.extensions.fragDepth===!0,extensionDrawBuffers:nt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:nt&&_.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),customProgramCacheKey:_.customProgramCacheKey()}}function d(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(b(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function b(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),_.push(a.mask)}function v(_){const E=x[_.type];let L;if(E){const N=$e[E];L=hf.clone(N.uniforms)}else L=_.uniforms;return L}function S(_,E){let L;for(let N=0,P=c.length;N<P;N++){const D=c[N];if(D.cacheKey===E){L=D,++L.usedTimes;break}}return L===void 0&&(L=new vg(i,E,_,r),c.push(L)),L}function w(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function y(_){l.remove(_)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:A}}function wg(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,p,x,M,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:x,renderOrder:f.renderOrder,z:M,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=M,d.group=m),t++,d}function a(f,h,p,x,M,m){const d=o(f,h,p,x,M,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,h,p,x,M,m){const d=o(f,h,p,x,M,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,h){e.length>1&&e.sort(f||Tg),n.length>1&&n.sort(h||ul),s.length>1&&s.sort(h||ul)}function u(){for(let f=t,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Ag(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new fl,i.set(n,[o])):s>=r.length?(o=new fl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new At};break;case"SpotLight":e={position:new O,direction:new O,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i,t){const e=new Rg,n=Cg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let u=0;u<9;u++)s.probe.push(new O);const r=new O,o=new kt,a=new kt;function l(u,f){let h=0,p=0,x=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let M=0,m=0,d=0,b=0,g=0,v=0,S=0,w=0,y=0,A=0;u.sort(Lg);const _=f===!0?Math.PI:1;for(let L=0,N=u.length;L<N;L++){const P=u[L],D=P.color,F=P.intensity,j=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*F*_,p+=D.g*F*_,x+=D.b*F*_;else if(P.isLightProbe)for(let q=0;q<9;q++)s.probe[q].addScaledVector(P.sh.coefficients[q],F);else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity*_),P.castShadow){const J=P.shadow,K=n.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=Y,s.directionalShadowMatrix[M]=P.shadow.matrix,v++}s.directional[M]=q,M++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(D).multiplyScalar(F*_),q.distance=j,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,s.spot[d]=q;const J=P.shadow;if(P.map&&(s.spotLightMap[y]=P.map,y++,J.updateMatrices(P),P.castShadow&&A++),s.spotLightMatrix[d]=J.matrix,P.castShadow){const K=n.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,s.spotShadow[d]=K,s.spotShadowMap[d]=Y,w++}d++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(D).multiplyScalar(F),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),s.rectArea[b]=q,b++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity*_),q.distance=P.distance,q.decay=P.decay,P.castShadow){const J=P.shadow,K=n.get(P);K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,s.pointShadow[m]=K,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=P.shadow.matrix,S++}s.point[m]=q,m++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(F*_),q.groundColor.copy(P.groundColor).multiplyScalar(F*_),s.hemi[g]=q,g++}}b>0&&(t.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=p,s.ambient[2]=x;const E=s.hash;(E.directionalLength!==M||E.pointLength!==m||E.spotLength!==d||E.rectAreaLength!==b||E.hemiLength!==g||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==w||E.numSpotMaps!==y)&&(s.directional.length=M,s.spot.length=d,s.rectArea.length=b,s.point.length=m,s.hemi.length=g,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=w+y-A,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=A,E.directionalLength=M,E.pointLength=m,E.spotLength=d,E.rectAreaLength=b,E.hemiLength=g,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=w,E.numSpotMaps=y,s.version=Pg++)}function c(u,f){let h=0,p=0,x=0,M=0,m=0;const d=f.matrixWorldInverse;for(let b=0,g=u.length;b<g;b++){const v=u[b];if(v.isDirectionalLight){const S=s.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),h++}else if(v.isSpotLight){const S=s.spot[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),x++}else if(v.isRectAreaLight){const S=s.rectArea[M];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),a.identity(),o.copy(v.matrixWorld),o.premultiply(d),a.extractRotation(o),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){const S=s.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(d),p++}else if(v.isHemisphereLight){const S=s.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function dl(i,t){const e=new Ig(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dg(i,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new dl(i,t),e.set(r,[l])):o>=a.length?(l=new dl(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class Ug extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ng extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new To;const s=new wt,r=new wt,o=new qt,a=new Ug({depthPacking:mu}),l=new Ng,c={},u=e.maxTextureSize,f={[Pn]:Pe,[Pe]:Pn,[Re]:Re},h=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Og,fragmentShader:Fg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new Te;x.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ce(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let d=this.type;this.render=function(S,w,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const A=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(An),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=d!==un&&this.type===un,P=d===un&&this.type!==un;for(let D=0,F=S.length;D<F;D++){const j=S[D],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const q=Y.getFrameExtents();if(s.multiply(q),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,Y.mapSize.y=r.y)),Y.map===null||N===!0||P===!0){const K=this.type!==un?{minFilter:me,magFilter:me}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Zn(s.x,s.y,K),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const J=Y.getViewportCount();for(let K=0;K<J;K++){const z=Y.getViewport(K);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o),Y.updateMatrices(j,K),n=Y.getFrustum(),v(w,y,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===un&&b(Y,y),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(A,_,E)};function b(S,w){const y=t.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Zn(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,y,h,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,y,p,M,null)}function g(S,w,y,A){let _=null;const E=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)_=E;else if(_=y.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=_.uuid,N=w.uuid;let P=c[L];P===void 0&&(P={},c[L]=P);let D=P[N];D===void 0&&(D=_.clone(),P[N]=D),_=D}if(_.visible=w.visible,_.wireframe=w.wireframe,A===un?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:f[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=i.properties.get(_);L.light=y}return _}function v(S,w,y,A,_){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===un)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const N=t.update(S),P=S.material;if(Array.isArray(P)){const D=N.groups;for(let F=0,j=D.length;F<j;F++){const Y=D[F],q=P[Y.materialIndex];if(q&&q.visible){const J=g(S,q,A,_);i.renderBufferDirect(y,null,N,J,S,Y)}}}else if(P.visible){const D=g(S,P,A,_);i.renderBufferDirect(y,null,N,D,S,null)}}const L=S.children;for(let N=0,P=L.length;N<P;N++)v(L[N],w,y,A,_)}}function Bg(i,t,e){const n=e.isWebGL2;function s(){let U=!1;const ut=new qt;let X=null;const nt=new qt(0,0,0,0);return{setMask:function(ot){X!==ot&&!U&&(i.colorMask(ot,ot,ot,ot),X=ot)},setLocked:function(ot){U=ot},setClear:function(ot,Ot,Ht,Yt,Le){Le===!0&&(ot*=Yt,Ot*=Yt,Ht*=Yt),ut.set(ot,Ot,Ht,Yt),nt.equals(ut)===!1&&(i.clearColor(ot,Ot,Ht,Yt),nt.copy(ut))},reset:function(){U=!1,X=null,nt.set(-1,0,0,0)}}}function r(){let U=!1,ut=null,X=null,nt=null;return{setTest:function(ot){ot?xt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ot){ut!==ot&&!U&&(i.depthMask(ot),ut=ot)},setFunc:function(ot){if(X!==ot){switch(ot){case Gh:i.depthFunc(i.NEVER);break;case Wh:i.depthFunc(i.ALWAYS);break;case Xh:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case qh:i.depthFunc(i.EQUAL);break;case Yh:i.depthFunc(i.GEQUAL);break;case jh:i.depthFunc(i.GREATER);break;case Zh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=ot}},setLocked:function(ot){U=ot},setClear:function(ot){nt!==ot&&(i.clearDepth(ot),nt=ot)},reset:function(){U=!1,ut=null,X=null,nt=null}}}function o(){let U=!1,ut=null,X=null,nt=null,ot=null,Ot=null,Ht=null,Yt=null,Le=null;return{setTest:function(Zt){U||(Zt?xt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Zt){ut!==Zt&&!U&&(i.stencilMask(Zt),ut=Zt)},setFunc:function(Zt,Ze,ve){(X!==Zt||nt!==Ze||ot!==ve)&&(i.stencilFunc(Zt,Ze,ve),X=Zt,nt=Ze,ot=ve)},setOp:function(Zt,Ze,ve){(Ot!==Zt||Ht!==Ze||Yt!==ve)&&(i.stencilOp(Zt,Ze,ve),Ot=Zt,Ht=Ze,Yt=ve)},setLocked:function(Zt){U=Zt},setClear:function(Zt){Le!==Zt&&(i.clearStencil(Zt),Le=Zt)},reset:function(){U=!1,ut=null,X=null,nt=null,ot=null,Ot=null,Ht=null,Yt=null,Le=null}}}const a=new s,l=new r,c=new o,u=new WeakMap,f=new WeakMap;let h={},p={},x=new WeakMap,M=[],m=null,d=!1,b=null,g=null,v=null,S=null,w=null,y=null,A=null,_=!1,E=null,L=null,N=null,P=null,D=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,Y=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=Y>=2);let J=null,K={};const z=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),et=new qt().fromArray(z),ht=new qt().fromArray(G);function lt(U,ut,X,nt){const ot=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(U,Ot),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<X;Ht++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ut,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(ut+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Ot}const mt={};mt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(mt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xt(i.DEPTH_TEST),l.setFunc(Jr),St(!1),jt(jo),xt(i.CULL_FACE),Mt(An);function xt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _t(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Dt(U,ut){return p[U]!==ut?(i.bindFramebuffer(U,ut),p[U]=ut,n&&(U===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ut),U===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ut)),!0):!1}function Jt(U,ut){let X=M,nt=!1;if(U)if(X=x.get(ut),X===void 0&&(X=[],x.set(ut,X)),U.isWebGLMultipleRenderTargets){const ot=U.texture;if(X.length!==ot.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Ht=ot.length;Ot<Ht;Ot++)X[Ot]=i.COLOR_ATTACHMENT0+Ot;X.length=ot.length,nt=!0}}else X[0]!==i.COLOR_ATTACHMENT0&&(X[0]=i.COLOR_ATTACHMENT0,nt=!0);else X[0]!==i.BACK&&(X[0]=i.BACK,nt=!0);nt&&(e.isWebGL2?i.drawBuffers(X):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X))}function Pt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const k={[bi]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};if(n)k[Jo]=i.MIN,k[Qo]=i.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(k[Jo]=U.MIN_EXT,k[Qo]=U.MAX_EXT)}const ae={[Uh]:i.ZERO,[Nh]:i.ONE,[Oh]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA};function Mt(U,ut,X,nt,ot,Ot,Ht,Yt){if(U===An){d===!0&&(_t(i.BLEND),d=!1);return}if(d===!1&&(xt(i.BLEND),d=!0),U!==Lh){if(U!==b||Yt!==_){if((g!==bi||w!==bi)&&(i.blendEquation(i.FUNC_ADD),g=bi,w=bi),Yt)switch(U){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,S=null,y=null,A=null,b=U,_=Yt}return}ot=ot||ut,Ot=Ot||X,Ht=Ht||nt,(ut!==g||ot!==w)&&(i.blendEquationSeparate(k[ut],k[ot]),g=ut,w=ot),(X!==v||nt!==S||Ot!==y||Ht!==A)&&(i.blendFuncSeparate(ae[X],ae[nt],ae[Ot],ae[Ht]),v=X,S=nt,y=Ot,A=Ht),b=U,_=!1}function Rt(U,ut){U.side===Re?_t(i.CULL_FACE):xt(i.CULL_FACE);let X=U.side===Pe;ut&&(X=!X),St(X),U.blending===Ci&&U.transparent===!1?Mt(An):Mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);const nt=U.stencilWrite;c.setTest(nt),nt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function jt(U){U!==Rh?(xt(i.CULL_FACE),U!==L&&(U===jo?i.cullFace(i.BACK):U===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),L=U}function Ut(U){U!==N&&(j&&i.lineWidth(U),N=U)}function Ct(U,ut,X){U?(xt(i.POLYGON_OFFSET_FILL),(P!==ut||D!==X)&&(i.polygonOffset(ut,X),P=ut,D=X)):_t(i.POLYGON_OFFSET_FILL)}function Vt(U){U?xt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function le(U){U===void 0&&(U=i.TEXTURE0+F-1),J!==U&&(i.activeTexture(U),J=U)}function fe(U,ut,X){X===void 0&&(J===null?X=i.TEXTURE0+F-1:X=J);let nt=K[X];nt===void 0&&(nt={type:void 0,texture:void 0},K[X]=nt),(nt.type!==U||nt.texture!==ut)&&(J!==X&&(i.activeTexture(X),J=X),i.bindTexture(U,ut||mt[U]),nt.type=U,nt.texture=ut)}function C(){const U=K[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function I(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(U){et.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function at(U){ht.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function ft(U,ut){let X=f.get(ut);X===void 0&&(X=new WeakMap,f.set(ut,X));let nt=X.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(ut,U.name),X.set(U,nt))}function Tt(U,ut){const nt=f.get(ut).get(U);u.get(ut)!==nt&&(i.uniformBlockBinding(ut,nt,U.__bindingPointIndex),u.set(ut,nt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,K={},p={},x=new WeakMap,M=[],m=null,d=!1,b=null,g=null,v=null,S=null,w=null,y=null,A=null,_=!1,E=null,L=null,N=null,P=null,D=null,et.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:xt,disable:_t,bindFramebuffer:Dt,drawBuffers:Jt,useProgram:Pt,setBlending:Mt,setMaterial:Rt,setFlipSided:St,setCullFace:jt,setLineWidth:Ut,setPolygonOffset:Ct,setScissorTest:Vt,activeTexture:le,bindTexture:fe,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:I,texImage3D:Q,updateUBOMapping:ft,uniformBlockBinding:Tt,texStorage2D:rt,texStorage3D:W,texSubImage2D:it,texSubImage3D:tt,compressedTexSubImage2D:st,compressedTexSubImage3D:gt,scissor:dt,viewport:at,reset:Bt}}function kg(i,t,e,n,s,r,o){const a=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,u=s.maxTextureSize,f=s.maxSamples,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let M;const m=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,T){return d?new OffscreenCanvas(C,T):cs("canvas")}function g(C,T,H,it){let tt=1;if((C.width>it||C.height>it)&&(tt=it/Math.max(C.width,C.height)),tt<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const st=T?Ks:Math.floor,gt=st(tt*C.width),rt=st(tt*C.height);M===void 0&&(M=b(gt,rt));const W=H?b(gt,rt):M;return W.width=gt,W.height=rt,W.getContext("2d").drawImage(C,0,0,gt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+gt+"x"+rt+")."),W}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function v(C){return ro(C.width)&&ro(C.height)}function S(C){return a?!1:C.wrapS!==Ye||C.wrapT!==Ye||C.minFilter!==me&&C.minFilter!==Be}function w(C,T){return C.generateMipmaps&&T&&C.minFilter!==me&&C.minFilter!==Be}function y(C){i.generateMipmap(C)}function A(C,T,H,it,tt=!1){if(a===!1)return T;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st=T;return T===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),T===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8)),T===i.RGBA&&(H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=it===Kt&&tt===!1?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)),(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(C,T,H){return w(C,H)===!0||C.isFramebufferTexture&&C.minFilter!==me&&C.minFilter!==Be?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){return C===me||C===ta||C===pr?i.NEAREST:i.LINEAR}function L(C){const T=C.target;T.removeEventListener("dispose",L),P(T),T.isVideoTexture&&x.delete(T)}function N(C){const T=C.target;T.removeEventListener("dispose",N),F(T)}function P(C){const T=n.get(C);if(T.__webglInit===void 0)return;const H=C.source,it=m.get(H);if(it){const tt=it[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&D(C),Object.keys(it).length===0&&m.delete(H)}n.remove(C)}function D(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const H=C.source,it=m.get(H);delete it[T.__cacheKey],o.memory.textures--}function F(C){const T=C.texture,H=n.get(C),it=n.get(T);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(H.__webglFramebuffer[tt]))for(let st=0;st<H.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(H.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(H.__webglFramebuffer[tt]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[tt])}else{if(Array.isArray(H.__webglFramebuffer))for(let tt=0;tt<H.__webglFramebuffer.length;tt++)i.deleteFramebuffer(H.__webglFramebuffer[tt]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let tt=0;tt<H.__webglColorRenderbuffer.length;tt++)H.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[tt]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let tt=0,st=T.length;tt<st;tt++){const gt=n.get(T[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(T[tt])}n.remove(T),n.remove(C)}let j=0;function Y(){j=0}function q(){const C=j;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),j+=1,C}function J(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function K(C,T){const H=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const it=C.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(H,C,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function z(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Dt(H,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function G(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Dt(H,C,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function et(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Jt(H,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const ht={[eo]:i.REPEAT,[Ye]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},lt={[me]:i.NEAREST,[ta]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[iu]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},mt={[xu]:i.NEVER,[wu]:i.ALWAYS,[Mu]:i.LESS,[yu]:i.LEQUAL,[vu]:i.EQUAL,[Eu]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function xt(C,T,H){if(H?(i.texParameteri(C,i.TEXTURE_WRAP_S,ht[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ht[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ht[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[T.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==Ye||T.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,E(T.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,E(T.minFilter)),T.minFilter!==me&&T.minFilter!==Be&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const it=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===me||T.minFilter!==pr&&T.minFilter!==as||T.type===fn&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===ls&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function _t(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L));const it=T.source;let tt=m.get(it);tt===void 0&&(tt={},m.set(it,tt));const st=J(T);if(st!==C.__cacheKey){tt[st]===void 0&&(tt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[st].usedTimes++;const gt=tt[C.__cacheKey];gt!==void 0&&(tt[C.__cacheKey].usedTimes--,gt.usedTimes===0&&D(T)),C.__cacheKey=st,C.__webglTexture=tt[st].texture}return H}function Dt(C,T,H){let it=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=i.TEXTURE_3D);const tt=_t(C,T),st=T.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+H);const gt=n.get(st);if(st.version!==gt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const rt=S(T)&&v(T.image)===!1;let W=g(T.image,rt,!1,u);W=fe(T,W);const I=v(W)||a,Q=r.convert(T.format,T.colorSpace);let dt=r.convert(T.type),at=A(T.internalFormat,Q,dt,T.colorSpace,T.isVideoTexture);xt(it,T,I);let ft;const Tt=T.mipmaps,Bt=a&&T.isVideoTexture!==!0,U=gt.__version===void 0||tt===!0,ut=_(T,W,I);if(T.isDepthTexture)at=i.DEPTH_COMPONENT,a?T.type===fn?at=i.DEPTH_COMPONENT32F:T.type===Tn?at=i.DEPTH_COMPONENT24:T.type===Wn?at=i.DEPTH24_STENCIL8:at=i.DEPTH_COMPONENT16:T.type===fn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Xn&&at===i.DEPTH_COMPONENT&&T.type!==yo&&T.type!==Tn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Tn,dt=r.convert(T.type)),T.format===Di&&at===i.DEPTH_COMPONENT&&(at=i.DEPTH_STENCIL,T.type!==Wn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Wn,dt=r.convert(T.type))),U&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,at,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,at,W.width,W.height,0,Q,dt,null));else if(T.isDataTexture)if(Tt.length>0&&I){Bt&&U&&e.texStorage2D(i.TEXTURE_2D,ut,at,Tt[0].width,Tt[0].height);for(let X=0,nt=Tt.length;X<nt;X++)ft=Tt[X],Bt?e.texSubImage2D(i.TEXTURE_2D,X,0,0,ft.width,ft.height,Q,dt,ft.data):e.texImage2D(i.TEXTURE_2D,X,at,ft.width,ft.height,0,Q,dt,ft.data);T.generateMipmaps=!1}else Bt?(U&&e.texStorage2D(i.TEXTURE_2D,ut,at,W.width,W.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,W.width,W.height,Q,dt,W.data)):e.texImage2D(i.TEXTURE_2D,0,at,W.width,W.height,0,Q,dt,W.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Bt&&U&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,at,Tt[0].width,Tt[0].height,W.depth);for(let X=0,nt=Tt.length;X<nt;X++)ft=Tt[X],T.format!==ke?Q!==null?Bt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,W.depth,Q,ft.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,at,ft.width,ft.height,W.depth,0,ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,W.depth,Q,dt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,at,ft.width,ft.height,W.depth,0,Q,dt,ft.data)}else{Bt&&U&&e.texStorage2D(i.TEXTURE_2D,ut,at,Tt[0].width,Tt[0].height);for(let X=0,nt=Tt.length;X<nt;X++)ft=Tt[X],T.format!==ke?Q!==null?Bt?e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ft.width,ft.height,Q,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,X,at,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?e.texSubImage2D(i.TEXTURE_2D,X,0,0,ft.width,ft.height,Q,dt,ft.data):e.texImage2D(i.TEXTURE_2D,X,at,ft.width,ft.height,0,Q,dt,ft.data)}else if(T.isDataArrayTexture)Bt?(U&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,at,W.width,W.height,W.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,Q,dt,W.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,W.width,W.height,W.depth,0,Q,dt,W.data);else if(T.isData3DTexture)Bt?(U&&e.texStorage3D(i.TEXTURE_3D,ut,at,W.width,W.height,W.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,Q,dt,W.data)):e.texImage3D(i.TEXTURE_3D,0,at,W.width,W.height,W.depth,0,Q,dt,W.data);else if(T.isFramebufferTexture){if(U)if(Bt)e.texStorage2D(i.TEXTURE_2D,ut,at,W.width,W.height);else{let X=W.width,nt=W.height;for(let ot=0;ot<ut;ot++)e.texImage2D(i.TEXTURE_2D,ot,at,X,nt,0,Q,dt,null),X>>=1,nt>>=1}}else if(Tt.length>0&&I){Bt&&U&&e.texStorage2D(i.TEXTURE_2D,ut,at,Tt[0].width,Tt[0].height);for(let X=0,nt=Tt.length;X<nt;X++)ft=Tt[X],Bt?e.texSubImage2D(i.TEXTURE_2D,X,0,0,Q,dt,ft):e.texImage2D(i.TEXTURE_2D,X,at,Q,dt,ft);T.generateMipmaps=!1}else Bt?(U&&e.texStorage2D(i.TEXTURE_2D,ut,at,W.width,W.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,dt,W)):e.texImage2D(i.TEXTURE_2D,0,at,Q,dt,W);w(T,I)&&y(it),gt.__version=st.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Jt(C,T,H){if(T.image.length!==6)return;const it=_t(C,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const st=n.get(tt);if(tt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+H),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const gt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,W=[];for(let X=0;X<6;X++)!gt&&!rt?W[X]=g(T.image[X],!1,!0,c):W[X]=rt?T.image[X].image:T.image[X],W[X]=fe(T,W[X]);const I=W[0],Q=v(I)||a,dt=r.convert(T.format,T.colorSpace),at=r.convert(T.type),ft=A(T.internalFormat,dt,at,T.colorSpace),Tt=a&&T.isVideoTexture!==!0,Bt=st.__version===void 0||it===!0;let U=_(T,I,Q);xt(i.TEXTURE_CUBE_MAP,T,Q);let ut;if(gt){Tt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,U,ft,I.width,I.height);for(let X=0;X<6;X++){ut=W[X].mipmaps;for(let nt=0;nt<ut.length;nt++){const ot=ut[nt];T.format!==ke?dt!==null?Tt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,0,0,ot.width,ot.height,dt,ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,ft,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,0,0,ot.width,ot.height,dt,at,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt,ft,ot.width,ot.height,0,dt,at,ot.data)}}}else{ut=T.mipmaps,Tt&&Bt&&(ut.length>0&&U++,e.texStorage2D(i.TEXTURE_CUBE_MAP,U,ft,W[0].width,W[0].height));for(let X=0;X<6;X++)if(rt){Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,W[X].width,W[X].height,dt,at,W[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ft,W[X].width,W[X].height,0,dt,at,W[X].data);for(let nt=0;nt<ut.length;nt++){const Ot=ut[nt].image[X].image;Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,0,0,Ot.width,Ot.height,dt,at,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,ft,Ot.width,Ot.height,0,dt,at,Ot.data)}}else{Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,dt,at,W[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ft,dt,at,W[X]);for(let nt=0;nt<ut.length;nt++){const ot=ut[nt];Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,0,0,dt,at,ot.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,nt+1,ft,dt,at,ot.image[X])}}}w(T,Q)&&y(i.TEXTURE_CUBE_MAP),st.__version=tt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pt(C,T,H,it,tt,st){const gt=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),W=A(H.internalFormat,gt,rt,H.colorSpace);if(!n.get(T).__hasExternalTextures){const Q=Math.max(1,T.width>>st),dt=Math.max(1,T.height>>st);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,st,W,Q,dt,T.depth,0,gt,rt,null):e.texImage2D(tt,st,W,Q,dt,0,gt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Vt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,n.get(H).__webglTexture,0,Ct(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,n.get(H).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(C,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let it=i.DEPTH_COMPONENT16;if(H||Vt(T)){const tt=T.depthTexture;tt&&tt.isDepthTexture&&(tt.type===fn?it=i.DEPTH_COMPONENT32F:tt.type===Tn&&(it=i.DEPTH_COMPONENT24));const st=Ct(T);Vt(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,it,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,it,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){const it=Ct(T);H&&Vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,T.width,T.height):Vt(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{const it=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let tt=0;tt<it.length;tt++){const st=it[tt],gt=r.convert(st.format,st.colorSpace),rt=r.convert(st.type),W=A(st.internalFormat,gt,rt,st.colorSpace),I=Ct(T);H&&Vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,W,T.width,T.height):Vt(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,W,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,W,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K(T.depthTexture,0);const it=n.get(T.depthTexture).__webglTexture,tt=Ct(T);if(T.depthTexture.format===Xn)Vt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(T.depthTexture.format===Di)Vt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Mt(C){const T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ae(T.__webglFramebuffer,C)}else if(H){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]=i.createRenderbuffer(),k(T.__webglDepthbuffer[it],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),k(T.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,T,H){const it=n.get(C);T!==void 0&&Pt(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Mt(C)}function St(C){const T=C.texture,H=n.get(C),it=n.get(T);C.addEventListener("dispose",N),C.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=T.version,o.memory.textures++);const tt=C.isWebGLCubeRenderTarget===!0,st=C.isWebGLMultipleRenderTargets===!0,gt=v(C)||a;if(tt){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(a&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let W=0;W<T.mipmaps.length;W++)H.__webglFramebuffer[rt][W]=i.createFramebuffer()}else H.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)H.__webglFramebuffer[rt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){const rt=C.texture;for(let W=0,I=rt.length;W<I;W++){const Q=n.get(rt[W]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Vt(C)===!1){const rt=st?T:[T];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let W=0;W<rt.length;W++){const I=rt[W];H.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[W]);const Q=r.convert(I.format,I.colorSpace),dt=r.convert(I.type),at=A(I.internalFormat,Q,dt,I.colorSpace,C.isXRRenderTarget===!0),ft=Ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,at,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,H.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),k(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),xt(i.TEXTURE_CUBE_MAP,T,gt);for(let rt=0;rt<6;rt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)Pt(H.__webglFramebuffer[rt][W],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W);else Pt(H.__webglFramebuffer[rt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);w(T,gt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){const rt=C.texture;for(let W=0,I=rt.length;W<I;W++){const Q=rt[W],dt=n.get(Q);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),xt(i.TEXTURE_2D,Q,gt),Pt(H.__webglFramebuffer,C,Q,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,0),w(Q,gt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,it.__webglTexture),xt(rt,T,gt),a&&T.mipmaps&&T.mipmaps.length>0)for(let W=0;W<T.mipmaps.length;W++)Pt(H.__webglFramebuffer[W],C,T,i.COLOR_ATTACHMENT0,rt,W);else Pt(H.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,rt,0);w(T,gt)&&y(rt),e.unbindTexture()}C.depthBuffer&&Mt(C)}function jt(C){const T=v(C)||a,H=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let it=0,tt=H.length;it<tt;it++){const st=H[it];if(w(st,T)){const gt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(st).__webglTexture;e.bindTexture(gt,rt),y(gt),e.unbindTexture()}}}function Ut(C){if(a&&C.samples>0&&Vt(C)===!1){const T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],H=C.width,it=C.height;let tt=i.COLOR_BUFFER_BIT;const st=[],gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(C),W=C.isWebGLMultipleRenderTargets===!0;if(W)for(let I=0;I<T.length;I++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let I=0;I<T.length;I++){st.push(i.COLOR_ATTACHMENT0+I),C.depthBuffer&&st.push(gt);const Q=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Q===!1&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),W&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[I]),Q===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[gt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[gt])),W){const dt=n.get(T[I]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,tt,i.NEAREST),p&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let I=0;I<T.length;I++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,rt.__webglColorRenderbuffer[I]);const Q=n.get(T[I]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function Ct(C){return Math.min(f,C.samples)}function Vt(C){const T=n.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(C){const T=o.render.frame;x.get(C)!==T&&(x.set(C,T),C.update())}function fe(C,T){const H=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===so||H!==Qe&&H!==Yn&&(H===Kt||H===rr?a===!1?t.has("EXT_sRGB")===!0&&it===ke?(C.format=so,C.minFilter=Be,C.generateMipmaps=!1):T=bc.sRGBToLinear(T):(it!==ke||tt!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=Rt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Vt}const Vg=0,ce=1;function Hg(i,t,e){const n=e.isWebGL2;function s(r,o=Yn){let a;const l=o===Kt||o===rr?ce:Vg;if(r===Cn)return i.UNSIGNED_BYTE;if(r===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===su)return i.BYTE;if(r===ru)return i.SHORT;if(r===yo)return i.UNSIGNED_SHORT;if(r===pc)return i.INT;if(r===Tn)return i.UNSIGNED_INT;if(r===fn)return i.FLOAT;if(r===ls)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ou)return i.ALPHA;if(r===ke)return i.RGBA;if(r===au)return i.LUMINANCE;if(r===lu)return i.LUMINANCE_ALPHA;if(r===Xn)return i.DEPTH_COMPONENT;if(r===Di)return i.DEPTH_STENCIL;if(r===so)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===cu)return i.RED;if(r===_c)return i.RED_INTEGER;if(r===hu)return i.RG;if(r===xc)return i.RG_INTEGER;if(r===Mc)return i.RGBA_INTEGER;if(r===mr||r===gr||r===_r||r===xr)if(l===ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===mr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===mr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_r)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ea||r===na||r===ia||r===sa)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ea)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===na)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ia)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sa)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ra||r===oa)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ra)return l===ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===oa)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===aa||r===la||r===ca||r===ha||r===ua||r===fa||r===da||r===pa||r===ma||r===ga||r===_a||r===xa||r===Ma||r===va)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===aa)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===la)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ca)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ha)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ua)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fa)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===da)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pa)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ma)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ga)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_a)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xa)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ma)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===va)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mr||r===ya||r===Sa)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Mr)return l===ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ya)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sa)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fu||r===ba||r===Ea||r===wa)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Mr)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ba)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ea)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wa)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Wn?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Gg extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ti extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wg={type:"move"};class Hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Xg extends Ee{constructor(t,e,n,s,r,o,a,l,c,u){if(u=u!==void 0?u:Xn,u!==Xn&&u!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Xn&&(n=Tn),n===void 0&&u===Di&&(n=Wn),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:me,this.minFilter=l!==void 0?l:me,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qg extends Qn{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,x=null;const M=e.getContextAttributes();let m=null,d=null;const b=[],g=[],v=new Ne;v.layers.enable(1),v.viewport=new qt;const S=new Ne;S.layers.enable(2),S.viewport=new qt;const w=[v,S],y=new Gg;y.layers.enable(1),y.layers.enable(2);let A=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=b[z];return G===void 0&&(G=new Hr,b[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=b[z];return G===void 0&&(G=new Hr,b[z]=G),G.getGripSpace()},this.getHand=function(z){let G=b[z];return G===void 0&&(G=new Hr,b[z]=G),G.getHandSpace()};function E(z){const G=g.indexOf(z.inputSource);if(G===-1)return;const et=b[G];et!==void 0&&(et.update(z.inputSource,z.frame,c||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let z=0;z<b.length;z++){const G=g[z];G!==null&&(g[z]=null,b[z].disconnect(G))}A=null,_=null,t.setRenderTarget(m),p=null,h=null,f=null,s=null,d=null,K.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const G={antialias:s.renderState.layers===void 0?M.antialias:!0,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:p}),d=new Zn(p.framebufferWidth,p.framebufferHeight,{format:ke,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let G=null,et=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=M.stencil?Di:Xn,et=M.stencil?Wn:Tn);const lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(lt),s.updateRenderState({layers:[h]}),d=new Zn(h.textureWidth,h.textureHeight,{format:ke,type:Cn,depthTexture:new Xg(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0});const mt=t.properties.get(d);mt.__ignoreDepthValues=h.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(z){for(let G=0;G<z.removed.length;G++){const et=z.removed[G],ht=g.indexOf(et);ht>=0&&(g[ht]=null,b[ht].disconnect(et))}for(let G=0;G<z.added.length;G++){const et=z.added[G];let ht=g.indexOf(et);if(ht===-1){for(let mt=0;mt<b.length;mt++)if(mt>=g.length){g.push(et),ht=mt;break}else if(g[mt]===null){g[mt]=et,ht=mt;break}if(ht===-1)break}const lt=b[ht];lt&&lt.connect(et)}}const P=new O,D=new O;function F(z,G,et){P.setFromMatrixPosition(G.matrixWorld),D.setFromMatrixPosition(et.matrixWorld);const ht=P.distanceTo(D),lt=G.projectionMatrix.elements,mt=et.projectionMatrix.elements,xt=lt[14]/(lt[10]-1),_t=lt[14]/(lt[10]+1),Dt=(lt[9]+1)/lt[5],Jt=(lt[9]-1)/lt[5],Pt=(lt[8]-1)/lt[0],k=(mt[8]+1)/mt[0],ae=xt*Pt,Mt=xt*k,Rt=ht/(-Pt+k),St=Rt*-Pt;G.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(St),z.translateZ(Rt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const jt=xt+Rt,Ut=_t+Rt,Ct=ae-St,Vt=Mt+(ht-St),le=Dt*_t/Ut*jt,fe=Jt*_t/Ut*jt;z.projectionMatrix.makePerspective(Ct,Vt,le,fe,jt,Ut),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function j(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;y.near=S.near=v.near=z.near,y.far=S.far=v.far=z.far,(A!==y.near||_!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,_=y.far);const G=z.parent,et=y.cameras;j(y,G);for(let ht=0;ht<et.length;ht++)j(et[ht],G);et.length===2?F(y,v,S):y.projectionMatrix.copy(v.projectionMatrix),Y(z,y,G)};function Y(z,G,et){et===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ui*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)};let q=null;function J(z,G){if(u=G.getViewerPose(c||o),x=G,u!==null){const et=u.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let ht=!1;et.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let lt=0;lt<et.length;lt++){const mt=et[lt];let xt=null;if(p!==null)xt=p.getViewport(mt);else{const Dt=f.getViewSubImage(h,mt);xt=Dt.viewport,lt===0&&(t.setRenderTargetTextures(d,Dt.colorTexture,h.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(d))}let _t=w[lt];_t===void 0&&(_t=new Ne,_t.layers.enable(lt),_t.viewport=new qt,w[lt]=_t),_t.matrix.fromArray(mt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(mt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(xt.x,xt.y,xt.width,xt.height),lt===0&&(y.matrix.copy(_t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(_t)}}for(let et=0;et<b.length;et++){const ht=g[et],lt=b[et];ht!==null&&lt!==void 0&&lt.update(ht,G,c||o)}q&&q(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}const K=new Ic;K.setAnimationLoop(J),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}}function Yg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Pc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,g,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,g):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Pe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Pe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=t.get(d).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const g=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*g,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=g*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pe&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){const b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={},o=[];const a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,g){const v=g.program;n.uniformBlockBinding(b,v)}function c(b,g){let v=s[b.id];v===void 0&&(x(b),v=u(b),s[b.id]=v,b.addEventListener("dispose",m));const S=g.program;n.updateUBOMapping(b,S);const w=t.render.frame;r[b.id]!==w&&(h(b),r[b.id]=w)}function u(b){const g=f();b.__bindingPointIndex=g;const v=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){const g=s[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,y=v.length;w<y;w++){const A=v[w];if(p(A,w,S)===!0){const _=A.__offset,E=Array.isArray(A.value)?A.value:[A.value];let L=0;for(let N=0;N<E.length;N++){const P=E[N],D=M(P);typeof P=="number"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,_+L,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=P.elements[0],A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=P.elements[0],A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=P.elements[0]):(P.toArray(A.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,A.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,g,v){const S=b.value;if(v[g]===void 0){if(typeof S=="number")v[g]=S;else{const w=Array.isArray(S)?S:[S],y=[];for(let A=0;A<w.length;A++)y.push(w[A].clone());v[g]=y}return!0}else if(typeof S=="number"){if(v[g]!==S)return v[g]=S,!0}else{const w=Array.isArray(v[g])?v[g]:[v[g]],y=Array.isArray(S)?S:[S];for(let A=0;A<w.length;A++){const _=w[A];if(_.equals(y[A])===!1)return _.copy(y[A]),!0}}return!1}function x(b){const g=b.uniforms;let v=0;const S=16;let w=0;for(let y=0,A=g.length;y<A;y++){const _=g[y],E={boundary:0,storage:0},L=Array.isArray(_.value)?_.value:[_.value];for(let N=0,P=L.length;N<P;N++){const D=L[N],F=M(D);E.boundary+=F.boundary,E.storage+=F.storage}if(_.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=v,y>0){w=v%S;const N=S-w;w!==0&&N-E.boundary<0&&(v+=S-w,_.__offset=v)}v+=E.storage}return w=v%S,w>0&&(v+=S-w),b.__size=v,b.__cache={},this}function M(b){const g={boundary:0,storage:0};return typeof b=="number"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=48,g.storage=48):b.isMatrix4?(g.boundary=64,g.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),g}function m(b){const g=b.target;g.removeEventListener("dispose",m);const v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Zg{constructor(t={}){const{canvas:e=ku(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=o;const p=new Uint32Array(4),x=new Int32Array(4);let M=null,m=null;const d=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputColorSpace=Kt,this._useLegacyLights=!1,this.toneMapping=Rn,this.toneMappingExposure=1;const g=this;let v=!1,S=0,w=0,y=null,A=-1,_=null;const E=new qt,L=new qt;let N=null;const P=new At(0);let D=0,F=e.width,j=e.height,Y=1,q=null,J=null;const K=new qt(0,0,F,j),z=new qt(0,0,F,j);let G=!1;const et=new To;let ht=!1,lt=!1,mt=null;const xt=new kt,_t=new wt,Dt=new O,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return y===null?Y:1}let k=n;function ae(R,B){for(let Z=0;Z<R.length;Z++){const V=R[Z],$=e.getContext(V,B);if($!==null)return $}return null}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mo}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",nt,!1),k===null){const B=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&B.shift(),k=ae(B,R),k===null)throw ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Mt,Rt,St,jt,Ut,Ct,Vt,le,fe,C,T,H,it,tt,st,gt,rt,W,I,Q,dt,at,ft,Tt;function Bt(){Mt=new sm(k),Rt=new Jp(k,Mt,t),Mt.init(Rt),at=new Hg(k,Mt,Rt),St=new Bg(k,Mt,Rt),jt=new am(k),Ut=new wg,Ct=new kg(k,Mt,St,Ut,Rt,at,jt),Vt=new tm(g),le=new im(g),fe=new _f(k,Rt),ft=new $p(k,Mt,fe,Rt),C=new rm(k,fe,jt,ft),T=new um(k,C,fe,jt),I=new hm(k,Rt,Ct),gt=new Qp(Ut),H=new Eg(g,Vt,le,Mt,Rt,ft,gt),it=new Yg(g,Ut),tt=new Ag,st=new Dg(Mt,Rt),W=new Zp(g,Vt,le,St,T,h,l),rt=new zg(g,T,Rt),Tt=new jg(k,jt,Rt,St),Q=new Kp(k,Mt,jt,Rt),dt=new om(k,Mt,jt,Rt),jt.programs=H.programs,g.capabilities=Rt,g.extensions=Mt,g.properties=Ut,g.renderLists=tt,g.shadowMap=rt,g.state=St,g.info=jt}Bt();const U=new qg(g,k);this.xr=U,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(F,j,!1))},this.getSize=function(R){return R.set(F,j)},this.setSize=function(R,B,Z=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,j=B,e.width=Math.floor(R*Y),e.height=Math.floor(B*Y),Z===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(F*Y,j*Y).floor()},this.setDrawingBufferSize=function(R,B,Z){F=R,j=B,Y=Z,e.width=Math.floor(R*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,B,Z,V){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,B,Z,V),St.viewport(E.copy(K).multiplyScalar(Y).floor())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,B,Z,V){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,B,Z,V),St.scissor(L.copy(z).multiplyScalar(Y).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(R){St.setScissorTest(G=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(R=!0,B=!0,Z=!0){let V=0;if(R){let $=!1;if(y!==null){const pt=y.texture.format;$=pt===Mc||pt===xc||pt===_c}if($){const pt=y.texture.type,vt=pt===Cn||pt===Tn||pt===yo||pt===Wn||pt===mc||pt===gc,bt=W.getClearColor(),Et=W.getClearAlpha(),Ft=bt.r,yt=bt.g,Lt=bt.b;vt?(p[0]=Ft,p[1]=yt,p[2]=Lt,p[3]=Et,k.clearBufferuiv(k.COLOR,0,p)):(x[0]=Ft,x[1]=yt,x[2]=Lt,x[3]=Et,k.clearBufferiv(k.COLOR,0,x))}else V|=k.COLOR_BUFFER_BIT}B&&(V|=k.DEPTH_BUFFER_BIT),Z&&(V|=k.STENCIL_BUFFER_BIT),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),tt.dispose(),st.dispose(),Ut.dispose(),Vt.dispose(),le.dispose(),T.dispose(),ft.dispose(),Tt.dispose(),H.dispose(),U.dispose(),U.removeEventListener("sessionstart",Zt),U.removeEventListener("sessionend",Ze),mt&&(mt.dispose(),mt=null),ve.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function X(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const R=jt.autoReset,B=rt.enabled,Z=rt.autoUpdate,V=rt.needsUpdate,$=rt.type;Bt(),jt.autoReset=R,rt.enabled=B,rt.autoUpdate=Z,rt.needsUpdate=V,rt.type=$}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){const B=R.target;B.removeEventListener("dispose",ot),Ot(B)}function Ot(R){Ht(R),Ut.remove(R)}function Ht(R){const B=Ut.get(R).programs;B!==void 0&&(B.forEach(function(Z){H.releaseProgram(Z)}),R.isShaderMaterial&&H.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,V,$,pt){B===null&&(B=Jt);const vt=$.isMesh&&$.matrixWorld.determinant()<0,bt=Sh(R,B,Z,V,$);St.setMaterial(V,vt);let Et=Z.index,Ft=1;if(V.wireframe===!0){if(Et=C.getWireframeAttribute(Z),Et===void 0)return;Ft=2}const yt=Z.drawRange,Lt=Z.attributes.position;let Qt=yt.start*Ft,ne=(yt.start+yt.count)*Ft;pt!==null&&(Qt=Math.max(Qt,pt.start*Ft),ne=Math.min(ne,(pt.start+pt.count)*Ft)),Et!==null?(Qt=Math.max(Qt,0),ne=Math.min(ne,Et.count)):Lt!=null&&(Qt=Math.max(Qt,0),ne=Math.min(ne,Lt.count));const Oe=ne-Qt;if(Oe<0||Oe===1/0)return;ft.setup($,V,bt,Z,Et);let nn,se=Q;if(Et!==null&&(nn=fe.get(Et),se=dt,se.setIndex(nn)),$.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*Pt()),se.setMode(k.LINES)):se.setMode(k.TRIANGLES);else if($.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),St.setLineWidth(zt*Pt()),$.isLineSegments?se.setMode(k.LINES):$.isLineLoop?se.setMode(k.LINE_LOOP):se.setMode(k.LINE_STRIP)}else $.isPoints?se.setMode(k.POINTS):$.isSprite&&se.setMode(k.TRIANGLES);if($.isInstancedMesh)se.renderInstances(Qt,Oe,$.count);else if(Z.isInstancedBufferGeometry){const zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,hr=Math.min(Z.instanceCount,zt);se.renderInstances(Qt,Oe,hr)}else se.render(Qt,Oe)},this.compile=function(R,B){function Z(V,$,pt){V.transparent===!0&&V.side===Re&&V.forceSinglePass===!1?(V.side=Pe,V.needsUpdate=!0,gs(V,$,pt),V.side=Pn,V.needsUpdate=!0,gs(V,$,pt),V.side=Re):gs(V,$,pt)}m=st.get(R),m.init(),b.push(m),R.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights(g._useLegacyLights),R.traverse(function(V){const $=V.material;if($)if(Array.isArray($))for(let pt=0;pt<$.length;pt++){const vt=$[pt];Z(vt,R,V)}else Z($,R,V)}),b.pop(),m=null};let Yt=null;function Le(R){Yt&&Yt(R)}function Zt(){ve.stop()}function Ze(){ve.start()}const ve=new Ic;ve.setAnimationLoop(Le),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(R){Yt=R,U.setAnimationLoop(R),R===null?ve.stop():ve.start()},U.addEventListener("sessionstart",Zt),U.addEventListener("sessionend",Ze),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(B),B=U.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,B,y),m=st.get(R,b.length),m.init(),b.push(m),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),et.setFromProjectionMatrix(xt),lt=this.localClippingEnabled,ht=gt.init(this.clippingPlanes,lt),M=tt.get(R,d.length),M.init(),d.push(M),Ho(R,B,0,g.sortObjects),M.finish(),g.sortObjects===!0&&M.sort(q,J),this.info.render.frame++,ht===!0&&gt.beginShadows();const Z=m.state.shadowsArray;if(rt.render(Z,R,B),ht===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),W.render(M,R),m.setupLights(g._useLegacyLights),B.isArrayCamera){const V=B.cameras;for(let $=0,pt=V.length;$<pt;$++){const vt=V[$];Go(M,R,vt,vt.viewport)}}else Go(M,R,B);y!==null&&(Ct.updateMultisampleRenderTarget(y),Ct.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(g,R,B),ft.resetDefaultState(),A=-1,_=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function Ho(R,B,Z,V){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){V&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);const vt=T.update(R),bt=R.material;bt.visible&&M.push(R,vt,bt,Z,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){const vt=T.update(R),bt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Dt.copy(vt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(bt)){const Et=vt.groups;for(let Ft=0,yt=Et.length;Ft<yt;Ft++){const Lt=Et[Ft],Qt=bt[Lt.materialIndex];Qt&&Qt.visible&&M.push(R,vt,Qt,Z,Dt.z,Lt)}}else bt.visible&&M.push(R,vt,bt,Z,Dt.z,null)}}const pt=R.children;for(let vt=0,bt=pt.length;vt<bt;vt++)Ho(pt[vt],B,Z,V)}function Go(R,B,Z,V){const $=R.opaque,pt=R.transmissive,vt=R.transparent;m.setupLightsView(Z),ht===!0&&gt.setGlobalState(g.clippingPlanes,Z),pt.length>0&&yh($,pt,B,Z),V&&St.viewport(E.copy(V)),$.length>0&&ms($,B,Z),pt.length>0&&ms(pt,B,Z),vt.length>0&&ms(vt,B,Z),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function yh(R,B,Z,V){const $=Rt.isWebGL2;mt===null&&(mt=new Zn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")?ls:Cn,minFilter:as,samples:$?4:0})),g.getDrawingBufferSize(_t),$?mt.setSize(_t.x,_t.y):mt.setSize(Ks(_t.x),Ks(_t.y));const pt=g.getRenderTarget();g.setRenderTarget(mt),g.getClearColor(P),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();const vt=g.toneMapping;g.toneMapping=Rn,ms(R,Z,V),Ct.updateMultisampleRenderTarget(mt),Ct.updateRenderTargetMipmap(mt);let bt=!1;for(let Et=0,Ft=B.length;Et<Ft;Et++){const yt=B[Et],Lt=yt.object,Qt=yt.geometry,ne=yt.material,Oe=yt.group;if(ne.side===Re&&Lt.layers.test(V.layers)){const nn=ne.side;ne.side=Pe,ne.needsUpdate=!0,Wo(Lt,Z,V,Qt,ne,Oe),ne.side=nn,ne.needsUpdate=!0,bt=!0}}bt===!0&&(Ct.updateMultisampleRenderTarget(mt),Ct.updateRenderTargetMipmap(mt)),g.setRenderTarget(pt),g.setClearColor(P,D),g.toneMapping=vt}function ms(R,B,Z){const V=B.isScene===!0?B.overrideMaterial:null;for(let $=0,pt=R.length;$<pt;$++){const vt=R[$],bt=vt.object,Et=vt.geometry,Ft=V===null?vt.material:V,yt=vt.group;bt.layers.test(Z.layers)&&Wo(bt,B,Z,Et,Ft,yt)}}function Wo(R,B,Z,V,$,pt){R.onBeforeRender(g,B,Z,V,$,pt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(g,B,Z,V,R,pt),$.transparent===!0&&$.side===Re&&$.forceSinglePass===!1?($.side=Pe,$.needsUpdate=!0,g.renderBufferDirect(Z,B,V,$,R,pt),$.side=Pn,$.needsUpdate=!0,g.renderBufferDirect(Z,B,V,$,R,pt),$.side=Re):g.renderBufferDirect(Z,B,V,$,R,pt),R.onAfterRender(g,B,Z,V,$,pt)}function gs(R,B,Z){B.isScene!==!0&&(B=Jt);const V=Ut.get(R),$=m.state.lights,pt=m.state.shadowsArray,vt=$.state.version,bt=H.getParameters(R,$.state,pt,B,Z),Et=H.getProgramCacheKey(bt);let Ft=V.programs;V.environment=R.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(R.isMeshStandardMaterial?le:Vt).get(R.envMap||V.environment),Ft===void 0&&(R.addEventListener("dispose",ot),Ft=new Map,V.programs=Ft);let yt=Ft.get(Et);if(yt!==void 0){if(V.currentProgram===yt&&V.lightsStateVersion===vt)return Xo(R,bt),yt}else bt.uniforms=H.getUniforms(R),R.onBuild(Z,bt,g),R.onBeforeCompile(bt,g),yt=H.acquireProgram(bt,Et),Ft.set(Et,yt),V.uniforms=bt.uniforms;const Lt=V.uniforms;(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=gt.uniform),Xo(R,bt),V.needsLights=Eh(R),V.lightsStateVersion=vt,V.needsLights&&(Lt.ambientLightColor.value=$.state.ambient,Lt.lightProbe.value=$.state.probe,Lt.directionalLights.value=$.state.directional,Lt.directionalLightShadows.value=$.state.directionalShadow,Lt.spotLights.value=$.state.spot,Lt.spotLightShadows.value=$.state.spotShadow,Lt.rectAreaLights.value=$.state.rectArea,Lt.ltc_1.value=$.state.rectAreaLTC1,Lt.ltc_2.value=$.state.rectAreaLTC2,Lt.pointLights.value=$.state.point,Lt.pointLightShadows.value=$.state.pointShadow,Lt.hemisphereLights.value=$.state.hemi,Lt.directionalShadowMap.value=$.state.directionalShadowMap,Lt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Lt.spotShadowMap.value=$.state.spotShadowMap,Lt.spotLightMatrix.value=$.state.spotLightMatrix,Lt.spotLightMap.value=$.state.spotLightMap,Lt.pointShadowMap.value=$.state.pointShadowMap,Lt.pointShadowMatrix.value=$.state.pointShadowMatrix);const Qt=yt.getUniforms(),ne=Ys.seqWithValue(Qt.seq,Lt);return V.currentProgram=yt,V.uniformsList=ne,yt}function Xo(R,B){const Z=Ut.get(R);Z.outputColorSpace=B.outputColorSpace,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Sh(R,B,Z,V,$){B.isScene!==!0&&(B=Jt),Ct.resetTextureUnits();const pt=B.fog,vt=V.isMeshStandardMaterial?B.environment:null,bt=y===null?g.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Qe,Et=(V.isMeshStandardMaterial?le:Vt).get(V.envMap||vt),Ft=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,yt=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,ne=!!Z.morphAttributes.color;let Oe=Rn;V.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Oe=g.toneMapping);const nn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,se=nn!==void 0?nn.length:0,zt=Ut.get(V),hr=m.state.lights;if(ht===!0&&(lt===!0||R!==_)){const Ie=R===_&&V.id===A;gt.setState(V,R,Ie)}let re=!1;V.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==hr.state.version||zt.outputColorSpace!==bt||$.isInstancedMesh&&zt.instancing===!1||!$.isInstancedMesh&&zt.instancing===!0||$.isSkinnedMesh&&zt.skinning===!1||!$.isSkinnedMesh&&zt.skinning===!0||$.isInstancedMesh&&zt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&zt.instancingColor===!1&&$.instanceColor!==null||zt.envMap!==Et||V.fog===!0&&zt.fog!==pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==gt.numPlanes||zt.numIntersection!==gt.numIntersection)||zt.vertexAlphas!==Ft||zt.vertexTangents!==yt||zt.morphTargets!==Lt||zt.morphNormals!==Qt||zt.morphColors!==ne||zt.toneMapping!==Oe||Rt.isWebGL2===!0&&zt.morphTargetsCount!==se)&&(re=!0):(re=!0,zt.__version=V.version);let Dn=zt.currentProgram;re===!0&&(Dn=gs(V,B,$));let qo=!1,Gi=!1,ur=!1;const ye=Dn.getUniforms(),Un=zt.uniforms;if(St.useProgram(Dn.program)&&(qo=!0,Gi=!0,ur=!0),V.id!==A&&(A=V.id,Gi=!0),qo||_!==R){ye.setValue(k,"projectionMatrix",R.projectionMatrix),ye.setValue(k,"viewMatrix",R.matrixWorldInverse);const Ie=ye.map.cameraPosition;Ie!==void 0&&Ie.setValue(k,Dt.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&ye.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,Gi=!0,ur=!0)}if($.isSkinnedMesh){ye.setOptional(k,$,"bindMatrix"),ye.setOptional(k,$,"bindMatrixInverse");const Ie=$.skeleton;Ie&&(Rt.floatVertexTextures?(Ie.boneTexture===null&&Ie.computeBoneTexture(),ye.setValue(k,"boneTexture",Ie.boneTexture,Ct),ye.setValue(k,"boneTextureSize",Ie.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const fr=Z.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0&&Rt.isWebGL2===!0)&&I.update($,Z,Dn),(Gi||zt.receiveShadow!==$.receiveShadow)&&(zt.receiveShadow=$.receiveShadow,ye.setValue(k,"receiveShadow",$.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Un.envMap.value=Et,Un.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Gi&&(ye.setValue(k,"toneMappingExposure",g.toneMappingExposure),zt.needsLights&&bh(Un,ur),pt&&V.fog===!0&&it.refreshFogUniforms(Un,pt),it.refreshMaterialUniforms(Un,V,Y,j,mt),Ys.upload(k,zt.uniformsList,Un,Ct)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ys.upload(k,zt.uniformsList,Un,Ct),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(k,"center",$.center),ye.setValue(k,"modelViewMatrix",$.modelViewMatrix),ye.setValue(k,"normalMatrix",$.normalMatrix),ye.setValue(k,"modelMatrix",$.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ie=V.uniformsGroups;for(let dr=0,wh=Ie.length;dr<wh;dr++)if(Rt.isWebGL2){const Yo=Ie[dr];Tt.update(Yo,Dn),Tt.bind(Yo,Dn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dn}function bh(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Eh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,B,Z){Ut.get(R.texture).__webglTexture=B,Ut.get(R.depthTexture).__webglTexture=Z;const V=Ut.get(R);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=Z===void 0,V.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,B){const Z=Ut.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Z=0){y=R,S=B,w=Z;let V=!0,$=null,pt=!1,vt=!1;if(R){const Et=Ut.get(R);Et.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(k.FRAMEBUFFER,null),V=!1):Et.__webglFramebuffer===void 0?Ct.setupRenderTarget(R):Et.__hasExternalTextures&&Ct.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(vt=!0);const yt=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(yt[B])?$=yt[B][Z]:$=yt[B],pt=!0):Rt.isWebGL2&&R.samples>0&&Ct.useMultisampledRTT(R)===!1?$=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(yt)?$=yt[Z]:$=yt,E.copy(R.viewport),L.copy(R.scissor),N=R.scissorTest}else E.copy(K).multiplyScalar(Y).floor(),L.copy(z).multiplyScalar(Y).floor(),N=G;if(St.bindFramebuffer(k.FRAMEBUFFER,$)&&Rt.drawBuffers&&V&&St.drawBuffers(R,$),St.viewport(E),St.scissor(L),St.setScissorTest(N),pt){const Et=Ut.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,Z)}else if(vt){const Et=Ut.get(R.texture),Ft=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.__webglTexture,Z||0,Ft)}A=-1},this.readRenderTargetPixels=function(R,B,Z,V,$,pt,vt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){St.bindFramebuffer(k.FRAMEBUFFER,bt);try{const Et=R.texture,Ft=Et.format,yt=Et.type;if(Ft!==ke&&at.convert(Ft)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Lt=yt===ls&&(Mt.has("EXT_color_buffer_half_float")||Rt.isWebGL2&&Mt.has("EXT_color_buffer_float"));if(yt!==Cn&&at.convert(yt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(yt===fn&&(Rt.isWebGL2||Mt.has("OES_texture_float")||Mt.has("WEBGL_color_buffer_float")))&&!Lt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-V&&Z>=0&&Z<=R.height-$&&k.readPixels(B,Z,V,$,at.convert(Ft),at.convert(yt),pt)}finally{const Et=y!==null?Ut.get(y).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,Et)}}},this.copyFramebufferToTexture=function(R,B,Z=0){const V=Math.pow(2,-Z),$=Math.floor(B.image.width*V),pt=Math.floor(B.image.height*V);Ct.setTexture2D(B,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,R.x,R.y,$,pt),St.unbindTexture()},this.copyTextureToTexture=function(R,B,Z,V=0){const $=B.image.width,pt=B.image.height,vt=at.convert(Z.format),bt=at.convert(Z.type);Ct.setTexture2D(Z,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment),B.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,R.x,R.y,$,pt,vt,bt,B.image.data):B.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,R.x,R.y,B.mipmaps[0].width,B.mipmaps[0].height,vt,B.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,V,R.x,R.y,vt,bt,B.image),V===0&&Z.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),St.unbindTexture()},this.copyTextureToTexture3D=function(R,B,Z,V,$=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const pt=R.max.x-R.min.x+1,vt=R.max.y-R.min.y+1,bt=R.max.z-R.min.z+1,Et=at.convert(V.format),Ft=at.convert(V.type);let yt;if(V.isData3DTexture)Ct.setTexture3D(V,0),yt=k.TEXTURE_3D;else if(V.isDataArrayTexture)Ct.setTexture2DArray(V,0),yt=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const Lt=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ne=k.getParameter(k.UNPACK_SKIP_PIXELS),Oe=k.getParameter(k.UNPACK_SKIP_ROWS),nn=k.getParameter(k.UNPACK_SKIP_IMAGES),se=Z.isCompressedTexture?Z.mipmaps[0]:Z.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,se.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),Z.isDataTexture||Z.isData3DTexture?k.texSubImage3D(yt,$,B.x,B.y,B.z,pt,vt,bt,Et,Ft,se.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(yt,$,B.x,B.y,B.z,pt,vt,bt,Et,se.data)):k.texSubImage3D(yt,$,B.x,B.y,B.z,pt,vt,bt,Et,Ft,se),k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,nn),$===0&&V.generateMipmaps&&k.generateMipmap(yt),St.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?Ct.setTextureCube(R,0):R.isData3DTexture?Ct.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ct.setTexture2DArray(R,0):Ct.setTexture2D(R,0),St.unbindTexture()},this.resetState=function(){S=0,w=0,y=null,St.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Kt?qn:vc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===qn?Kt:Qe}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class $g extends Zg{}$g.prototype.isWebGL1Renderer=!0;class zc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class B_ extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class k_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=io,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=je()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Se=new O;class Bc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}setX(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ke(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ke(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ke(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ke(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const pl=new O,ml=new qt,gl=new qt,Kg=new O,_l=new kt,xi=new O,Gr=new tn,xl=new kt,Wr=new zi;class V_ extends Ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)xi.fromBufferAttribute(e,n),this.applyBoneTransform(n,xi),this.boundingBox.expandByPoint(xi)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)xi.fromBufferAttribute(e,n),this.applyBoneTransform(n,xi),this.boundingSphere.expandByPoint(xi)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(s),t.ray.intersectsSphere(Gr)!==!1&&(xl.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(xl),!(this.boundingBox!==null&&Wr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new qt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;ml.fromBufferAttribute(s.attributes.skinIndex,t),gl.fromBufferAttribute(s.attributes.skinWeight,t),pl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=gl.getComponent(r);if(o!==0){const a=ml.getComponent(r);_l.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Kg.copy(pl).applyMatrix4(_l),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Jg extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qg extends Ee{constructor(t=null,e=1,n=1,s,r,o,a,l,c=me,u=me,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ml=new kt,t0=new kt;class kc{constructor(t=[],e=[]){this.uuid=je(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:t0;Ml.multiplyMatrices(a,e[r]),Ml.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new kc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=yc(t),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Qg(e,t,t,ke,fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this.boneTextureSize=t,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Jg),this.bones.push(o),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class vl extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mi=new kt,yl=new kt,Fs=[],Sl=new pn,e0=new kt,Zi=new Ce,$i=new tn;class H_ extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),Sl.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(Sl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),$i.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),t.ray.intersectsSphere($i)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mi),yl.multiplyMatrices(n,Mi),Zi.matrixWorld=yl,Zi.raycast(t,Fs);for(let o=0,a=Fs.length;o<a;o++){const l=Fs[o];l.instanceId=r,l.object=this,e.push(l)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Co extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bl=new O,El=new O,wl=new kt,Xr=new zi,zs=new tn;class Vc extends ee{constructor(t=new Te,e=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),El.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bl.distanceTo(El);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;wl.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(wl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new O,u=new O,f=new O,h=new O,p=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){const d=Math.max(0,o.start),b=Math.min(x.count,o.start+o.count);for(let g=d,v=b-1;g<v;g+=p){const S=x.getX(g),w=x.getX(g+1);if(c.fromBufferAttribute(m,S),u.fromBufferAttribute(m,w),Xr.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(h);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,o.start),b=Math.min(m.count,o.start+o.count);for(let g=d,v=b-1;g<v;g+=p){if(c.fromBufferAttribute(m,g),u.fromBufferAttribute(m,g+1),Xr.distanceSqToSegment(c,u,h,f)>l)continue;h.applyMatrix4(this.matrixWorld);const w=t.ray.origin.distanceTo(h);w<t.near||w>t.far||e.push({distance:w,point:f.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const Tl=new O,Al=new O;class Hc extends Vc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Tl.fromBufferAttribute(e,s),Al.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tl.distanceTo(Al);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class G_ extends Vc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Gc extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rl=new kt,ao=new zi,Bs=new tn,ks=new O;class n0 extends ee{constructor(t=new Te,e=new Gc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(s),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;Rl.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Rl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=h,M=p;x<M;x++){const m=c.getX(x);ks.fromBufferAttribute(f,m),Cl(ks,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,M=p;x<M;x++)ks.fromBufferAttribute(f,x),Cl(ks,x,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Cl(i,t,e,n,s,r,o){const a=ao.distanceSqToPoint(i);if(a<e){const l=new O;ao.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class Po extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],p=[];let x=0;const M=[],m=n/2;let d=0;b(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(p,2));function b(){const v=new O,S=new O;let w=0;const y=(e-t)/n;for(let A=0;A<=r;A++){const _=[],E=A/r,L=E*(e-t)+t;for(let N=0;N<=s;N++){const P=N/s,D=P*l+a,F=Math.sin(D),j=Math.cos(D);S.x=L*F,S.y=-E*n+m,S.z=L*j,f.push(S.x,S.y,S.z),v.set(F,y,j).normalize(),h.push(v.x,v.y,v.z),p.push(P,1-E),_.push(x++)}M.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){const E=M[_][A],L=M[_+1][A],N=M[_+1][A+1],P=M[_][A+1];u.push(E,L,P),u.push(L,N,P),w+=6}c.addGroup(d,w,0),d+=w}function g(v){const S=x,w=new wt,y=new O;let A=0;const _=v===!0?t:e,E=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*E,0),h.push(0,E,0),p.push(.5,.5),x++;const L=x;for(let N=0;N<=s;N++){const D=N/s*l+a,F=Math.cos(D),j=Math.sin(D);y.x=_*j,y.y=m*E,y.z=_*F,f.push(y.x,y.y,y.z),h.push(0,E,0),w.x=F*.5+.5,w.y=j*.5*E+.5,p.push(w.x,w.y),x++}for(let N=0;N<s;N++){const P=S+N,D=L+N;v===!0?u.push(D,D+1,P):u.push(D+1,D,P),A+=3}c.addGroup(d,A,v===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lo extends Po{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Lo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new O,h=new O,p=[],x=[],M=[],m=[];for(let d=0;d<=n;d++){const b=[],g=d/n;let v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const w=S/e;f.x=-t*Math.cos(s+w*r)*Math.sin(o+g*a),f.y=t*Math.cos(o+g*a),f.z=t*Math.sin(s+w*r)*Math.sin(o+g*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(w+v,1-g),b.push(c++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){const g=u[d][b+1],v=u[d][b],S=u[d+1][b],w=u[d+1][b+1];(d!==0||o>0)&&p.push(g,v,w),(d!==n-1||l<Math.PI)&&p.push(v,S,w)}this.setIndex(p),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(M,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class i0 extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class W_ extends i0{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class En extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function vn(i,t,e){return Xc(i)?new i.constructor(i.subarray(t,e!==void 0?e:i.length)):i.slice(t,e)}function Vs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s0(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Pl(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function qc(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class lr{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class r0 extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ta,endingEnd:Ta}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Aa:r=t,a=2*e-n;break;case Ra:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Aa:o=t,l=2*n-e;break;case Ra:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,d=-h*m+2*h*M-h*x,b=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,g=(-1-p)*m+(1.5+p)*M+.5*x,v=p*m-p*M;for(let S=0;S!==a;++S)r[S]=d*o[u+S]+b*o[c+S]+g*o[l+S]+v*o[f+S];return r}}class o0 extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}}class a0 extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class en{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new a0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new o0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new r0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Zs:e=this.InterpolantFactoryMethodLinear;break;case vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=vn(n,r,o),this.values=vn(this.values,r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xc(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=vn(this.times),e=vn(this.values),n=this.getValueSize(),s=this.getInterpolation()===vr,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{const f=a*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){const M=e[f+x];if(M!==e[h+x]||M!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const f=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=vn(t,0,o),this.values=vn(e,0,o*n)):(this.times=t,this.values=e),this}clone(){const t=vn(this.times,0),e=vn(this.values,0),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Zs;class Vi extends en{}Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=js;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Yc extends en{}Yc.prototype.ValueTypeName="color";class Js extends en{}Js.prototype.ValueTypeName="number";class l0 extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}}class us extends en{InterpolantFactoryMethodLinear(t){return new l0(this.times,this.values,this.getValueSize(),t)}}us.prototype.ValueTypeName="quaternion";us.prototype.DefaultInterpolation=Zs;us.prototype.InterpolantFactoryMethodSmooth=void 0;class Hi extends en{}Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=js;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends en{}Qs.prototype.ValueTypeName="vector";class X_{constructor(t,e=-1,n,s=du){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=je(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(h0(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(en.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=s0(l);l=Pl(l,1,u),c=Pl(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Js(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],u=c.name.match(r);if(u&&u.length>1){const f=u[1];let h=s[f];h||(s[f]=h=[]),h.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,p,x,M){if(p.length!==0){const m=[],d=[];qc(p,m,d,x),m.length!==0&&M.push(new f(h,m,d))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let f=0;f<c.length;f++){const h=c[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const p={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let M=0;M<h[x].morphTargets.length;M++)p[h[x].morphTargets[M]]=-1;for(const M in p){const m=[],d=[];for(let b=0;b!==h[x].morphTargets.length;++b){const g=h[x];m.push(g.time),d.push(g.morphTarget===M?1:0)}s.push(new Js(".morphTargetInfluence["+M+"]",m,d))}l=p.length*o}else{const p=".bones["+e[f].name+"]";n(Qs,p+".position",h,"pos",s),n(us,p+".quaternion",h,"rot",s),n(Qs,p+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function c0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return Yc;case"quaternion":return us;case"bool":case"boolean":return Vi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=c0(i.type);if(i.times===void 0){const e=[],n=[];qc(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Oi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class u0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}}const f0=new u0;class fs{constructor(t){this.manager=t!==void 0?t:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const hn={};class d0 extends Error{constructor(t,e){super(t),this.response=e}}class q_ extends fs{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Oi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(hn[t]!==void 0){hn[t].push({onLoad:e,onProgress:n,onError:s});return}hn[t]=[],hn[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=hn[t],f=c.body.getReader(),h=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=h?parseInt(h):0,x=p!==0;let M=0;const m=new ReadableStream({start(d){b();function b(){f.read().then(({done:g,value:v})=>{if(g)d.close();else{M+=v.byteLength;const S=new ProgressEvent("progress",{lengthComputable:x,loaded:M,total:p});for(let w=0,y=u.length;w<y;w++){const A=u[w];A.onProgress&&A.onProgress(S)}d.enqueue(v),b()}})}}});return new Response(m)}else throw new d0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Oi.add(t,c);const u=hn[t];delete hn[t];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=hn[t];if(u===void 0)throw this.manager.itemError(t),c;delete hn[t];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class p0 extends fs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Oi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=cs("img");function l(){u(),Oi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Y_ extends fs{constructor(t){super(t)}load(t,e,n,s){const r=new Ee,o=new p0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ds extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class j_ extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qr=new kt,Ll=new O,Il=new O;class Io{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Il),e.updateMatrixWorld(),qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class m0 extends Io{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ui*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Z_ extends ds{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new m0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Dl=new kt,Ki=new O,Yr=new O;class g0 extends Io{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ki.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ki),Yr.copy(n.position),Yr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Yr),n.updateMatrixWorld(),s.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Dl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl)}}class $_ extends ds{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new g0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _0 extends Io{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class K_ extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new _0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class J_ extends ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Q_{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class tx extends fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Oi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Oi.add(t,l),e&&e(l),r.manager.itemEnd(t)}).catch(function(l){s&&s(l),r.manager.itemError(t),r.manager.itemEnd(t)}),r.manager.itemStart(t)}}const Do="\\[\\]\\.:\\/",x0=new RegExp("["+Do+"]","g"),Uo="[^"+Do+"]",M0="[^"+Do.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Uo),y0=/(WCOD+)?/.source.replace("WCOD",M0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),E0=new RegExp("^"+v0+y0+S0+b0+"$"),w0=["material","materials","bones","map"];class T0{constructor(t,e,n){const s=n||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Xt{constructor(t,e,n){this.path=e,this.parsedPath=n||Xt.parseTrackName(e),this.node=Xt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Xt.Composite(t,e,n):new Xt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){const e=E0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Xt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xt.Composite=T0;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ex{constructor(t,e,n=0,s=1/0){this.ray=new zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return lo(t,this,n,e),n.sort(Ul),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lo(t[s],this,n,e);return n.sort(Ul),n}}function Ul(i,t){return i.distance-t.distance}function lo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)lo(s[r],t,e,!0)}}class Nl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Hs=new O,te=new wo;class nx extends Hc{constructor(t){const e=new Te,n=new Co({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(x,M){l(x),l(M)}function l(x){s.push(0,0,0),r.push(0,0,0),o[x]===void 0&&(o[x]=[]),o[x].push(s.length/3-1)}e.setAttribute("position",new pe(s,3)),e.setAttribute("color",new pe(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const c=new At(16755200),u=new At(16711680),f=new At(43775),h=new At(16777215),p=new At(3355443);this.setColors(c,u,f,h,p)}setColors(t,e,n,s,r){const a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,s.r,s.g,s.b),a.setXYZ(39,s.r,s.g,s.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap,n=1,s=1;te.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),ie("c",e,t,te,0,0,-1),ie("t",e,t,te,0,0,1),ie("n1",e,t,te,-n,-s,-1),ie("n2",e,t,te,n,-s,-1),ie("n3",e,t,te,-n,s,-1),ie("n4",e,t,te,n,s,-1),ie("f1",e,t,te,-n,-s,1),ie("f2",e,t,te,n,-s,1),ie("f3",e,t,te,-n,s,1),ie("f4",e,t,te,n,s,1),ie("u1",e,t,te,n*.7,s*1.1,-1),ie("u2",e,t,te,-n*.7,s*1.1,-1),ie("u3",e,t,te,0,s*2,-1),ie("cf1",e,t,te,-n,0,1),ie("cf2",e,t,te,n,0,1),ie("cf3",e,t,te,0,-s,1),ie("cf4",e,t,te,0,s,1),ie("cn1",e,t,te,-n,0,-1),ie("cn2",e,t,te,n,0,-1),ie("cn3",e,t,te,0,-s,-1),ie("cn4",e,t,te,0,s,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function ie(i,t,e,n,s,r,o){Hs.set(s,r,o).unproject(n);const a=t[i];if(a!==void 0){const l=e.getAttribute("position");for(let c=0,u=a.length;c<u;c++)l.setXYZ(a[c],Hs.x,Hs.y,Hs.z)}}const Gs=new pn;class ix extends Hc{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(8*3),r=new Te;r.setIndex(new we(n,1)),r.setAttribute("position",new we(s,3)),super(r,new Co({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Gs.setFromObject(this.object),Gs.isEmpty())return;const e=Gs.min,n=Gs.max,s=this.geometry.attributes.position,r=s.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);const Ol={type:"change"},jr={type:"start"},Fl={type:"end"},Ws=new zi,zl=new bn,A0=Math.cos(70*Bu.DEG2RAD);class sx extends Qn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ti.ROTATE,MIDDLE:ti.DOLLY,RIGHT:ti.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",T),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",T),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Ol),n.update(),r=s.NONE},this.update=function(){const I=new O,Q=new Ln().setFromUnitVectors(t.up,new O(0,1,0)),dt=Q.clone().invert(),at=new O,ft=new Ln,Tt=new O,Bt=2*Math.PI;return function(ut=null){const X=n.object.position;I.copy(X).sub(n.target),I.applyQuaternion(Q),a.setFromVector3(I),n.autoRotate&&r===s.NONE&&L(_(ut)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let nt=n.minAzimuthAngle,ot=n.maxAzimuthAngle;isFinite(nt)&&isFinite(ot)&&(nt<-Math.PI?nt+=Bt:nt>Math.PI&&(nt-=Bt),ot<-Math.PI?ot+=Bt:ot>Math.PI&&(ot-=Bt),nt<=ot?a.theta=Math.max(nt,Math.min(ot,a.theta)):a.theta=a.theta>(nt+ot)/2?Math.max(nt,a.theta):Math.min(ot,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.zoomToCursor&&w||n.object.isOrthographicCamera?a.radius=J(a.radius):a.radius=J(a.radius*c),I.setFromSpherical(a),I.applyQuaternion(dt),X.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let Ot=!1;if(n.zoomToCursor&&w){let Ht=null;if(n.object.isPerspectiveCamera){const Yt=I.length();Ht=J(Yt*c);const Le=Yt-Ht;n.object.position.addScaledVector(v,Le),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const Yt=new O(S.x,S.y,0);Yt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ot=!0;const Le=new O(S.x,S.y,0);Le.unproject(n.object),n.object.position.sub(Le).add(Yt),n.object.updateMatrixWorld(),Ht=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ht!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ht).add(n.object.position):(Ws.origin.copy(n.object.position),Ws.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ws.direction))<A0?t.lookAt(n.target):(zl.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ws.intersectPlane(zl,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ot=!0);return c=1,w=!1,Ot||at.distanceToSquared(n.object.position)>o||8*(1-ft.dot(n.object.quaternion))>o||Tt.distanceToSquared(n.target)>0?(n.dispatchEvent(Ol),at.copy(n.object.position),ft.copy(n.object.quaternion),Tt.copy(n.target),Ot=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",tt),n.domElement.removeEventListener("pointerdown",Ut),n.domElement.removeEventListener("pointercancel",Vt),n.domElement.removeEventListener("wheel",C),n.domElement.removeEventListener("pointermove",Ct),n.domElement.removeEventListener("pointerup",Vt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",T),n._domElementKeyEvents=null)};const n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const o=1e-6,a=new Nl,l=new Nl;let c=1;const u=new O,f=new wt,h=new wt,p=new wt,x=new wt,M=new wt,m=new wt,d=new wt,b=new wt,g=new wt,v=new O,S=new wt;let w=!1;const y=[],A={};function _(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function E(){return Math.pow(.95,n.zoomSpeed)}function L(I){l.theta-=I}function N(I){l.phi-=I}const P=function(){const I=new O;return function(dt,at){I.setFromMatrixColumn(at,0),I.multiplyScalar(-dt),u.add(I)}}(),D=function(){const I=new O;return function(dt,at){n.screenSpacePanning===!0?I.setFromMatrixColumn(at,1):(I.setFromMatrixColumn(at,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(dt),u.add(I)}}(),F=function(){const I=new O;return function(dt,at){const ft=n.domElement;if(n.object.isPerspectiveCamera){const Tt=n.object.position;I.copy(Tt).sub(n.target);let Bt=I.length();Bt*=Math.tan(n.object.fov/2*Math.PI/180),P(2*dt*Bt/ft.clientHeight,n.object.matrix),D(2*at*Bt/ft.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(P(dt*(n.object.right-n.object.left)/n.object.zoom/ft.clientWidth,n.object.matrix),D(at*(n.object.top-n.object.bottom)/n.object.zoom/ft.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function j(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function q(I){if(!n.zoomToCursor)return;w=!0;const Q=n.domElement.getBoundingClientRect(),dt=I.clientX-Q.left,at=I.clientY-Q.top,ft=Q.width,Tt=Q.height;S.x=dt/ft*2-1,S.y=-(at/Tt)*2+1,v.set(S.x,S.y,1).unproject(n.object).sub(n.object.position).normalize()}function J(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function K(I){f.set(I.clientX,I.clientY)}function z(I){q(I),d.set(I.clientX,I.clientY)}function G(I){x.set(I.clientX,I.clientY)}function et(I){h.set(I.clientX,I.clientY),p.subVectors(h,f).multiplyScalar(n.rotateSpeed);const Q=n.domElement;L(2*Math.PI*p.x/Q.clientHeight),N(2*Math.PI*p.y/Q.clientHeight),f.copy(h),n.update()}function ht(I){b.set(I.clientX,I.clientY),g.subVectors(b,d),g.y>0?j(E()):g.y<0&&Y(E()),d.copy(b),n.update()}function lt(I){M.set(I.clientX,I.clientY),m.subVectors(M,x).multiplyScalar(n.panSpeed),F(m.x,m.y),x.copy(M),n.update()}function mt(I){q(I),I.deltaY<0?Y(E()):I.deltaY>0&&j(E()),n.update()}function xt(I){let Q=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),Q=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),Q=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?L(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),Q=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?L(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),Q=!0;break}Q&&(I.preventDefault(),n.update())}function _t(){if(y.length===1)f.set(y[0].pageX,y[0].pageY);else{const I=.5*(y[0].pageX+y[1].pageX),Q=.5*(y[0].pageY+y[1].pageY);f.set(I,Q)}}function Dt(){if(y.length===1)x.set(y[0].pageX,y[0].pageY);else{const I=.5*(y[0].pageX+y[1].pageX),Q=.5*(y[0].pageY+y[1].pageY);x.set(I,Q)}}function Jt(){const I=y[0].pageX-y[1].pageX,Q=y[0].pageY-y[1].pageY,dt=Math.sqrt(I*I+Q*Q);d.set(0,dt)}function Pt(){n.enableZoom&&Jt(),n.enablePan&&Dt()}function k(){n.enableZoom&&Jt(),n.enableRotate&&_t()}function ae(I){if(y.length==1)h.set(I.pageX,I.pageY);else{const dt=W(I),at=.5*(I.pageX+dt.x),ft=.5*(I.pageY+dt.y);h.set(at,ft)}p.subVectors(h,f).multiplyScalar(n.rotateSpeed);const Q=n.domElement;L(2*Math.PI*p.x/Q.clientHeight),N(2*Math.PI*p.y/Q.clientHeight),f.copy(h)}function Mt(I){if(y.length===1)M.set(I.pageX,I.pageY);else{const Q=W(I),dt=.5*(I.pageX+Q.x),at=.5*(I.pageY+Q.y);M.set(dt,at)}m.subVectors(M,x).multiplyScalar(n.panSpeed),F(m.x,m.y),x.copy(M)}function Rt(I){const Q=W(I),dt=I.pageX-Q.x,at=I.pageY-Q.y,ft=Math.sqrt(dt*dt+at*at);b.set(0,ft),g.set(0,Math.pow(b.y/d.y,n.zoomSpeed)),j(g.y),d.copy(b)}function St(I){n.enableZoom&&Rt(I),n.enablePan&&Mt(I)}function jt(I){n.enableZoom&&Rt(I),n.enableRotate&&ae(I)}function Ut(I){n.enabled!==!1&&(y.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",Ct),n.domElement.addEventListener("pointerup",Vt)),st(I),I.pointerType==="touch"?H(I):le(I))}function Ct(I){n.enabled!==!1&&(I.pointerType==="touch"?it(I):fe(I))}function Vt(I){gt(I),y.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",Ct),n.domElement.removeEventListener("pointerup",Vt)),n.dispatchEvent(Fl),r=s.NONE}function le(I){let Q;switch(I.button){case 0:Q=n.mouseButtons.LEFT;break;case 1:Q=n.mouseButtons.MIDDLE;break;case 2:Q=n.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case ti.DOLLY:if(n.enableZoom===!1)return;z(I),r=s.DOLLY;break;case ti.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;G(I),r=s.PAN}else{if(n.enableRotate===!1)return;K(I),r=s.ROTATE}break;case ti.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;K(I),r=s.ROTATE}else{if(n.enablePan===!1)return;G(I),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(jr)}function fe(I){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;et(I);break;case s.DOLLY:if(n.enableZoom===!1)return;ht(I);break;case s.PAN:if(n.enablePan===!1)return;lt(I);break}}function C(I){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(I.preventDefault(),n.dispatchEvent(jr),mt(I),n.dispatchEvent(Fl))}function T(I){n.enabled===!1||n.enablePan===!1||xt(I)}function H(I){switch(rt(I),y.length){case 1:switch(n.touches.ONE){case ei.ROTATE:if(n.enableRotate===!1)return;_t(),r=s.TOUCH_ROTATE;break;case ei.PAN:if(n.enablePan===!1)return;Dt(),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ei.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Pt(),r=s.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;k(),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(jr)}function it(I){switch(rt(I),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ae(I),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Mt(I),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;St(I),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;jt(I),n.update();break;default:r=s.NONE}}function tt(I){n.enabled!==!1&&I.preventDefault()}function st(I){y.push(I)}function gt(I){delete A[I.pointerId];for(let Q=0;Q<y.length;Q++)if(y[Q].pointerId==I.pointerId){y.splice(Q,1);return}}function rt(I){let Q=A[I.pointerId];Q===void 0&&(Q=new wt,A[I.pointerId]=Q),Q.set(I.pageX,I.pageY)}function W(I){const Q=I.pointerId===y[0].pointerId?y[1]:y[0];return A[Q.pointerId]}n.domElement.addEventListener("contextmenu",tt),n.domElement.addEventListener("pointerdown",Ut),n.domElement.addEventListener("pointercancel",Vt),n.domElement.addEventListener("wheel",C,{passive:!1}),this.update()}}const Vn=Object.freeze([["snowMountain","Alta montaña nevada","cold","alpine","granite","Tundra"],["tundra","Tundra","polar","plain","mixed","Tundra"],["taiga","Taiga","coldWet","hills","mixed","Tundra"],["dryMountain","Montaña árida","arid","mountain","sandstone","Desert"],["temperate","Bosque templado","temperateWet","hills","limestone","Temperate"],["prairie","Pradera","temperate","plain","sedimentary","Temperate"],["steppe","Estepa","continentalDry","plateau","sedimentary","Temperate"],["mediterranean","Bosque mediterráneo","mediterranean","hills","limestone","Temperate"],["desert","Desierto","hotArid","plain","sandstone","Desert"],["canyon","Cañones","arid","canyon","sandstone","Desert"],["savanna","Sabana","tropicalDry","plain","mixed","Temperate"],["jungle","Selva","tropicalWet","hills","mixed","Jungle"],["swamp","Pantano","temperateWet","lowland","clay","Temperate"],["islands","Archipiélago","temperate","islands","mixed","Temperate"],["volcanic","Región volcánica","variable","volcanic","volcanic","Volcanic"],["glacier","Glaciar","polar","alpine","granite","Tundra"]].map(([i,t,e,n,s,r])=>Object.freeze({id:i,label:t,climate:e,relief:n,geology:s,biome:r}))),tr=new Map(Vn.map(i=>[i.id,i])),jc=()=>{throw new Error("invalidRegionalProfile")},Ai=(i,t,e)=>{let n=Math.imul(t|0,73856093)^Math.imul(e|0,19349663)^Math.imul(i|0,83492791);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296},R0=Object.freeze([{id:"snowMountain",weight:60},{id:"volcanic",weight:20},{id:"temperate",weight:20}].map(Object.freeze));function Zc(i,t=jc,e=0){if(e>4)return t();if(i==null)return null;if(typeof i!="object"||i.version!==1||!["all","random","custom"].includes(i.mode)||!Array.isArray(i.regions)||!i.regions.length||i.regions.length>Vn.length)return t();const n=new Set,s=[];let r=0;for(const h of i.regions){if(!h||!tr.has(h.id)||n.has(h.id)||!Number.isInteger(h.weight)||h.weight<1||h.weight>100)return t();n.add(h.id),r+=h.weight,s.push({id:h.id,weight:h.weight})}if(r!==100)return t();let o=null;if(i.protectedBounds!=null){const h=i.protectedBounds;if(!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3])return t();o=[...h]}if(i.reliefVersion!==void 0&&i.reliefVersion!==1)return t();let a=null;if(i.reliefProtectedBounds!=null){const h=i.reliefProtectedBounds;if(i.reliefVersion!==1||!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3])return t();a=[...h]}if(i.geologyVersion!==void 0&&i.geologyVersion!==1)return t();let l=null;if(i.geologyProtectedBounds!=null){const h=i.geologyProtectedBounds;if(i.geologyVersion!==1||!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3])return t();l=[...h]}if(i.cavesVersion!==void 0&&(i.cavesVersion!==1||i.geologyVersion!==1||i.reliefVersion!==1))return t();let c=null;if(i.cavesProtectedBounds!=null){const h=i.cavesProtectedBounds;if(i.cavesVersion!==1||!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3])return t();c=[...h]}if(i.volcanoVersion!==void 0&&(i.volcanoVersion!==1||i.cavesVersion!==1))return t();let u=null;if(i.volcanoProtectedBounds!=null){const h=i.volcanoProtectedBounds;if(i.volcanoVersion!==1||!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3])return t();u=[...h]}if(i.hydrologyVersion!==void 0&&(i.hydrologyVersion!==1||i.reliefVersion!==1))return t();let f={};if(i.evolutionBounds!==void 0){const h=i.evolutionBounds;if(!Array.isArray(h)||h.length!==4||!h.every(p=>Number.isSafeInteger(p)&&Math.abs(p)<=1000200)||h[0]>h[2]||h[1]>h[3]||!Object.hasOwn(i,"previousProfile")||i.previousProfile===void 0)return t();f={evolutionBounds:[...h],previousProfile:Zc(i.previousProfile,t,e+1)}}else if(i.previousProfile!==void 0)return t();return i.watershedVersion!==void 0&&(i.watershedVersion!==1||i.hydrologyVersion!==1)||i.processVersion!==void 0&&(![2,3].includes(i.processVersion)||i.processVersion===3&&i.watershedVersion!==1||i.hydrologyVersion!==1||i.volcanoVersion!==1)?t():{...f,...i.watershedVersion===1?{watershedVersion:1}:{},...i.processVersion?{processVersion:i.processVersion}:{},version:1,mode:i.mode,regions:s,protectedBounds:o,...i.hydrologyVersion===1?{hydrologyVersion:1}:{},...i.reliefVersion===1?{reliefVersion:1,reliefProtectedBounds:a}:{},...i.geologyVersion===1?{geologyVersion:1,geologyProtectedBounds:l}:{},...i.cavesVersion===1?{cavesVersion:1,cavesProtectedBounds:c}:{},...i.volcanoVersion===1?{volcanoVersion:1,volcanoProtectedBounds:u}:{}}}function rx(i,t,e=R0){let n;if(i==="custom")n=e;else if(i==="all"){const s=Vn.length;n=Vn.map((r,o)=>({id:r.id,weight:Math.floor(100/s)+(o<100%s?1:0)}))}else if(i==="random"){const s=3+Math.floor(Ai(t,7,9)*5),r=[...Vn].sort((a,l)=>Ai(t,Vn.indexOf(a),11)-Ai(t,Vn.indexOf(l),11)).slice(0,s);let o=100;n=r.map((a,l)=>{const c=s-l-1,u=c?Math.max(1,Math.min(o-c,Math.floor(o/(c+1)*(.6+Ai(t,l,31)*.8)))):o;return o-=u,{id:a.id,weight:u}})}else return jc();return Zc({version:1,mode:i,regions:n,protectedBounds:null,reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1})}function ox(i,t=[]){var c,u,f,h,p,x,M,m,d,b,g,v,S,w,y,A;let e=1/0,n=1/0,s=-1/0,r=-1/0;const o=(_,E)=>{!Number.isFinite(_)||!Number.isFinite(E)||(e=Math.min(e,_),n=Math.min(n,E),s=Math.max(s,_),r=Math.max(r,E))},a=_=>{const[E,L]=_.split(",").map(Number);o(E*32,L*32),o(E*32+31,L*32+31)};for(const _ of[...((c=i.exploration)==null?void 0:c.explored)||[],...t])a(_);for(const _ of Object.keys(i.world.blocks||{})){const[E,L,N,,P]=_.split(",").map(Number);o(E+N,L+P)}for(const _ of Object.keys(i.world.stations||{})){const[E,,L]=_.split(",").map(Number);o(E,L)}for(const _ of[(u=i.player)==null?void 0:u.position,(f=i.player)==null?void 0:f.respawnPoint])_&&o(_[0],_[2]);for(const _ of((h=i.exploration)==null?void 0:h.markers)||[])o(_.x,_.z);for(const _ of((p=i.exploration)==null?void 0:p.visitedPois)||[]){const[,E,L]=_.split(":");a(E+","+L)}const l=i.world.hydrology||{};for(const _ of[l.cells,l.flows,l.suppressed,l.pressure,l.pressureInlets,l.pressureDrains,(x=l.environment)==null?void 0:x.water,(M=l.environment)==null?void 0:M.snow,(m=l.environment)==null?void 0:m.soil,(d=l.environment)==null?void 0:d.ash,(b=l.environment)==null?void 0:b.aquifer,l.regionalLava,l.regionalLavaTerrain,l.regionalLavaSources,(g=l.basins)==null?void 0:g.columns,(v=l.basins)==null?void 0:v.displaced,(S=l.basins)==null?void 0:S.continuity,(w=l.basins)==null?void 0:w.riverFrontier,(y=l.basins)==null?void 0:y.cooling])for(const E of _||[])o(E[0],E[1]);for(const _ of l.pressureDrains||[])o(_[2],_[3]);return(A=l.basins)!=null&&A.focus&&o(...l.basins.focus),Number.isFinite(e)||o(32,32),[Math.floor(e/32)*32-128,Math.floor(n/32)*32-128,Math.floor(s/32)*32+159,Math.floor(r/32)*32+159]}const Bl=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),jn=8192;function $c(i,t,e,n){const s=i.protectedBounds,r=i.regions;let o=0;if(s){const c=r.findIndex(u=>u.id==="temperate");c>=0&&(o=c)}const a=s?s[3]+97:0,l=190*Math.sin(e/260+t*.013)+100*Math.sin(e/93+t*.037);return{start:o,p:((n-a+l)%jn+jn)%jn}}function co(i,t,e,n){if(i=Kn(i,e,n),!i)return null;const s=i.protectedBounds;if(s){const u=Math.max(s[0]-e,0,e-s[2],s[1]-n,0,n-s[3]);if(u<=0||u<96&&Ai(t,e,n)>=u/96)return null}const r=i.regions,{start:o,p:a}=$c(i,t,e,n),l=jn;let c=(a/l*100+(Ai(t,e,n)-.5)*96/l*100+100)%100;for(let u=0;u<r.length;u++){const f=r[(u+o)%r.length];if(c<f.weight)return tr.get(f.id);c-=f.weight}return tr.get(r[o].id)}function ax(i,t,e,n,s){var r;return((r=co(i,t,e,n))==null?void 0:r.biome)??s}function No(i,t,e,n){if(i=Kn(i,e,n),!i)return[{region:null,weight:1}];const s=i.protectedBounds,r=s?Math.max(s[0]-e,0,e-s[2],s[1]-n,0,n-s[3]):96;if(r<=0)return[{region:null,weight:1}];const o=Bl(r/96),a=i.regions,{start:l,p:c}=$c(i,t,e,n),u=48,f=[];o<1&&f.push({region:null,weight:1-o});const h=x=>Bl((x+u)/(2*u));let p=0;for(let x=0;x<a.length;x++){const M=a[(x+l)%a.length],m=p+M.weight/100*jn;let d=0;for(const b of[-jn,0,jn])d+=h(m+b-c)-h(p+b-c);d>1e-10&&f.push({region:tr.get(M.id),weight:d*o}),p=m}return f}function Oo(i,t,e){const n=i==null?void 0:i.evolutionBounds;return n?Math.max(n[0]-t,0,t-n[2],n[1]-e,0,e-n[3]):1/0}function Kn(i,t,e){for(;i!=null&&i.evolutionBounds&&Oo(i,t,e)<=0;)i=i.previousProfile;return i}function Kc(i,t,e){const n=Kn(i,t,e);return(n==null?void 0:n.hydrologyVersion)===1&&(!n.evolutionBounds||Oo(n,t,e)>=96)}const C0=.4,Jc=1.01,Zr=()=>(typeof performance>"u"?Date.now():performance.now())*.001,P0=i=>Math.max(0,Math.min(1,i));function kl(i,t){if(!i)return null;const e=i.duration>0?P0((t-i.start)/i.duration):1,n=e*e*(3-2*e);return i.from+(i.to-i.from)*n}class L0{constructor(){Wi(this,"records",new Map);Wi(this,"owners",new Map);Wi(this,"aliases",new Map)}begin(t){this.pending=new Set,this.owner=t}target(t,e,n,s=e,r=C0){var a,l;(a=this.pending)==null||a.add(t);let o=this.records.get(t);if(o)Math.abs(o.to-e)>1e-7&&(o.from=kl(o,n),o.to=e,o.start=n,o.duration=r);else{const c=(l=/^(surface|cave):[^:]+/.exec(t))==null?void 0:l[0];if(c){let u=null;for(const f of this.aliases.get(c)||[]){const h=this.records.get(f);h&&Math.abs(h.to-e)<Jc&&(!u||Math.abs(h.to-e)<Math.abs(u.to-e))&&(u=h)}u&&(s=kl(u,n)),this.aliases.has(c)||this.aliases.set(c,new Set),this.aliases.get(c).add(t)}o={from:s,to:e,start:n,duration:r,owners:new Set,alias:c},this.records.set(t,o)}return this.owner!==void 0&&o.owners.add(this.owner),o}end(){const t=this.owners.get(this.owner)||new Set;for(const e of t)this.pending.has(e)||this.drop(e,this.owner);this.owners.set(this.owner,this.pending),this.pending=null,this.owner=void 0}drop(t,e){const n=this.records.get(t);if(n&&(n.owners.delete(e),!n.owners.size&&(this.records.delete(t),n.alias))){const s=this.aliases.get(n.alias);s==null||s.delete(t),s!=null&&s.size||this.aliases.delete(n.alias)}}release(t){for(const e of this.owners.get(t)||[])this.drop(e,t);this.owners.delete(t)}clear(){this.records.clear(),this.owners.clear(),this.aliases.clear()}}function Qc(i,t){return!!i&&!!t&&i.open!==!1&&t.open!==!1&&!i.drying&&!t.drying&&i.kind!=="frozen"&&t.kind!=="frozen"&&i.kind!=="lava"&&t.kind!=="lava"&&Math.abs(i.top-t.top)<Jc&&Math.min(i.top,t.top)>Math.max(i.bottom,t.bottom)+.001}function I0(i,t,e,n,s,r=null){var q,J;const o=i+e*.5,a=t+n*.5,l=`${i},${t},${o},${a}`;if(r!=null&&r.has(l))return r.get(l);const c=[];for(const K of[Math.floor(a),Math.ceil(a)])for(const z of[Math.floor(o),Math.ceil(o)]){const G=s(z,K);G&&c.push({x:z,z:K,water:G})}const u=c.findIndex(K=>K.x===i&&K.z===t);if(u<0)return null;let f=1<<u;const h=[u];for(const K of h)for(let z=0;z<c.length;z++){if(f&1<<z)continue;const G=c[K],et=c[z];Math.abs(G.x-et.x)+Math.abs(G.z-et.z)!==1||!Qc(G.water,et.water)||(f|=1<<z,h.push(z))}let p=0,x=0,M=-1/0,m=0,d=0,b=0,g=0,v=0,S=0,w=0,y=0,A=0,_=0;const E=[],L=[],N=[];for(let K=0;K<c.length;K++)if(f&1<<K){const z=c[K],G=z.water;E.push(z),p++,x+=G.top,M=Math.max(M,G.bottom+.001),z.x>o?(d+=G.top,S++):(m+=G.top,v++),z.z>a?(g+=G.top,y++):(b+=G.top,w++),A+=((q=G.flow)==null?void 0:q[0])||0,_+=((J=G.flow)==null?void 0:J[1])||0,L.push([z.x,z.z,G.bottom]),N.push(`${z.x},${z.z}@${G.bottom}`)}const P=Math.max(M,x/p),D=(S?d/S:P)-(v?m/v:P),F=(y?g/y:P)-(w?b/w:P),j=Math.hypot(D,1,F),Y={top:P,flow:[A/p,_/p],flowSamples:L,normal:[-D/j,1/j,-F/j],key:`${o},${a}:${N.join(";")}`};if(r)for(const K of E)r.set(`${K.x},${K.z},${o},${a}`,Y);return Y}function wn(i){if(!i||i.drying||i.kind==="frozen"||i.kind==="lava")return[0,0];let t=Number(i.flowX)||0,e=Number(i.flowZ)||0;if(!Number.isFinite(t)||!Number.isFinite(e))return[0,0];const n=Math.hypot(t,e);if(n<1e-7)return[0,0];if(i.finite){const s=Number.isFinite(i.volume)?i.volume:Number(i.depth);if(!Number.isFinite(s)||s<=.001)return[0,0];const r=Math.min(1/Math.max(.05,s),1.5/n);t*=r,e*=r}else{if(i.kind!=="river"||i.dynamic)return[0,0];t*=.3/n,e*=.3/n}return[t,e]}function lx(i){const t=wn(i),e=i.renderedFlow||[0,0],n=Math.hypot(...t),s=Math.hypot(...e);return n<5e-4&&s>=5e-4?!0:Math.hypot(t[0]-e[0],t[1]-e[1])>Math.max(.003,s*.2)}function D0(i,t){const e=new Map,n=[],s=new Map;for(let r=0;r<t.length;r++){const o=t[r].flowSamples;if(!(o!=null&&o.length))continue;const a=o.map(c=>{const u=c.join(",");return e.has(u)||(e.set(u,n.length),n.push(c)),e.get(u)}),l=a.join(":");s.has(l)||s.set(l,{sources:a,vertices:[]}),s.get(l).vertices.push(r)}i.userData??(i.userData={}),i.userData.waterFlowBindings={sources:n,groups:[...s.values()],values:new Float32Array(n.length*2)}}function U0(i,t){var l,c;const e=((l=i.getAttribute)==null?void 0:l.call(i,"waterFlow"))??i.waterFlow,n=(c=i.userData)==null?void 0:c.waterFlowBindings;if(!e||!n)return!1;const{sources:s,groups:r,values:o}=n;for(let u=0;u<s.length;u++){const f=t(...s[u]);o[u*2]=(f==null?void 0:f[0])||0,o[u*2+1]=(f==null?void 0:f[1])||0}let a=!1;for(const u of r){let f=0,h=0;for(const p of u.sources)f+=o[p*2],h+=o[p*2+1];f/=u.sources.length,h/=u.sources.length;for(const p of u.vertices){const x=p*2;(Math.abs(e.array[x]-f)>1e-5||Math.abs(e.array[x+1]-h)>1e-5)&&(e.array[x]=f,e.array[x+1]=h,a=!0)}}return a&&(e.needsUpdate=!0),a}const mn=new Map,os=(i,t,e,n=0,s=0,r=0)=>({halfX:i,halfY:t,halfZ:e,offsetX:n,offsetY:s,offsetZ:r}),th=(i,t)=>{let e=i.offsetX,n=i.offsetZ;for(let s=0;s<t;s++)[e,n]=[n,-e];return{...i,halfX:t%2?i.halfZ:i.halfX,halfZ:t%2?i.halfX:i.halfZ,offsetX:e,offsetZ:n}};for(const[i,t]of[[33,"stone"],[34,"wood"],[47,"stone"],[48,"wood"]])mn.set(i,{id:i,material:t,kind:"slab",q:0,upper:i>=47,boxes:[os(.5,.25,.5,0,i>=47?.25:-.25,0)]});for(const[i,t,e]of[[35,"stone","stairs"],[39,"wood","stairs"],[43,"tile","roof"]])for(let n=0;n<4;n++){const s=e==="stairs"?[os(.5,.25,.5,0,-.25,0),os(.5,.25,.25,0,.25,.25)]:Array.from({length:8},(r,o)=>os(.5,(o+1)/16,.0625,0,-.5+(o+1)/16,-.5+(o+.5)/8));mn.set(i+n,{id:i+n,kind:e,q:n,material:t,boxes:s.map(r=>th(r,n))})}for(const i of[49,50])mn.set(i,{id:i,kind:"ridge",q:i-49,material:"tile",boxes:Array.from({length:8},(t,e)=>{const n=-.5+(e+.5)/8,s=-Math.abs(n)+1/16;return th(os(.5,(s+.5)/2,1/16,0,(s-.5)/2,n),i-49)})});const N0=i=>i>=35&&i<=38?35:i>=39&&i<=42?39:i>=43&&i<=46?43:i===47?33:i===48?34:i===50?49:i;function cx(i,t={x:0,z:1},e={y:1}){const n=N0(i),s=(Math.round(Math.atan2(t.x,t.z)/(Math.PI/2))%4+4)%4;return[35,39,43].includes(n)?n+s:n===49?49+s%2:(n===33||n===34)&&e.y<0?n+14:n}const O0=(i,t,e)=>[e,t,-e,-t][i];function Fo(i,t=0,e=0){const n=mn.get(i);if(!n)return .5;if(n.kind==="slab")return n.upper?.5:0;const s=O0(n.q,t,e);return n.kind==="stairs"?s>=0?.5:0:n.kind==="roof"?s:-Math.abs(s)}function F0(i){const t=mn.get(i);return t?(t.kind==="stairs"||t.kind==="ridge"?[[-.5,0],[0,.5]]:[[-.5,.5]]).map(([n,s])=>{const r=t.kind==="stairs"?n<0?0:.5:null;return{corners:[[-.5,n],[.5,n],[.5,s],[-.5,s]].map(([a,l])=>{let c=a,u=l;for(let f=0;f<t.q;f++)[c,u]=[u,-c];return[c,u,r??Fo(i,c,u)]})}}):[{corners:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]}]}function Vl(i,t,e){let n=0,s=1/0,r={x:0,y:0,z:0};for(const[a,l,c,u]of i){const f=a*t.x+l*t.y+c*t.z-u,h=a*e.x+l*e.y+c*e.z;if(Math.abs(h)<1e-10){if(f>1e-9)return null;continue}const p=-f/h;if(h<0?p>n&&(n=p,r={x:a,y:l,z:c}):s=Math.min(s,p),n>s+1e-9)return null}if(s<0)return null;const o=Math.abs(r.y)>=Math.max(Math.abs(r.x),Math.abs(r.z))?"y":Math.abs(r.x)>Math.abs(r.z)?"x":"z";return{distance:n,normal:{x:0,y:0,z:0,[o]:Math.sign(r[o])}}}function hx(i,t,e){const n=mn.get(i);if(!n)return null;if(n.kind==="roof"||n.kind==="ridge"){const[r,o]=[[0,1],[1,0],[0,-1],[-1,0]][n.q],a=[[1,0,0,.5],[-1,0,0,.5],[0,0,1,.5],[0,0,-1,.5],[0,-1,0,.5]];return n.kind==="roof"?a.push([-r,1,-o,0]):a.push([r,1,o,0],[-r,1,-o,0]),Vl(a,t,e)}let s=null;for(const r of n.boxes){const o={x:t.x-r.offsetX,y:t.y-r.offsetY,z:t.z-r.offsetZ},a=Vl([[1,0,0,r.halfX],[-1,0,0,r.halfX],[0,1,0,r.halfY],[0,-1,0,r.halfY],[0,0,1,r.halfZ],[0,0,-1,r.halfZ]],o,e);a&&(!s||a.distance<s.distance)&&(s=a)}return s}const zo=Object.freeze({1:Object.freeze({name:"grass",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),2:Object.freeze({name:"dirt",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),3:Object.freeze({name:"stone",soil:"rock",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.6,harvest:1,heat:0}),4:Object.freeze({name:"coalOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.6,harvest:1,heat:0}),5:Object.freeze({name:"ironOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0}),8:Object.freeze({name:"sand",soil:"sand",seepage:.035,permeability:.0012,fertility:.12,retention:.15,hardness:.2,harvest:0,heat:0}),10:Object.freeze({name:"snowCoveredSoil",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),14:Object.freeze({name:"jungleGrass",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.85,retention:.7,hardness:.2,harvest:0,heat:0}),19:Object.freeze({name:"basalt",soil:"rock",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.8,harvest:1,heat:0}),27:Object.freeze({name:"deepslate",soil:"impermeable",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.85,harvest:1,heat:0}),29:Object.freeze({name:"goldOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0}),30:Object.freeze({name:"emeraldOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.8,harvest:3,heat:0}),31:Object.freeze({name:"diamondOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.9,harvest:3,heat:0}),54:Object.freeze({name:"mud",soil:"clay",seepage:.003,permeability:1e-4,fertility:.55,retention:.8,hardness:.25,harvest:0,heat:0}),55:Object.freeze({name:"clay",soil:"clay",seepage:5e-4,permeability:4e-5,fertility:.25,retention:.9,hardness:.4,harvest:0,heat:0}),56:Object.freeze({name:"gravel",soil:"gravel",seepage:.05,permeability:.002,fertility:.15,retention:.2,hardness:.3,harvest:0,heat:0}),57:Object.freeze({name:"granite",soil:"rock",seepage:0,permeability:0,fertility:.03,retention:.05,hardness:.9,harvest:2,heat:0}),58:Object.freeze({name:"limestone",soil:"rock",seepage:.004,permeability:2e-4,fertility:.12,retention:.15,hardness:.55,harvest:1,heat:0}),59:Object.freeze({name:"sandstone",soil:"sand",seepage:.015,permeability:6e-4,fertility:.08,retention:.2,hardness:.45,harvest:1,heat:0}),60:Object.freeze({name:"obsidian",soil:"impermeable",seepage:0,permeability:0,fertility:0,retention:0,hardness:1,harvest:3,heat:0}),61:Object.freeze({name:"magmaRock",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.03,hardness:.8,harvest:2,heat:0}),62:Object.freeze({name:"copperOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0})}),cr=i=>zo[i]??null,z0=i=>{var t;return((t=zo[i])==null?void 0:t.seepage)??0},ux=i=>{var t;return((t=zo[i])==null?void 0:t.permeability)??0},B0=i=>i!==10&&cr(i)!==null;function eh(i){return i===54?.65:i===1||i===14?.4:.15}function k0(i){return i>=.82?3:i>=.55?2:i>=.28?1:0}function V0(i,t){const e=k0(t),n=cr(i);return!n||i===10?1:1-(n.soil==="dirt"||i===54?.36:n.soil==="rock"||n.soil==="impermeable"?.16:.26)*e/3}function H0(i,t,{covered:e=!1,wet:n=!1,rain:s=0,jungle:r=!1,scorching:o=!1}={}){return e?i:!n&&o&&(i===1||i===14)&&t.dry>=30?2:i===2&&t.moisture>=.92&&(n||s>=.65)?54:i===54&&!n&&t.dry>=30?2:i===2&&!o&&!n&&t.growth>=1?r?14:1:(i===1||i===14)&&t.dry>=180?2:i}const fx=Object.freeze({plain:"Llanuras",hills:"Colinas y valles",plateau:"Mesetas",mountain:"Montañas",alpine:"Alta montaña",canyon:"Cañones",lowland:"Depresiones húmedas",islands:"Islas",volcanic:"Conos y cráteres"}),nh=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Hn=i=>(i=nh(i),i*i*(3-2*i)),Xs=(i,t,e,n)=>{let s=Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791)^n;return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296};function ih(i,t,e){const s=Math.floor(i/224),r=Math.floor(t/224),o=(s+.5)*224+(Xs(s,r,e,23)-.5)*36,a=(r+.5)*224+(Xs(s,r,e,81)-.5)*36,l=73+Xs(s,r,e,103)*17;return{x:o,z:a,radius:l,activity:Xs(s,r,e,173),cx:s,cz:r}}function G0(i,t,e){const n=ih(i,t,e),s=Math.hypot(i-n.x,t-n.z)/n.radius,r=52*Math.pow(1-Hn(s),.95),o=20*(1-Hn(s/.22));return r-o}function sh(i,t,e,n,s){const r=t.terrain.waterOffset,o=t.seed,a=i.noise((n+247)/230,(s-91)/230),l=i.noise((n-73)/72,(s+149)/72),c=i.noise((n+33)/28,(s-53)/28),u=Hn((a+.45)/1.15),f=1-Math.abs(l);switch(e){case"plain":return r+5+3*a+1.6*l+.8*c;case"hills":return r+6+13*u+5*l+1.6*c;case"plateau":return r+8+20*Hn((a+.22)/.42)+2.5*l+c;case"mountain":return r+8+29*u+17*Math.pow(f,1.8)*u+4*c;case"alpine":return r+12+38*u+17*Math.pow(f,1.5)*u+4*c;case"canyon":{const h=1-Hn(Math.abs(l)/.32);return r+23+10*u-21*h+2*c}case"lowland":return r+1.5+3*a+1.4*l+.5*c;case"islands":return r-5+24*Hn((a-.12)/.65)+3*l+c;case"volcanic":return r+7+4*a+2*l+G0(n,s,o);default:return r+5}}function dx(i,t,e,n,s,r,o,a=80){if(!o||o.reliefVersion!==1||e==="lava")return r;const l=o.reliefProtectedBounds,c=l?Math.max(l[0]-n,0,n-l[2],l[1]-s,0,s-l[3]):128;if(c<=0)return r;const u=Hn(c/128),f=No(o,t.seed,n,s);let h=0;for(const{region:p,weight:x}of f)p&&(h+=x*(sh(i,t,p.relief,n,s)-r));return nh(Math.round(r+h*u),1,a-9)}const W0=.025,Hl=24,rh=new Set([1,2,3,4,5,8,10,14,15,16,17,18,19,26,27,...Array.from({length:34},(i,t)=>t+29)]),px=i=>rh.has(i);function mx(i,t,e,n=null){const s=ps(i,t);if(!s)return!0;if(typeof n=="function"){const r=Math.ceil(s.top-.5);return rh.has(n(r))}return Number.isFinite(e)&&e>=s.top-.01}function ps(i,t){if(!i||!Number.isFinite(i.y))return null;const e=i.finite&&Number.isFinite(i.bed)?i.bed:Number.isFinite(t)?t:Number.isFinite(i.bed)?i.bed:i.y+.25-(Number(i.depth)||0);if(!Number.isFinite(e))return null;const n=i.finite?e:Math.round(e-.5)+.5,s=Math.max(0,Number.isFinite(i.depth)?i.depth:i.y+.25-e),r=i.finite?.001:W0;if(s<=r)return null;if(i.dynamic||i.kind==="river"||i.kind==="lava"&&i.finite){const a=i.finite?256:i.dynamic?Hl:1,l=Math.min(a,s);return l<=r?null:{kind:i.kind,bottom:n,top:n+l,layers:Math.ceil(l)}}const o=Math.max(1,Math.min(Hl,Math.ceil(s-1e-8)));return{kind:i.kind,bottom:n,top:n+o,layers:o}}function gx(i,t,e,n=!1){if(!i||t&&t.top>=i.top-1e-7)return null;const s=!!t&&(i.top-t.top>=1.05||n&&i.top-t.top>.05),r=t?t.top:Number.isFinite(e)?e:i.bottom,o=s&&n?t.top:Math.max(i.bottom,r);return i.top>o+1e-7?{top:i.top,bottom:o,waterfall:s}:null}function _x(i,t,e,n){if(i!=null&&i.finite&&t&&i.fallEdges)return(i.fallEdges[e>0?0:e<0?1:n>0?2:3]||0)>1e-7;if(!i||!t||i.dynamic&&!i.fallRate||i.kind!=="river"&&!i.finite||!["river","lake","oasis","lava"].includes(t.kind))return!1;const s=Number(i.flowX)||0,r=Number(i.flowZ)||0;return!Number.isFinite(s)||!Number.isFinite(r)?!1:i.waterfall?e!==0?s*e>1e-7:r*n>1e-7:e!==0?s*e>0&&Math.abs(s)>=Math.abs(r):r*n>0&&Math.abs(r)>=Math.abs(s)}function xx(i,t){const e=new Uint8Array(i*i),n=[],s=(r,o)=>!!o&&r.kind===o.kind&&Math.abs(r.top-o.top)<1e-6&&!!r.sourceDebug==!!o.sourceDebug&&r.flowKey===o.flowKey;for(let r=0;r<i;r++)for(let o=0;o<i;o++){const a=r*i+o,l=t[a];if(!l||e[a])continue;let c=1,u=1;for(;o+c<i&&!e[a+c]&&s(l,t[a+c]);)c++;t:for(;r+u<i;){for(let f=0;f<c;f++){const h=(r+u)*i+o+f;if(e[h]||!s(l,t[h]))break t}u++}for(let f=0;f<u;f++)for(let h=0;h<c;h++)e[(r+f)*i+o+h]=1;n.push({x:o,z:r,width:c,depth:u,top:l.top,kind:l.kind,sourceDebug:!!l.sourceDebug})}return n}const X0=new Set([1,2,3,4,5,6,8,10,11,13,14,15,16,18,19,26,27,28,...Array.from({length:34},(i,t)=>t+29)]),hs=i=>X0.has(i);function Fi(i,t,e=[],n=null){if(!Number.isFinite(i)||!Number.isFinite(t)||t<=i)return[];const s=e.map(o=>[o.bottom,o.top]);if(n){for(let o=Math.floor(i+.5);o<t+.5;o++)if(hs(n(o))){const a=n(o);s.push(a===33||a===34?[o-.5,o]:a===47||a===48?[o,o+.5]:[o-.5,o+.5])}}let r=[[i,t]];for(const[o,a]of s){const l=[];for(const[c,u]of r){if(a<=c||o>=u){l.push([c,u]);continue}o>c&&l.push([c,Math.min(o,u)]),a<u&&l.push([Math.max(a,c),u])}r=l}return r.filter(([o,a])=>a-o>.001).map(([o,a])=>({bottom:o,top:a}))}function Bo(i,t){if(!t)return!0;const e=n=>{const s=t(n);return hs(s)?s===33||s===34?i-n<=1e-4:s===47||s===48?i-n>=-1e-4:!0:!1};return!e(Math.floor(i+.4999))&&!e(Math.floor(i+.5001))}function oh(i){const t=new Map,e=[];for(const n of i){const s=Math.round(n.top*1e4)/1e4,r=`${n.kind??"river"},${s}`;t.has(r)||t.set(r,new Map),t.get(r).set(`${n.x},${n.z}`,{...n,top:s})}for(const n of t.values())for(const s of[...n.values()].sort((r,o)=>r.z-o.z||r.x-o.x)){if(!n.has(`${s.x},${s.z}`))continue;let r=1,o=1;for(;n.has(`${s.x+r},${s.z}`);)r++;t:for(;;){for(let a=0;a<r;a++)if(!n.has(`${s.x+a},${s.z+o}`))break t;o++}for(let a=0;a<o;a++)for(let l=0;l<r;l++)n.delete(`${s.x+l},${s.z+a}`);e.push({...s,width:r,depth:o})}return e}function Jn(i){return i===0||i===9||i===21?0:hs(i)?i:3}function q0(i,t){return!Number.isFinite(i)||!Number.isFinite(t)||t-i<=.001?null:{kind:"lava",bed:i,y:t-.25,depth:t-i,finite:!0,dynamic:!1,stable:!0,source:!1,flowX:0,flowZ:0}}function Mx(i,t){if(i.type!=="lava")return;const e=i.size.width,n=e*e;if(i.waterColumns||(i.waterColumns=Array(n).fill(null)),!i.hydrologyGround){i.hydrologyGround=new Float32Array(n).fill(-.5);for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=Math.min(i.size.height-1,i.maxFilledY);for(;o>=0&&!Jn(i.getBlockId(r,o,s));)o--;i.hydrologyGround[s*e+r]=o+.5}}for(let s=0;s<n;s++){const r=i.hydrologyGround[s],o=i.waterColumns[s],a=(o==null?void 0:o.kind)==="lava"?ps(o,r):null,l=t?i.params.terrain.waterOffset+.4:-1/0,c=q0((a==null?void 0:a.bottom)??r,Math.max((a==null?void 0:a.top)??-1/0,l));c&&(o!=null&&o.source)&&(c.source=!0),c&&o&&(c.flowX=o.flowX||0,c.flowZ=o.flowZ||0),i.waterColumns[s]=c}}function ho(i,t,e){if(!i)return[];const n=t&&t.kind!=="lava"?ps(t,t.bed):null;return Fi(i.bottom,i.top,n?[n]:[],s=>Jn(e(s)))}function vx(i,t){var c,u,f,h,p,x;if(!i||!(t!=null&&t.position)||!Number.isFinite(t.height)||t.height<=0)return!1;const{x:e,y:n,z:s}=t.position,r=t.radius??.5,o=n-t.height;if(![e,n,s,r].every(Number.isFinite)||r<=0)return!1;const a=((c=i.chunkSize)==null?void 0:c.width)??32,l=.002;for(let M=Math.floor(s-r+.5);M<=Math.floor(s+r+.5);M++)for(let m=Math.floor(e-r+.5);m<=Math.floor(e+r+.5);m++){const d=Math.max(0,Math.abs(e-m)-.5),b=Math.max(0,Math.abs(s-M)-.5);if(d*d+b*b>=(r-l)**2)continue;const g=(u=i.getChunk)==null?void 0:u.call(i,Math.floor(m/a),Math.floor(M/a));if(!(g!=null&&g.loaded))continue;const v=m-g.position.x,S=M-g.position.z,w=S*a+v,y=(f=g.waterColumns)==null?void 0:f[w],A=[];if((y==null?void 0:y.kind)==="lava"){const L=ps(y,(h=g.hydrologyGround)==null?void 0:h[w]);L&&A.push(L)}for(const L of[...(g.dynamicRegionalLavaLayers??[g.dynamicRegionalLavaColumns]).map(N=>N==null?void 0:N.get(w)),g.regionalLavaRuntimeOwned?null:(p=g.regionalLavaColumns)==null?void 0:p.get(w)])L&&!L.crust&&(A.push(...ho(L,y,N=>i.getBlockId(m,N,M))),Number.isFinite(L.fallTop)&&L.fallTop>L.top&&A.push(...ho({bottom:L.top,top:L.fallTop},y,N=>i.getBlockId(m,N,M))));const _=(x=i.hydrology)==null?void 0:x.environment,E=_==null?void 0:_.columns.get(m+","+M);if((E==null?void 0:E.chunk)===g)for(const L of E.cavities??[]){if(L.kind!=="lava")continue;const N=_.water.get(m+","+M+","+L.bottom)||0;N>.001&&A.push({bottom:L.bottom,top:Math.min(L.roof,L.bottom+N)})}for(const L of A){const N=Math.max(o,L.bottom),P=Math.min(n,L.top);if(P-N<=l)continue;if(Fi(N,P,[],F=>Jn(i.getBlockId(m,F,M))).some(F=>F.top-F.bottom>l))return!0}}return!1}const Y0=i=>Math.max(0,Math.min(1,i)),Gl=i=>(i=Y0(i),i*i*(3-2*i)),j0=(i,t,e)=>i?Math.max(i[0]-t,0,t-i[2],i[1]-e,0,e-i[3]):1/0,Wl=(i,t,e)=>Math.min(...[i.protectedBounds,i.reliefProtectedBounds,i.geologyProtectedBounds,i.cavesProtectedBounds,i.volcanoProtectedBounds].map(n=>j0(n,t,e))),Z0=i=>i<.4?"active":i<.75?"dormant":"extinct";function ko(i,t,e,n){var o,a;if(i=Kn(i,e,n),i!=null&&i.evolutionBounds&&Oo(i,e,n)<96||(i==null?void 0:i.volcanoVersion)!==1||!i.regions.some(l=>l.id==="volcanic"))return null;const s=ih(e,n,t),r=Math.hypot(e-s.x,n-s.z);return r>=s.radius||Wl(i,s.x,s.z)<s.radius+96||Wl(i,e,n)<=0||((o=co(i,t,s.x,s.z))==null?void 0:o.id)!=="volcanic"||((a=co(i,t,e,n))==null?void 0:a.id)!=="volcanic"?null:{...s,distance:r,state:Z0(s.activity)}}function yx(i,t,e,n,s,r,{water:o=!1,bank:a=!1,mix:l=1,type:c="classic",supported:u=!0}={}){if(o||a||l<1||c==="lava"||!u||s<=t.terrain.waterOffset+2)return null;const f=ko(r,t.seed,e,n);if(!f||f.state!=="active"||f.distance>f.radius*.14)return null;const h=sh(i,t,"volcanic",f.x,f.z),p=Math.min(70.25,Math.round(h)+2.25),x=s+.5;return p-x<.2||p-x>5?null:{bottom:x,top:p,kind:"lava"}}function ah(i,t){if(i.state==="extinct")return{stage:"extinct",pressure:0,output:0};const e=i.state==="active"?8:28,s=(((Math.max(1,(t==null?void 0:t.day)??1)-1+((t==null?void 0:t.timeMs)??0)/12e5)/e+i.activity*3)%1+1)%1;return s<.56?{stage:"repose",pressure:s/.56*.55,output:0}:s<.79?{stage:"pressure",pressure:.55+(s-.56)/.23*.45,output:0}:s<.91?{stage:"eruption",pressure:1-(s-.79)/.12,output:Math.sin(Math.PI*(s-.79)/.12)}:{stage:"cooling",pressure:0,output:0}}function Sx(i,t,e,n,s,r){const o=ko(i,t,e,n);if(!o)return null;if(o.state==="extinct")return{heat:0,ash:0,state:"extinct"};const a=1-Gl(o.distance/o.radius),l=(o.state==="active"?30:12)*a+Math.max(0,12-s)*.6*a,c=(r.day??1)+(r.timeMs??0)/12e5+o.activity*7,u=o.state==="active"?a*Gl((Math.sin(c*Math.PI*.7)-.05)/.7)*.8:0;if(i.hydrologyVersion!==1)return{heat:l,ash:u,state:o.state};const f=ah(o,r);return{heat:l+a*(f.output*25+f.pressure*5),ash:Math.max(u*.35,a*f.output),state:o.state,stage:f.stage,pressure:f.pressure}}function bx(i,t,e,n,s){if(!i||i.state==="extinct"||n<4||n>s-3)return!1;const r=Math.hypot(t-i.x,e-i.z),o=i.radius*.17,a=(r/o)**2+((n-12)/6)**2<1,l=r<2.8+1.6*Math.sin(n*.19)&&n>=12;return a||l}function Ex(i,t,e,n){const s=[],r=(a,l,c,u)=>s.push(...a,...l,...c,...a,...c,...u),o=(a,l)=>{const c=a>=0&&l>=0&&a<t&&l<t?i.get(l*t+a):null;return ho(c,n(a,l),u=>e(a,u,l))};for(const[a,l]of i){const c=a%t,u=Math.floor(a/t),f=p=>Jn(e(c,p,u)),h=Math.max(l.fallTop??-1/0,l.riseTop??-1/0);if(Number.isFinite(h)&&h>l.top+.01)for(const p of Fi(l.top,h,[],f)){const x=c-.28,M=c+.28;r([x,p.bottom,u],[x,p.top,u],[M,p.top,u],[M,p.bottom,u]),r([c,p.bottom,u-.28],[c,p.top,u-.28],[c,p.top,u+.28],[c,p.bottom,u+.28])}for(const p of o(c,u)){const x=c-.5,M=c+.5,m=u-.5,d=u+.5,b=p.top;Math.abs(b-l.top)<.001&&Bo(b,f)&&r([x,b,m],[x,b,d],[M,b,d],[M,b,m]);for(const[g,v,S,w]of[[0,-1,[x,m],[M,m]],[1,0,[M,m],[M,d]],[0,1,[M,d],[x,d]],[-1,0,[x,d],[x,m]]])for(const y of Fi(p.bottom,p.top,o(c+g,u+v),A=>Jn(e(c+g,A,u+v))))r([S[0],y.bottom,S[1]],[S[0],y.top,S[1]],[w[0],y.top,w[1]],[w[0],y.bottom,w[1]])}}return s}function wx(i,t,e,n,s){if(!i||i.state==="extinct"||n<5||n>s-2)return!1;const r=t-i.x,o=e-i.z,a=Math.hypot(r,o),l=i.radius*.14,c=(a/l)**2+((n-12)/5)**2<1,u=a<2&&n>=12,f=i.activity*2*Math.PI,h=r*Math.cos(f)+o*Math.sin(f),p=-r*Math.sin(f)+o*Math.cos(f),x=h>0&&h<l*1.5&&Math.abs(p)<.7&&n>9&&n<17;return c||u||x}function Tx(i,t,e){if(i.state==="extinct"||!Number.isFinite(t)||!Number.isFinite(e)||e<=t)return 0;const n=(i.state==="active"?8:28)*1200,s=.24/Math.PI,r=o=>{const a=o/n+i.activity*3,l=Math.floor(a),c=a-l,u=c<=.79?0:c>=.91?s:.12/Math.PI*(1-Math.cos(Math.PI*(c-.79)/.12));return n*(l*s+u)};return Math.max(0,r(e)-r(t))}const Je=20*60*1e3,$0=7,K0=Math.round(Je*8/24),lh=()=>({day:1,timeMs:K0});function J0(i,t=()=>{throw new Error("invalidFile")}){return i===void 0?lh():!i||Array.isArray(i)||typeof i!="object"||!Number.isSafeInteger(i.day)||i.day<1||i.day>1e6||!Number.isSafeInteger(i.timeMs)||i.timeMs<0||i.timeMs>=Je?t():{day:i.day,timeMs:i.timeMs}}class Ax{constructor(){this.restore(lh())}restore(t){const e=J0(t);this.day=e.day,this.timeMs=e.timeMs}snapshot(){return{day:this.day,timeMs:Math.floor(this.timeMs)}}get hour(){return this.timeMs*24/Je}get isNight(){return this.hour>=19||this.hour<6}tick(t){if(!Number.isFinite(t)||t<=0)return!1;const e=Math.min(t,250),n=this.timeMs+e;return n>=Je?(this.day+=Math.floor(n/Je),this.timeMs=n%Je):this.timeMs=n,!0}sleep(){return this.isNight?(this.hour>=19&&(this.day+=1),this.timeMs=Math.round(Je*$0/24),!0):!1}}function Rx(i){const t=Math.floor(i.timeMs/Je*24*60)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const Xl=Object.freeze({classic:[["clear",34],["cloudy",30],["rain",21],["storm",11],["snow",4]],ocean:[["clear",23],["cloudy",24],["rain",34],["storm",19]],jungle:[["clear",19],["cloudy",22],["rain",35],["storm",24]],desert:[["clear",65],["cloudy",18],["dust",17]],snow:[["clear",22],["cloudy",28],["snow",44],["storm",6]],lava:[["clear",20],["cloudy",31],["ash",49]],polar:[["clear",31],["cloudy",27],["snow",38],["storm",4]],cold:[["clear",25],["cloudy",27],["snow",38],["storm",10]],coldWet:[["clear",18],["cloudy",25],["snow",42],["storm",15]],arid:[["clear",65],["cloudy",16],["rain",8],["dust",11]],temperateWet:[["clear",25],["cloudy",27],["rain",35],["storm",13]],temperate:[["clear",42],["cloudy",28],["rain",23],["storm",7]],continentalDry:[["clear",52],["cloudy",24],["rain",15],["storm",4],["dust",5]],mediterranean:[["clear",57],["cloudy",20],["rain",17],["storm",6]],hotArid:[["clear",72],["cloudy",12],["rain",3],["dust",13]],tropicalDry:[["clear",45],["cloudy",22],["rain",24],["storm",9]],tropicalWet:[["clear",15],["cloudy",23],["rain",40],["storm",22]],variable:[["clear",42],["cloudy",28],["rain",23],["storm",7]]}),Q0=i=>Math.max(0,Math.min(1,i)),t_=i=>(i=Q0(i),i*i*(3-2*i));function ns(i,t,e){let n=(Math.imul(i|0,2654435761)^Math.imul(t|0,2246822507)^e)>>>0;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function ql(i,t,e){const n=Xl[t]||Xl.classic;let s=ns(i,e,1102093347)*100,r=n[n.length-1][0];for(const[h,p]of n)if(s-=p,s<0){r=h;break}const o=.75+.25*ns(i,e,1908946745),a={clear:.16,cloudy:.66,rain:.85,storm:.97,snow:.79,dust:.65,ash:.83}[r]*o,l={rain:.68,storm:1,snow:.68,dust:.58,ash:.54}[r]||0,c=t==="snow"&&r==="storm",u=ns(i,e,392885601)*Math.PI*2,f=(.45+ns(i,e,850139151)*.85)*(r==="storm"?2.15:1);return{kind:r,cloudCover:a,rain:(r==="rain"||r==="storm")&&!c?l:0,snow:r==="snow"||c?l:0,ash:r==="ash"?l:0,dust:r==="dust"?l:0,storm:r==="storm"&&!c?1:0,windX:Math.cos(u)*f,windZ:Math.sin(u)*f}}function e_(i,t,e){const n=Number.isFinite(e==null?void 0:e.timeMs)?e.timeMs:Je/3,s=Number.isSafeInteger(e==null?void 0:e.day)?e.day:1,r=(Math.max(1,s)-1)*24+n/Je*24,o=Math.floor(r/4),a=r/4-o,l=ql(i,t,o),c=ql(i,t,o-1),u=t_(a/.12),f=d=>c[d]+(l[d]-c[d])*u,h={cloudCover:f("cloudCover"),rain:f("rain"),snow:f("snow"),ash:f("ash"),dust:f("dust"),storm:f("storm"),windX:f("windX"),windZ:f("windZ")},p=Math.max(h.rain,h.snow,h.ash,h.dust);h.storm>.42&&h.rain>.2?h.kind="storm":p>.14?h.kind=["rain","snow","ash","dust"].reduce((d,b)=>h[d]>=h[b]?d:b):h.kind=h.cloudCover>.45?"cloudy":"clear";const x=r/.18,M=Math.floor(x),m=x-M;return h.lightning=h.storm>.45&&ns(i,M,359380141)>.72&&m<.013?h.storm*(1-m/.013):0,h}const n_=Object.freeze({snowMountain:[.7,1.1,1,1.05,5],glacier:[.52,.9,.7,1.05,5],tundra:[.36,.8,.6,.9,4],taiga:[.7,1.15,1,1.15,4],dryMountain:[.23,.72,.5,.75,5],temperate:[.68,1.12,1,1.15,4],prairie:[.48,.95,.75,1,4],steppe:[.26,.78,.5,.8,5],mediterranean:[.35,.86,.65,.9,5],desert:[.09,.62,.2,.65,6],canyon:[.22,.75,.45,.75,5],savanna:[.41,.94,.7,1,4],jungle:[.76,1.35,1.1,1.3,4],swamp:[.65,1.3,.9,1.45,2],islands:[.44,.85,.65,1.05,4],volcanic:[.24,.75,.4,.8,5]}),i_=[.6,1,1,1,5];function Cx(i,t,e,n){const s=[0,0,0,0,0];for(const{region:u,weight:f}of No(i,t,e,n)){const h=n_[u==null?void 0:u.id]??i_;for(let p=0;p<s.length;p++)s[p]+=h[p]*f}const[r,o,a,l,c]=s;return{sourceChance:r,widthScale:o,tributaryScale:a,lakeScale:l,minHead:c}}const s_=new Set(["arid","hotArid","continentalDry","mediterranean"]),Yl=new Set(["polar","cold","coldWet"]),uo=(i,t,e)=>Math.max(t,Math.min(e,i));function Px(i,t,e,n,s){if((i==null?void 0:i.hydrologyVersion)!==1||!s)return 1;const r=Math.max(1,s.day||1),o=s.timeMs||0,a=.5+.5*Math.sin(2*Math.PI*(r-6)/48);let l=0;for(const{region:c,weight:u}of No(i,t,e,n)){if(!c){l+=u;continue}let f=0,h=0;for(let x=0;x<4;x++){const M=e_(t,c.climate,{day:Math.max(1,r-x),timeMs:o});f+=M.rain/4,h+=M.snow/4}const p=s_.has(c.climate)?.38:Yl.has(c.climate)?.58:.78;l+=u*uo(p+f*.85+h*a*.45+(Yl.has(c.climate)?a*.35:0),.18,1.65)}return uo(l,.18,1.65)}const r_=2;function o_(i,{rain:t=0,melt:e=0,conductance:n=0,dt:s=0}={}){const r=Math.max(0,t)*Math.min(8,Math.max(0,s))*.012+Math.max(0,e)*.25,o=Math.min(Math.max(0,r_-i),r*uo(n/.009,0,1));return{volume:i+o,admitted:o}}function a_(i,t,e,n){return Math.max(0,Math.min(i,t,Math.max(0,e)*Math.sqrt(Math.max(0,i))*Math.max(0,n)))}const ch={value:0},hh={value:0},uh={value:1},fh=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),jl=Object.freeze({river:{shallow:[.39,.72,.7],deep:[.085,.3,.45]},lake:{shallow:[.47,.75,.71],deep:[.09,.35,.49]},ocean:{shallow:[.34,.68,.77],deep:[.055,.22,.4]},jungle:{shallow:[.34,.7,.61],deep:[.065,.32,.33]},oasis:{shallow:[.49,.79,.67],deep:[.065,.42,.36]},frozen:{shallow:[.77,.88,.9],deep:[.52,.71,.81]},lava:{shallow:[1,.44,.11],deep:[.63,.11,.025]}});function Zl(i,t,e,n=0){const s=jl[i==="river"&&t==="ocean"?"ocean":i==="lake"&&t==="jungle"?"jungle":i]||jl.river,r=fh((e-.6)/5.6),o=r*r*(3-2*r),a=s.shallow.map((l,c)=>l+(s.deep[c]-l)*o);if(i==="lava"&&n>0){const l=[0,.28,.66,.92][Math.max(0,Math.min(3,Math.floor(n)))];return a.map((c,u)=>c*(1-l)+[.075,.062,.052][u]*l)}return a}function Lx(i,t){return i==="lava"||t==="lava"?.94:i==="frozen"?.86:i==="oasis"?.64:t==="ocean"?.69:i==="lake"?.58:.52}function l_(i,t=!1){const e=Math.sqrt(fh((Number(i)||0)/.6));return t?.025+.05*e:.32+.175*e}function $l(i,t,e=!1,n=!1,s=!1){if(t==="frozen")return i;const r=t==="lava";return s=s&&!r,i.onBeforeCompile=o=>{o.uniforms.waterClock=ch,o.uniforms.waterWaves=uh,(n||s)&&(o.uniforms.waterAnimationTime=hh),o.vertexShader=(n?`attribute vec3 waterHeightMotion; attribute vec4 waterAlphaMotion; uniform float waterAnimationTime; varying float waterOpacityMix;
`:"")+`varying vec3 waterWorldPosition;
`+(s?`attribute vec2 waterFlow; varying vec2 waterCurrent; varying float waterSurfaceMix;
`+(n?"":`uniform float waterAnimationTime;
`):"")+(e?`attribute float waterFall; varying float waterfallMix;
`:"")+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?`float heightProgress=waterHeightMotion.z>0.0?clamp((waterAnimationTime-waterHeightMotion.y)/waterHeightMotion.z,0.0,1.0):1.0;
heightProgress=heightProgress*heightProgress*(3.0-2.0*heightProgress);
transformed.y=mix(waterHeightMotion.x,position.y,heightProgress);
float alphaProgress=waterAlphaMotion.w>0.0?clamp((waterAnimationTime-waterAlphaMotion.z)/waterAlphaMotion.w,0.0,1.0):1.0;
alphaProgress=alphaProgress*alphaProgress*(3.0-2.0*alphaProgress);
waterOpacityMix=mix(waterAlphaMotion.x,waterAlphaMotion.y,alphaProgress);
`:"")+"waterWorldPosition=(modelMatrix*vec4(transformed,1.0)).xyz;"+(s?`
waterCurrent=waterFlow; waterSurfaceMix=abs(normal.y);`:"")+(e?`
waterfallMix=waterFall;`:"")),o.fragmentShader=(n?`varying float waterOpacityMix;
`:"")+`varying vec3 waterWorldPosition; uniform float waterClock; uniform float waterWaves;
`+(e?`varying float waterfallMix;
`:"")+(s?`varying vec2 waterCurrent; varying float waterSurfaceMix; uniform float waterAnimationTime;
`:"")+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(n?`diffuseColor.a*=waterOpacityMix; if(diffuseColor.a<0.001)discard;
`:"")+(e?`if(waterfallMix>0.01){
 float fallStrength=min(1.0,waterfallMix);
 float streak=sin(waterWorldPosition.y*6.8+waterClock*9.0+waterWorldPosition.x*2.7+waterWorldPosition.z*2.1);
 float verticalLane=0.55+0.45*sin(waterWorldPosition.x*17.0+waterWorldPosition.z*13.0);
 float movingStreak=pow(max(0.0,streak),3.0)*verticalLane;
`+(r?` diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,.48,.13),waterfallMix*(.07+.18*waterWaves*max(0.0,streak)));
`:` diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.94,1.0),fallStrength*(.23+.40*max(.45,waterWaves)*movingStreak));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.96,1.0),clamp(waterfallMix-1.0,0.0,.35)*.45);
 diffuseColor.a=min(1.0,diffuseColor.a*(1.0+fallStrength*.24));
`)+`}
`:"")+(s?`float currentSpeed=length(waterCurrent);
if(currentSpeed>0.0005&&waterSurfaceMix>0.6){
 vec2 currentDirection=waterCurrent/max(currentSpeed,0.0001);
 float visualSpeed=max(currentSpeed,0.12+currentSpeed*0.5);
 float along=dot(waterWorldPosition.xz,currentDirection)-waterAnimationTime*visualSpeed;
 float across=dot(waterWorldPosition.xz,vec2(-currentDirection.y,currentDirection.x));
 float band=sin(along*2.8+across*0.6);
 float lane=0.6+0.4*sin(across*5.5+along*1.2);
 float crest=max(0.0,band);
 float motion=smoothstep(0.0005,0.008,currentSpeed)*smoothstep(0.6,0.95,waterSurfaceMix);
 float trace=lane*crest*crest*motion;
 diffuseColor.rgb*=1.0-0.10*max(0.0,-band)*motion;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.68,0.88,0.91),trace*0.58);
}
`:"")+(s?`if(waterWaves>0.001&&currentSpeed<0.003){
`:`if(waterWaves>0.001){
`)+` float w1=sin(waterWorldPosition.x*.57+waterWorldPosition.z*.31+waterClock*${r?".42":".74"});
 float w2=sin(waterWorldPosition.z*.84-waterWorldPosition.x*.17-waterClock*${r?".34":".53"});
 float ripples=w1*.62+w2*.38;
 float sparkle=pow(max(0.0,ripples-.28),3.0);
`+(r?` diffuseColor.rgb*=1.0+waterWaves*(.085*ripples+.22*sparkle);
`:` float fresnel=pow(1.0-abs(normalize(cameraPosition-waterWorldPosition).y),3.0);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.88,.96),waterWaves*(.038+.17*fresnel+.13*sparkle));
 diffuseColor.a*=1.0-waterWaves*.095*(1.0-fresnel);
`)+"}"),r&&(o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\\n float crust=1.0-smoothstep(0.13,0.65,diffuseColor.r);\\n float fissure=pow(1.0-abs(sin(waterWorldPosition.x*7.0+sin(waterWorldPosition.z*4.3)*2.1)*sin(waterWorldPosition.z*8.0)),18.0);\\n totalEmissiveRadiance*=1.0-crust*0.94;\\n totalEmissiveRadiance+=vec3(.32,.055,.003)*fissure*crust;")),e&&!r&&(o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.055,.105,.13)*min(1.0,waterfallMix);`))},i.customProgramCacheKey=()=>`minecraft-water-v11952-${t==="lava"?"lava":"liquid"}-${e?"falls":"flat"}-${n?"transition":"fixed"}-${s?"current":"still"}`,i}function Ix(i,t="high",e=!1){uh.value=e||t==="low"?0:t==="medium"?.55:1,e||(hh.value=(Number(i)||0)*.001),e||(ch.value=(Number(i)||0)*.001%8192)}const fo=(i,t,e)=>Math.max(t,Math.min(e,i)),dh=.075,po=i=>!!i.vertical&&i.rate<=dh;function c_(i,t){const e=Math.max(0,Number(i)||0),n=Math.max(0,Number(t)||0);return fo(Math.sqrt(e/.3)*Math.sqrt(n/3),0,1)}function mo(i,t){return i<.06||t<.75?0:Math.min(.24,.09*Math.sqrt(i/.1)*Math.sqrt(t))}function h_(i,t,e,n){const s=Math.max(i[0][1]-i[3][1],i[1][1]-i[2][1]),r=mo(n,s);if(!r||!t&&!e)return[i];const o=(c,u,f)=>c.map((h,p)=>h+(u[p]-h)*f+(p===0?t:p===2?e:0)*r*4*f*(1-f)),a=o(i[0],i[3],.38),l=o(i[1],i[2],.38);return[[i[0],i[1],l,a],[a,l,i[2],i[3]]]}function Dx(i,t,e,n,s,r=!1,o=!0,a=null){if(!Number.isFinite(s)||s<=0||n-e<.04)return null;const l={x:i,z:t,low:e,high:n,rate:s,drip:r&&s<=dh,wet:o,sheet:a,strength:c_(s,n-e)};return l.drip&&(l.dripPattern=Vo(l)),l}function Ux(i,t){return t>=3?20:t>=2||i==="low"?36:t===1||i==="medium"?64:120}const vi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),u_=[.5,.075,.925,.285,.715];function f_(i,t,e){const n=i.quad,s=vi(n[0],n[1],t),r=vi(n[3],n[2],t);if(!i.bend)return vi(s,r,e);const o=vi(i.bend[0],i.bend[1],t);return e<=.38?vi(s,o,e/.38):vi(o,r,(e-.38)/.62)}function Vo(i){if(i.dripPattern)return i.dripPattern;const t=Math.sqrt(2*Math.max(0,i.high-i.low)/9.81),e=fo(.008/Math.max(5e-4,i.rate),.14,16),n=fo(Math.ceil((t+.18)/e),1,5);return{fallTime:t,lanes:n,period:Math.max(t+.18,e*n)}}function Nx(i){return i.drip?2*Vo(i).lanes:i.sheet?8+Math.floor(i.strength*2):Math.min(9,2+Math.floor(i.strength*7))}function Ox(i,t,e){const n=Math.sin(i.x*12.9898+i.z*78.233+t*17.71)*43758.5453,s=n-Math.floor(n),r=s*6.2831853;if(i.sheet&&!i.drip){const h=u_[t%5],p=f_(i.sheet,h,1),x=.65+s*.4,M=(e+s*x)%x;if(i.wet&&t>=5){if(M>x*.65)return null;const g=.035+.11*i.strength*(.4+.6*M/x);return[p[0]+Math.cos(r)*g,p[1]+.018,p[2]+Math.sin(r)*g]}const m=.16+.18*i.strength;if(M>m)return null;const d=M/m,b=(.025+.12*i.strength)*d;return[p[0]+Math.cos(r)*b,p[1]+.015+(.045+.16*i.strength)*4*d*(1-d),p[2]+Math.sin(r)*b]}if(i.drip){const h=Vo(i),p=Math.floor(t/2);if(p>=h.lanes)return null;const x=Math.sin(i.x*12.9898+i.z*78.233)*43758.5453,M=(e+(x-Math.floor(x))*h.period+p*h.period/h.lanes)%h.period,m=p*2.39996323,d=p===0?0:Math.min(.18,.055*Math.sqrt(p)),b=i.x+Math.cos(m)*d,g=i.z+Math.sin(m)*d;if(t%2===0)return M>h.fallTime?null:[b,Math.max(i.low,i.high-.5*9.81*M*M),g];const v=M-h.fallTime,S=.14+.04*i.strength;if(v<0||v>S)return null;const w=v/S,y=(.025+.065*i.strength)*w;return[b+Math.cos(r)*y,i.low+.012+(.025+.065*i.strength)*4*w*(1-w),g+Math.sin(r)*y]}const o=.65+s*.4,a=(e+s*o)%o;if(!i.drip&&i.wet&&t>=4&&t%2===0){if(a>o*.65)return null;const h=.035+.11*i.strength*(.4+.6*a/o);return[i.x+Math.cos(r)*h,i.low+.018,i.z+Math.sin(r)*h]}const l=.16+.18*i.strength,c=a;if(c<0||c>l)return null;const u=c/l,f=(.025+.12*i.strength)*u;return[i.x+Math.cos(r)*f,i.low+.015+(.045+.16*i.strength)*4*u*(1-u),i.z+Math.sin(r)*f]}function ph(i,t={},e=12){if(Number.isFinite(t.temperature))return t.temperature;const n={classic:4,mixed:4,snow:-8,jungle:22,desert:18,ocean:9,lava:45}[i]??4,s=Number.isFinite(t.hour)?t.hour:12,r=Math.max(0,Math.sin((s-6)*Math.PI/12));let o=n+(r-.5)*16-Math.max(0,e-12)*.18;return t.snow>.12&&(o=Math.min(-2,o)),o}function d_(i={},t={},e=0,n="classic",s=12){e=Math.min(8,Math.max(0,e)),i=i??{};let r=i.depth||0,o=Math.min(r,i.ice||0),a=i.cold||0;const l=ph(n,t,s),c=Math.max(0,t.snow||0);if(c>.12&&l<=1&&(r=Math.min(.18,r+c*.0025*e)),l<=0&&r>.001)a=Math.min(120,a+e),a>=30&&(o=Math.min(r,o+Math.min(6,-l)*8e-4*e));else if(a=0,l>0){const u=(12e-5*l+Math.max(0,t.rain||0)*.005)*e;r=Math.max(o,r-u);const f=Math.min(o,(45e-6*l+Math.max(0,t.rain||0)*.001)*e);o-=f,r=Math.max(0,r-f)}return{depth:r,ice:Math.min(o,r),cold:a}}const p_=new Set([1,2,3,4,5,8,10,14,19,27,29,30,31,54,55,56,57,58,59,60,61,62]);function er(i,t){return p_.has(i)&&(t==null?void 0:t.ice)>=.045&&t.ice>=t.depth*.8}const mh=5e-4;function gh(i,t,e,n,s,r=!1){if(!t||!i||t.outdoor&&i.outdoor!==!1||!(n>0)||!(e/n>=mh)||!r&&(i.bottom-t.bottom<.5||Math.abs(i.x-t.x)+Math.abs(i.z-t.z)!==1))return;const o=r?t.roof:Math.min(i.bottom+.025,s,t.roof);if(!Number.isFinite(o)||o<=t.bottom+.04)return;const a={x:i.x,z:i.z,bottom:i.bottom,top:o,rate:e/n,vertical:r};return(t.incomingFalls??(t.incomingFalls=[])).push(a),a}function Kl(i,t,e,n){const s=Math.min(i.roof,i.bottom+Math.max(0,e)),r=Math.min(i.roof,t.top);if(r-s<.04||t.rate<mh)return null;const a=Fi(s,r,[],n).find(g=>Math.abs(g.top-r)<.002);if(!a||a.top-a.bottom<.04)return null;const l=t.x-i.x,c=t.z-i.z;if(!t.vertical&&Math.abs(l)+Math.abs(c)!==1)return null;const u=l_(t.rate,t.vertical),f=t.vertical?u:u*.94,h=i.x+(t.vertical?0:l*.485),p=i.z+(t.vertical?0:c*.485),x=e>.025&&Math.abs(a.bottom-s)<.002&&Bo(s,n),M=x?Math.max(i.bottom,a.bottom-.006):a.bottom,m=(g,v)=>v==="x"?[[h-g,a.top,p],[h+g,a.top,p],[h+f,M,p],[h-f,M,p]]:[[h,a.top,p-g],[h,a.top,p+g],[h,M,p+f],[h,M,p-f]],d=t.vertical?[m(u,"x"),m(u,"z")]:[m(u,l?"z":"x")];let b=null;if(x){const g=i.x+l*.32*(t.vertical?0:1),v=i.z+c*.32*(t.vertical?0:1),S=Math.min(.18,u*.65),w=s+.012;b=[[g-S,w,v-S],[g-S,w,v+S],[g+S,w,v+S],[g+S,w,v-S]]}return{curtains:d,foam:b,low:a.bottom,high:a.top,half:u}}const m_=1.5,g_=2.5,Jl=5e-4,go=i=>i.peer??i.x+","+i.z+","+i.bottom+","+Number(i.vertical);function __(i,t,e,n=()=>!0){if(!(i!=null&&i.length)&&!(t!=null&&t.length))return null;const s=new Map((i??[]).map(a=>[go(a),a])),r=[],o=1-Math.exp(-Math.max(0,e)/.65);for(const a of t??[]){const l=go(a),c=s.get(l);if(s.delete(l),!n(a))continue;const u=c?c.rate+(a.rate-c.rate)*o:a.rate;r.push({...a,rate:Math.max(Jl,u),age:0})}for(const a of s.values()){if(!n(a))continue;const l=(a.age||0)+Math.max(0,e);if(l>=g_)continue;const c=l<=m_?a.rate:a.rate*Math.exp(-e*2);r.push({...a,age:l,rate:Math.max(Jl,c)})}return r.length?r:null}function Ql(i,t,e,n,s){if(!i||!t||!(e>1e-5||i.sourceRate>0))return!1;if(s.vertical)return!0;const r=Math.max(i.bottom,t.bottom);return i.bottom-t.bottom>=.5&&Math.abs(i.x-t.x)+Math.abs(i.z-t.z)===1&&Math.min(i.roof??1/0,t.roof)>r+.001&&Math.min(s.top??i.bottom+.025,t.roof)>t.bottom+n+.04}function tc(i){return(i==null?void 0:i.map(t=>go(t)+","+Math.round(Math.sqrt(Math.max(0,t.rate)/.6)*22)+","+(t.vertical?Math.round(Math.log2(1+t.rate/5e-4)*8):0)+","+Math.round(t.top*250)).sort().join(";"))||""}function _h(i){return z0(i)}function ec(i,t,e){let n=1/0,s=0;for(let r=Math.ceil(i);r<t;r++)if(n=Math.min(n,_h(e(r))),s++,!n)return 0;return s&&Number.isFinite(n)?Math.min(.03,n)/s:0}function x_(i,t){return!(i>0)||!(t>0)?0:Math.min(.09,i*Math.min(3,Math.sqrt(t)))}const Fx=.15;function xh(i,t=(...e)=>e.join(",")){const e=new Map;return(...n)=>{const s=t(...n);return e.has(s)||e.set(s,i(...n)),e.get(s)}}function zx(i,t){if(!i.byColumn)return null;const e=i.byColumn.get(t);return e?Array.from(e,n=>[n,i.get(n)]):[]}const M_=.45;function v_({position:i,urgent:t,changed:e,elapsed:n,waterPlanned:s}){return t||e&&(!i||n>=M_&&(!s||n>=.9))}function y_(i,{heat:t=0,pressure:e=0,dt:n=0,capacity:s=0}={}){return Math.max(0,Math.min(i,s,Math.max(0,n)*Math.max(0,t)*(.002+Math.max(0,e)*.008)))}function S_(i,t,e,n){var l;if(!Kc(i.regions,t,e)||!(((l=Kn(i.regions,t,e))==null?void 0:l.processVersion)>=2))return null;const s=ko(i.regions,i.params.seed,t,e);if(!s||s.state==="extinct"||s.distance>s.radius*.7||((Math.imul(t,73856093)^Math.imul(e,19349663)^i.params.seed)>>>0)%67!==0)return null;const o=ah(s,n);return{heat:(1-s.distance/s.radius)*(s.state==="active"?1:.45),pressure:o.pressure,geyser:o.stage==="pressure"&&o.pressure>.8}}function b_(i={},t={},e=0,{type:n="classic",height:s=12,covered:r=!1,wet:o=!1,neighbor:a=!1,id:l=2}={}){e=Math.min(8,Math.max(0,e));const c=ph(n,t,s),u=t.hour??12,f=Math.max(0,Math.sin((u-6)*Math.PI/12)),h=cr(l),p=(h==null?void 0:h.retention)??.6,x=!r&&!o&&(t.volcanicHeat||0)>15&&(t.ash||0)>.3,M=r?0:Math.max(0,t.rain||0),m=o?.1:M*(.035+.012*p),d=(h==null?void 0:h.soil)==="gravel"?.012:(h==null?void 0:h.soil)==="sand"?.007:0,b=l===1||l===2||l===14,g=r||c<=0?0:b?c*f*12e-5:(.0015+c*f*22e-5)*(1.5-p)+d;let v=i.moisture??eh(l),S=i.growth||0,w=i.dry||0;v=Math.max(0,Math.min(1,v+(m-g*(Number.isFinite(t.humidity)?1-.45*t.humidity*(t.regionalWeight??1):1))*e));const y=((h==null?void 0:h.fertility)??0)>=.5;l===2&&y&&!x&&!r&&!o&&f>.2&&c>0&&v>.28&&v<.9?S=Math.min(1,S+e*(h.fertility/.8)/(a?75:240)):S=Math.max(0,S-e/150);const A=l===54?v<.22&&c>0&&!r&&!o:v<.04&&c>22&&!r&&!o;return x&&(v=Math.max(0,v-e*.012*(t.ash||0))),w=A||x?Math.min(240,w+e):0,{moisture:v,growth:S,dry:w}}const yn=16384,Ri=.25,$r=[[1,0],[-1,0],[0,1],[0,-1]],Ei=new Set([0,9,21]),Kr=new Set([1,2,3,4,5,6,7,8,10,11,12,14,15,16,17,18,19,20,26,27,28,...Array.from({length:34},(i,t)=>t+29)]),Gt=(i,t)=>`${i},${t}`,Sn=i=>`${i.x},${i.z},${i.bottom}`,Mh=(i,t,e)=>Math.max(t,Math.min(e,i));function Ji(i){return _h(i)}function Xe(i,t,e){var u,f,h,p;const n=((u=i.chunkSize)==null?void 0:u.width)??32,s=(f=i.getChunk)==null?void 0:f.call(i,Math.floor(t/n),Math.floor(e/n));if(!(s!=null&&s.loaded))return null;const r=t-s.position.x,o=e-s.position.z,a=o*n+r,l=(h=s.waterColumns)==null?void 0:h[a],c=ps(l,(p=s.hydrologyGround)==null?void 0:p[a]);return c?{...c,x:t,z:e,chunk:s,index:a,column:l}:null}function E_(i,t){var a,l;const e=Math.floor(t.x+.5),n=Math.floor(t.z+.5),s=Math.floor(t.y+.5);if(!Ei.has(i.getBlockId(e,s,n)))return null;const r=Xe(i,e,n);if(r&&t.y>=r.bottom&&t.y<r.top-.015)return{...r,depth:r.top-t.y};const o=(a=i.hydrology)==null?void 0:a.environment;for(const c of((l=o==null?void 0:o.columns.get(Gt(e,n)))==null?void 0:l.cavities)??[]){const u=o.water.get(Sn(c))??0,f=c.bottom+Math.min(c.roof-c.bottom,u);if(t.y>=c.bottom&&t.y<f-.015)return{bottom:c.bottom,top:f,depth:f-t.y,kind:"underground"}}return null}function w_(i,t,e=Ri,n=1,s=!1,r=!1){e=Mh(Number(e)||0,0,Ri);const o=new Map,a=new Map,l=new Map,c=(b,g)=>o.set(b,(o.get(b)||0)+g),u=new Map;for(const[b,g]of i){r||(g.incomingFalls=null);const v=Gt(g.x,g.z);u.has(v)||u.set(v,[]),u.get(v).push([b,g]);const S=t.get(b)||0;a.set(b,Math.max(g.bottom+S,S>=g.roof-g.bottom-.001?g.boundaryHead??-1/0:-1/0))}const f=[];for(const[b,g]of i)for(const[v,S]of[[1,0],[0,1]])for(const[w,y]of u.get(Gt(g.x+v,g.z+S))??[]){const A=Math.max(g.bottom,y.bottom),_=Math.min(g.roof,y.roof);_>A+.02&&f.push({k:b,nk:w,sill:A,roof:_})}const h=new Map([...i.keys()].map(b=>[b,[]]));for(const b of f)h.get(b.k).push([b.nk,b]),h.get(b.nk).push([b.k,b]);const p=[...i.keys()].sort((b,g)=>a.get(g)-a.get(b));for(let b=0;b<p.length&&b<i.size*8;b++){const g=p[b],v=a.get(g);for(const[S,w]of h.get(g)){const y=i.get(S);(t.get(S)||0)<y.roof-y.bottom-.001||v<=w.sill+.02||v>a.get(S)+.001&&(a.set(S,v),p.push(S))}}const x=[],M=new Map;for(const b of f){let g=b.k,v=b.nk;a.get(g)<a.get(v)&&([g,v]=[v,g]);const S=a.get(g),w=S-Math.max(a.get(v),b.sill);if(w<=.003||S<=b.sill+.003)continue;const y=Math.min(.35*e,w*.55*e);x.push({from:g,to:v,amount:y}),M.set(g,(M.get(g)||0)+y)}for(const{from:b,to:g,amount:v}of x){const S=t.get(b)||0,w=i.get(g),y=S*.45,A=v*Math.min(1,y/(M.get(b)||1)),_=Math.max(0,w.roof-w.bottom-(t.get(g)||0)-(o.get(g)||0)),E=Math.min(A,_,Math.max(0,S-(l.get(b)||0)));c(b,-E),c(g,E),l.set(b,(l.get(b)||0)+E);const L=i.get(b),N=gh(L,w,E,e,Math.min(L.roof,L.bottom+S));N&&(N.peer=b)}let m=0;const d=s?t:new Map(t);for(const[b,g]of i){let v=Math.max(0,(t.get(b)||0)+(o.get(b)||0));const S=Math.min(v,(g.drain??0)*v*e*n);v-=S,m+=S,d.set(b,v)}return{volumes:d,drained:m,heads:a}}class T_ extends Map{constructor(e){super();Wi(this,"byColumn",new Map);if(e)for(const[n,s]of e)this.set(n,s)}set(e,n){if(!this.has(e)){const s=e.slice(0,e.lastIndexOf(","));this.byColumn.has(s)||this.byColumn.set(s,new Set),this.byColumn.get(s).add(e)}return super.set(e,n)}delete(e){const n=super.delete(e);if(n){const s=e.slice(0,e.lastIndexOf(",")),r=this.byColumn.get(s);r==null||r.delete(e),r!=null&&r.size||this.byColumn.delete(s)}return n}clear(){super.clear(),this.byColumn.clear()}}class Bx{constructor(t,e=()=>{}){this.world=t,this.onChange=e,this.clear()}clear(){this.aquiferIterator=null,this.geothermalEvents=[],this.regionalLedger={recharged:0,geothermal:0,vaporized:0},this.aquifer=new Map,this.ash=new Map,this.snowPruneAfter=0,this.water=new T_,this.snow=new Map,this.soil=new Map,this.columns=new Map,this.snowRevision=(this.snowRevision??0)+1,this.soilPhysicalBudget=1,this.elapsed=0,this.seconds=0,this.cursor=0,this.scanCenter="",this.scan=[],this.revision=(this.revision??0)+1,this.epoch=-1,this.ledger={initial:0,inflow:0,drainage:0,displaced:0}}invalidate(t,e){this.columns.delete(Gt(t,e)),this.revision++}balanceError(){const t=[...this.water].filter(([n])=>{var o,a;const[s,r]=n.split(",").map(Number);return!((a=(o=this.world.hydrology)==null?void 0:o.basins)!=null&&a.ownsColumn(s,r))}).reduce((n,[,s])=>n+s,0),e=this.ledger;return t-(e.initial+e.inflow-e.drainage-e.displaced)}readColumn(t,e){var M,m,d,b,g,v,S,w,y,A;const n=this.world,s=((M=n.chunkSize)==null?void 0:M.width)??32,r=(m=n.getChunk)==null?void 0:m.call(n,Math.floor(t/s),Math.floor(e/s));if(!(r!=null&&r.loaded))return null;const o=this.columns.get(Gt(t,e)),a=(b=(d=n.hydrology)==null?void 0:d.basins)==null?void 0:b.columns.get(Gt(t,e));if((a==null?void 0:a.chunk)===r){const _=a.nodes.filter(P=>!P.outdoor),E=a.nodes.find(P=>P.outdoor)??null,L=!!((g=E==null?void 0:E.visualIncomingFalls)!=null&&g.length)||_.some(P=>{var D,F;return((D=P.visualIncomingFalls)==null?void 0:D.length)??((F=P.incomingFalls)==null?void 0:F.length)}),N={x:t,z:e,chunk:r,top:a.top,snowTop:a.snowTop??a.top,cavities:_,outdoorFallReceiver:E,incomingVisual:L,basinOwned:!0,snowTime:(o==null?void 0:o.chunk)===r&&(o.snowTop??o.top)===(a.snowTop??a.top)?o.snowTime:void 0};this.columns.set(Gt(t,e),N);for(const P of N.cavities)this.water.set(Sn(P),P.volume);return N}if((o==null?void 0:o.chunk)===r)return o;let l=[];const c=n.chunkSize.height;let u=null,f=-1;for(let _=1;_<c;_++){const E=n.getBlockId(t,_,e);if(Ei.has(E))u===null&&(u=_);else if(f=_,u!==null){const L=n.getBlockId(t,u-1,e),N=L===33||L===34?u-1:u-.5,P=E===47||E===48?_:_-.5;l.push({x:t,z:e,bottom:N,roof:P,drain:Ji(n.getBlockId(t,u-1,e))*.9+([3,4,5,19,27].includes(n.getBlockId(t,u-1,e))?.004:0)}),u=null}}const h=Xe(n,t,e);h&&(l=l.filter(_=>!(h.bottom<=_.bottom+.001&&h.top>_.bottom+.001)));const p={x:t,z:e,chunk:r,cavities:l,top:f},x=[...this.water.byColumn.get(Gt(t,e))||[]].map(_=>[_,this.water.get(_)]);for(const[_,E]of x){if(l.some(P=>Sn(P)===_))continue;const L=Number(_.split(",")[2]),N=l.find(P=>P.bottom<L+E+.001&&P.roof>L);if(N){const P=Sn(N);this.water.set(P,(this.water.get(P)||0)+E)}else this.ledger.displaced+=E;this.water.delete(_)}for(const _ of l){const E=Sn(_);let L=!1;for(let D=Math.ceil(_.bottom);D<_.roof;D++)if(((S=(v=n.dataStore)==null?void 0:v.get)==null?void 0:S.call(v,r.position.x,r.position.z,t-r.position.x,D,e-r.position.z))===0){L=!0;break}const N=Math.max(5,(n.params.terrain.waterOffset??4)+2)+1.7*Math.sin((t+n.params.seed%157)/43)+1.2*Math.cos(e/51);if(_.natural=!((y=(w=n.hydrology)==null?void 0:w.regionalWater)!=null&&y.enabled(t,e))&&!((A=r.magmaticInitialColumns)!=null&&A.has((e-r.position.z)*s+t-r.position.x))&&!L&&_.bottom<20?Math.min(.65,Math.max(0,N-_.bottom)):0,!this.water.has(E)&&this.water.size<yn){const D=_.natural;this.water.set(E,D),this.ledger.initial+=D}const P=this.water.get(E)||0;P>_.roof-_.bottom&&(this.ledger.displaced+=P-(_.roof-_.bottom),this.water.set(E,_.roof-_.bottom))}return this.columns.set(Gt(t,e),p),this.revision++,p}update(t,e,n={},s=!0){var c,u,f,h,p,x,M,m,d,b,g;if(!s||!e||this.world.type==="lava")return;if(this.seconds+=Math.max(0,t),this.geothermalEvents=this.geothermalEvents.filter(v=>(v.life-=Math.max(0,t))>0),this.epoch!==this.world.terrainEpoch){for(const[v,S]of this.columns)(u=(c=this.world.hydrology)==null?void 0:c.basins)!=null&&u.ownsColumn(S.x,S.z)||this.columns.delete(v);this.scanCenter="",this.epoch=this.world.terrainEpoch,this.revision++}const r=Math.round(e.x/8)*8,o=Math.round(e.z/8)*8;if(this.scanCenter!==Gt(r,o)){this.scanCenter=Gt(r,o),this.scan=[],this.cursor=0;for(let v=-20;v<=20;v++)for(let S=-20;S<=20;S++)S*S+v*v<=400&&this.scan.push([r+S,o+v]);if(this.scan.sort((v,S)=>(v[0]-r)**2+(v[1]-o)**2-((S[0]-r)**2+(S[1]-o)**2)),this.soil.size>yn-2048){let v=0,S=0;for(const[w,y]of this.soil){if(++v>2048||S>=512)break;if(Math.max(Math.abs(y.x-r),Math.abs(y.z-o))<=64)continue;const A=((f=this.world.chunkSize)==null?void 0:f.width)??32,_=(p=(h=this.world).getChunk)==null?void 0:p.call(h,Math.floor(y.x/A),Math.floor(y.z/A));(x=_==null?void 0:_.setSoilTint)==null||x.call(_,y.x-_.position.x,y.y,y.z-_.position.z,1),this.soil.delete(w),S++}S&&this.onChange()}for(const[v,S]of this.columns)(Math.abs(S.x-r)>32||Math.abs(S.z-o)>32)&&!((m=(M=this.world.hydrology)==null?void 0:M.basins)!=null&&m.ownsColumn(S.x,S.z))&&this.columns.delete(v)}if(this.elapsed=Math.min(.5,this.elapsed+Math.max(0,t)),this.elapsed<Ri)return;this.elapsed-=Ri;const a=(d=this.diagnostics)==null?void 0:d.begin();this.soilPhysicalBudget=1,this.heatPhysicalBudget=1;for(let v=0;v<48&&this.scan.length;v++){const[S,w]=this.scan[this.cursor++%this.scan.length],y=this.readColumn(S,w);if(y){const A=Math.max(0,this.seconds-(y.snowTime??this.seconds)),_=this.snow.get(Gt(S,w)),E=(_==null?void 0:_.depth)||0,L=y.snowTop??y.top,N=n.localWeatherAt,P=N?N(S,w,L):n,D=N&&y.top!==L?N(S,w,y.top):P;this.updateSnow(y,P,A);const F=(_==null?void 0:_.y)===(y.snowTop??y.top)&&Kr.has(this.world.getBlockId(S,y.snowTop??y.top,w))&&!Xe(this.world,S,w)?Math.max(0,E-(((b=this.snow.get(Gt(S,w)))==null?void 0:b.depth)||0)):0;this.updateRegionalSurface(y,D,A,F),this.updateSoil(y,D,A,this.regionalEnabled(S,w)?F*.75:F),y.snowTime=this.seconds}}a&&this.diagnostics.end("environmentScan",a);const l=(g=this.diagnostics)==null?void 0:g.begin();this.step(Ri),this.stepAquifers(Ri,e),l&&this.diagnostics.end("cavityStep",l)}stepAquifers(t,e){var s;const n=Math.min(64,this.aquifer.size);this.aquiferIterator??(this.aquiferIterator=this.aquifer.keys());for(let r=0;r<n;r++){let o=this.aquiferIterator.next();if(o.done&&(this.aquiferIterator=this.aquifer.keys(),o=this.aquiferIterator.next()),o.done)break;const a=o.value,l=this.columns.get(a);if(!(!l||!l.chunk.loaded||!this.regionalEnabled(l.x,l.z)||!(((s=Kn(this.world.regions,l.x,l.z))==null?void 0:s.processVersion)>=2)||Math.hypot(l.x-e.x,l.z-e.z)>96))for(const[c,u]of[[1,0],[0,1]]){const f=Gt(l.x+c,l.z+u),h=this.columns.get(f);if(!(h!=null&&h.chunk.loaded)||!this.regionalEnabled(h.x,h.z))continue;const p=Math.min(Ji(this.world.getBlockId(l.x,l.top,l.z)),Ji(this.world.getBlockId(h.x,h.top,h.z)));if(p<=0)continue;const x=this.aquifer.get(a)||0,M=this.aquifer.get(f)||0;if(!this.aquifer.has(f)&&this.aquifer.size>=yn)continue;const m=Math.max(-M,Math.min(x,(x-M)*Math.min(.25,p*t*4)));Math.abs(m)<1e-10||(this.aquifer.set(a,x-m),this.aquifer.set(f,M+m),this.onChange())}}}step(t){var u,f,h,p,x,M,m,d,b;const e=new Map,n=new Map,s=(g,v)=>{const S=Gt(g,v);return n.has(S)||n.set(S,Xe(this.world,g,v)),n.get(S)};for(const g of this.columns.values())if(!(!g.chunk.loaded||this.world.getChunk(Math.floor(g.x/32),Math.floor(g.z/32))!==g.chunk)&&!((f=(u=this.world.hydrology)==null?void 0:u.basins)!=null&&f.ownsColumn(g.x,g.z)))for(const v of g.cavities)this.water.has(Sn(v))&&e.set(Sn(v),v);let r=0,o=.25*t;for(const[g,v]of e){v.incomingFalls=null;let S=this.water.get(g)||0;const w=s(v.x,v.z);if(w&&w.bottom<=v.bottom+.001&&w.top>v.bottom+.001){this.ledger.displaced+=S,this.water.set(g,0),e.delete(g);continue}const y=v.natural||0;let A=Math.min(Math.max(0,y-S),(v.drain??0)*y*t);if(this.regionalEnabled(v.x,v.z)){const N=Gt(v.x,v.z),P=(h=this.world.hydrology)==null?void 0:h.regionalWater,D=this.columns.get(N),F=P==null?void 0:P.enabled(v.x,v.z),j=F?P.groundwater(v.x,v.z):this.aquifer.get(N)||0,Y=j>0&&(D==null?void 0:D.top)>=0?ec(v.roof,D.top+.5,q=>this.world.getBlockId(v.x,q,v.z)):0;if(A=a_(j,v.roof-v.bottom-S,Y,t),F)A=P.withdraw(v.x,v.z,A,!0)||0;else if(A){const q=j-A;q>1e-9?this.aquifer.set(N,q):this.aquifer.delete(N)}}S+=A,r+=A;let _=0;const E=[];v.boundaryHead=null;const L=s(v.x,v.z);if(L&&L.bottom>=v.roof-.001){const N=ec(v.roof,L.bottom,D=>this.world.getBlockId(v.x,D,v.z)),P=x_(N,L.top-L.bottom);P>0&&E.push([L,P*t,!0])}for(const[N,P]of $r){const D=s(v.x+N,v.z+P);if(!D||D.top<=v.bottom+.01||D.bottom>=v.roof)continue;const F=Math.max(v.bottom,D.bottom),j=v.bottom+S,Y=Math.floor(F+.51);if(!(!Ei.has(this.world.getBlockId(v.x,Y,v.z))||!Ei.has(this.world.getBlockId(v.x+N,Y,v.z+P)))){if(D.top>j+.01)E.push([D,Math.min(.12,(D.top-Math.max(j,F))*.22)*t]),v.boundaryHead=Math.max(v.boundaryHead??-1/0,D.top);else if(j>D.top+.01&&j>F){const q=Math.min(S*.25,.12*t,(j-Math.max(D.top,F))*.22*t),J=(x=(p=this.world.hydrology)==null?void 0:p.basins)!=null&&x.ownsColumn(D.x,D.z)?this.world.hydrology.basins.exchange(D.x,D.z,D.bottom,q):q;S-=J,this.ledger.drainage+=J}}}for(const[N,P,D=!1]of E){const F=Math.min(P,Math.max(0,v.roof-v.bottom-S-_),o),j=this.takeSurface(N,F);_+=j,o-=j,gh(N,v,j,t,N.top,D)}S+=_,r+=_,this.water.set(g,S)}const a=[...e.keys()].reduce((g,v)=>g+(this.water.get(v)||0),0),l=w_(e,this.water,t,1,!0,!0);this.ledger.inflow+=r,this.ledger.drainage+=l.drained;let c=!1;for(const[g,v]of e){const S=this.water.get(g)||0;if((M=v.incomingFalls)!=null&&M.length||(m=v.visualIncomingFalls)!=null&&m.length){const w=tc(v.visualIncomingFalls);v.visualIncomingFalls=__(v.visualIncomingFalls,v.incomingFalls,t,y=>{const A=e.get(y.peer??y.x+","+y.z+","+y.bottom);if(A&&!y.vertical)return Ql(A,v,this.water.get(Sn(A))||0,S,y);const _=s(y.x,y.z);if(!_||Math.abs(_.bottom-y.bottom)>.001)return!1;if(y.vertical){for(let L=Math.ceil(v.roof);L<_.bottom;L++)if(Ji(this.world.getBlockId(v.x,L,v.z))<=0)return!1;return _.bottom>=v.roof-.001&&v.roof>v.bottom+S+.04}const E=Math.floor(Math.max(v.bottom,_.bottom)+.51);return Ei.has(this.world.getBlockId(v.x,E,v.z))&&Ei.has(this.world.getBlockId(_.x,E,_.z))&&Ql(_,v,_.top-_.bottom,S,y)}),c||(c=w!==tc(v.visualIncomingFalls))}if(!(Math.abs(S-(v.surfaceRenderVolume??-1))<.035)){v.surfaceRenderVolume=S;for(const[w,y]of $r){const A=v.x+w,_=v.z+y;s(A,_)&&((b=(d=this.world.hydrology)==null?void 0:d.pressureDirtyChunks)==null||b.add(Gt(Math.floor(A/32),Math.floor(_/32))))}}}(r||l.drained||a||c)&&(this.revision++,(r||l.drained||a)&&this.onChange())}takeSurface(t,e){var c,u,f;const n=this.world.hydrology;if(!e)return 0;if((c=n==null?void 0:n.basins)!=null&&c.ownsColumn(t.x,t.z))return-n.basins.exchange(t.x,t.z,t.bottom,-e);if(this.regionalEnabled(t.x,t.z)&&((u=n==null?void 0:n.basins)!=null&&u.seedColumn))return n.basins.seedColumn(t.x,t.z),n.basins.ownsColumn(t.x,t.z)?-n.basins.exchange(t.x,t.z,t.bottom,-e):0;if(!((n==null?void 0:n.pressureVolumes)instanceof Map))return e;const s=Gt(t.x,t.z),r=n.pressureVolumes.get(s)||0,a=((f=t.chunk.naturalWaterColumns)==null?void 0:f[t.index])||n.flowCells.get(s)?e:Math.min(e,r),l=Math.min(r,a);return l&&(r>l?n.pressureVolumes.set(s,r-l):n.pressureVolumes.delete(s),n.pressureDirtyChunks.add(Gt(Math.floor(t.x/32),Math.floor(t.z/32)))),a}updateSnow(t,e,n){var M;const s=t.snowTop??t.top;if(s<0)return;const{x:r,z:o}=t,a=this.world,l=Gt(r,o),c=a.getBlockId(r,s,o),u=[33,34,49,50].includes(c)?0:.5,f=Xe(a,r,o),h=f&&f.top>s+u+.005&&f.bottom<=s+u+.01;let p=this.snow.get(l);if(p&&p.y!==s&&(this.snow.delete(l),p=null,this.snowRevision++,this.onChange()),h){p&&(this.snow.delete(l),this.snowRevision++,this.onChange()),c===10&&((M=a.washSnowBlock)==null||M.call(a,r,s,o),this.onChange());return}if(!Kr.has(c)){p&&(this.snow.delete(l),this.snowRevision++,this.onChange());return}const x=d_(p,e,n,a.type,s);if(x.depth<=1e-9){p&&(this.snow.delete(l),this.snowRevision++,this.onChange());return}if(!p&&this.snow.size>=yn){if(this.seconds<(this.snowPruneAfter??0))return;this.snowPruneAfter=this.seconds+8;let m=0;for(const[d,b]of this.snow)if(!(Math.max(Math.abs(b.x-r),Math.abs(b.z-o))<=64)&&(this.snow.delete(d),++m>=256))break;if(m&&(this.snowRevision++,this.onChange()),this.snow.size>=yn)return}this.snow.set(l,{x:r,z:o,y:s,...x}),(!p||Math.floor(x.depth/.004)!==Math.floor(p.depth/.004)||Math.floor(x.ice/.004)!==Math.floor((p.ice||0)/.004))&&this.snowRevision++,(!p||x.depth!==p.depth||x.ice!==(p.ice||0)||x.cold!==(p.cold||0))&&this.onChange()}regionalEnabled(t,e){var n;return Kc(this.world.regions,t,e)&&!((n=this.world.hybridProtectedSet)!=null&&n.has(Gt(Math.floor(t/32),Math.floor(e/32))))}updateRegionalSurface(t,e,n,s){var M,m,d,b,g,v,S,w,y,A;if(!this.regionalEnabled(t.x,t.z)||n<=0||t.top<0)return;const r=this.world,o=Gt(t.x,t.z),a=r.getBlockId(t.x,t.top,t.z);if(!(r.getBlockId(t.x,t.top+1,t.z)===0))return;if(((M=Kn(r.regions,t.x,t.z))==null?void 0:M.processVersion)>=2&&[6,7,11,12].includes(a)){const _=t.chunk.position.x,E=t.chunk.position.z,L=(d=(m=r.dataStore)==null?void 0:m.contains)==null?void 0:d.call(m,_,E,t.x-_,t.top,t.z-E);t.heatExposure=!L&&(e.volcanicHeat||0)>20&&(e.ash||0)>.3?(t.heatExposure||0)+Math.min(8,n):0,t.heatExposure>=12&&this.heatPhysicalBudget>0&&(b=r.removeBlock)!=null&&b.call(r,t.x,t.top,t.z)&&(this.heatPhysicalBudget--,t.heatExposure=0,this.onChange())}const c=this.aquifer.get(o)||0;if(!((v=(g=r.hydrology)==null?void 0:g.regionalWater)!=null&&v.enabled(t.x,t.z))&&(c||this.aquifer.size<yn)&&!Xe(r,t.x,t.z)){const _=o_(c,{rain:e.rain||0,melt:s,conductance:Ji(a),dt:n});_.admitted&&(this.aquifer.set(o,_.volume),this.regionalLedger.recharged+=_.admitted,this.onChange())}const u=S_(r,t.x,t.z,(S=r.hydrology)==null?void 0:S.regionalClock);if(u&&this.geothermalEvents.length<64){const _=(w=r.hydrology)==null?void 0:w.regionalWater,E=_==null?void 0:_.enabled(t.x,t.z),L=E?_.groundwater(t.x,t.z):this.aquifer.get(o)||0,N=y_(L,{...u,dt:Math.min(8,n),capacity:.3});let P=0;N>0&&((A=(y=r.hydrology)==null?void 0:y.basins)!=null&&A.seedColumn)&&(r.hydrology.basins.seedColumn(t.x,t.z),P=Math.max(0,r.hydrology.basins.exchange(t.x,t.z,t.top+.5,N))),P&&(E?_.withdraw(t.x,t.z,P,!0):this.aquifer.set(o,L-P),this.regionalLedger.geothermal+=P,this.onChange());const D={x:t.x,y:t.top+.6,z:t.z,life:8,strength:u.heat,geyser:u.geyser&&P>0},F=this.geothermalEvents.findIndex(j=>j.x===t.x&&j.z===t.z);F>=0?this.geothermalEvents[F]=D:this.geothermalEvents.push(D)}const f=this.ash.get(o),h=(f==null?void 0:f.y)===t.top?f.depth:0,x=Kr.has(a)&&!Xe(r,t.x,t.z)?Mh(h+Math.min(8,n)*((e.ash||0)*.0015-(e.rain||0)*.003),0,.18):0;x>1e-8&&(f||this.ash.size<yn)?(this.ash.set(o,{x:t.x,z:t.z,y:t.top,depth:x}),(x!==h||(f==null?void 0:f.y)!==t.top)&&(this.snowRevision++,this.onChange())):f&&(this.ash.delete(o),this.snowRevision++,this.onChange())}updateSoil(t,e,n,s=0){var A,_;const{x:r,z:o,chunk:a}=t,l=t.top,c=Gt(r,o),u=this.world,f=u.getBlockId(r,l,o),h=this.soil.get(c),p=(E,L)=>{var N;return(N=a==null?void 0:a.setSoilTint)==null?void 0:N.call(a,r-a.position.x,E,o-a.position.z,L)};if(h&&h.y!==l&&p(h.y,1),!B0(f)||u.getBlockId(r,l+1,o)!==0){h&&(p(h.y,1),this.soil.delete(c),this.onChange());return}if(!h&&this.soil.size>=yn)return;const x=(h==null?void 0:h.y)===l&&(h.id===void 0||h.id===f)?h:{moisture:eh(f),growth:0,dry:0},M=(((A=this.snow.get(c))==null?void 0:A.depth)||0)>.004,m=Xe(u,r,o),d=!!m&&m.top>l+.51;let b=!1;if(f===2)for(const[E,L]of $r)for(const N of[-1,0,1])[1,14].includes(u.getBlockId(r+E,l+N,o+L))&&(b=!0);const g=b_({...x,moisture:Math.min(1,x.moisture+s)},e,n,{type:u.type,height:l,covered:M,wet:d,neighbor:b,id:f});let v=f;const S=H0(f,g,{covered:M,wet:d,rain:e.rain||0,scorching:(e.volcanicHeat||0)>15&&(e.ash||0)>.3,jungle:e.biome?e.biome==="Jungle":u.type==="jungle"}),w=f===54||S===54;S!==f&&(!w||this.soilPhysicalBudget>0)&&((_=u.replaceBlock)!=null&&_.call(u,r,l,o,S,w))&&(w&&this.soilPhysicalBudget--,v=S,g.growth=0,g.dry=0),v!==2&&(g.growth=0),this.soil.set(c,{x:r,z:o,y:l,id:v,...g});const y=this.ash.get(c);p(l,M?1:V0(v,g.moisture)*((y==null?void 0:y.y)===l?1-.45*Math.min(1,y.depth/.08):1)),(!h||h.y!==l||h.id!==v||g.moisture!==h.moisture||g.growth!==h.growth||g.dry!==h.dry)&&this.onChange()}clearSurface(t,e,n,s="broom"){const r=Gt(t,n),o=this.snow.get(r),a=this.ash.get(r);if(s==="broom"&&(a==null?void 0:a.y)===e&&this.world.getBlockId(t,e,n)&&this.world.getBlockId(t,e+1,n)===0)return a.depth=Math.max(0,a.depth-.06),a.depth<=.001&&this.ash.delete(r),this.snowRevision++,this.onChange(),!0;if(!o||o.y!==e||!this.world.getBlockId(t,e,n)||this.world.getBlockId(t,e+1,n)!==0)return!1;if(s==="broom"){if(o.depth-(o.ice||0)<=.001)return!1;o.depth=Math.max(o.ice||0,o.depth-.06),o.depth<=.001&&this.snow.delete(r)}else if(s==="pickaxe"&&(o.ice||0)>.001)this.snow.delete(r);else return!1;return this.snowRevision++,this.onChange(),!0}snapshot(){return{water:[...this.water].filter(([t])=>{var s,r;const[e,n]=t.split(",").map(Number);return!((r=(s=this.world.hydrology)==null?void 0:s.basins)!=null&&r.ownsColumn(e,n))}).map(([t,e])=>[...t.split(",").map(Number),e]),...this.aquifer.size?{aquifer:[...this.aquifer].map(([t,e])=>[...t.split(",").map(Number),e])}:{},...this.ash.size?{ash:[...this.ash.values()].map(t=>[t.x,t.z,t.y,t.depth])}:{},...this.soil.size?{soil:[...this.soil.values()].map(t=>[t.x,t.z,t.y,t.moisture,t.growth,t.dry])}:{},snow:[...this.snow.values()].map(t=>[t.x,t.z,t.y,t.depth,...t.ice||t.cold?[t.ice||0,t.cold||0]:[]])}}restore(t){if(t){for(const[e,n,s]of t.aquifer??[])this.aquifer.set(Gt(e,n),s);for(const[e,n,s,r]of t.ash??[])this.ash.set(Gt(e,n),{x:e,z:n,y:s,depth:r});for(const[e,n,s,r]of t.water??[])this.water.set(`${e},${n},${s}`,r);for(const[e,n,s,r,o=0,a=0]of t.snow??[])this.snow.set(Gt(e,n),{x:e,z:n,y:s,depth:r,ice:o,cold:a});for(const[e,n,s,r,o,a]of t.soil??[])this.soil.set(Gt(e,n),{x:e,z:n,y:s,moisture:r,growth:o,dry:a});this.snowRevision++,this.ledger.initial=[...this.water.values()].reduce((e,n)=>e+n,0),this.revision++}}}const nr=Object.freeze({basic_pickaxe:{nameKey:"toolBasicPickaxe",level:0,kind:"pickaxe",color:11449273},wood_pickaxe:{nameKey:"itemWoodPickaxe",level:1,kind:"pickaxe",color:9527607},stone_pickaxe:{nameKey:"itemStonePickaxe",level:2,kind:"pickaxe",color:8490905},iron_pickaxe:{nameKey:"itemIronPickaxe",level:3,kind:"pickaxe",color:12967392},saw:{nameKey:"itemSaw",level:0,kind:"saw",color:12831699},sword:{nameKey:"itemSword",level:0,kind:"sword",color:12699616,reach:2.6},spear:{nameKey:"itemSpear",level:0,kind:"spear",color:13950432,reach:4.5},broom:{nameKey:"itemBroom",level:0,kind:"broom",color:13348977}}),A_=Object.freeze([18,21,22,23,24,25,26]),kx=i=>A_.includes(Number(i)),Vx=i=>Object.hasOwn(nr,i);function Hx(i,t){var e;return i==="sword"||i==="broom"||i==="spear"?-1:i==="saw"?[6,7,11,12,15,20,34,39,40,41,42,48].includes(t)?3:-1:((e=nr[i])==null?void 0:e.level)??0}function Gx(i){return i>=54&&i<=62?cr(i).harvest:[30,31,52,53].includes(i)?3:[5,29,51].includes(i)?2:[3,4,16,19,26,27,33,35,36,37,38,47].includes(i)?1:0}const yi=new En({color:8017717}),Qi=new En({color:12701912});function Me(i,t,e,n){const s=new Ce(new Bi(...e),t);s.position.set(...n),s.castShadow=!1,i.add(s)}function Wx(i="basic_pickaxe"){const t=nr[i]||nr.basic_pickaxe,e=new En({color:t.color}),n=new Ti;if(t.kind==="pickaxe")Me(n,yi,[.16,1.3,.15],[0,-.09,0]),Me(n,e,[1.18,.19,.22],[0,.45,0]),Me(n,e,[.2,.23,.22],[-.51,.36,0]),Me(n,e,[.2,.23,.22],[.51,.36,0]);else if(t.kind==="spear"){Me(n,yi,[.1,1.9,.1],[0,-.12,0]);const s=new Ce(new Lo(.14,.43,4),Qi);s.position.y=1.04,n.add(s),Me(n,Qi,[.16,.16,.16],[0,.8,0])}else if(t.kind==="broom"){Me(n,yi,[.1,1.42,.1],[0,-.18,0]),Me(n,yi,[.65,.13,.16],[0,.48,0]);for(let s=0;s<7;s++)Me(n,e,[.085,.4,.17],[(s-3)*.09,.7,0])}else if(t.kind==="saw"){Me(n,yi,[.18,.66,.2],[0,-.42,0]),Me(n,Qi,[.19,1,.07],[0,.35,0]);for(let s=0;s<5;s++)Me(n,Qi,[.14,.12,.1],[.14,.02+s*.19,0])}else Me(n,yi,[.16,.45,.16],[0,-.53,0]),Me(n,e,[.22,1.36,.12],[0,.35,0]),Me(n,Qi,[.72,.13,.18],[0,-.24,0]),Me(n,e,[.18,.16,.12],[0,1.08,0]);return n}const nc=Object.freeze({pickaxe:Object.freeze({position:[.6,-.3,-.5],scale:.5,rotation:[0,Math.PI+.2,Math.PI/2],swing:.32}),sword:Object.freeze({position:[.67,-.53,-.96],scale:.56,rotation:[-.18,-.34,-.22],swing:.46}),spear:Object.freeze({position:[.64,-.52,-1.1],scale:.48,rotation:[-.15,-.22,-.2],swing:.17}),broom:Object.freeze({position:[.67,-.51,-.92],scale:.55,rotation:[-.25,-.3,-.45],swing:.55}),saw:Object.freeze({position:[.67,-.51,-.92],scale:.59,rotation:[-.36,-.3,-.33],swing:.42})});function Xx(i){return nc[i]||nc.pickaxe}const _o=(i,t,e,n,s)=>i.push(...t,...e,...n,...t,...n,...s),Gn=.001,$t=(i,t,e)=>i+(t-i)*e,vh=i=>er(i.id,i)?Math.min(i.depth,i.ice||0)-.001:0,xo=(i,t=0,e=0)=>i.surfaceOffset??Fo(i.id,t,e),R_=i=>{var t;return i.y+(i.surfaceOffset!==void 0?i.surfaceOffset-1:(t=mn.get(i.id))!=null&&t.upper?0:-.5)};function ic(i,t,e,n,s,r,o,a){const l=(p,x,M,m,d,b)=>{if(Math.max(d-M,b-m)<=Gn)return;if(d<M){const y=(M-d)/(b-m+M-d);p=$t(p,x,y),M=d=$t(M,m,y)}if(b<m){const y=(d-M)/(d-M+m-b);x=$t(p,x,y),m=b=$t(M,m,y)}const g=$t(t[0],e[0],p),v=$t(t[2],e[2],p),S=$t(t[0],e[0],x),w=$t(t[2],e[2],x);_o(i,[g,M,v],[g,d,v],[S,b,w],[S,m,w])};if(!a){l(0,1,n,s,r,o);return}const c=R_(a),u=vh(a),f=mn.get(a.id),h=(f==null?void 0:f.kind)==="stairs"||(f==null?void 0:f.kind)==="ridge"?[0,.5,1]:[0,1];for(let p=1;p<h.length;p++){const x=h[p-1],M=h[p],m=$t(n,s,x),d=$t(n,s,M),b=$t(r,o,x),g=$t(r,o,M),v=A=>a.y+xo(a,$t(t[0],e[0],A)-a.x,$t(t[2],e[2],A)-a.z)+.002+Math.max(0,a.depth-u),S=v((f==null?void 0:f.kind)==="stairs"?$t(x,M,1e-6):x),w=v((f==null?void 0:f.kind)==="stairs"?$t(M,x,1e-6):M);if(c<=Math.min(m,d)+Gn&&S>=b-Gn&&w>=g-Gn)continue;if(c>=Math.max(b,g)||S<=m&&w<=d){l(x,M,m,d,b,g);continue}const y=[0,1];for(const[A,_]of[[c-m,c-d],[c-b,c-g],[S-m,w-d],[S-b,w-g]])A*_<0&&y.push(A/(A-_));y.sort((A,_)=>A-_);for(let A=1;A<y.length;A++){const _=y[A-1],E=y[A];if(E-_<1e-8)continue;const L=$t(m,d,_),N=$t(m,d,E),P=$t(b,g,_),D=$t(b,g,E),F=$t(x,M,_),j=$t(x,M,E);l(F,j,L,N,Math.min(P,c),Math.min(D,c)),l(F,j,Math.max(L,$t(S,w,_)),Math.max(N,$t(S,w,E)),P,D)}}}function sc(i,t=null){const e=[],n=[],s=[],r=t??new Map(i.map(o=>[`${o.x},${o.z}`,o]));for(const o of i){const a=Math.min(o.depth,o.ice||0),l=er(o.id,o),c=vh(o);l&&o.depth-a<=Gn&&s.push({x:o.x,z:o.z,top:o.y+xo(o)+.003,kind:"ice"});for(const[u,f,h]of[["ice",0,a],["powder",a,o.depth]]){if(h-f<=Gn||l&&u==="ice")continue;const p=u==="ice"?e:n,x=u==="ice"&&o.depth-a>Gn,M=mn.get(o.id);if(!M||M.kind==="slab"){const d=o.y+xo(o)+.002-c,b=d+h,g=d+f;x||s.push({x:o.x,z:o.z,top:b,kind:u});const v=[[o.x-.5,d,o.z-.5],[o.x+.5,d,o.z-.5],[o.x+.5,d,o.z+.5],[o.x-.5,d,o.z+.5]],S=[[0,-1],[1,0],[0,1],[-1,0]];for(let w=0;w<4;w++){const[y,A]=S[w];ic(p,v[w],v[(w+1)%4],g,g,b,b,r.get(`${o.x+y},${o.z+A}`))}continue}const m=F0(o.id);for(const d of m){const b=d.corners.map(([g,v,S])=>[o.x+g,o.y+S+.002-c,o.z+v]);x||(m.length===1&&d.corners.every(g=>Math.abs(g[2]-d.corners[0][2])<1e-8)?s.push({x:o.x,z:o.z,top:b[0][1]+h,kind:u}):_o(p,...[0,3,2,1].map(g=>[b[g][0],b[g][1]+h,b[g][2]])));for(let g=0;g<4;g++){const v=b[g],S=b[(g+1)%4],w=(v[0]+S[0])/2-o.x,y=(v[2]+S[2])/2-o.z;let A=0,_=0;if(Math.abs(w-.5)<1e-7?A=1:Math.abs(w+.5)<1e-7?A=-1:Math.abs(y-.5)<1e-7?_=1:Math.abs(y+.5)<1e-7&&(_=-1),!A&&!_){const E=d.corners.reduce((P,D)=>P+D[0],0)/4,L=d.corners.reduce((P,D)=>P+D[1],0)/4;if(Fo(o.id,w+(w-E)*1e-4,y+(y-L)*1e-4)>=(v[1]+S[1])/2-o.y-.002+c-1e-4)continue}ic(p,v,S,v[1]+f,S[1]+f,v[1]+h,S[1]+h,A||_?r.get(`${o.x+A},${o.z+_}`):null)}}}}for(const o of oh(s)){const a=o.kind==="ice"?e:n,l=o.x-.5,c=o.z-.5,u=o.top;_o(a,[l,u,c],[l,u,c+o.depth],[l+o.width,u,c+o.depth],[l+o.width,u,c])}return{ice:e,powder:n}}const ir=(i,t,e,n)=>i.type==="lava"?Jn(i.getBlockId(t,e,n)):i.getBlockId(t,e,n),rc=16,C_=.004,ze=(i,t)=>i+","+t,ts=(i,t)=>ze(Math.floor(i/rc),Math.floor(t/rc));function Ae(i,t,e){for(let n=Math.floor((e-1)/16);n<=Math.floor((e+1)/16);n++)for(let s=Math.floor((t-1)/16);s<=Math.floor((t+1)/16);s++)i.add(ze(s,n))}const Si=(i,t,e)=>{let n=i.get(t);n||i.set(t,n=[]),n.push(e)},oc=i=>{var n;const t=((n=i.chunkSize)==null?void 0:n.width)??32,e=xh((s,r)=>i.getChunk(s,r));return(s,r)=>{const o=e(Math.floor(s/t),Math.floor(r/t));return o!=null&&o.loaded?o:null}},qs=(i,t)=>Math.abs(i-t)<Math.min(C_,Math.max(5e-5,Math.abs(i)*.1)),ac=(i,t,e)=>{if(e.vertical)return!0;const n=Math.floor(Math.max(t.bottom,e.bottom)+.51);return!hs(ir(i,t.x,n,t.z))&&!hs(ir(i,e.x,n,e.z))},lc=(i,t,e)=>{if(!e.outdoor)return t.water.get(ze(e.x,e.z)+","+e.bottom)||0;const n=Xe(i,e.x,e.z);return n&&Math.abs(n.bottom-e.bottom)<.001?n.top-n.bottom:Math.max(0,e.volume||0)},P_=(i,t)=>{var e,n,s,r,o,a;return(i==null?void 0:i.chunk)===(t==null?void 0:t.chunk)&&((e=i==null?void 0:i.water)==null?void 0:e.bottom)===((n=t==null?void 0:t.water)==null?void 0:n.bottom)&&((s=i==null?void 0:i.water)==null?void 0:s.top)===((r=t==null?void 0:t.water)==null?void 0:r.top)&&((o=i==null?void 0:i.water)==null?void 0:o.kind)===((a=t==null?void 0:t.water)==null?void 0:a.kind)};class L_{constructor(t){this.world=t,this.clear()}clear(){this.caves=new Map,this.falls=new Map,this.surfaces=new Map,this.snow=new Map,this.ash=new Map,this.snowSupports=new Map,this.dirtyWater=new Set,this.dirtySnow=new Set,this.edited=new Set,this.nextExpiry=1/0}invalidate(t,e){Ae(this.dirtyWater,t,e),Ae(this.dirtySnow,t,e),this.edited.add(ze(t,e))}waterPlan(t,e){var x;const n=oc(this.world),s=new Map,r=new Map,o=new Map,a=new Map,l=new Map,c=this.dirtyWater;this.dirtyWater=new Set,this.nextExpiry=1/0;for(const M of t.columns.values()){const{x:m,z:d,chunk:b}=M;if(!b.loaded||n(m,d)!==b)continue;let g=!1;const v=(S,w)=>{const y=ze(m,d)+","+S.bottom;for(const A of(S.visualIncomingFalls===void 0?S.incomingFalls:S.visualIncomingFalls)??[]){if(!n(A.x,A.z)||!ac(this.world,S,A))continue;const _=y+":"+A.x+","+A.z+","+A.bottom+","+Number(A.vertical),E=Kl(S,A,w,D=>ir(this.world,m,D,d));if(!E)continue;const L=this.falls.get(_),N=L&&L.chunk===b&&!L.drying&&Math.abs(L.shape.low-E.low)<.004&&Math.abs(L.shape.high-E.high)<.004&&Math.abs(L.shape.half-E.half)<.008&&!!L.shape.foam==!!E.foam&&po(L.fall)===po(A)&&Math.abs(mo(L.fall.rate,L.shape.high-L.shape.low)-mo(A.rate,E.high-E.low))<.015,P={fallOnly:!0,id:_,x:m,z:d,chunk:b,shape:N?L.shape:E,fall:{...A},target:{x:m,z:d,bottom:S.bottom,roof:S.roof,outdoor:!!S.outdoor},drying:!1};r.set(_,P),Si(o,ts(m,d),P),N||Ae(c,m,d)}};M.outdoorFallReceiver&&v(M.outdoorFallReceiver,lc(this.world,t,M.outdoorFallReceiver));for(const S of M.cavities){const w=ze(m,d)+","+S.bottom,y=this.caves.get(w),A=t.water.get(w)||0,_=A>=(S.finite?.001:.025);if(v(S,A),!_&&!y)continue;const E=_?void 0:y.dryStart??e;if(!_&&e-E>.32)continue;_||(this.nextExpiry=Math.min(this.nextExpiry,E+.321));const L=y&&y.chunk===b&&y.roof===S.roof&&y.finite===!!S.finite&&y.wet===_,N=Math.min(S.roof-S.bottom,_?A:S.finite?.0011:.026),P=L&&qs(y.volume,N)&&y.volume>=S.roof-S.bottom-.001==N>=S.roof-S.bottom-.001?y.volume:N,D={c:{...S},x:m,z:d,id:w,chunk:b,roof:S.roof,finite:!!S.finite,wet:_,dryStart:E,volume:P};s.set(w,D),Si(o,ts(m,d),D),Si(a,ze(m,d),D),g=!0,(!L||y.volume!==P||(y.c.coolingStage||0)!==(S.coolingStage||0))&&Ae(c,m,d)}if(g)for(let S=-1;S<=1;S++)for(let w=-1;w<=1;w++){const y=m+w,A=d+S,_=ze(y,A);l.has(_)||l.set(_,[y,A])}}for(const[M,m]of this.caves)s.has(M)||Ae(c,m.x,m.z);const u=new Map;for(const[M,[m,d]]of l){const b=Xe(this.world,m,d),g={chunk:n(m,d),water:b?{...b,column:{...b.column}}:null};u.set(M,g),P_(this.surfaces.get(M),g)||Ae(c,m,d)}for(const[M]of this.surfaces)if(!u.has(M)){const[m,d]=M.split(",").map(Number);Ae(c,m,d)}for(const[M,m]of this.falls)if(!r.has(M)){const d=n(m.x,m.z),b=t.columns.get(ze(m.x,m.z)),g=b==null?void 0:b.outdoorFallReceiver,v=m.target.outdoor?(g==null?void 0:g.bottom)===m.target.bottom&&g.roof===m.target.roof?g:null:b==null?void 0:b.cavities.find(A=>A.bottom===m.target.bottom&&A.roof===m.target.roof),S=t.columns.get(ze(m.fall.x,m.fall.z)),w=!!(v!=null&&v.outdoor)&&((x=S==null?void 0:S.outdoorFallReceiver)==null?void 0:x.bottom)===m.fall.bottom,y=m.until??e+.45;if(d===m.chunk&&v&&!w&&n(m.fall.x,m.fall.z)&&ac(this.world,v,m.fall)&&e<y){const A=Kl(v,m.fall,lc(this.world,t,v),_=>ir(this.world,m.x,_,m.z));if(A){const _={...m,shape:A,drying:!0,until:y};r.set(M,_),Si(o,ts(m.x,m.z),_),this.nextExpiry=Math.min(this.nextExpiry,y+.001),m.drying||Ae(c,m.x,m.z);continue}}Ae(c,m.x,m.z)}this.caves=s,this.falls=r,this.surfaces=u;const f=new Map,h=(M,m)=>{var d;return((d=u.get(ze(M,m)))==null?void 0:d.water)??null};return{groups:o,dirty:c,surfaceAt:h,volumesAt:(M,m)=>{const d=ze(M,m);if(f.has(d))return f.get(d);const b=[];for(const v of a.get(d)??[]){if(!v.wet||v.volume<=(v.finite?.001:.025))continue;const S=v.c,w=Math.min(S.roof,S.bottom+v.volume);b.push({bottom:S.bottom,top:w,kind:S.kind==="lava"?"lava":"river",flow:wn({...S,volume:v.volume}),open:w<S.roof-.001})}const g=h(M,m);return g&&b.push({...g,kind:g.kind==="lava"?"lava":"river",flow:wn(g.column)}),f.set(d,b),b}}}snowPlan(t){var c,u;const e=oc(this.world),n=new Map,s=new Map,r=new Map,o=this.dirtySnow;this.dirtySnow=new Set;for(const[f,h]of t.snow){const p=e(h.x,h.z);if(!p)continue;const x=this.snowSupports.get(f),M=(x==null?void 0:x.chunk)===p&&x.y===h.y&&!this.edited.has(f)?x:{chunk:p,y:h.y,id:this.world.getBlockId(h.x,h.y,h.z),above:this.world.getBlockId(h.x,h.y+1,h.z)};if(s.set(f,M),!M.id||![0,9,21].includes(M.above))continue;const m=M.id===28?(c=p.iceSurfaceAt)==null?void 0:c.call(p,h.x-p.position.x,h.y,h.z-p.position.z):null,d=Number.isFinite(m)?m+.003-h.y:void 0,b=this.snow.get(f),g=h.ice||0,v=b&&b.chunk===p&&b.y===h.y&&b.id===M.id&&b.surfaceOffset===d,S=v&&qs(b.depth,h.depth)&&b.depth>.001==h.depth>.001?b.depth:h.depth,w=v&&qs(b.ice,g)&&b.ice>.001==g>.001?Math.min(S,b.ice):Math.min(S,g),y=v&&(b.depth-b.ice>.001!=h.depth-g>.001||er(b.id,b)!==er(M.id,{depth:h.depth,ice:g})),A={x:h.x,z:h.z,y:h.y,depth:y?h.depth:S,ice:y?Math.min(h.depth,g):w,id:M.id,chunk:p,surfaceOffset:d};(!v||b.depth!==A.depth||b.ice!==A.ice)&&Ae(o,h.x,h.z),n.set(f,A),Si(r,ts(h.x,h.z),A)}for(const[f,h]of this.snow)n.has(f)||Ae(o,h.x,h.z);const a=new Map,l=new Map;for(const[f,h]of t.ash??[]){if(h.depth<=.001||((u=n.get(f))==null?void 0:u.depth)>.001&&n.get(f).y===h.y)continue;const p=e(h.x,h.z);if(!p)continue;const x=this.world.getBlockId(h.x,h.y,h.z),M=this.world.getBlockId(h.x,h.y+1,h.z);if(!x||M!==0)continue;const m=this.ash.get(f),d=(m==null?void 0:m.chunk)===p&&m.y===h.y&&m.id===x,b=d&&qs(m.depth,h.depth)?m.depth:h.depth,g={...h,id:x,chunk:p,depth:b,ice:0};l.set(f,g),Si(a,ts(h.x,h.z),g),(!d||m.depth!==b)&&Ae(o,h.x,h.z)}for(const[f,h]of this.ash)l.has(f)||Ae(o,h.x,h.z);return this.ash=l,this.snow=n,this.snowSupports=s,this.edited.clear(),{groups:r,dirty:o,neighbors:n,ashGroups:a,ashNeighbors:l}}}function cc(i,t={x:0,z:0}){const e=new Set(i),n=[];for(;e.size;){const r=e.values().next().value,o=[r];e.delete(r);for(const a of o){const[l,c]=a.split(",").map(Number);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const h=l+f+","+(c+u);e.delete(h)&&o.push(h)}}n.push(o)}const s=r=>{const[o,a]=r.split(",").map(Number);return Math.hypot(o*16+8-t.x,a*16+8-t.z)};for(const r of n)r.sort((o,a)=>s(o)-s(a));return n.sort((r,o)=>s(r[0])-s(o[0]))}class I_{constructor(){this.jobs=[],this.completed=0,this.maxSliceMs=0,this.lastSliceMs=0}get pending(){return this.jobs.reduce((t,e)=>t+e.ids.length,0)}enqueue(t,e,n,s){for(const r of e)this.jobs.push({kind:t,ids:r,make:n,publish:s,index:0,prepared:[],iterator:null})}cancel(t=()=>!0){var s,r;const e={water:new Set,snow:new Set},n=[];for(const o of this.jobs){if(!t(o)){n.push(o);continue}(r=(s=o.iterator)==null?void 0:s.return)==null||r.call(s);for(const a of o.ids)e[o.kind].add(a)}return this.jobs=n,e}has(t){return this.jobs.some(e=>e.kind===t)}pump(t=4,e=()=>performance.now(),n=(s,r)=>r()){const s=e();for(;this.jobs.length;){const r=this.jobs.shift();if(r.index>=r.ids.length)n(r.kind,()=>r.publish(r.prepared)),this.completed++;else{r.iterator||(r.iterator=r.make(r.ids[r.index]));const o=n(r.kind,()=>r.iterator.next());o.done&&(r.prepared.push([r.ids[r.index],o.value]),r.iterator=null,r.index++),this.jobs.push(r)}if(e()-s>=t)break}this.lastSliceMs=e()-s,this.maxSliceMs=Math.max(this.maxSliceMs,this.lastSliceMs)}}function D_(i){const t=Math.max(0,i);return{near:.12,far:Math.max(5,19-t*.7),darkness:Math.min(.62,.13+t*.025)}}class qx{constructor(t,e,n,s=[]){this.scene=t,this.renderer=e,this.world=n,this.sky=s,this.saved=null,this.color=new At}restore(){if(!this.saved)return;const t=this.saved;this.scene.fog.near=t.near,this.scene.fog.far=t.far,this.scene.fog.color.copy(t.color),this.renderer.setClearColor(t.clear,t.alpha);for(const[e,n]of t.visibility)e.visible=n;this.saved=null}update(t){if(this.world.type==="lava")return;const e=E_(this.world,t.position);if(!e||!this.scene.fog)return;const n=this.scene.fog;this.saved={near:n.near,far:n.far,color:n.color.clone(),clear:this.renderer.getClearColor(new At),alpha:this.renderer.getClearAlpha(),visibility:this.sky.filter(Boolean).map(a=>[a,a.visible])};const s=D_(e.depth),r=Math.max(.16,Math.min(1,this.saved.color.r+this.saved.color.g+this.saved.color.b));this.color.setHex(e.kind==="underground"?1460564:2321792),this.color.multiplyScalar(r*(1-s.darkness));const o=Math.min(1,e.depth/.1);n.near=this.saved.near+(s.near-this.saved.near)*o,n.far=this.saved.far+(s.far-this.saved.far)*o,n.color.lerp(this.color,o),this.renderer.setClearColor(n.color);for(const a of this.sky)a&&(a.visible=!1)}}function U_(i,t,e,n,s){i.push(...t,...e,...n,...t,...n,...s)}class Yx{constructor(t,e){this.world=e,this.group=new Ti,t.add(this.group),this.waterMaterial=$l(new En({color:3636619,transparent:!0,opacity:.48,depthWrite:!1,side:Re}),"river",!0,!0,!0),this.waterMaterial.forceSinglePass=!0,this.waterMaterial.polygonOffset=!0,this.waterMaterial.polygonOffsetFactor=-1,this.waterMaterial.polygonOffsetUnits=-1,this.lavaMaterial=$l(new En({color:16777215,vertexColors:!0,emissive:10232320,emissiveIntensity:.55,transparent:!0,opacity:.94,depthWrite:!1,side:Re}),"lava",!0,!0,!1),this.lavaMaterial.forceSinglePass=!0,this.snowMaterial=new En({color:15922682,side:Re}),this.iceMaterial=new En({color:10931677,side:Re}),this.ashMaterial=new En({color:7827820,side:Re}),this.snowMeshes=[],this.snowRevision=-1,this.snowChunkRevision=-1,this.meshes=[],this.revision=-1,this.flowRevision=-1,this.elapsed=0,this.waterElapsed=0,this.snowElapsed=0,this.transitions=new L0,this.sectors=new L_(e),this.waterSectors=new Map,this.snowSectors=new Map,this.modelIdentity=null,this.work=new I_,this.reusedBuffers=0,this.createdBuffers=0,this.queueChunkRevision=-1,this.lastWaterRebuilt=0,this.lastSnowRebuilt=0,this.totalWaterRebuilt=0,this.totalSnowRebuilt=0,e.environmentVisuals=this;const n=new Te;n.setAttribute("position",new we(new Float32Array(192*3),3)),this.gasPoints=new n0(n,new Gc({color:14279910,size:.65,transparent:!0,opacity:.38,depthWrite:!1})),this.group.add(this.gasPoints),this.gasPoints.frustumCulled=!1}updateGeothermal(t,e,n){var a,l;const s=[...t.geothermalEvents||[],...((l=(a=this.world.hydrology)==null?void 0:a.regionalLava)==null?void 0:l.steam)||[]],r=this.gasPoints.geometry.getAttribute("position");let o=0;for(const c of s)if(!(o>=192||Math.hypot(c.x-e.x,c.z-e.z)>96))for(let u=0;u<3&&o<192;u++){const f=((n*.45+u*.31)%1+1)%1,h=c.geyser?5:2;r.setXYZ(o++,c.x+Math.sin(u*2.1+n)*f*.35,c.y+f*h,c.z+Math.cos(u*2.1+n)*f*.35)}r.needsUpdate=!0,this.gasPoints.geometry.setDrawRange(0,o),this.gasPoints.visible=o>0}invalidate(t,e){const n=new Set;Ae(n,t,e),this.cancelWork(s=>s.ids.some(r=>n.has(r))),this.sectors.invalidate(t,e)}cancelWork(t){const e=this.work.cancel(t);for(const n of e.water)this.sectors.dirtyWater.add(n);for(const n of e.snow)this.sectors.dirtySnow.add(n)}attribute(t,e,n,s){const r=t.getAttribute(e);if(r&&r.array.length===n.length&&r.itemSize===s)return r.array.set(n),r.needsUpdate=!0,this.reusedBuffers++,r;const o=new pe(n,s);return o.setUsage(Ca),t.setAttribute(e,o),this.createdBuffers++,o}reusableMesh(t,e,n,s){let r=t==null?void 0:t.find(o=>o.material===n&&o.geometry.getAttribute("position").count===e.length/3);return r||(r=new Ce(new Te,n),r.layers.set(s),r.receiveShadow=!0,this.group.add(r)),this.attribute(r.geometry,"position",e,3),r.geometry.computeVertexNormals(),r}disposeMeshes(t){for(const e of t)this.group.remove(e),e.geometry.dispose()}resetIfNeeded(t){this.modelIdentity!==t.water&&(this.work.cancel(),this.disposeMeshes(this.meshes),this.disposeMeshes(this.snowMeshes),this.meshes=[],this.snowMeshes=[],this.waterSectors.clear(),this.snowSectors.clear(),this.transitions.clear(),this.sectors.clear(),this.queueChunkRevision=-1,this.waterElapsed=0,this.snowElapsed=0,this.modelIdentity=t.water,this.revision=-1,this.snowRevision=-1,this.snowChunkRevision=-1,this.waterChunkRevision=-1)}rebuild(t,e=Zr()){this.resetIfNeeded(t);const n=this.sectors.waterPlan(t,e);this.lastWaterRebuilt=0;for(const s of n.dirty){const r=n.groups.get(s),o=this.waterSectors.get(s);if(!(r!=null&&r.length)){o&&(this.disposeMeshes(o.meshes),this.transitions.release(s),this.waterSectors.delete(s));continue}this.rebuildWaterSector(s,r,n,e,o),this.lastWaterRebuilt++}this.totalWaterRebuilt+=this.lastWaterRebuilt,this.meshes=[...this.waterSectors.values()].flatMap(s=>s.meshes)}rebuildWaterSector(t,e,n,s,r){const o=this.prepareWaterSector(t,e,n,s,r);let a;do a=o.next();while(!a.done);this.publishWaterSector(t,a.value,s)}*prepareWaterSector(t,e,n,s,r){const o=[],a=[],l=[],c=this.world.type==="lava",u=(y,A,_)=>c?Jn(this.world.getBlockId(y,A,_)):this.world.getBlockId(y,A,_),f=this.transitions,h=(r==null?void 0:r.presented)??new Map,p=new Map,x=(y,A,_,E,L)=>{U_(o,y,A,_,E);for(const N of[0,1,2,0,2,3])l.push(L[N])},{volumesAt:M,surfaceAt:m}=n,d=y=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([A,_])=>I0(y.x,y.z,A,_,(E,L)=>{if(E===y.x&&L===y.z)return{...y,kind:c?"lava":"river",flow:wn(y),open:y.top<y.roof-.001};let N=null,P=1/0;for(const D of M(E,L)){if(Math.min(D.top,y.top)<=Math.max(D.bottom,y.bottom)+.001)continue;const F=Math.abs(D.top-y.top);F<P&&(N=D,P=F)}return N})),b=(y,A,_,E=!0)=>({key:"cave:"+A.key,from:c||h.has(y.id)?_:y.bottom,fixed:c||!Number.isFinite(A.top)||Math.abs(_-A.top)>1e-6,alphaKey:"cave-cell:"+y.id,alpha:y.drying?0:1,fromAlpha:c||h.has(y.id)?1:0,...c?{tint:Zl("lava","lava",1,y.coolingStage||0)}:{},flow:A.flow||wn(y),flowSamples:A.flowSamples||[[y.x,y.z,y.bottom]],normal:E?A.normal:null});let g=0;for(const y of e){if(g++%16===15&&(yield),y.fallOnly){const{id:J,shape:K,drying:z}=y,G=h.has(J);p.set(J,{fall:!0});const et=(ht,lt=1)=>({key:"fall-height:"+J,fixed:!0,alphaKey:"fall-alpha:"+J+":"+lt,alpha:z?0:lt,fromAlpha:c||G?lt:0,flow:[0,0],fall:ht});if(c||!po(y.fall)){const ht=y.fall.vertical?0:y.x-y.fall.x,lt=y.fall.vertical?0:y.z-y.fall.z;for(const mt of K.curtains)for(const xt of c?[mt]:h_(mt,ht,lt,y.fall.rate))x(...xt,xt.map((_t,Dt)=>et(Dt>=2?1.35:1)))}continue}const{c:A,id:_,volume:E}=y,L=!y.wet;p.set(_,{top:A.bottom+E,dryStart:y.dryStart});const N=Math.min(A.roof,A.bottom+E),P=A.x,D=A.z,F={...A,id:_,top:N,volume:E,drying:L};let j=null;const Y=()=>j??(j=d(F)),q=m(P,D);if(!(q&&q.bottom<=A.bottom+.001&&q.top>=N-.001)){N<A.roof-.001&&Bo(N,J=>u(P,J,D))&&a.push({x:P,z:D,top:N,kind:c?"lava":"river",corners:Y(),cell:F});for(const[J,K]of[[1,0],[-1,0],[0,1],[0,-1]]){const z=M(P+J,D+K);if(!z.some(G=>Qc({...F,kind:c?"lava":"river"},G)))for(const G of Fi(A.bottom,N,z,et=>u(P+J,et,D+K))){const et=G.bottom,ht=G.top,lt=Y(),mt=J>0?[lt[1],lt[2]]:J<0?[lt[0],lt[3]]:K>0?[lt[3],lt[2]]:[lt[0],lt[1]],xt=Math.max(et,Math.min(ht,mt[0].top)),_t=Math.max(et,Math.min(ht,mt[1].top)),Dt={key:`bottom:${_}:${et}`,top:et},Jt=[b(F,Dt,et,!1),b(F,mt[0],xt,!1),b(F,mt[1],_t,!1),b(F,Dt,et,!1)];Jt[0].fixed=!0,Jt[3].fixed=!0,J?x([P+J*.5,et,D-.5],[P+J*.5,xt,D-.5],[P+J*.5,_t,D+.5],[P+J*.5,et,D+.5],Jt):x([P-.5,et,D+K*.5],[P-.5,xt,D+K*.5],[P+.5,_t,D+K*.5],[P+.5,et,D+K*.5],Jt)}}}}yield;const v=new Map(a.map(y=>[`${y.x},${y.z},${Math.round(y.top*1e4)}`,y])),S=a.filter(y=>!c&&wn(y.cell).every(A=>Math.abs(A)<1e-7)&&y.corners.every(A=>Math.abs(A.top-y.top)<1e-7)&&(!h.size||y.corners.every(A=>{const _=f.records.get("cave:"+A.key);return!_||_.to===y.top&&s>=_.start+_.duration}))),w=new Set(S.map(y=>`${y.x},${y.z},${Math.round(y.top*1e4)}`));for(const y of oh(S)){g++%32===31&&(yield);const{x:A,z:_,top:E,width:L,depth:N}=y,D=[[A,_,0],[A,_+N-1,3],[A+L-1,_+N-1,2],[A+L-1,_,1]].map(([F,j,Y])=>{const q=v.get(`${F},${j},${Math.round(E*1e4)}`);return b(q.cell,q.corners[Y],E)});x([A-.5,E,_-.5],[A-.5,E,_+N-.5],[A+L-.5,E,_+N-.5],[A+L-.5,E,_-.5],D)}for(const y of a){if(g++%32===31&&(yield),w.has(`${y.x},${y.z},${Math.round(y.top*1e4)}`))continue;const{x:A,z:_,corners:E,cell:L}=y;x([A-.5,E[0].top,_-.5],[A-.5,E[3].top,_+.5],[A+.5,E[2].top,_+.5],[A+.5,E[1].top,_-.5],[0,3,2,1].map(N=>b(L,E[N],E[N].top)))}return{water:o,motion:l,nextPresented:p,old:r}}publishWaterSector(t,e,n){var u,f,h;if(!e){const p=this.waterSectors.get(t);p&&this.disposeMeshes(p.meshes),this.transitions.release(t),this.waterSectors.delete(t);return}const{water:s,motion:r,nextPresented:o,old:a}=e,l=[],c=this.transitions;c.begin(t);for(const[p,x,M]of[[s,this.world.type==="lava"?this.lavaMaterial:this.waterMaterial,1]]){if(!p.length)continue;const m=this.reusableMesh(a==null?void 0:a.meshes,p,x,M),d=m.geometry;if(x===this.lavaMaterial){const b=[];for(const g of r)b.push(...g.tint||Zl("lava","lava",1));this.attribute(d,"color",b,3)}if(M===1){const b=[],g=[],v=[],S=[];for(let w=0;w<r.length;w++){const y=r[w],A=p[w*3+1],_=y.fixed?{from:A,start:n,duration:0}:c.target(y.key,A,n,y.from),E=c.target(y.alphaKey,y.alpha,n,y.fromAlpha);S.push(y.fall||0),v.push(...y.flow||[0,0]),b.push(_.from,_.start,_.duration),g.push(E.from,E.to,E.start,E.duration),y.normal&&d.attributes.normal.setXYZ(w,...y.normal)}this.attribute(d,"waterHeightMotion",b,3),this.attribute(d,"waterAlphaMotion",g,4),this.attribute(d,"waterFlow",v,2),this.attribute(d,"waterFall",S,1),(h=(f=(u=d.getAttribute)==null?void 0:u.call(d,"waterFlow"))==null?void 0:f.setUsage)==null||h.call(f,Ca),D0(d,r),d.computeBoundingBox();for(let w=0;w<b.length;w+=3)d.boundingBox.min.y=Math.min(d.boundingBox.min.y,b[w]),d.boundingBox.max.y=Math.max(d.boundingBox.max.y,b[w]);d.boundingSphere=d.boundingBox.getBoundingSphere(new tn)}l.push(m)}c.end(),a&&this.disposeMeshes(a.meshes.filter(p=>!l.includes(p))),this.waterSectors.set(t,{meshes:l,presented:o})}rebuildSnow(t){this.resetIfNeeded(t);const e=this.sectors.snowPlan(t);this.lastSnowRebuilt=0;for(const n of e.dirty){const s=e.groups.get(n),r=e.ashGroups.get(n),o=this.snowSectors.get(n);if(!(s!=null&&s.length)&&!(r!=null&&r.length)){o&&this.disposeMeshes(o),this.snowSectors.delete(n);continue}this.publishSnowSector(n,this.prepareSnowAndAsh(n,e)),this.lastSnowRebuilt++}this.totalSnowRebuilt+=this.lastSnowRebuilt,this.snowMeshes=[...this.snowSectors.values()].flat()}prepareSnowAndAsh(t,e){const n=e.groups.get(t),s=e.ashGroups.get(t);return!(n!=null&&n.length)&&!(s!=null&&s.length)?null:{...n!=null&&n.length?sc(n,e.neighbors):{powder:[],ice:[]},ash:s!=null&&s.length?sc(s,e.ashNeighbors).powder:[]}}publishSnowSector(t,e){const n=this.snowSectors.get(t),s=[];if(e){for(const[r,o]of[[e.powder,this.snowMaterial],[e.ice,this.iceMaterial],[e.ash??[],this.ashMaterial]])if(r.length){const a=this.reusableMesh(n,r,o,0);a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere(),s.push(a)}}n&&this.disposeMeshes(n.filter(r=>!s.includes(r))),s.length?this.snowSectors.set(t,s):this.snowSectors.delete(t)}enqueueWater(t,e,n){const s=this.sectors.waterPlan(t,e),r=[...s.dirty].filter(a=>s.groups.has(a)||this.waterSectors.has(a));this.lastWaterRebuilt=0;const o=this;this.work.enqueue("water",cc(r,n),function*(a){const l=s.groups.get(a);return l!=null&&l.length?yield*o.prepareWaterSector(a,l,s,e,o.waterSectors.get(a)):null},a=>{const l=Zr();for(const[c,u]of a)this.publishWaterSector(c,u,l),u&&(this.lastWaterRebuilt++,this.totalWaterRebuilt++);this.meshes=[...this.waterSectors.values()].flatMap(c=>c.meshes)})}enqueueSnow(t,e){const n=this.sectors.snowPlan(t),s=[...n.dirty].filter(o=>n.groups.has(o)||n.ashGroups.has(o)||this.snowSectors.has(o));this.lastSnowRebuilt=0;const r=this;this.work.enqueue("snow",cc(s,e),function*(o){return r.prepareSnowAndAsh(o,n)},o=>{for(const[a,l]of o)this.publishSnowSector(a,l),l&&(this.lastSnowRebuilt++,this.totalSnowRebuilt++);this.snowMeshes=[...this.snowSectors.values()].flat()})}measure(t,e){var s;const n=(s=this.diagnostics)==null?void 0:s.begin();try{return e()}finally{n&&this.diagnostics.end(t==="water"?"caveWaterMesh":"snowMesh",n)}}update(t,e=null){var l;const n=(l=this.world.hydrology)==null?void 0:l.environment;if(!n)return;if(this.resetIfNeeded(n),this.group.visible=!0,e&&this.queueChunkRevision!==this.world.snowChunkRevision&&(this.cancelWork(),this.queueChunkRevision=this.world.snowChunkRevision),this.elapsed+=t,this.waterElapsed+=t,this.snowElapsed+=t,this.elapsed<.15){e&&this.work.pending&&this.work.pump(4,()=>performance.now(),(c,u)=>this.measure(c,u));return}this.elapsed=0;const s=Zr(),r=this.waterChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtyWater.size||s>=this.sectors.nextExpiry;let o=!1;if(!this.work.has("water")&&(r||this.revision!==n.revision&&(!e||this.waterElapsed>=.3))&&(o=!0,this.waterElapsed=0,this.measure("water",()=>e?this.enqueueWater(n,s,e):this.rebuild(n,s)),this.revision=n.revision,this.waterChunkRevision=this.world.snowChunkRevision),this.flowRevision!==n.flowRevision){this.flowRevision=n.flowRevision;const c=xh((u,f,h)=>{var M;const p=Xe(this.world,u,f);if(p&&Math.abs(p.bottom-h)<.001)return wn(p.column);const x=(M=n.columns.get(`${u},${f}`))==null?void 0:M.cavities.find(m=>Math.abs(m.bottom-h)<.001);return x?wn({...x,volume:n.water.get(`${u},${f},${h}`)||0}):[0,0]});for(const u of this.meshes)u.material===this.waterMaterial&&U0(u.geometry,c)}const a=this.snowChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtySnow.size>0;this.world.type!=="lava"&&!this.work.has("snow")&&v_({position:e,urgent:a,changed:this.snowRevision!==n.snowRevision,elapsed:this.snowElapsed,waterPlanned:o})&&(this.snowElapsed=0,this.snowRevision=n.snowRevision,this.snowChunkRevision=this.world.snowChunkRevision,this.measure("snow",()=>e?this.enqueueSnow(n,e):this.rebuildSnow(n))),e&&this.work.pending&&this.work.pump(4,()=>performance.now(),(c,u)=>this.measure(c,u))}}export{B0 as $,wn as A,Te as B,At as C,Re as D,Jn as E,pe as F,Ti as G,Bo as H,xx as I,_x as J,Qc as K,gx as L,En as M,me as N,Fi as O,Ao as P,mo as Q,Dx as R,mn as S,O_ as T,Ca as U,D0 as V,L0 as W,tn as X,U0 as Y,kt as Z,H_ as _,we as a,as as a$,O as a0,Zl as a1,I0 as a2,vl as a3,Je as a4,e_ as a5,ph as a6,Sx as a7,Kc as a8,ax as a9,wt as aA,Ne as aB,nx as aC,ex as aD,Po as aE,Vx as aF,kx as aG,Wx as aH,nr as aI,Xx as aJ,N0 as aK,cx as aL,Hx as aM,Gx as aN,Wc as aO,fs as aP,Q_ as aQ,q_ as aR,Qe as aS,Z_ as aT,$_ as aU,K_ as aV,W_ as aW,ee as aX,tx as aY,k_ as aZ,Be as a_,hs as aa,ux as ab,zx as ac,Px as ad,xh as ae,ec as af,lx as ag,tc as ah,Jl as ai,l_ as aj,x_ as ak,gh as al,Fx as am,__ as an,Ql as ao,Xe as ap,ah as aq,Tx as ar,ih as as,Bx as at,px as au,cr as av,V0 as aw,Qn as ax,or as ay,hx as az,z_ as b,ix as b$,eo as b0,Gc as b1,In as b2,Co as b3,i0 as b4,Xt as b5,V_ as b6,Hc as b7,Vc as b8,G_ as b9,ox as bA,Ax as bB,J0 as bC,R0 as bD,Vn as bE,fx as bF,A_ as bG,Ug as bH,mu as bI,Rx as bJ,po as bK,h_ as bL,Vo as bM,Nx as bN,Ox as bO,Ux as bP,Zg as bQ,Ph as bR,B_ as bS,zc as bT,sx as bU,Yx as bV,qx as bW,J_ as bX,vx as bY,Ix as bZ,j_ as b_,n0 as ba,Bu as bb,Dc as bc,kc as bd,X_ as be,Jg as bf,Zs as bg,Ve as bh,Ln as bi,ta as bj,iu as bk,pr as bl,Ye as bm,no as bn,js as bo,Pn as bp,Bc as bq,Ee as br,Qs as bs,Js as bt,us as bu,pn as bv,lr as bw,Zc as bx,lh as by,rx as bz,F_ as c,Bi as d,Y_ as e,Ac as f,Kt as g,dx as h,Cx as i,Oo as j,Mx as k,co as l,ko as m,Kn as n,wx as o,bx as p,yx as q,No as r,mx as s,Ex as t,Ce as u,ps as v,$l as w,Lx as x,Zr as y,C0 as z};
//# sourceMappingURL=environmentVisuals-2b93815c.js.map
