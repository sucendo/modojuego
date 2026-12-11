var Dh=Object.defineProperty;var Uh=(i,t,e)=>t in i?Dh(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Gi=(i,t,e)=>(Uh(i,typeof t!="symbol"?t+"":t,e),e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ya="156",Qn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nh=0,Za=1,Oh=2,dc=1,Fh=2,fn=3,Pn=0,Pe=1,Re=2,An=0,Ri=1,Ka=2,$a=3,Ja=4,zh=5,Si=100,Bh=101,kh=102,Qa=103,to=104,Vh=200,Hh=201,Gh=202,Wh=203,pc=204,mc=205,Xh=206,qh=207,Yh=208,jh=209,Zh=210,Kh=0,$h=1,Jh=2,Qr=3,Qh=4,tu=5,eu=6,nu=7,Sa=0,iu=1,su=2,Rn=0,ru=1,au=2,ou=3,lu=4,cu=5,gc=300,Pi=301,Li=302,ta=303,ea=304,rr=306,na=1e3,Ye=1001,ia=1002,he=1003,eo=1004,mr=1005,ke=1006,hu=1007,os=1008,Cn=1009,uu=1010,fu=1011,ba=1012,_c=1013,Tn=1014,dn=1015,ls=1016,xc=1017,vc=1018,Xn=1020,du=1021,Ve=1023,pu=1024,mu=1025,qn=1026,Ii=1027,gu=1028,Mc=1029,_u=1030,yc=1031,Sc=1033,gr=33776,_r=33777,xr=33778,vr=33779,no=35840,io=35841,so=35842,ro=35843,xu=36196,ao=37492,oo=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,_o=37816,xo=37817,vo=37818,Mo=37819,yo=37820,So=37821,Mr=36492,bo=36494,Eo=36495,vu=36283,wo=36284,To=36285,Ao=36286,js=2300,Zs=2301,yr=2302,Ro=2400,Co=2401,Po=2402,Mu=2500,J_=0,Q_=1,tx=2,bc=3e3,Yn=3001,yu=3200,Su=3201,Ea=0,bu=1,jn="",$t="srgb",tn="srgb-linear",ar="display-p3",Sr=7680,Eu=519,wu=512,Tu=513,Au=514,Ru=515,Cu=516,Pu=517,Lu=518,Iu=519,sa=35044,Lo=35048,Io="300 es",ra=1035,pn=2e3,Ks=2001;class Jn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const _e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Do=1234567;const is=Math.PI/180,Di=180/Math.PI;function je(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function wa(i,t){return(i%t+t)%t}function Du(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Uu(i,t,e){return i!==t?(e-i)/(t-i):0}function ss(i,t,e){return(1-e)*i+e*t}function Nu(i,t,e,n){return ss(i,t,1-Math.exp(-e*n))}function Ou(i,t=1){return t-Math.abs(wa(i,t*2)-t)}function Fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ku(i,t){return i+Math.random()*(t-i)}function Vu(i){return i*(.5-Math.random())}function Hu(i){i!==void 0&&(Do=i);let t=Do+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gu(i){return i*is}function Wu(i){return i*Di}function aa(i){return(i&i-1)===0&&i!==0}function Ec(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $s(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),m=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qu={DEG2RAD:is,RAD2DEG:Di,generateUUID:je,clamp:ge,euclideanModulo:wa,mapLinear:Du,inverseLerp:Uu,lerp:ss,damp:Nu,pingpong:Ou,smoothstep:Fu,smootherstep:zu,randInt:Bu,randFloat:ku,randFloatSpread:Vu,seededRandom:Hu,degToRad:Gu,radToDeg:Wu,isPowerOfTwo:aa,ceilPowerOfTwo:Ec,floorPowerOfTwo:$s,setQuaternionFromProperEuler:Xu,normalize:Wt,denormalize:Je};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,s,r,a,o,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],v=s[0],p=s[3],d=s[6],b=s[1],g=s[4],M=s[7],S=s[2],w=s[5],y=s[8];return r[0]=a*v+o*b+l*S,r[3]=a*p+o*g+l*w,r[6]=a*d+o*M+l*y,r[1]=c*v+h*b+f*S,r[4]=c*p+h*g+f*w,r[7]=c*d+h*M+f*y,r[2]=u*v+m*b+x*S,r[5]=u*p+m*g+x*w,r[8]=u*d+m*M+x*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new Nt;function wc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){const i=cs("canvas");return i.style.display="block",i}const Uo={};function rs(i){i in Uo||(Uo[i]=!0,console.warn(i))}function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ju=new Nt().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),Zu=new Nt().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]);function Ku(i){return i.convertSRGBToLinear().applyMatrix3(Zu)}function $u(i){return i.applyMatrix3(ju).convertLinearToSRGB()}const Ju={[tn]:i=>i,[$t]:i=>i.convertSRGBToLinear(),[ar]:Ku},Qu={[tn]:i=>i,[$t]:i=>i.convertLinearToSRGB(),[ar]:$u},He={enabled:!0,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return tn},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ju[t],s=Qu[e];if(n===void 0||s===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)}};let ei;class Tc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ei===void 0&&(ei=cs("canvas")),ei.width=t.width,ei.height=t.height;const n=ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tf=0;class Ac{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=je(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wr(s[a].image)):r.push(wr(s[a]))}else r=wr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ef=0;class Te extends Jn{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=Ye,s=Ye,r=ke,a=os,o=Ve,l=Cn,c=Te.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=je(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Yn?$t:jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$t?Yn:bc}set encoding(t){rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Yn?$t:jn}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=gc;Te.DEFAULT_ANISOTROPY=1;class qt{constructor(t=0,e=0,n=0,s=1){qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const g=(c+1)/2,M=(m+1)/2,S=(d+1)/2,w=(h+u)/4,y=(f+v)/4,A=(x+p)/4;return g>M&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=w/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nf extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Yn?$t:jn),this.texture=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ke,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ac(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends nf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rc extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sf extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(f!==v||l!==u||c!==m||h!==x){let p=1-o;const d=l*u+c*m+h*x+f*v,b=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){const S=Math.sqrt(g),w=Math.atan2(S,d*b);p=Math.sin(p*w)/S,o=Math.sin(o*w)/S}const M=o*b;if(l=l*p+u*M,c=c*p+m*M,h=h*p+x*M,f=f*p+v*M,p===1-o){const S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-o*m,t[e+2]=c*x+h*m+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(No.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(No.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=l*e+a*s-o*n,h=l*n+o*e-r*s,f=l*s+r*n-a*e,u=-r*e-a*n-o*s;return this.x=c*l+u*-r+h*-o-f*-a,this.y=h*l+u*-a+f*-r-c*-o,this.z=f*l+u*-o+c*-a-h*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tr.copy(this).projectOnVector(t),this.sub(Tr)}reflect(t){return this.sub(Tr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tr=new O,No=new Ln;class gn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){if(t.updateWorldMatrix(!1,!1),t.boundingBox!==void 0)t.boundingBox===null&&t.computeBoundingBox(),ni.copy(t.boundingBox),ni.applyMatrix4(t.matrixWorld),this.union(ni);else{const s=t.geometry;if(s!==void 0)if(e&&s.attributes!==void 0&&s.attributes.position!==void 0){const r=s.attributes.position;for(let a=0,o=r.count;a<o;a++)an.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(an)}else s.boundingBox===null&&s.computeBoundingBox(),ni.copy(s.boundingBox),ni.applyMatrix4(t.matrixWorld),this.union(ni)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),_s.subVectors(this.max,Wi),ii.subVectors(t.a,Wi),si.subVectors(t.b,Wi),ri.subVectors(t.c,Wi),xn.subVectors(si,ii),vn.subVectors(ri,si),On.subVectors(ii,ri);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-On.z,On.y,xn.z,0,-xn.x,vn.z,0,-vn.x,On.z,0,-On.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-On.y,On.x,0];return!Ar(e,ii,si,ri,_s)||(e=[1,0,0,0,1,0,0,0,1],!Ar(e,ii,si,ri,_s))?!1:(xs.crossVectors(xn,vn),e=[xs.x,xs.y,xs.z],Ar(e,ii,si,ri,_s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const rn=[new O,new O,new O,new O,new O,new O,new O,new O],an=new O,ni=new gn,ii=new O,si=new O,ri=new O,xn=new O,vn=new O,On=new O,Wi=new O,_s=new O,xs=new O,Fn=new O;function Ar(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fn.fromArray(i,r);const o=s.x*Math.abs(Fn.x)+s.y*Math.abs(Fn.y)+s.z*Math.abs(Fn.z),l=t.dot(Fn),c=e.dot(Fn),h=n.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const rf=new gn,Xi=new O,Rr=new O;class en{constructor(t=new O,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Rr)),this.expandByPoint(Xi.copy(t.center).sub(Rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const on=new O,Cr=new O,vs=new O,Mn=new O,Pr=new O,Ms=new O,Lr=new O;class Fi{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cr.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(Cr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(vs),o=Mn.dot(this.direction),l=-Mn.dot(vs),c=Mn.lengthSq(),h=Math.abs(1-a*a);let f,u,m,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){const v=1/h;f*=v,u*=v,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cr).addScaledVector(vs,u),m}intersectSphere(t,e){on.subVectors(t.center,this.origin);const n=on.dot(this.direction),s=on.dot(on)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,s,r){Pr.subVectors(e,t),Ms.subVectors(n,t),Lr.crossVectors(Pr,Ms);let a=this.direction.dot(Lr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,t);const l=o*this.direction.dot(Ms.crossVectors(Mn,Ms));if(l<0)return null;const c=o*this.direction.dot(Pr.cross(Mn));if(c<0||l+c>a)return null;const h=-o*Mn.dot(Lr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,x,v,p){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,v,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,v,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ai.setFromMatrixColumn(t,0).length(),r=1/ai.setFromMatrixColumn(t,1).length(),a=1/ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,m=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,m=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,m=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,m=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){const s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),yn.crossVectors(n,De),yn.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),yn.crossVectors(n,De)),yn.normalize(),ys.crossVectors(De,yn),s[0]=yn.x,s[4]=ys.x,s[8]=De.x,s[1]=yn.y,s[5]=ys.y,s[9]=De.y,s[2]=yn.z,s[6]=ys.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],v=n[6],p=n[10],d=n[14],b=n[3],g=n[7],M=n[11],S=n[15],w=s[0],y=s[4],A=s[8],_=s[12],E=s[1],L=s[5],U=s[9],P=s[13],I=s[2],F=s[6],X=s[10],W=s[14],j=s[3],K=s[7],Z=s[11],z=s[15];return r[0]=a*w+o*E+l*I+c*j,r[4]=a*y+o*L+l*F+c*K,r[8]=a*A+o*U+l*X+c*Z,r[12]=a*_+o*P+l*W+c*z,r[1]=h*w+f*E+u*I+m*j,r[5]=h*y+f*L+u*F+m*K,r[9]=h*A+f*U+u*X+m*Z,r[13]=h*_+f*P+u*W+m*z,r[2]=x*w+v*E+p*I+d*j,r[6]=x*y+v*L+p*F+d*K,r[10]=x*A+v*U+p*X+d*Z,r[14]=x*_+v*P+p*W+d*z,r[3]=b*w+g*E+M*I+S*j,r[7]=b*y+g*L+M*F+S*K,r[11]=b*A+g*U+M*X+S*Z,r[15]=b*_+g*P+M*W+S*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],v=t[7],p=t[11],d=t[15];return x*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*m-n*l*m)+v*(+e*l*m-e*c*u+r*a*u-s*a*m+s*c*h-r*l*h)+p*(+e*c*f-e*o*m-r*a*f+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],v=t[13],p=t[14],d=t[15],b=f*p*c-v*u*c+v*l*m-o*p*m-f*l*d+o*u*d,g=x*u*c-h*p*c-x*l*m+a*p*m+h*l*d-a*u*d,M=h*v*c-x*f*c+x*o*m-a*v*m-h*o*d+a*f*d,S=x*f*l-h*v*l-x*o*u+a*v*u+h*o*p-a*f*p,w=e*b+n*g+s*M+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/w;return t[0]=b*y,t[1]=(v*u*r-f*p*r-v*s*m+n*p*m+f*s*d-n*u*d)*y,t[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*d+n*l*d)*y,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*m-n*l*m)*y,t[4]=g*y,t[5]=(h*p*r-x*u*r+x*s*m-e*p*m-h*s*d+e*u*d)*y,t[6]=(x*l*r-a*p*r-x*s*c+e*p*c+a*s*d-e*l*d)*y,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*m+e*l*m)*y,t[8]=M*y,t[9]=(x*f*r-h*v*r-x*n*m+e*v*m+h*n*d-e*f*d)*y,t[10]=(a*v*r-x*o*r+x*n*c-e*v*c-a*n*d+e*o*d)*y,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*m-e*o*m)*y,t[12]=S*y,t[13]=(h*v*s-x*f*s+x*n*u-e*v*u-h*n*p+e*f*p)*y,t[14]=(x*o*s-a*v*s-x*n*l+e*v*l+a*n*p-e*o*p)*y,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,x=r*f,v=a*h,p=a*f,d=o*f,b=l*c,g=l*h,M=l*f,S=n.x,w=n.y,y=n.z;return s[0]=(1-(v+d))*S,s[1]=(m+M)*S,s[2]=(x-g)*S,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(u+d))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(x+g)*y,s[9]=(p-b)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ai.set(s[0],s[1],s[2]).length();const a=ai.set(s[4],s[5],s[6]).length(),o=ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ge.copy(this);const c=1/r,h=1/a,f=1/o;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=f,Ge.elements[9]*=f,Ge.elements[10]*=f,e.setFromRotationMatrix(Ge),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=pn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let m,x;if(o===pn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,m=(n+s)*h;let x,v;if(o===pn)x=(a+r)*f,v=-2*f;else if(o===Ks)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ai=new O,Ge=new kt,af=new O(0,0,0),of=new O(1,1,1),yn=new O,ys=new O,De=new O,Oo=new kt,Fo=new Ln;class or{constructor(t=0,e=0,n=0,s=or.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fo.setFromEuler(this),this.setFromQuaternion(Fo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}or.DEFAULT_ORDER="XYZ";class Ta{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lf=0;const zo=new O,oi=new Ln,ln=new kt,Ss=new O,qi=new O,cf=new O,hf=new Ln,Bo=new O(1,0,0),ko=new O(0,1,0),Vo=new O(0,0,1),uf={type:"added"},ff={type:"removed"};class ee extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=je(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ee.DEFAULT_UP.clone();const t=new O,e=new or,n=new Ln,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Nt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(Bo,t)}rotateY(t){return this.rotateOnAxis(ko,t)}rotateZ(t){return this.rotateOnAxis(Vo,t)}translateOnAxis(t,e){return zo.copy(t).applyQuaternion(this.quaternion),this.position.add(zo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bo,t)}translateY(t){return this.translateOnAxis(ko,t)}translateZ(t){return this.translateOnAxis(Vo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ss.copy(t):Ss.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(qi,Ss,this.up):ln.lookAt(Ss,qi,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),oi.setFromRotationMatrix(ln),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(uf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let s=0,r=this.children.length;s<r;s++){const a=this.children[s].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ee.DEFAULT_UP=new O(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const We=new O,cn=new O,Ir=new O,hn=new O,li=new O,ci=new O,Ho=new O,Dr=new O,Ur=new O,Nr=new O;let bs=!1;class qe{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),We.subVectors(t,e),s.cross(We);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){We.subVectors(s,e),cn.subVectors(n,e),Ir.subVectors(t,e);const a=We.dot(We),o=We.dot(cn),l=We.dot(Ir),c=cn.dot(cn),h=cn.dot(Ir),f=a*c-o*o;if(f===0)return r.set(-2,-1,-1);const u=1/f,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hn),hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getUV(t,e,n,s,r,a,o,l){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hn),l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(a,hn.y),l.addScaledVector(o,hn.z),l}static isFrontFacing(t,e,n,s){return We.subVectors(n,e),cn.subVectors(t,e),We.cross(cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),We.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qe.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return bs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),bs=!0),qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;li.subVectors(s,n),ci.subVectors(r,n),Dr.subVectors(t,n);const l=li.dot(Dr),c=ci.dot(Dr);if(l<=0&&c<=0)return e.copy(n);Ur.subVectors(t,s);const h=li.dot(Ur),f=ci.dot(Ur);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(li,a);Nr.subVectors(t,r);const m=li.dot(Nr),x=ci.dot(Nr);if(x>=0&&m<=x)return e.copy(r);const v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ci,o);const p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Ho.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Ho,o);const d=1/(p+v+u);return a=v*d,o=u*d,e.copy(n).addScaledVector(li,a).addScaledVector(ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let df=0;class Dn extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=je(),this.name="",this.type="Material",this.blending=Ri,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=this.alphaHash),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xe={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Or(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=n,He.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=He.workingColorSpace){if(t=wa(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Or(a,r,t+1/3),this.g=Or(a,r,t),this.b=Or(a,r,t-1/3)}return He.toWorkingColorSpace(this,s),this}setStyle(t,e=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$t){const n=Cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$t){return He.fromWorkingColorSpace(xe.copy(this),t),Math.round(ge(xe.r*255,0,255))*65536+Math.round(ge(xe.g*255,0,255))*256+Math.round(ge(xe.b*255,0,255))}getHexString(t=$t){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.fromWorkingColorSpace(xe.copy(this),e);const n=xe.r,s=xe.g,r=xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=He.workingColorSpace){return He.fromWorkingColorSpace(xe.copy(this),e),t.r=xe.r,t.g=xe.g,t.b=xe.b,t}getStyle(t=$t){He.fromWorkingColorSpace(xe.copy(this),t);const e=xe.r,n=xe.g,s=xe.b;return t!==$t?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xe),Xe.h+=t,Xe.s+=e,Xe.l+=n,this.setHSL(Xe.h,Xe.s,Xe.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xe),t.getHSL(Es);const n=ss(Xe.h,Es.h,e),s=ss(Xe.s,Es.s,e),r=ss(Xe.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xe=new At;At.NAMES=Cc;class Pc extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ae=new O,ws=new wt;class Me{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sa,this.updateRange={offset:0,count:-1},this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix3(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ae.fromBufferAttribute(this,e),ae.applyMatrix4(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ae.fromBufferAttribute(this,e),ae.applyNormalMatrix(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ae.fromBufferAttribute(this,e),ae.transformDirection(t),this.setXYZ(e,ae.x,ae.y,ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Je(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Je(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Je(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Je(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sa&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}}class Lc extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ic extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pf=0;const Fe=new kt,Fr=new ee,hi=new O,Ue=new gn,Yi=new gn,pe=new O;class ye extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=je(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wc(t)?Ic:Lc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fe.makeRotationFromQuaternion(t),this.applyMatrix4(Fe),this}rotateX(t){return Fe.makeRotationX(t),this.applyMatrix4(Fe),this}rotateY(t){return Fe.makeRotationY(t),this.applyMatrix4(Fe),this}rotateZ(t){return Fe.makeRotationZ(t),this.applyMatrix4(Fe),this}translate(t,e,n){return Fe.makeTranslation(t,e,n),this.applyMatrix4(Fe),this}scale(t,e,n){return Fe.makeScale(t,e,n),this.applyMatrix4(Fe),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new me(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ue.min,Yi.min),Ue.expandByPoint(pe),pe.addVectors(Ue.max,Yi.max),Ue.expandByPoint(pe)):(Ue.expandByPoint(Yi.min),Ue.expandByPoint(Yi.max))}Ue.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pe.fromBufferAttribute(o,c),l&&(hi.fromBufferAttribute(t,c),pe.add(hi)),s=Math.max(s,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new O,h[E]=new O;const f=new O,u=new O,m=new O,x=new wt,v=new wt,p=new wt,d=new O,b=new O;function g(E,L,U){f.fromArray(s,E*3),u.fromArray(s,L*3),m.fromArray(s,U*3),x.fromArray(a,E*2),v.fromArray(a,L*2),p.fromArray(a,U*2),u.sub(f),m.sub(f),v.sub(x),p.sub(x);const P=1/(v.x*p.y-p.x*v.y);isFinite(P)&&(d.copy(u).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(P),b.copy(m).multiplyScalar(v.x).addScaledVector(u,-p.x).multiplyScalar(P),c[E].add(d),c[L].add(d),c[U].add(d),h[E].add(b),h[L].add(b),h[U].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,L=M.length;E<L;++E){const U=M[E],P=U.start,I=U.count;for(let F=P,X=P+I;F<X;F+=3)g(n[F+0],n[F+1],n[F+2])}const S=new O,w=new O,y=new O,A=new O;function _(E){y.fromArray(r,E*3),A.copy(y);const L=c[E];S.copy(L),S.sub(y.multiplyScalar(y.dot(L))).normalize(),w.crossVectors(A,L);const P=w.dot(h[E])<0?-1:1;l[E*4]=S.x,l[E*4+1]=S.y,l[E*4+2]=S.z,l[E*4+3]=P}for(let E=0,L=M.length;E<L;++E){const U=M[E],P=U.start,I=U.count;for(let F=P,X=P+I;F<X;F+=3)_(n[F+0]),_(n[F+1]),_(n[F+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){const x=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let m=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new Me(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Go=new kt,zn=new Fi,Ts=new en,Wo=new O,ui=new O,fi=new O,di=new O,zr=new O,As=new O,Rs=new wt,Cs=new wt,Ps=new wt,Xo=new O,qo=new O,Yo=new O,Ls=new O,Is=new O;class Ce extends ee{constructor(t=new ye,e=new Pc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){As.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(zr.fromBufferAttribute(f,t),a?As.addScaledVector(zr,h):As.addScaledVector(zr.sub(e),h))}e.add(As)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(Ts.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Ts,Wo)===null||zn.origin.distanceToSquared(Wo)>(t.far-t.near)**2))&&(Go.copy(r).invert(),zn.copy(t.ray).applyMatrix4(Go),!(n.boundingBox!==null&&zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],d=a[p.materialIndex],b=Math.max(p.start,m.start),g=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=b,S=g;M<S;M+=3){const w=o.getX(M),y=o.getX(M+1),A=o.getX(M+2);s=Ds(this,d,t,n,c,h,f,w,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){const b=o.getX(p),g=o.getX(p+1),M=o.getX(p+2);s=Ds(this,a,t,n,c,h,f,b,g,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){const p=u[x],d=a[p.materialIndex],b=Math.max(p.start,m.start),g=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=b,S=g;M<S;M+=3){const w=M,y=M+1,A=M+2;s=Ds(this,d,t,n,c,h,f,w,y,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){const b=p,g=p+1,M=p+2;s=Ds(this,a,t,n,c,h,f,b,g,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function mf(i,t,e,n,s,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Pn,o),l===null)return null;Is.copy(o),Is.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:i}}function Ds(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ui),i.getVertexPosition(l,fi),i.getVertexPosition(c,di);const h=mf(i,t,e,n,ui,fi,di,Ls);if(h){s&&(Rs.fromBufferAttribute(s,o),Cs.fromBufferAttribute(s,l),Ps.fromBufferAttribute(s,c),h.uv=qe.getInterpolation(Ls,ui,fi,di,Rs,Cs,Ps,new wt)),r&&(Rs.fromBufferAttribute(r,o),Cs.fromBufferAttribute(r,l),Ps.fromBufferAttribute(r,c),h.uv1=qe.getInterpolation(Ls,ui,fi,di,Rs,Cs,Ps,new wt),h.uv2=h.uv1),a&&(Xo.fromBufferAttribute(a,o),qo.fromBufferAttribute(a,l),Yo.fromBufferAttribute(a,c),h.normal=qe.getInterpolation(Ls,ui,fi,di,Xo,qo,Yo,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new O,materialIndex:0};qe.getNormal(ui,fi,di,f.normal),h.face=f}return h}class zi extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function x(v,p,d,b,g,M,S,w,y,A,_){const E=M/y,L=S/A,U=M/2,P=S/2,I=w/2,F=y+1,X=A+1;let W=0,j=0;const K=new O;for(let Z=0;Z<X;Z++){const z=Z*L-P;for(let G=0;G<F;G++){const et=G*E-U;K[v]=et*b,K[p]=z*g,K[d]=I,c.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[d]=w>0?1:-1,h.push(K.x,K.y,K.z),f.push(G/y),f.push(1-Z/A),W+=1}}for(let Z=0;Z<A;Z++)for(let z=0;z<y;z++){const G=u+z+F*Z,et=u+z+F*(Z+1),ht=u+(z+1)+F*(Z+1),lt=u+(z+1)+F*Z;l.push(G,et,lt),l.push(et,ht,lt),j+=6}o.addGroup(m,j,_),m+=j,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ui(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function we(i){const t={};for(let e=0;e<i.length;e++){const n=Ui(i[e]);for(const s in n)t[s]=n[s]}return t}function gf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dc(i){return i.getRenderTarget()===null?i.outputColorSpace:tn}const _f={clone:Ui,merge:we};var xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Aa extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ne extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Di*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class Mf extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null;const s=new Ne(pi,mi,t,e);s.layers=this.layers,this.add(s);const r=new Ne(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new Ne(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new Ne(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new Ne(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new Ne(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),f=t.xr.enabled;t.xr.enabled=!1;const u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,s),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=u,t.setRenderTarget(n,5),t.render(e,c),t.setRenderTarget(h),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Uc extends Te{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Yn?$t:jn),this.texture=new Uc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:An});r.uniforms.tEquirect.value=e;const a=new Ce(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=ke),new Mf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Br=new O,Sf=new O,bf=new Nt;class bn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Br.subVectors(n,e).cross(Sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Br),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bf.getNormalMatrix(t),s=this.coplanarPoint(Br).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new en,Us=new O;class Ra{constructor(t=new bn,e=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],m=s[8],x=s[9],v=s[10],p=s[11],d=s[12],b=s[13],g=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,p-m,M-d).normalize(),n[1].setComponents(l+r,u+c,p+m,M+d).normalize(),n[2].setComponents(l+a,u+h,p+x,M+b).normalize(),n[3].setComponents(l-a,u-h,p-x,M-b).normalize(),n[4].setComponents(l-o,u-f,p-v,M-g).normalize(),e===pn)n[5].setComponents(l+o,u+f,p+v,M+g).normalize();else if(e===Ks)n[5].setComponents(o,f,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Us.x=s.normal.x>0?t.max.x:t.min.x,Us.y=s.normal.y>0?t.max.y:t.min.y,Us.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Us)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ef(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const f=c.array,u=c.usage,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,u),c.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function r(c,h,f){const u=h.array,m=h.updateRange;i.bindBuffer(f,c),m.count===-1?i.bufferSubData(f,0,u):(e?i.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):i.bufferSubData(f,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=n.get(c);f===void 0?n.set(c,s(c,h)):f.version<c.version&&(r(f.buffer,c,h),f.version=c.version)}return{get:a,remove:o,update:l}}class Ca extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],x=[],v=[],p=[];for(let d=0;d<h;d++){const b=d*u-a;for(let g=0;g<c;g++){const M=g*f-r;x.push(M,-b,0),v.push(0,0,1),p.push(g/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){const g=b+c*d,M=b+c*(d+1),S=b+1+c*(d+1),w=b+1+c*d;m.push(g,M,w),m.push(M,S,w)}this.setIndex(m),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.width,t.height,t.widthSegments,t.heightSegments)}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hd=`#ifdef USE_GRADIENTMAP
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
}`,ud=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Td=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dd=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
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
#endif`,zd=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$d=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Bp=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Kp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,Qp=`uniform vec3 color;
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
}`,tm=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:wf,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Pf,aomap_fragment:Lf,aomap_pars_fragment:If,begin_vertex:Df,beginnormal_vertex:Uf,bsdfs:Nf,iridescence_fragment:Of,bumpmap_pars_fragment:Ff,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Vf,color_fragment:Hf,color_pars_fragment:Gf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Kf,emissivemap_fragment:$f,emissivemap_pars_fragment:Jf,colorspace_fragment:Qf,colorspace_pars_fragment:td,envmap_fragment:ed,envmap_common_pars_fragment:nd,envmap_pars_fragment:id,envmap_pars_vertex:sd,envmap_physical_pars_fragment:gd,envmap_vertex:rd,fog_vertex:ad,fog_pars_vertex:od,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:hd,lightmap_fragment:ud,lightmap_pars_fragment:fd,lights_lambert_fragment:dd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:_d,lights_toon_pars_fragment:xd,lights_phong_fragment:vd,lights_phong_pars_fragment:Md,lights_physical_fragment:yd,lights_physical_pars_fragment:Sd,lights_fragment_begin:bd,lights_fragment_maps:Ed,lights_fragment_end:wd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Id,map_particle_pars_fragment:Dd,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Nd,morphcolor_vertex:Od,morphnormal_vertex:Fd,morphtarget_pars_vertex:zd,morphtarget_vertex:Bd,normal_fragment_begin:kd,normal_fragment_maps:Vd,normal_pars_fragment:Hd,normal_pars_vertex:Gd,normal_vertex:Wd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:Zd,opaque_fragment:Kd,packing:$d,premultiplied_alpha_fragment:Jd,project_vertex:Qd,dithering_fragment:tp,dithering_pars_fragment:ep,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:fp,specularmap_pars_fragment:dp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:vp,uv_vertex:Mp,worldpos_vertex:yp,background_vert:Sp,background_frag:bp,backgroundCube_vert:Ep,backgroundCube_frag:wp,cube_vert:Tp,cube_frag:Ap,depth_vert:Rp,depth_frag:Cp,distanceRGBA_vert:Pp,distanceRGBA_frag:Lp,equirect_vert:Ip,equirect_frag:Dp,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Op,meshbasic_frag:Fp,meshlambert_vert:zp,meshlambert_frag:Bp,meshmatcap_vert:kp,meshmatcap_frag:Vp,meshnormal_vert:Hp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:jp,meshtoon_frag:Zp,points_vert:Kp,points_frag:$p,shadow_vert:Jp,shadow_frag:Qp,sprite_vert:tm,sprite_frag:em},ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},$e={basic:{uniforms:we([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:we([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:we([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:we([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:we([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new At(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:we([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:we([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:we([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:we([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:we([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:we([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:we([ct.common,ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:we([ct.lights,ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};$e.physical={uniforms:we([$e.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Ns={r:0,b:0,g:0};function nm(i,t,e,n,s,r,a){const o=new At(0);let l=r===!0?0:1,c,h,f=null,u=0,m=null;function x(p,d){let b=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?e:t).get(g)),g===null?v(o,l):g&&g.isColor&&(v(g,1),b=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===rr)?(h===void 0&&(h=new Ce(new zi(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ui($e.backgroundCube.uniforms),vertexShader:$e.backgroundCube.vertexShader,fragmentShader:$e.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=g.colorSpace!==$t,(f!==g||u!==g.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=g,u=g.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ce(new Ca(2,2),new $n({name:"BackgroundMaterial",uniforms:Ui($e.background.uniforms),vertexShader:$e.background.vertexShader,fragmentShader:$e.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=g.colorSpace!==$t,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||u!==g.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,u=g.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,d){p.getRGB(Ns,Dc(i)),n.buffers.color.setClear(Ns.r,Ns.g,Ns.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),l=d,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:x}}function im(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null);let c=l,h=!1;function f(I,F,X,W,j){let K=!1;if(a){const Z=v(W,X,F);c!==Z&&(c=Z,m(c.object)),K=d(I,W,X,j),K&&b(I,W,X,j)}else{const Z=F.wireframe===!0;(c.geometry!==W.id||c.program!==X.id||c.wireframe!==Z)&&(c.geometry=W.id,c.program=X.id,c.wireframe=Z,K=!0)}j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,A(I,F,X,W),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function x(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function v(I,F,X){const W=X.wireframe===!0;let j=o[I.id];j===void 0&&(j={},o[I.id]=j);let K=j[F.id];K===void 0&&(K={},j[F.id]=K);let Z=K[W];return Z===void 0&&(Z=p(u()),K[W]=Z),Z}function p(I){const F=[],X=[],W=[];for(let j=0;j<s;j++)F[j]=0,X[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:W,object:I,attributes:{},index:null}}function d(I,F,X,W){const j=c.attributes,K=F.attributes;let Z=0;const z=X.getAttributes();for(const G in z)if(z[G].location>=0){const ht=j[G];let lt=K[G];if(lt===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),ht===void 0||ht.attribute!==lt||lt&&ht.data!==lt.data)return!0;Z++}return c.attributesNum!==Z||c.index!==W}function b(I,F,X,W){const j={},K=F.attributes;let Z=0;const z=X.getAttributes();for(const G in z)if(z[G].location>=0){let ht=K[G];ht===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));const lt={};lt.attribute=ht,ht&&ht.data&&(lt.data=ht.data),j[G]=lt,Z++}c.attributes=j,c.attributesNum=Z,c.index=W}function g(){const I=c.newAttributes;for(let F=0,X=I.length;F<X;F++)I[F]=0}function M(I){S(I,0)}function S(I,F){const X=c.newAttributes,W=c.enabledAttributes,j=c.attributeDivisors;X[I]=1,W[I]===0&&(i.enableVertexAttribArray(I),W[I]=1),j[I]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),j[I]=F)}function w(){const I=c.newAttributes,F=c.enabledAttributes;for(let X=0,W=F.length;X<W;X++)F[X]!==I[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function y(I,F,X,W,j,K,Z){Z===!0?i.vertexAttribIPointer(I,F,X,j,K):i.vertexAttribPointer(I,F,X,W,j,K)}function A(I,F,X,W){if(n.isWebGL2===!1&&(I.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();const j=W.attributes,K=X.getAttributes(),Z=F.defaultAttributeValues;for(const z in K){const G=K[z];if(G.location>=0){let et=j[z];if(et===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),et!==void 0){const ht=et.normalized,lt=et.itemSize,mt=e.get(et);if(mt===void 0)continue;const xt=mt.buffer,_t=mt.type,Dt=mt.bytesPerElement,Jt=n.isWebGL2===!0&&(_t===i.INT||_t===i.UNSIGNED_INT||et.gpuType===_c);if(et.isInterleavedBufferAttribute){const Pt=et.data,k=Pt.stride,oe=et.offset;if(Pt.isInstancedInterleavedBuffer){for(let vt=0;vt<G.locationSize;vt++)S(G.location+vt,Pt.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let vt=0;vt<G.locationSize;vt++)M(G.location+vt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let vt=0;vt<G.locationSize;vt++)y(G.location+vt,lt/G.locationSize,_t,ht,k*Dt,(oe+lt/G.locationSize*vt)*Dt,Jt)}else{if(et.isInstancedBufferAttribute){for(let Pt=0;Pt<G.locationSize;Pt++)S(G.location+Pt,et.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)M(G.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Pt=0;Pt<G.locationSize;Pt++)y(G.location+Pt,lt/G.locationSize,_t,ht,lt*Dt,lt/G.locationSize*Pt*Dt,Jt)}}else if(Z!==void 0){const ht=Z[z];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}w()}function _(){U();for(const I in o){const F=o[I];for(const X in F){const W=F[X];for(const j in W)x(W[j].object),delete W[j];delete F[X]}delete o[I]}}function E(I){if(o[I.id]===void 0)return;const F=o[I.id];for(const X in F){const W=F[X];for(const j in W)x(W[j].object),delete W[j];delete F[X]}delete o[I.id]}function L(I){for(const F in o){const X=o[F];if(X[I.id]===void 0)continue;const W=X[I.id];for(const j in W)x(W[j].object),delete W[j];delete X[I.id]}}function U(){P(),h=!0,c!==l&&(c=l,m(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:U,resetDefaultState:P,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:M,disableUnusedAttributes:w}}function sm(i,t,e,n){const s=n.isWebGL2;let r;function a(c){r=c}function o(c,h){i.drawArrays(r,c,h),e.update(h,r,1)}function l(c,h,f){if(f===0)return;let u,m;if(s)u=i,m="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[m](r,c,h,f),e.update(h,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function rm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,M=a||t.has("OES_texture_float"),S=g&&M,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:b,vertexTextures:g,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:w}}function am(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new bn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{const b=r?0:n,g=b*4;let M=d.clippingState||null;l.value=M,M=h(x,u,g,m);for(let S=0;S!==g;++S)M[S]=e[S];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,x!==!0||p===null){const d=m+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let g=0,M=m;g!==v;++g,M+=4)a.copy(f[g]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function om(i){let t=new WeakMap;function e(a,o){return o===ta?a.mapping=Pi:o===ea&&(a.mapping=Li),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===ta||o===ea)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new yf(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Oc extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ei=4,jo=[.125,.215,.35,.446,.526,.582],Vn=20,kr=new Oc,Zo=new At;let Vr=null;const kn=(1+Math.sqrt(5))/2,gi=1/kn,Ko=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,kn,gi),new O(0,kn,-gi),new O(gi,0,kn),new O(-gi,0,kn),new O(kn,gi,0),new O(-kn,gi,0)];class $o{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr),t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:ls,format:Ve,colorSpace:tn,depthBuffer:!1},s=Jo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(r)),this._blurMaterial=cm(r,t,e)}return s}_compileMaterial(t){const e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,kr)}_sceneToCubeUV(t,e,n,s){const o=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Zo),h.toneMapping=Rn,h.autoClear=!1;const m=new Pc({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),x=new Ce(new zi,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Zo),v=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const g=this._cubeSize;Os(s,b*g,d>2?g:0,g,g),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qo());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Os(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ko[(s-1)%Ko.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ce(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Vn-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):Vn;p>Vn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Vn}`);const d=[];let b=0;for(let y=0;y<Vn;++y){const A=y/v,_=Math.exp(-A*A/2);d.push(_),y===0?b+=_:y<p&&(b+=2*_)}for(let y=0;y<d.length;y++)d[y]=d[y]/b;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:g}=this;u.dTheta.value=x,u.mipInt.value=g-n;const M=this._sizeLods[s],S=3*M*(s>g-Ei?s-g+Ei:0),w=4*(this._cubeSize-M);Os(e,S,w,3*M,2*M),l.setRenderTarget(e),l.render(f,kr)}}function lm(i){const t=[],e=[],n=[];let s=i;const r=i-Ei+1+jo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ei?l=jo[a-i+Ei-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,v=3,p=2,d=1,b=new Float32Array(v*x*m),g=new Float32Array(p*x*m),M=new Float32Array(d*x*m);for(let w=0;w<m;w++){const y=w%3*2/3-1,A=w>2?0:-1,_=[y,A,0,y+2/3,A,0,y+2/3,A+1,0,y,A,0,y+2/3,A+1,0,y,A+1,0];b.set(_,v*x*w),g.set(u,p*x*w);const E=[w,w,w,w,w,w];M.set(E,d*x*w)}const S=new ye;S.setAttribute("position",new Me(b,v)),S.setAttribute("uv",new Me(g,p)),S.setAttribute("faceIndex",new Me(M,d)),t.push(S),s>Ei&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jo(i,t,e){const n=new Kn(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cm(i,t,e){const n=new Float32Array(Vn),s=new O(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Vn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Qo(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function tl(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function hm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ta||l===ea,h=l===Pi||l===Li;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new $o(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(c&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new $o(i));const u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function um(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const v=u.morphAttributes[x];for(let p=0,d=v.length;p<d;p++)t.remove(v[p])}u.removeEventListener("dispose",a),delete s[u.id];const m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const x in m){const v=m[x];for(let p=0,d=v.length;p<d;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(f){const u=[],m=f.index,x=f.attributes.position;let v=0;if(m!==null){const b=m.array;v=m.version;for(let g=0,M=b.length;g<M;g+=3){const S=b[g+0],w=b[g+1],y=b[g+2];u.push(S,w,w,y,y,S)}}else if(x!==void 0){const b=x.array;v=x.version;for(let g=0,M=b.length/3-1;g<M;g+=3){const S=g+0,w=g+1,y=g+2;u.push(S,w,w,y,y,S)}}else return;const p=new(wc(u)?Ic:Lc)(u,1);p.version=v;const d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){const u=r.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function dm(i,t,e,n){const s=n.isWebGL2;let r;function a(u){r=u}let o,l;function c(u){o=u.type,l=u.bytesPerElement}function h(u,m){i.drawElements(r,m,o,u*l),e.update(m,r,1)}function f(u,m,x){if(x===0)return;let v,p;if(s)v=i,p="drawElementsInstanced";else if(v=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[p](r,m,o,u*l,x),e.update(m,r,x)}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=f}function pm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t){return i[0]-t[0]}function gm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function _m(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new qt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,f){const u=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0;let v=r.get(h);if(v===void 0||v.count!==x){let I=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",I)};v!==void 0&&v.texture.dispose();const b=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],y=h.morphAttributes.color||[];let A=0;b===!0&&(A=1),g===!0&&(A=2),M===!0&&(A=3);let _=h.attributes.position.count*A,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const L=new Float32Array(_*E*4*x),U=new Rc(L,_,E,x);U.type=dn,U.needsUpdate=!0;const P=A*4;for(let F=0;F<x;F++){const X=S[F],W=w[F],j=y[F],K=_*E*4*F;for(let Z=0;Z<X.count;Z++){const z=Z*P;b===!0&&(a.fromBufferAttribute(X,Z),L[K+z+0]=a.x,L[K+z+1]=a.y,L[K+z+2]=a.z,L[K+z+3]=0),g===!0&&(a.fromBufferAttribute(W,Z),L[K+z+4]=a.x,L[K+z+5]=a.y,L[K+z+6]=a.z,L[K+z+7]=0),M===!0&&(a.fromBufferAttribute(j,Z),L[K+z+8]=a.x,L[K+z+9]=a.y,L[K+z+10]=a.z,L[K+z+11]=j.itemSize===4?a.w:1)}}v={count:x,texture:U,size:new wt(_,E)},r.set(h,v),h.addEventListener("dispose",I)}let p=0;for(let b=0;b<u.length;b++)p+=u[b];const d=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=u===void 0?0:u.length;let x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let g=0;g<m;g++)x[g]=[g,0];n[h.id]=x}for(let g=0;g<m;g++){const M=x[g];M[0]=g,M[1]=u[g]}x.sort(gm);for(let g=0;g<8;g++)g<m&&x[g][1]?(o[g][0]=x[g][0],o[g][1]=x[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(mm);const v=h.morphAttributes.position,p=h.morphAttributes.normal;let d=0;for(let g=0;g<8;g++){const M=o[g],S=M[0],w=M[1];S!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+g)!==v[S]&&h.setAttribute("morphTarget"+g,v[S]),p&&h.getAttribute("morphNormal"+g)!==p[S]&&h.setAttribute("morphNormal"+g,p[S]),s[g]=w,d+=w):(v&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),p&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}const b=h.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",b),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function xm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Fc=new Te,zc=new Rc,Bc=new sf,kc=new Uc,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=el[s];if(r===void 0&&(r=new Float32Array(s),el[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lr(i,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2fv(this.addr,t),fe(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;i.uniform3fv(this.addr,t),fe(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4fv(this.addr,t),fe(e,t)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,n))return;rl.set(n),i.uniformMatrix2fv(this.addr,!1,rl),fe(e,n)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,n))return;sl.set(n),i.uniformMatrix3fv(this.addr,!1,sl),fe(e,n)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,n))return;il.set(n),i.uniformMatrix4fv(this.addr,!1,il),fe(e,n)}}function Tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2iv(this.addr,t),fe(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;i.uniform3iv(this.addr,t),fe(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4iv(this.addr,t),fe(e,t)}}function Pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;i.uniform2uiv(this.addr,t),fe(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;i.uniform3uiv(this.addr,t),fe(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;i.uniform4uiv(this.addr,t),fe(e,t)}}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2D(t||Fc,s)}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bc,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kc,s)}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zc,s)}function zm(i){switch(i){case 5126:return vm;case 35664:return Mm;case 35665:return ym;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Lm;case 36295:return Im;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Fm}}function Bm(i,t){i.uniform1fv(this.addr,t)}function km(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function Hm(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function Gm(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wm(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xm(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function jm(i,t){i.uniform3iv(this.addr,t)}function Zm(i,t){i.uniform4iv(this.addr,t)}function Km(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Jm(i,t){i.uniform3uiv(this.addr,t)}function Qm(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){const n=this.cache,s=t.length,r=lr(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fc,r[a])}function eg(i,t,e){const n=this.cache,s=t.length,r=lr(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bc,r[a])}function ng(i,t,e){const n=this.cache,s=t.length,r=lr(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||kc,r[a])}function ig(i,t,e){const n=this.cache,s=t.length,r=lr(e,s);ue(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zc,r[a])}function sg(i){switch(i){case 5126:return Bm;case 35664:return km;case 35665:return Vm;case 35666:return Hm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return jm;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return $m;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=zm(e.type)}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=sg(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Hr=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function lg(i,t,e){const n=i.name,s=n.length;for(Hr.lastIndex=0;;){const r=Hr.exec(n),a=Hr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){al(e,c===void 0?new rg(o,i,t):new ag(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new og(o),al(e,f)),e=f}}}class Ys{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ol(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}let cg=0;function hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ug(i){switch(i){case tn:return["Linear","( value )"];case $t:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),["Linear","( value )"]}}function ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hg(i.getShaderSource(t),a)}else return s}function fg(i,t){const e=ug(t);return"vec4 "+i+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function dg(i,t){let e;switch(t){case ru:e="Linear";break;case au:e="Reinhard";break;case ou:e="OptimizedCineon";break;case lu:e="ACESFilmic";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function pg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)}function mg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function es(i){return i!==""}function cl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(i){return i.replace(_g,vg)}const xg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function vg(i,t){let e=It[t];if(e===void 0){const n=xg.get(t);if(n!==void 0)e=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oa(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(i){return i.replace(Mg,yg)}function yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Li:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sa:t="ENVMAP_BLENDING_MULTIPLY";break;case iu:t="ENVMAP_BLENDING_MIX";break;case su:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ag(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Sg(e),c=bg(e),h=Eg(e),f=wg(e),u=Tg(e),m=e.isWebGL2?"":pg(e),x=mg(r),v=s.createProgram();let p,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(es).join(`
`),p.length>0&&(p+=`
`),d=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(es).join(`
`),d.length>0&&(d+=`
`)):(p=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),d=[m,fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?It.tonemapping_pars_fragment:"",e.toneMapping!==Rn?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=oa(a),a=cl(a,e),a=hl(a,e),o=oa(o),o=cl(o,e),o=hl(o,e),a=ul(a),o=ul(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const g=b+p+a,M=b+d+o,S=ol(s,s.VERTEX_SHADER,g),w=ol(s,s.FRAGMENT_SHADER,M);if(s.attachShader(v,S),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v),i.debug.checkShaderErrors){const _=s.getProgramInfoLog(v).trim(),E=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(w).trim();let U=!0,P=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{const I=ll(s,S,"vertex"),F=ll(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Program Info Log: `+_+`
`+I+`
`+F)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(E===""||L==="")&&(P=!1);P&&(this.diagnostics={runnable:U,programLog:_,vertexShader:{log:E,prefix:p},fragmentShader:{log:L,prefix:d}})}s.deleteShader(S),s.deleteShader(w);let y;this.getUniforms=function(){return y===void 0&&(y=new Ys(s,v)),y};let A;return this.getAttributes=function(){return A===void 0&&(A=gg(s,v)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}let Rg=0;class Cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Pg(t),e.set(t,n)),n}}class Pg{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}}function Lg(i,t,e,n,s,r,a){const o=new Ta,l=new Cg,c=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return _===0?"uv":`uv${_}`}function p(_,E,L,U,P){const I=U.fog,F=P.geometry,X=_.isMeshStandardMaterial?U.environment:null,W=(_.isMeshStandardMaterial?e:t).get(_.envMap||X),j=W&&W.mapping===rr?W.image.height:null,K=x[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));const Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,z=Z!==void 0?Z.length:0;let G=0;F.morphAttributes.position!==void 0&&(G=1),F.morphAttributes.normal!==void 0&&(G=2),F.morphAttributes.color!==void 0&&(G=3);let et,ht,lt,mt;if(K){const Zt=$e[K];et=Zt.vertexShader,ht=Zt.fragmentShader}else et=_.vertexShader,ht=_.fragmentShader,l.update(_),lt=l.getVertexShaderID(_),mt=l.getFragmentShaderID(_);const xt=i.getRenderTarget(),_t=P.isInstancedMesh===!0,Dt=!!_.map,Jt=!!_.matcap,Pt=!!W,k=!!_.aoMap,oe=!!_.lightMap,vt=!!_.bumpMap,Rt=!!_.normalMap,St=!!_.displacementMap,jt=!!_.emissiveMap,Ut=!!_.metalnessMap,Ct=!!_.roughnessMap,Vt=_.anisotropy>0,le=_.clearcoat>0,de=_.iridescence>0,C=_.sheen>0,T=_.transmission>0,H=Vt&&!!_.anisotropyMap,it=le&&!!_.clearcoatMap,tt=le&&!!_.clearcoatNormalMap,st=le&&!!_.clearcoatRoughnessMap,gt=de&&!!_.iridescenceMap,rt=de&&!!_.iridescenceThicknessMap,q=C&&!!_.sheenColorMap,D=C&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,ot=!!_.specularIntensityMap,ft=T&&!!_.transmissionMap,Tt=T&&!!_.thicknessMap,Bt=!!_.gradientMap,N=!!_.alphaMap,ut=_.alphaTest>0,Y=!!_.alphaHash,nt=!!_.extensions,at=!!F.attributes.uv1,Ot=!!F.attributes.uv2,Gt=!!F.attributes.uv3;let Yt=Rn;return _.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Yt=i.toneMapping),{isWebGL2:h,shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ht,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,instancing:_t,instancingColor:_t&&P.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:tn,map:Dt,matcap:Jt,envMap:Pt,envMapMode:Pt&&W.mapping,envMapCubeUVHeight:j,aoMap:k,lightMap:oe,bumpMap:vt,normalMap:Rt,displacementMap:u&&St,emissiveMap:jt,normalMapObjectSpace:Rt&&_.normalMapType===bu,normalMapTangentSpace:Rt&&_.normalMapType===Ea,metalnessMap:Ut,roughnessMap:Ct,anisotropy:Vt,anisotropyMap:H,clearcoat:le,clearcoatMap:it,clearcoatNormalMap:tt,clearcoatRoughnessMap:st,iridescence:de,iridescenceMap:gt,iridescenceThicknessMap:rt,sheen:C,sheenColorMap:q,sheenRoughnessMap:D,specularMap:Q,specularColorMap:dt,specularIntensityMap:ot,transmission:T,transmissionMap:ft,thicknessMap:Tt,gradientMap:Bt,opaque:_.transparent===!1&&_.blending===Ri,alphaMap:N,alphaTest:ut,alphaHash:Y,combine:_.combine,mapUv:Dt&&v(_.map.channel),aoMapUv:k&&v(_.aoMap.channel),lightMapUv:oe&&v(_.lightMap.channel),bumpMapUv:vt&&v(_.bumpMap.channel),normalMapUv:Rt&&v(_.normalMap.channel),displacementMapUv:St&&v(_.displacementMap.channel),emissiveMapUv:jt&&v(_.emissiveMap.channel),metalnessMapUv:Ut&&v(_.metalnessMap.channel),roughnessMapUv:Ct&&v(_.roughnessMap.channel),anisotropyMapUv:H&&v(_.anisotropyMap.channel),clearcoatMapUv:it&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:q&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:D&&v(_.sheenRoughnessMap.channel),specularMapUv:Q&&v(_.specularMap.channel),specularColorMapUv:dt&&v(_.specularColorMap.channel),specularIntensityMapUv:ot&&v(_.specularIntensityMap.channel),transmissionMapUv:ft&&v(_.transmissionMap.channel),thicknessMapUv:Tt&&v(_.thicknessMap.channel),alphaMapUv:N&&v(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Rt||Vt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:at,vertexUv2s:Ot,vertexUv3s:Gt,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Dt||N),fog:!!I,useFog:_.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:G,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&_.map.colorSpace===$t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===Pe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:nt&&_.extensions.derivatives===!0,extensionFragDepth:nt&&_.extensions.fragDepth===!0,extensionDrawBuffers:nt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:nt&&_.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),customProgramCacheKey:_.customProgramCacheKey()}}function d(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(b(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function b(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function M(_){const E=x[_.type];let L;if(E){const U=$e[E];L=_f.clone(U.uniforms)}else L=_.uniforms;return L}function S(_,E){let L;for(let U=0,P=c.length;U<P;U++){const I=c[U];if(I.cacheKey===E){L=I,++L.usedTimes;break}}return L===void 0&&(L=new Ag(i,E,_,r),c.push(L)),L}function w(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function y(_){l.remove(_)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:A}}function Ig(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,m,x,v,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:x,renderOrder:f.renderOrder,z:v,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=p),t++,d}function o(f,u,m,x,v,p){const d=a(f,u,m,x,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(f,u,m,x,v,p){const d=a(f,u,m,x,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||Dg),n.length>1&&n.sort(u||dl),s.length>1&&s.sort(u||dl)}function h(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Ug(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new pl,i.set(n,[a])):s>=r.length?(a=new pl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new At};break;case"SpotLight":e={position:new O,direction:new O,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fg=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i,t){const e=new Ng,n=Og(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let h=0;h<9;h++)s.probe.push(new O);const r=new O,a=new kt,o=new kt;function l(h,f){let u=0,m=0,x=0;for(let L=0;L<9;L++)s.probe[L].set(0,0,0);let v=0,p=0,d=0,b=0,g=0,M=0,S=0,w=0,y=0,A=0;h.sort(zg);const _=f===!0?Math.PI:1;for(let L=0,U=h.length;L<U;L++){const P=h[L],I=P.color,F=P.intensity,X=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*F*_,m+=I.g*F*_,x+=I.b*F*_;else if(P.isLightProbe)for(let j=0;j<9;j++)s.probe[j].addScaledVector(P.sh.coefficients[j],F);else if(P.isDirectionalLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*_),P.castShadow){const K=P.shadow,Z=n.get(P);Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,s.directionalShadow[v]=Z,s.directionalShadowMap[v]=W,s.directionalShadowMatrix[v]=P.shadow.matrix,M++}s.directional[v]=j,v++}else if(P.isSpotLight){const j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(I).multiplyScalar(F*_),j.distance=X,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,s.spot[d]=j;const K=P.shadow;if(P.map&&(s.spotLightMap[y]=P.map,y++,K.updateMatrices(P),P.castShadow&&A++),s.spotLightMatrix[d]=K.matrix,P.castShadow){const Z=n.get(P);Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,s.spotShadow[d]=Z,s.spotShadowMap[d]=W,w++}d++}else if(P.isRectAreaLight){const j=e.get(P);j.color.copy(I).multiplyScalar(F),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),s.rectArea[b]=j,b++}else if(P.isPointLight){const j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*_),j.distance=P.distance,j.decay=P.decay,P.castShadow){const K=P.shadow,Z=n.get(P);Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,s.pointShadow[p]=Z,s.pointShadowMap[p]=W,s.pointShadowMatrix[p]=P.shadow.matrix,S++}s.point[p]=j,p++}else if(P.isHemisphereLight){const j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(F*_),j.groundColor.copy(P.groundColor).multiplyScalar(F*_),s.hemi[g]=j,g++}}b>0&&(t.isWebGL2||i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=m,s.ambient[2]=x;const E=s.hash;(E.directionalLength!==v||E.pointLength!==p||E.spotLength!==d||E.rectAreaLength!==b||E.hemiLength!==g||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==w||E.numSpotMaps!==y)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=b,s.point.length=p,s.hemi.length=g,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=w+y-A,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=A,E.directionalLength=v,E.pointLength=p,E.spotLength=d,E.rectAreaLength=b,E.hemiLength=g,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=w,E.numSpotMaps=y,s.version=Fg++)}function c(h,f){let u=0,m=0,x=0,v=0,p=0;const d=f.matrixWorldInverse;for(let b=0,g=h.length;b<g;b++){const M=h[b];if(M.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),u++}else if(M.isSpotLight){const S=s.spot[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(d),x++}else if(M.isRectAreaLight){const S=s.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),o.identity(),a.copy(M.matrixWorld),a.premultiply(d),o.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const S=s.point[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){const S=s.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function ml(i,t){const e=new Bg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kg(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new ml(i,t),e.set(r,[l])):a>=o.length?(l=new ml(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class Vg extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hg extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,t,e){let n=new Ra;const s=new wt,r=new wt,a=new qt,o=new Vg({depthPacking:Su}),l=new Hg,c={},h=e.maxTextureSize,f={[Pn]:Pe,[Pe]:Pn,[Re]:Re},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new ye;x.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ce(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let d=this.type;this.render=function(S,w,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const A=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(An),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=d!==fn&&this.type===fn,P=d===fn&&this.type!==fn;for(let I=0,F=S.length;I<F;I++){const X=S[I],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const j=W.getFrameExtents();if(s.multiply(j),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,W.mapSize.y=r.y)),W.map===null||U===!0||P===!0){const Z=this.type!==fn?{minFilter:he,magFilter:he}:{};W.map!==null&&W.map.dispose(),W.map=new Kn(s.x,s.y,Z),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const K=W.getViewportCount();for(let Z=0;Z<K;Z++){const z=W.getViewport(Z);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a),W.updateMatrices(X,Z),n=W.getFrustum(),M(w,y,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===fn&&b(W,y),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,_,E)};function b(S,w){const y=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Kn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,y,u,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,y,m,v,null)}function g(S,w,y,A){let _=null;const E=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)_=E;else if(_=y.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=_.uuid,U=w.uuid;let P=c[L];P===void 0&&(P={},c[L]=P);let I=P[U];I===void 0&&(I=_.clone(),P[U]=I),_=I}if(_.visible=w.visible,_.wireframe=w.wireframe,A===fn?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:f[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const L=i.properties.get(_);L.light=y}return _}function M(S,w,y,A,_){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===fn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const U=t.update(S),P=S.material;if(Array.isArray(P)){const I=U.groups;for(let F=0,X=I.length;F<X;F++){const W=I[F],j=P[W.materialIndex];if(j&&j.visible){const K=g(S,j,A,_);i.renderBufferDirect(y,null,U,K,S,W)}}}else if(P.visible){const I=g(S,P,A,_);i.renderBufferDirect(y,null,U,I,S,null)}}const L=S.children;for(let U=0,P=L.length;U<P;U++)M(L[U],w,y,A,_)}}function qg(i,t,e){const n=e.isWebGL2;function s(){let N=!1;const ut=new qt;let Y=null;const nt=new qt(0,0,0,0);return{setMask:function(at){Y!==at&&!N&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){N=at},setClear:function(at,Ot,Gt,Yt,Le){Le===!0&&(at*=Yt,Ot*=Yt,Gt*=Yt),ut.set(at,Ot,Gt,Yt),nt.equals(ut)===!1&&(i.clearColor(at,Ot,Gt,Yt),nt.copy(ut))},reset:function(){N=!1,Y=null,nt.set(-1,0,0,0)}}}function r(){let N=!1,ut=null,Y=null,nt=null;return{setTest:function(at){at?xt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(at){ut!==at&&!N&&(i.depthMask(at),ut=at)},setFunc:function(at){if(Y!==at){switch(at){case Kh:i.depthFunc(i.NEVER);break;case $h:i.depthFunc(i.ALWAYS);break;case Jh:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Qh:i.depthFunc(i.EQUAL);break;case tu:i.depthFunc(i.GEQUAL);break;case eu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=at}},setLocked:function(at){N=at},setClear:function(at){nt!==at&&(i.clearDepth(at),nt=at)},reset:function(){N=!1,ut=null,Y=null,nt=null}}}function a(){let N=!1,ut=null,Y=null,nt=null,at=null,Ot=null,Gt=null,Yt=null,Le=null;return{setTest:function(Zt){N||(Zt?xt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Zt){ut!==Zt&&!N&&(i.stencilMask(Zt),ut=Zt)},setFunc:function(Zt,Ze,Se){(Y!==Zt||nt!==Ze||at!==Se)&&(i.stencilFunc(Zt,Ze,Se),Y=Zt,nt=Ze,at=Se)},setOp:function(Zt,Ze,Se){(Ot!==Zt||Gt!==Ze||Yt!==Se)&&(i.stencilOp(Zt,Ze,Se),Ot=Zt,Gt=Ze,Yt=Se)},setLocked:function(Zt){N=Zt},setClear:function(Zt){Le!==Zt&&(i.clearStencil(Zt),Le=Zt)},reset:function(){N=!1,ut=null,Y=null,nt=null,at=null,Ot=null,Gt=null,Yt=null,Le=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,f=new WeakMap;let u={},m={},x=new WeakMap,v=[],p=null,d=!1,b=null,g=null,M=null,S=null,w=null,y=null,A=null,_=!1,E=null,L=null,U=null,P=null,I=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,W=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=W>=1):j.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=W>=2);let K=null,Z={};const z=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),et=new qt().fromArray(z),ht=new qt().fromArray(G);function lt(N,ut,Y,nt){const at=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(N,Ot),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(ut,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(ut+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return Ot}const mt={};mt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(mt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xt(i.DEPTH_TEST),l.setFunc(Qr),St(!1),jt(Za),xt(i.CULL_FACE),vt(An);function xt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function _t(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Dt(N,ut){return m[N]!==ut?(i.bindFramebuffer(N,ut),m[N]=ut,n&&(N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ut),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ut)),!0):!1}function Jt(N,ut){let Y=v,nt=!1;if(N)if(Y=x.get(ut),Y===void 0&&(Y=[],x.set(ut,Y)),N.isWebGLMultipleRenderTargets){const at=N.texture;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Gt=at.length;Ot<Gt;Ot++)Y[Ot]=i.COLOR_ATTACHMENT0+Ot;Y.length=at.length,nt=!0}}else Y[0]!==i.COLOR_ATTACHMENT0&&(Y[0]=i.COLOR_ATTACHMENT0,nt=!0);else Y[0]!==i.BACK&&(Y[0]=i.BACK,nt=!0);nt&&(e.isWebGL2?i.drawBuffers(Y):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y))}function Pt(N){return p!==N?(i.useProgram(N),p=N,!0):!1}const k={[Si]:i.FUNC_ADD,[Bh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};if(n)k[Qa]=i.MIN,k[to]=i.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(k[Qa]=N.MIN_EXT,k[to]=N.MAX_EXT)}const oe={[Vh]:i.ZERO,[Hh]:i.ONE,[Gh]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[qh]:i.ONE_MINUS_DST_ALPHA};function vt(N,ut,Y,nt,at,Ot,Gt,Yt){if(N===An){d===!0&&(_t(i.BLEND),d=!1);return}if(d===!1&&(xt(i.BLEND),d=!0),N!==zh){if(N!==b||Yt!==_){if((g!==Si||w!==Si)&&(i.blendEquation(i.FUNC_ADD),g=Si,w=Si),Yt)switch(N){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,S=null,y=null,A=null,b=N,_=Yt}return}at=at||ut,Ot=Ot||Y,Gt=Gt||nt,(ut!==g||at!==w)&&(i.blendEquationSeparate(k[ut],k[at]),g=ut,w=at),(Y!==M||nt!==S||Ot!==y||Gt!==A)&&(i.blendFuncSeparate(oe[Y],oe[nt],oe[Ot],oe[Gt]),M=Y,S=nt,y=Ot,A=Gt),b=N,_=!1}function Rt(N,ut){N.side===Re?_t(i.CULL_FACE):xt(i.CULL_FACE);let Y=N.side===Pe;ut&&(Y=!Y),St(Y),N.blending===Ri&&N.transparent===!1?vt(An):vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);const nt=N.stencilWrite;c.setTest(nt),nt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function jt(N){N!==Nh?(xt(i.CULL_FACE),N!==L&&(N===Za?i.cullFace(i.BACK):N===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),L=N}function Ut(N){N!==U&&(X&&i.lineWidth(N),U=N)}function Ct(N,ut,Y){N?(xt(i.POLYGON_OFFSET_FILL),(P!==ut||I!==Y)&&(i.polygonOffset(ut,Y),P=ut,I=Y)):_t(i.POLYGON_OFFSET_FILL)}function Vt(N){N?xt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function le(N){N===void 0&&(N=i.TEXTURE0+F-1),K!==N&&(i.activeTexture(N),K=N)}function de(N,ut,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+F-1:Y=K);let nt=Z[Y];nt===void 0&&(nt={type:void 0,texture:void 0},Z[Y]=nt),(nt.type!==N||nt.texture!==ut)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(N,ut||mt[N]),nt.type=N,nt.texture=ut)}function C(){const N=Z[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(N){et.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),et.copy(N))}function ot(N){ht.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function ft(N,ut){let Y=f.get(ut);Y===void 0&&(Y=new WeakMap,f.set(ut,Y));let nt=Y.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(ut,N.name),Y.set(N,nt))}function Tt(N,ut){const nt=f.get(ut).get(N);h.get(ut)!==nt&&(i.uniformBlockBinding(ut,nt,N.__bindingPointIndex),h.set(ut,nt))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,Z={},m={},x=new WeakMap,v=[],p=null,d=!1,b=null,g=null,M=null,S=null,w=null,y=null,A=null,_=!1,E=null,L=null,U=null,P=null,I=null,et.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:xt,disable:_t,bindFramebuffer:Dt,drawBuffers:Jt,useProgram:Pt,setBlending:vt,setMaterial:Rt,setFlipSided:St,setCullFace:jt,setLineWidth:Ut,setPolygonOffset:Ct,setScissorTest:Vt,activeTexture:le,bindTexture:de,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:D,texImage3D:Q,updateUBOMapping:ft,uniformBlockBinding:Tt,texStorage2D:rt,texStorage3D:q,texSubImage2D:it,texSubImage3D:tt,compressedTexSubImage2D:st,compressedTexSubImage3D:gt,scissor:dt,viewport:ot,reset:Bt}}function Yg(i,t,e,n,s,r,a){const o=s.isWebGL2,l=s.maxTextures,c=s.maxCubemapSize,h=s.maxTextureSize,f=s.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let v;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,T){return d?new OffscreenCanvas(C,T):cs("canvas")}function g(C,T,H,it){let tt=1;if((C.width>it||C.height>it)&&(tt=it/Math.max(C.width,C.height)),tt<1||T===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const st=T?$s:Math.floor,gt=st(tt*C.width),rt=st(tt*C.height);v===void 0&&(v=b(gt,rt));const q=H?b(gt,rt):v;return q.width=gt,q.height=rt,q.getContext("2d").drawImage(C,0,0,gt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+gt+"x"+rt+")."),q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function M(C){return aa(C.width)&&aa(C.height)}function S(C){return o?!1:C.wrapS!==Ye||C.wrapT!==Ye||C.minFilter!==he&&C.minFilter!==ke}function w(C,T){return C.generateMipmaps&&T&&C.minFilter!==he&&C.minFilter!==ke}function y(C){i.generateMipmap(C)}function A(C,T,H,it,tt=!1){if(o===!1)return T;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st=T;return T===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),T===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8)),T===i.RGBA&&(H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=it===$t&&tt===!1?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)),(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(C,T,H){return w(C,H)===!0||C.isFramebufferTexture&&C.minFilter!==he&&C.minFilter!==ke?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){return C===he||C===eo||C===mr?i.NEAREST:i.LINEAR}function L(C){const T=C.target;T.removeEventListener("dispose",L),P(T),T.isVideoTexture&&x.delete(T)}function U(C){const T=C.target;T.removeEventListener("dispose",U),F(T)}function P(C){const T=n.get(C);if(T.__webglInit===void 0)return;const H=C.source,it=p.get(H);if(it){const tt=it[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&I(C),Object.keys(it).length===0&&p.delete(H)}n.remove(C)}function I(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const H=C.source,it=p.get(H);delete it[T.__cacheKey],a.memory.textures--}function F(C){const T=C.texture,H=n.get(C),it=n.get(T);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(H.__webglFramebuffer[tt]))for(let st=0;st<H.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(H.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(H.__webglFramebuffer[tt]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[tt])}else{if(Array.isArray(H.__webglFramebuffer))for(let tt=0;tt<H.__webglFramebuffer.length;tt++)i.deleteFramebuffer(H.__webglFramebuffer[tt]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let tt=0;tt<H.__webglColorRenderbuffer.length;tt++)H.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[tt]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let tt=0,st=T.length;tt<st;tt++){const gt=n.get(T[tt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(T[tt])}n.remove(T),n.remove(C)}let X=0;function W(){X=0}function j(){const C=X;return C>=l&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+l),X+=1,C}function K(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function Z(C,T){const H=n.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const it=C.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(H,C,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function z(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Dt(H,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function G(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Dt(H,C,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function et(C,T){const H=n.get(C);if(C.version>0&&H.__version!==C.version){Jt(H,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}const ht={[na]:i.REPEAT,[Ye]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},lt={[he]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[hu]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},mt={[wu]:i.NEVER,[Iu]:i.ALWAYS,[Tu]:i.LESS,[Ru]:i.LEQUAL,[Au]:i.EQUAL,[Lu]:i.GEQUAL,[Cu]:i.GREATER,[Pu]:i.NOTEQUAL};function xt(C,T,H){if(H?(i.texParameteri(C,i.TEXTURE_WRAP_S,ht[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ht[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ht[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,lt[T.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==Ye||T.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,E(T.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,E(T.minFilter)),T.minFilter!==he&&T.minFilter!==ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const it=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===he||T.minFilter!==mr&&T.minFilter!==os||T.type===dn&&t.has("OES_texture_float_linear")===!1||o===!1&&T.type===ls&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(C,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function _t(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L));const it=T.source;let tt=p.get(it);tt===void 0&&(tt={},p.set(it,tt));const st=K(T);if(st!==C.__cacheKey){tt[st]===void 0&&(tt[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[st].usedTimes++;const gt=tt[C.__cacheKey];gt!==void 0&&(tt[C.__cacheKey].usedTimes--,gt.usedTimes===0&&I(T)),C.__cacheKey=st,C.__webglTexture=tt[st].texture}return H}function Dt(C,T,H){let it=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=i.TEXTURE_3D);const tt=_t(C,T),st=T.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+H);const gt=n.get(st);if(st.version!==gt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const rt=S(T)&&M(T.image)===!1;let q=g(T.image,rt,!1,h);q=de(T,q);const D=M(q)||o,Q=r.convert(T.format,T.colorSpace);let dt=r.convert(T.type),ot=A(T.internalFormat,Q,dt,T.colorSpace,T.isVideoTexture);xt(it,T,D);let ft;const Tt=T.mipmaps,Bt=o&&T.isVideoTexture!==!0,N=gt.__version===void 0||tt===!0,ut=_(T,q,D);if(T.isDepthTexture)ot=i.DEPTH_COMPONENT,o?T.type===dn?ot=i.DEPTH_COMPONENT32F:T.type===Tn?ot=i.DEPTH_COMPONENT24:T.type===Xn?ot=i.DEPTH24_STENCIL8:ot=i.DEPTH_COMPONENT16:T.type===dn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===qn&&ot===i.DEPTH_COMPONENT&&T.type!==ba&&T.type!==Tn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Tn,dt=r.convert(T.type)),T.format===Ii&&ot===i.DEPTH_COMPONENT&&(ot=i.DEPTH_STENCIL,T.type!==Xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Xn,dt=r.convert(T.type))),N&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,ot,q.width,q.height):e.texImage2D(i.TEXTURE_2D,0,ot,q.width,q.height,0,Q,dt,null));else if(T.isDataTexture)if(Tt.length>0&&D){Bt&&N&&e.texStorage2D(i.TEXTURE_2D,ut,ot,Tt[0].width,Tt[0].height);for(let Y=0,nt=Tt.length;Y<nt;Y++)ft=Tt[Y],Bt?e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ft.width,ft.height,Q,dt,ft.data):e.texImage2D(i.TEXTURE_2D,Y,ot,ft.width,ft.height,0,Q,dt,ft.data);T.generateMipmaps=!1}else Bt?(N&&e.texStorage2D(i.TEXTURE_2D,ut,ot,q.width,q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,q.width,q.height,Q,dt,q.data)):e.texImage2D(i.TEXTURE_2D,0,ot,q.width,q.height,0,Q,dt,q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Bt&&N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,Tt[0].width,Tt[0].height,q.depth);for(let Y=0,nt=Tt.length;Y<nt;Y++)ft=Tt[Y],T.format!==Ve?Q!==null?Bt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ft.width,ft.height,q.depth,Q,ft.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ot,ft.width,ft.height,q.depth,0,ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ft.width,ft.height,q.depth,Q,dt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,ot,ft.width,ft.height,q.depth,0,Q,dt,ft.data)}else{Bt&&N&&e.texStorage2D(i.TEXTURE_2D,ut,ot,Tt[0].width,Tt[0].height);for(let Y=0,nt=Tt.length;Y<nt;Y++)ft=Tt[Y],T.format!==Ve?Q!==null?Bt?e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ft.width,ft.height,Q,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,ot,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ft.width,ft.height,Q,dt,ft.data):e.texImage2D(i.TEXTURE_2D,Y,ot,ft.width,ft.height,0,Q,dt,ft.data)}else if(T.isDataArrayTexture)Bt?(N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ot,q.width,q.height,q.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,Q,dt,q.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,q.width,q.height,q.depth,0,Q,dt,q.data);else if(T.isData3DTexture)Bt?(N&&e.texStorage3D(i.TEXTURE_3D,ut,ot,q.width,q.height,q.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,Q,dt,q.data)):e.texImage3D(i.TEXTURE_3D,0,ot,q.width,q.height,q.depth,0,Q,dt,q.data);else if(T.isFramebufferTexture){if(N)if(Bt)e.texStorage2D(i.TEXTURE_2D,ut,ot,q.width,q.height);else{let Y=q.width,nt=q.height;for(let at=0;at<ut;at++)e.texImage2D(i.TEXTURE_2D,at,ot,Y,nt,0,Q,dt,null),Y>>=1,nt>>=1}}else if(Tt.length>0&&D){Bt&&N&&e.texStorage2D(i.TEXTURE_2D,ut,ot,Tt[0].width,Tt[0].height);for(let Y=0,nt=Tt.length;Y<nt;Y++)ft=Tt[Y],Bt?e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Q,dt,ft):e.texImage2D(i.TEXTURE_2D,Y,ot,Q,dt,ft);T.generateMipmaps=!1}else Bt?(N&&e.texStorage2D(i.TEXTURE_2D,ut,ot,q.width,q.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,dt,q)):e.texImage2D(i.TEXTURE_2D,0,ot,Q,dt,q);w(T,D)&&y(it),gt.__version=st.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Jt(C,T,H){if(T.image.length!==6)return;const it=_t(C,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const st=n.get(tt);if(tt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+H),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.NONE);const gt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,q=[];for(let Y=0;Y<6;Y++)!gt&&!rt?q[Y]=g(T.image[Y],!1,!0,c):q[Y]=rt?T.image[Y].image:T.image[Y],q[Y]=de(T,q[Y]);const D=q[0],Q=M(D)||o,dt=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),ft=A(T.internalFormat,dt,ot,T.colorSpace),Tt=o&&T.isVideoTexture!==!0,Bt=st.__version===void 0||it===!0;let N=_(T,D,Q);xt(i.TEXTURE_CUBE_MAP,T,Q);let ut;if(gt){Tt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,N,ft,D.width,D.height);for(let Y=0;Y<6;Y++){ut=q[Y].mipmaps;for(let nt=0;nt<ut.length;nt++){const at=ut[nt];T.format!==Ve?dt!==null?Tt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,0,0,at.width,at.height,dt,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,ft,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,0,0,at.width,at.height,dt,ot,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt,ft,at.width,at.height,0,dt,ot,at.data)}}}else{ut=T.mipmaps,Tt&&Bt&&(ut.length>0&&N++,e.texStorage2D(i.TEXTURE_CUBE_MAP,N,ft,q[0].width,q[0].height));for(let Y=0;Y<6;Y++)if(rt){Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,q[Y].width,q[Y].height,dt,ot,q[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ft,q[Y].width,q[Y].height,0,dt,ot,q[Y].data);for(let nt=0;nt<ut.length;nt++){const Ot=ut[nt].image[Y].image;Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,0,0,Ot.width,Ot.height,dt,ot,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,ft,Ot.width,Ot.height,0,dt,ot,Ot.data)}}else{Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt,ot,q[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ft,dt,ot,q[Y]);for(let nt=0;nt<ut.length;nt++){const at=ut[nt];Tt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,0,0,dt,ot,at.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,nt+1,ft,dt,ot,at.image[Y])}}}w(T,Q)&&y(i.TEXTURE_CUBE_MAP),st.__version=tt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Pt(C,T,H,it,tt,st){const gt=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),q=A(H.internalFormat,gt,rt,H.colorSpace);if(!n.get(T).__hasExternalTextures){const Q=Math.max(1,T.width>>st),dt=Math.max(1,T.height>>st);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,st,q,Q,dt,T.depth,0,gt,rt,null):e.texImage2D(tt,st,q,Q,dt,0,gt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Vt(T)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,n.get(H).__webglTexture,0,Ct(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,n.get(H).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(C,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer&&!T.stencilBuffer){let it=i.DEPTH_COMPONENT16;if(H||Vt(T)){const tt=T.depthTexture;tt&&tt.isDepthTexture&&(tt.type===dn?it=i.DEPTH_COMPONENT32F:tt.type===Tn&&(it=i.DEPTH_COMPONENT24));const st=Ct(T);Vt(T)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,it,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,it,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(T.depthBuffer&&T.stencilBuffer){const it=Ct(T);H&&Vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,T.width,T.height):Vt(T)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{const it=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let tt=0;tt<it.length;tt++){const st=it[tt],gt=r.convert(st.format,st.colorSpace),rt=r.convert(st.type),q=A(st.internalFormat,gt,rt,st.colorSpace),D=Ct(T);H&&Vt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,D,q,T.width,T.height):Vt(T)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D,q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);const it=n.get(T.depthTexture).__webglTexture,tt=Ct(T);if(T.depthTexture.format===qn)Vt(T)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(T.depthTexture.format===Ii)Vt(T)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function vt(C){const T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");oe(T.__webglFramebuffer,C)}else if(H){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]=i.createRenderbuffer(),k(T.__webglDepthbuffer[it],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),k(T.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,T,H){const it=n.get(C);T!==void 0&&Pt(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&vt(C)}function St(C){const T=C.texture,H=n.get(C),it=n.get(T);C.addEventListener("dispose",U),C.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=T.version,a.memory.textures++);const tt=C.isWebGLCubeRenderTarget===!0,st=C.isWebGLMultipleRenderTargets===!0,gt=M(C)||o;if(tt){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(o&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let q=0;q<T.mipmaps.length;q++)H.__webglFramebuffer[rt][q]=i.createFramebuffer()}else H.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)H.__webglFramebuffer[rt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){const rt=C.texture;for(let q=0,D=rt.length;q<D;q++){const Q=n.get(rt[q]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&Vt(C)===!1){const rt=st?T:[T];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let q=0;q<rt.length;q++){const D=rt[q];H.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[q]);const Q=r.convert(D.format,D.colorSpace),dt=r.convert(D.type),ot=A(D.internalFormat,Q,dt,D.colorSpace,C.isXRRenderTarget===!0),ft=Ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ot,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,H.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),k(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),xt(i.TEXTURE_CUBE_MAP,T,gt);for(let rt=0;rt<6;rt++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)Pt(H.__webglFramebuffer[rt][q],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,q);else Pt(H.__webglFramebuffer[rt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);w(T,gt)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){const rt=C.texture;for(let q=0,D=rt.length;q<D;q++){const Q=rt[q],dt=n.get(Q);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),xt(i.TEXTURE_2D,Q,gt),Pt(H.__webglFramebuffer,C,Q,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,0),w(Q,gt)&&y(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,it.__webglTexture),xt(rt,T,gt),o&&T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)Pt(H.__webglFramebuffer[q],C,T,i.COLOR_ATTACHMENT0,rt,q);else Pt(H.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,rt,0);w(T,gt)&&y(rt),e.unbindTexture()}C.depthBuffer&&vt(C)}function jt(C){const T=M(C)||o,H=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let it=0,tt=H.length;it<tt;it++){const st=H[it];if(w(st,T)){const gt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(st).__webglTexture;e.bindTexture(gt,rt),y(gt),e.unbindTexture()}}}function Ut(C){if(o&&C.samples>0&&Vt(C)===!1){const T=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],H=C.width,it=C.height;let tt=i.COLOR_BUFFER_BIT;const st=[],gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(C),q=C.isWebGLMultipleRenderTargets===!0;if(q)for(let D=0;D<T.length;D++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let D=0;D<T.length;D++){st.push(i.COLOR_ATTACHMENT0+D),C.depthBuffer&&st.push(gt);const Q=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Q===!1&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),q&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[D]),Q===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[gt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[gt])),q){const dt=n.get(T[D]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,tt,i.NEAREST),m&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let D=0;D<T.length;D++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,rt.__webglColorRenderbuffer[D]);const Q=n.get(T[D]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function Ct(C){return Math.min(f,C.samples)}function Vt(C){const T=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(C){const T=a.render.frame;x.get(C)!==T&&(x.set(C,T),C.update())}function de(C,T){const H=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ra||H!==tn&&H!==jn&&(H===$t||H===ar?o===!1?t.has("EXT_sRGB")===!0&&it===Ve?(C.format=ra,C.minFilter=ke,C.generateMipmaps=!1):T=Tc.sRGBToLinear(T):(it!==Ve||tt!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}this.allocateTextureUnit=j,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=Rt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Vt}const jg=0,ce=1;function Zg(i,t,e){const n=e.isWebGL2;function s(r,a=jn){let o;const l=a===$t||a===ar?ce:jg;if(r===Cn)return i.UNSIGNED_BYTE;if(r===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===uu)return i.BYTE;if(r===fu)return i.SHORT;if(r===ba)return i.UNSIGNED_SHORT;if(r===_c)return i.INT;if(r===Tn)return i.UNSIGNED_INT;if(r===dn)return i.FLOAT;if(r===ls)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===du)return i.ALPHA;if(r===Ve)return i.RGBA;if(r===pu)return i.LUMINANCE;if(r===mu)return i.LUMINANCE_ALPHA;if(r===qn)return i.DEPTH_COMPONENT;if(r===Ii)return i.DEPTH_STENCIL;if(r===ra)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===gu)return i.RED;if(r===Mc)return i.RED_INTEGER;if(r===_u)return i.RG;if(r===yc)return i.RG_INTEGER;if(r===Sc)return i.RGBA_INTEGER;if(r===gr||r===_r||r===xr||r===vr)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===gr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===gr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_r)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===no||r===io||r===so||r===ro)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===no)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===io)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===so)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ro)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ao||r===oo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ao)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===oo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lo||r===co||r===ho||r===uo||r===fo||r===po||r===mo||r===go||r===_o||r===xo||r===vo||r===Mo||r===yo||r===So)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===lo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===co)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ho)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===po)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===go)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_o)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yo)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===So)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mr||r===bo||r===Eo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Mr)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Eo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vu||r===wo||r===To||r===Ao)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Mr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===To)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ao)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xn?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Kg extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class wi extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $g={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Jg extends Te{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:qn,h!==qn&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qn&&(n=Tn),n===void 0&&h===Ii&&(n=Xn),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:he,this.minFilter=l!==void 0?l:he,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qg extends Jn{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null;const v=e.getContextAttributes();let p=null,d=null;const b=[],g=[],M=new Ne;M.layers.enable(1),M.viewport=new qt;const S=new Ne;S.layers.enable(2),S.viewport=new qt;const w=[M,S],y=new Kg;y.layers.enable(1),y.layers.enable(2);let A=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=b[z];return G===void 0&&(G=new Gr,b[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=b[z];return G===void 0&&(G=new Gr,b[z]=G),G.getGripSpace()},this.getHand=function(z){let G=b[z];return G===void 0&&(G=new Gr,b[z]=G),G.getHandSpace()};function E(z){const G=g.indexOf(z.inputSource);if(G===-1)return;const et=b[G];et!==void 0&&(et.update(z.inputSource,z.frame,c||a),et.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let z=0;z<b.length;z++){const G=g[z];G!==null&&(g[z]=null,b[z].disconnect(G))}A=null,_=null,t.setRenderTarget(p),m=null,u=null,f=null,s=null,d=null,Z.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const G={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:m}),d=new Kn(m.framebufferWidth,m.framebufferHeight,{format:Ve,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let G=null,et=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=v.stencil?Ii:qn,et=v.stencil?Xn:Tn);const lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),d=new Kn(u.textureWidth,u.textureHeight,{format:Ve,type:Cn,depthTexture:new Jg(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const mt=t.properties.get(d);mt.__ignoreDepthValues=u.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(z){for(let G=0;G<z.removed.length;G++){const et=z.removed[G],ht=g.indexOf(et);ht>=0&&(g[ht]=null,b[ht].disconnect(et))}for(let G=0;G<z.added.length;G++){const et=z.added[G];let ht=g.indexOf(et);if(ht===-1){for(let mt=0;mt<b.length;mt++)if(mt>=g.length){g.push(et),ht=mt;break}else if(g[mt]===null){g[mt]=et,ht=mt;break}if(ht===-1)break}const lt=b[ht];lt&&lt.connect(et)}}const P=new O,I=new O;function F(z,G,et){P.setFromMatrixPosition(G.matrixWorld),I.setFromMatrixPosition(et.matrixWorld);const ht=P.distanceTo(I),lt=G.projectionMatrix.elements,mt=et.projectionMatrix.elements,xt=lt[14]/(lt[10]-1),_t=lt[14]/(lt[10]+1),Dt=(lt[9]+1)/lt[5],Jt=(lt[9]-1)/lt[5],Pt=(lt[8]-1)/lt[0],k=(mt[8]+1)/mt[0],oe=xt*Pt,vt=xt*k,Rt=ht/(-Pt+k),St=Rt*-Pt;G.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(St),z.translateZ(Rt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const jt=xt+Rt,Ut=_t+Rt,Ct=oe-St,Vt=vt+(ht-St),le=Dt*_t/Ut*jt,de=Jt*_t/Ut*jt;z.projectionMatrix.makePerspective(Ct,Vt,le,de,jt,Ut),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function X(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;y.near=S.near=M.near=z.near,y.far=S.far=M.far=z.far,(A!==y.near||_!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,_=y.far);const G=z.parent,et=y.cameras;X(y,G);for(let ht=0;ht<et.length;ht++)X(et[ht],G);et.length===2?F(y,M,S):y.projectionMatrix.copy(M.projectionMatrix),W(z,y,G)};function W(z,G,et){et===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Di*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let j=null;function K(z,G){if(h=G.getViewerPose(c||a),x=G,h!==null){const et=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let ht=!1;et.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let lt=0;lt<et.length;lt++){const mt=et[lt];let xt=null;if(m!==null)xt=m.getViewport(mt);else{const Dt=f.getViewSubImage(u,mt);xt=Dt.viewport,lt===0&&(t.setRenderTargetTextures(d,Dt.colorTexture,u.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(d))}let _t=w[lt];_t===void 0&&(_t=new Ne,_t.layers.enable(lt),_t.viewport=new qt,w[lt]=_t),_t.matrix.fromArray(mt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(mt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(xt.x,xt.y,xt.width,xt.height),lt===0&&(y.matrix.copy(_t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(_t)}}for(let et=0;et<b.length;et++){const ht=g[et],lt=b[et];ht!==null&&lt!==void 0&&lt.update(ht,G,c||a)}j&&j(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}const Z=new Nc;Z.setAnimationLoop(K),this.setAnimationLoop=function(z){j=z},this.dispose=function(){}}}function t0(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Dc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,b,g,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,b,g):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Pe&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Pe&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const b=t.get(d).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;const g=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*g,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,b,g){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=g*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pe&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const b=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,g){const M=g.program;n.uniformBlockBinding(b,M)}function c(b,g){let M=s[b.id];M===void 0&&(x(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",p));const S=g.program;n.updateUBOMapping(b,S);const w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){const g=f();b.__bindingPointIndex=g;const M=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,M),M}function f(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const g=s[b.id],M=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,y=M.length;w<y;w++){const A=M[w];if(m(A,w,S)===!0){const _=A.__offset,E=Array.isArray(A.value)?A.value:[A.value];let L=0;for(let U=0;U<E.length;U++){const P=E[U],I=v(P);typeof P=="number"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,_+L,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=P.elements[0],A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=P.elements[0],A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=P.elements[0]):(P.toArray(A.__data,L),L+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,A.__data)}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,g,M){const S=b.value;if(M[g]===void 0){if(typeof S=="number")M[g]=S;else{const w=Array.isArray(S)?S:[S],y=[];for(let A=0;A<w.length;A++)y.push(w[A].clone());M[g]=y}return!0}else if(typeof S=="number"){if(M[g]!==S)return M[g]=S,!0}else{const w=Array.isArray(M[g])?M[g]:[M[g]],y=Array.isArray(S)?S:[S];for(let A=0;A<w.length;A++){const _=w[A];if(_.equals(y[A])===!1)return _.copy(y[A]),!0}}return!1}function x(b){const g=b.uniforms;let M=0;const S=16;let w=0;for(let y=0,A=g.length;y<A;y++){const _=g[y],E={boundary:0,storage:0},L=Array.isArray(_.value)?_.value:[_.value];for(let U=0,P=L.length;U<P;U++){const I=L[U],F=v(I);E.boundary+=F.boundary,E.storage+=F.storage}if(_.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=M,y>0){w=M%S;const U=S-w;w!==0&&U-E.boundary<0&&(M+=S-w,_.__offset=M)}M+=E.storage}return w=M%S,w>0&&(M+=S-w),b.__size=M,b.__cache={},this}function v(b){const g={boundary:0,storage:0};return typeof b=="number"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=48,g.storage=48):b.isMatrix4?(g.boundary=64,g.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),g}function p(b){const g=b.target;g.removeEventListener("dispose",p);const M=a.indexOf(g.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class n0{constructor(t={}){const{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;const m=new Uint32Array(4),x=new Int32Array(4);let v=null,p=null;const d=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputColorSpace=$t,this._useLegacyLights=!1,this.toneMapping=Rn,this.toneMappingExposure=1;const g=this;let M=!1,S=0,w=0,y=null,A=-1,_=null;const E=new qt,L=new qt;let U=null;const P=new At(0);let I=0,F=e.width,X=e.height,W=1,j=null,K=null;const Z=new qt(0,0,F,X),z=new qt(0,0,F,X);let G=!1;const et=new Ra;let ht=!1,lt=!1,mt=null;const xt=new kt,_t=new wt,Dt=new O,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return y===null?W:1}let k=n;function oe(R,B){for(let $=0;$<R.length;$++){const V=R[$],J=e.getContext(V,B);if(J!==null)return J}return null}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ya}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",nt,!1),k===null){const B=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&B.shift(),k=oe(B,R),k===null)throw oe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let vt,Rt,St,jt,Ut,Ct,Vt,le,de,C,T,H,it,tt,st,gt,rt,q,D,Q,dt,ot,ft,Tt;function Bt(){vt=new um(k),Rt=new rm(k,vt,t),vt.init(Rt),ot=new Zg(k,vt,Rt),St=new qg(k,vt,Rt),jt=new pm(k),Ut=new Ig,Ct=new Yg(k,vt,St,Ut,Rt,ot,jt),Vt=new om(g),le=new hm(g),de=new Ef(k,Rt),ft=new im(k,vt,de,Rt),C=new fm(k,de,jt,ft),T=new xm(k,C,de,jt),D=new _m(k,Rt,Ct),gt=new am(Ut),H=new Lg(g,Vt,le,vt,Rt,ft,gt),it=new t0(g,Ut),tt=new Ug,st=new kg(vt,Rt),q=new nm(g,Vt,le,St,T,u,l),rt=new Xg(g,T,Rt),Tt=new e0(k,jt,Rt,St),Q=new sm(k,vt,jt,Rt),dt=new dm(k,vt,jt,Rt),jt.programs=H.programs,g.capabilities=Rt,g.extensions=vt,g.properties=Ut,g.renderLists=tt,g.shadowMap=rt,g.state=St,g.info=jt}Bt();const N=new Qg(g,k);this.xr=N,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(F,X,!1))},this.getSize=function(R){return R.set(F,X)},this.setSize=function(R,B,$=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,X=B,e.width=Math.floor(R*W),e.height=Math.floor(B*W),$===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(F*W,X*W).floor()},this.setDrawingBufferSize=function(R,B,$){F=R,X=B,W=$,e.width=Math.floor(R*$),e.height=Math.floor(B*$),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,B,$,V){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,B,$,V),St.viewport(E.copy(Z).multiplyScalar(W).floor())},this.getScissor=function(R){return R.copy(z)},this.setScissor=function(R,B,$,V){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,B,$,V),St.scissor(L.copy(z).multiplyScalar(W).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(R){St.setScissorTest(G=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor.apply(q,arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha.apply(q,arguments)},this.clear=function(R=!0,B=!0,$=!0){let V=0;if(R){let J=!1;if(y!==null){const pt=y.texture.format;J=pt===Sc||pt===yc||pt===Mc}if(J){const pt=y.texture.type,Mt=pt===Cn||pt===Tn||pt===ba||pt===Xn||pt===xc||pt===vc,bt=q.getClearColor(),Et=q.getClearAlpha(),Ft=bt.r,yt=bt.g,Lt=bt.b;Mt?(m[0]=Ft,m[1]=yt,m[2]=Lt,m[3]=Et,k.clearBufferuiv(k.COLOR,0,m)):(x[0]=Ft,x[1]=yt,x[2]=Lt,x[3]=Et,k.clearBufferiv(k.COLOR,0,x))}else V|=k.COLOR_BUFFER_BIT}B&&(V|=k.DEPTH_BUFFER_BIT),$&&(V|=k.STENCIL_BUFFER_BIT),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),tt.dispose(),st.dispose(),Ut.dispose(),Vt.dispose(),le.dispose(),T.dispose(),ft.dispose(),Tt.dispose(),H.dispose(),N.dispose(),N.removeEventListener("sessionstart",Zt),N.removeEventListener("sessionend",Ze),mt&&(mt.dispose(),mt=null),Se.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=jt.autoReset,B=rt.enabled,$=rt.autoUpdate,V=rt.needsUpdate,J=rt.type;Bt(),jt.autoReset=R,rt.enabled=B,rt.autoUpdate=$,rt.needsUpdate=V,rt.type=J}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){const B=R.target;B.removeEventListener("dispose",at),Ot(B)}function Ot(R){Gt(R),Ut.remove(R)}function Gt(R){const B=Ut.get(R).programs;B!==void 0&&(B.forEach(function($){H.releaseProgram($)}),R.isShaderMaterial&&H.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,$,V,J,pt){B===null&&(B=Jt);const Mt=J.isMesh&&J.matrixWorld.determinant()<0,bt=Ch(R,B,$,V,J);St.setMaterial(V,Mt);let Et=$.index,Ft=1;if(V.wireframe===!0){if(Et=C.getWireframeAttribute($),Et===void 0)return;Ft=2}const yt=$.drawRange,Lt=$.attributes.position;let Qt=yt.start*Ft,ne=(yt.start+yt.count)*Ft;pt!==null&&(Qt=Math.max(Qt,pt.start*Ft),ne=Math.min(ne,(pt.start+pt.count)*Ft)),Et!==null?(Qt=Math.max(Qt,0),ne=Math.min(ne,Et.count)):Lt!=null&&(Qt=Math.max(Qt,0),ne=Math.min(ne,Lt.count));const Oe=ne-Qt;if(Oe<0||Oe===1/0)return;ft.setup(J,V,bt,$,Et);let sn,se=Q;if(Et!==null&&(sn=de.get(Et),se=dt,se.setIndex(sn)),J.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*Pt()),se.setMode(k.LINES)):se.setMode(k.TRIANGLES);else if(J.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),St.setLineWidth(zt*Pt()),J.isLineSegments?se.setMode(k.LINES):J.isLineLoop?se.setMode(k.LINE_LOOP):se.setMode(k.LINE_STRIP)}else J.isPoints?se.setMode(k.POINTS):J.isSprite&&se.setMode(k.TRIANGLES);if(J.isInstancedMesh)se.renderInstances(Qt,Oe,J.count);else if($.isInstancedBufferGeometry){const zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ur=Math.min($.instanceCount,zt);se.renderInstances(Qt,Oe,ur)}else se.render(Qt,Oe)},this.compile=function(R,B){function $(V,J,pt){V.transparent===!0&&V.side===Re&&V.forceSinglePass===!1?(V.side=Pe,V.needsUpdate=!0,gs(V,J,pt),V.side=Pn,V.needsUpdate=!0,gs(V,J,pt),V.side=Re):gs(V,J,pt)}p=st.get(R),p.init(),b.push(p),R.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights(g._useLegacyLights),R.traverse(function(V){const J=V.material;if(J)if(Array.isArray(J))for(let pt=0;pt<J.length;pt++){const Mt=J[pt];$(Mt,R,V)}else $(J,R,V)}),b.pop(),p=null};let Yt=null;function Le(R){Yt&&Yt(R)}function Zt(){Se.stop()}function Ze(){Se.start()}const Se=new Nc;Se.setAnimationLoop(Le),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(R){Yt=R,N.setAnimationLoop(R),R===null?Se.stop():Se.start()},N.addEventListener("sessionstart",Zt),N.addEventListener("sessionend",Ze),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(B),B=N.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,B,y),p=st.get(R,b.length),p.init(),b.push(p),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),et.setFromProjectionMatrix(xt),lt=this.localClippingEnabled,ht=gt.init(this.clippingPlanes,lt),v=tt.get(R,d.length),v.init(),d.push(v),Ga(R,B,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(j,K),this.info.render.frame++,ht===!0&&gt.beginShadows();const $=p.state.shadowsArray;if(rt.render($,R,B),ht===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),q.render(v,R),p.setupLights(g._useLegacyLights),B.isArrayCamera){const V=B.cameras;for(let J=0,pt=V.length;J<pt;J++){const Mt=V[J];Wa(v,R,Mt,Mt.viewport)}}else Wa(v,R,B);y!==null&&(Ct.updateMultisampleRenderTarget(y),Ct.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(g,R,B),ft.resetDefaultState(),A=-1,_=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Ga(R,B,$,V){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){V&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);const Mt=T.update(R),bt=R.material;bt.visible&&v.push(R,Mt,bt,$,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){const Mt=T.update(R),bt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Dt.copy(Mt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(bt)){const Et=Mt.groups;for(let Ft=0,yt=Et.length;Ft<yt;Ft++){const Lt=Et[Ft],Qt=bt[Lt.materialIndex];Qt&&Qt.visible&&v.push(R,Mt,Qt,$,Dt.z,Lt)}}else bt.visible&&v.push(R,Mt,bt,$,Dt.z,null)}}const pt=R.children;for(let Mt=0,bt=pt.length;Mt<bt;Mt++)Ga(pt[Mt],B,$,V)}function Wa(R,B,$,V){const J=R.opaque,pt=R.transmissive,Mt=R.transparent;p.setupLightsView($),ht===!0&&gt.setGlobalState(g.clippingPlanes,$),pt.length>0&&Rh(J,pt,B,$),V&&St.viewport(E.copy(V)),J.length>0&&ms(J,B,$),pt.length>0&&ms(pt,B,$),Mt.length>0&&ms(Mt,B,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Rh(R,B,$,V){const J=Rt.isWebGL2;mt===null&&(mt=new Kn(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")?ls:Cn,minFilter:os,samples:J?4:0})),g.getDrawingBufferSize(_t),J?mt.setSize(_t.x,_t.y):mt.setSize($s(_t.x),$s(_t.y));const pt=g.getRenderTarget();g.setRenderTarget(mt),g.getClearColor(P),I=g.getClearAlpha(),I<1&&g.setClearColor(16777215,.5),g.clear();const Mt=g.toneMapping;g.toneMapping=Rn,ms(R,$,V),Ct.updateMultisampleRenderTarget(mt),Ct.updateRenderTargetMipmap(mt);let bt=!1;for(let Et=0,Ft=B.length;Et<Ft;Et++){const yt=B[Et],Lt=yt.object,Qt=yt.geometry,ne=yt.material,Oe=yt.group;if(ne.side===Re&&Lt.layers.test(V.layers)){const sn=ne.side;ne.side=Pe,ne.needsUpdate=!0,Xa(Lt,$,V,Qt,ne,Oe),ne.side=sn,ne.needsUpdate=!0,bt=!0}}bt===!0&&(Ct.updateMultisampleRenderTarget(mt),Ct.updateRenderTargetMipmap(mt)),g.setRenderTarget(pt),g.setClearColor(P,I),g.toneMapping=Mt}function ms(R,B,$){const V=B.isScene===!0?B.overrideMaterial:null;for(let J=0,pt=R.length;J<pt;J++){const Mt=R[J],bt=Mt.object,Et=Mt.geometry,Ft=V===null?Mt.material:V,yt=Mt.group;bt.layers.test($.layers)&&Xa(bt,B,$,Et,Ft,yt)}}function Xa(R,B,$,V,J,pt){R.onBeforeRender(g,B,$,V,J,pt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(g,B,$,V,R,pt),J.transparent===!0&&J.side===Re&&J.forceSinglePass===!1?(J.side=Pe,J.needsUpdate=!0,g.renderBufferDirect($,B,V,J,R,pt),J.side=Pn,J.needsUpdate=!0,g.renderBufferDirect($,B,V,J,R,pt),J.side=Re):g.renderBufferDirect($,B,V,J,R,pt),R.onAfterRender(g,B,$,V,J,pt)}function gs(R,B,$){B.isScene!==!0&&(B=Jt);const V=Ut.get(R),J=p.state.lights,pt=p.state.shadowsArray,Mt=J.state.version,bt=H.getParameters(R,J.state,pt,B,$),Et=H.getProgramCacheKey(bt);let Ft=V.programs;V.environment=R.isMeshStandardMaterial?B.environment:null,V.fog=B.fog,V.envMap=(R.isMeshStandardMaterial?le:Vt).get(R.envMap||V.environment),Ft===void 0&&(R.addEventListener("dispose",at),Ft=new Map,V.programs=Ft);let yt=Ft.get(Et);if(yt!==void 0){if(V.currentProgram===yt&&V.lightsStateVersion===Mt)return qa(R,bt),yt}else bt.uniforms=H.getUniforms(R),R.onBuild($,bt,g),R.onBeforeCompile(bt,g),yt=H.acquireProgram(bt,Et),Ft.set(Et,yt),V.uniforms=bt.uniforms;const Lt=V.uniforms;(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=gt.uniform),qa(R,bt),V.needsLights=Lh(R),V.lightsStateVersion=Mt,V.needsLights&&(Lt.ambientLightColor.value=J.state.ambient,Lt.lightProbe.value=J.state.probe,Lt.directionalLights.value=J.state.directional,Lt.directionalLightShadows.value=J.state.directionalShadow,Lt.spotLights.value=J.state.spot,Lt.spotLightShadows.value=J.state.spotShadow,Lt.rectAreaLights.value=J.state.rectArea,Lt.ltc_1.value=J.state.rectAreaLTC1,Lt.ltc_2.value=J.state.rectAreaLTC2,Lt.pointLights.value=J.state.point,Lt.pointLightShadows.value=J.state.pointShadow,Lt.hemisphereLights.value=J.state.hemi,Lt.directionalShadowMap.value=J.state.directionalShadowMap,Lt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Lt.spotShadowMap.value=J.state.spotShadowMap,Lt.spotLightMatrix.value=J.state.spotLightMatrix,Lt.spotLightMap.value=J.state.spotLightMap,Lt.pointShadowMap.value=J.state.pointShadowMap,Lt.pointShadowMatrix.value=J.state.pointShadowMatrix);const Qt=yt.getUniforms(),ne=Ys.seqWithValue(Qt.seq,Lt);return V.currentProgram=yt,V.uniformsList=ne,yt}function qa(R,B){const $=Ut.get(R);$.outputColorSpace=B.outputColorSpace,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Ch(R,B,$,V,J){B.isScene!==!0&&(B=Jt),Ct.resetTextureUnits();const pt=B.fog,Mt=V.isMeshStandardMaterial?B.environment:null,bt=y===null?g.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:tn,Et=(V.isMeshStandardMaterial?le:Vt).get(V.envMap||Mt),Ft=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,yt=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,ne=!!$.morphAttributes.color;let Oe=Rn;V.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Oe=g.toneMapping);const sn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,se=sn!==void 0?sn.length:0,zt=Ut.get(V),ur=p.state.lights;if(ht===!0&&(lt===!0||R!==_)){const Ie=R===_&&V.id===A;gt.setState(V,R,Ie)}let re=!1;V.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ur.state.version||zt.outputColorSpace!==bt||J.isInstancedMesh&&zt.instancing===!1||!J.isInstancedMesh&&zt.instancing===!0||J.isSkinnedMesh&&zt.skinning===!1||!J.isSkinnedMesh&&zt.skinning===!0||J.isInstancedMesh&&zt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&zt.instancingColor===!1&&J.instanceColor!==null||zt.envMap!==Et||V.fog===!0&&zt.fog!==pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==gt.numPlanes||zt.numIntersection!==gt.numIntersection)||zt.vertexAlphas!==Ft||zt.vertexTangents!==yt||zt.morphTargets!==Lt||zt.morphNormals!==Qt||zt.morphColors!==ne||zt.toneMapping!==Oe||Rt.isWebGL2===!0&&zt.morphTargetsCount!==se)&&(re=!0):(re=!0,zt.__version=V.version);let Un=zt.currentProgram;re===!0&&(Un=gs(V,B,J));let Ya=!1,Hi=!1,fr=!1;const be=Un.getUniforms(),Nn=zt.uniforms;if(St.useProgram(Un.program)&&(Ya=!0,Hi=!0,fr=!0),V.id!==A&&(A=V.id,Hi=!0),Ya||_!==R){be.setValue(k,"projectionMatrix",R.projectionMatrix),be.setValue(k,"viewMatrix",R.matrixWorldInverse);const Ie=be.map.cameraPosition;Ie!==void 0&&Ie.setValue(k,Dt.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&be.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,Hi=!0,fr=!0)}if(J.isSkinnedMesh){be.setOptional(k,J,"bindMatrix"),be.setOptional(k,J,"bindMatrixInverse");const Ie=J.skeleton;Ie&&(Rt.floatVertexTextures?(Ie.boneTexture===null&&Ie.computeBoneTexture(),be.setValue(k,"boneTexture",Ie.boneTexture,Ct),be.setValue(k,"boneTextureSize",Ie.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const dr=$.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0&&Rt.isWebGL2===!0)&&D.update(J,$,Un),(Hi||zt.receiveShadow!==J.receiveShadow)&&(zt.receiveShadow=J.receiveShadow,be.setValue(k,"receiveShadow",J.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Nn.envMap.value=Et,Nn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Hi&&(be.setValue(k,"toneMappingExposure",g.toneMappingExposure),zt.needsLights&&Ph(Nn,fr),pt&&V.fog===!0&&it.refreshFogUniforms(Nn,pt),it.refreshMaterialUniforms(Nn,V,W,X,mt),Ys.upload(k,zt.uniformsList,Nn,Ct)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ys.upload(k,zt.uniformsList,Nn,Ct),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&be.setValue(k,"center",J.center),be.setValue(k,"modelViewMatrix",J.modelViewMatrix),be.setValue(k,"normalMatrix",J.normalMatrix),be.setValue(k,"modelMatrix",J.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ie=V.uniformsGroups;for(let pr=0,Ih=Ie.length;pr<Ih;pr++)if(Rt.isWebGL2){const ja=Ie[pr];Tt.update(ja,Un),Tt.bind(ja,Un)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Un}function Ph(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Lh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,B,$){Ut.get(R.texture).__webglTexture=B,Ut.get(R.depthTexture).__webglTexture=$;const V=Ut.get(R);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=$===void 0,V.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,B){const $=Ut.get(R);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,$=0){y=R,S=B,w=$;let V=!0,J=null,pt=!1,Mt=!1;if(R){const Et=Ut.get(R);Et.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(k.FRAMEBUFFER,null),V=!1):Et.__webglFramebuffer===void 0?Ct.setupRenderTarget(R):Et.__hasExternalTextures&&Ct.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);const Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Mt=!0);const yt=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(yt[B])?J=yt[B][$]:J=yt[B],pt=!0):Rt.isWebGL2&&R.samples>0&&Ct.useMultisampledRTT(R)===!1?J=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(yt)?J=yt[$]:J=yt,E.copy(R.viewport),L.copy(R.scissor),U=R.scissorTest}else E.copy(Z).multiplyScalar(W).floor(),L.copy(z).multiplyScalar(W).floor(),U=G;if(St.bindFramebuffer(k.FRAMEBUFFER,J)&&Rt.drawBuffers&&V&&St.drawBuffers(R,J),St.viewport(E),St.scissor(L),St.setScissorTest(U),pt){const Et=Ut.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,$)}else if(Mt){const Et=Ut.get(R.texture),Ft=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.__webglTexture,$||0,Ft)}A=-1},this.readRenderTargetPixels=function(R,B,$,V,J,pt,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(bt=bt[Mt]),bt){St.bindFramebuffer(k.FRAMEBUFFER,bt);try{const Et=R.texture,Ft=Et.format,yt=Et.type;if(Ft!==Ve&&ot.convert(Ft)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Lt=yt===ls&&(vt.has("EXT_color_buffer_half_float")||Rt.isWebGL2&&vt.has("EXT_color_buffer_float"));if(yt!==Cn&&ot.convert(yt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(yt===dn&&(Rt.isWebGL2||vt.has("OES_texture_float")||vt.has("WEBGL_color_buffer_float")))&&!Lt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-V&&$>=0&&$<=R.height-J&&k.readPixels(B,$,V,J,ot.convert(Ft),ot.convert(yt),pt)}finally{const Et=y!==null?Ut.get(y).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,Et)}}},this.copyFramebufferToTexture=function(R,B,$=0){const V=Math.pow(2,-$),J=Math.floor(B.image.width*V),pt=Math.floor(B.image.height*V);Ct.setTexture2D(B,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,R.x,R.y,J,pt),St.unbindTexture()},this.copyTextureToTexture=function(R,B,$,V=0){const J=B.image.width,pt=B.image.height,Mt=ot.convert($.format),bt=ot.convert($.type);Ct.setTexture2D($,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment),B.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,V,R.x,R.y,J,pt,Mt,bt,B.image.data):B.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,V,R.x,R.y,B.mipmaps[0].width,B.mipmaps[0].height,Mt,B.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,V,R.x,R.y,Mt,bt,B.image),V===0&&$.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),St.unbindTexture()},this.copyTextureToTexture3D=function(R,B,$,V,J=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const pt=R.max.x-R.min.x+1,Mt=R.max.y-R.min.y+1,bt=R.max.z-R.min.z+1,Et=ot.convert(V.format),Ft=ot.convert(V.type);let yt;if(V.isData3DTexture)Ct.setTexture3D(V,0),yt=k.TEXTURE_3D;else if(V.isDataArrayTexture)Ct.setTexture2DArray(V,0),yt=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);const Lt=k.getParameter(k.UNPACK_ROW_LENGTH),Qt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ne=k.getParameter(k.UNPACK_SKIP_PIXELS),Oe=k.getParameter(k.UNPACK_SKIP_ROWS),sn=k.getParameter(k.UNPACK_SKIP_IMAGES),se=$.isCompressedTexture?$.mipmaps[0]:$.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,se.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),$.isDataTexture||$.isData3DTexture?k.texSubImage3D(yt,J,B.x,B.y,B.z,pt,Mt,bt,Et,Ft,se.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(yt,J,B.x,B.y,B.z,pt,Mt,bt,Et,se.data)):k.texSubImage3D(yt,J,B.x,B.y,B.z,pt,Mt,bt,Et,Ft,se),k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,Oe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,sn),J===0&&V.generateMipmaps&&k.generateMipmap(yt),St.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?Ct.setTextureCube(R,0):R.isData3DTexture?Ct.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ct.setTexture2DArray(R,0):Ct.setTexture2D(R,0),St.unbindTexture()},this.resetState=function(){S=0,w=0,y=null,St.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(t){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!t}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$t?Yn:bc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Yn?$t:tn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class i0 extends n0{}i0.prototype.isWebGL1Renderer=!0;class Vc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new Vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class ex extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class nx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sa,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=je()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=je()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ee=new O;class Hc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}setX(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Wt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Je(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Je(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Je(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Je(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wt(e,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const gl=new O,_l=new qt,xl=new qt,s0=new O,vl=new kt,_i=new O,Wr=new en,Ml=new kt,Xr=new Fi;class ix extends Ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)_i.fromBufferAttribute(e,n),this.applyBoneTransform(n,_i),this.boundingBox.expandByPoint(_i)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new en),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)_i.fromBufferAttribute(e,n),this.applyBoneTransform(n,_i),this.boundingSphere.expandByPoint(_i)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(s),t.ray.intersectsSphere(Wr)!==!1&&(Ml.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(Ml),!(this.boundingBox!==null&&Xr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new qt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;_l.fromBufferAttribute(s.attributes.skinIndex,t),xl.fromBufferAttribute(s.attributes.skinWeight,t),gl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=xl.getComponent(r);if(a!==0){const o=_l.getComponent(r);vl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(s0.copy(gl).applyMatrix4(vl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class r0 extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gc extends Te{constructor(t=null,e=1,n=1,s,r,a,o,l,c=he,h=he,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yl=new kt,a0=new kt;class Wc{constructor(t=[],e=[]){this.uuid=je(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:a0;yl.multiplyMatrices(o,e[r]),yl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Wc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Ec(t),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Gc(e,t,t,Ve,dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this.boneTextureSize=t,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new r0),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Sl extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xi=new kt,bl=new kt,Fs=[],El=new gn,o0=new kt,ji=new Ce,Zi=new en;class sx extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),El.copy(t.boundingBox).applyMatrix4(xi),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),Zi.copy(t.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Zi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zi.copy(this.boundingSphere),Zi.applyMatrix4(n),t.ray.intersectsSphere(Zi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xi),bl.multiplyMatrices(n,xi),ji.matrixWorld=bl,ji.raycast(t,Fs);for(let a=0,o=Fs.length;a<o;a++){const l=Fs[a];l.instanceId=r,l.object=this,e.push(l)}Fs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class La extends Dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wl=new O,Tl=new O,Al=new kt,qr=new Fi,zs=new en;class Xc extends ee{constructor(t=new ye,e=new La){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wl.fromBufferAttribute(e,s-1),Tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wl.distanceTo(Tl);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;Al.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Al);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new O,h=new O,f=new O,u=new O,m=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){const d=Math.max(0,a.start),b=Math.min(x.count,a.start+a.count);for(let g=d,M=b-1;g<M;g+=m){const S=x.getX(g),w=x.getX(g+1);if(c.fromBufferAttribute(p,S),h.fromBufferAttribute(p,w),qr.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(u);A<t.near||A>t.far||e.push({distance:A,point:f.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let g=d,M=b-1;g<M;g+=m){if(c.fromBufferAttribute(p,g),h.fromBufferAttribute(p,g+1),qr.distanceSqToSegment(c,h,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const w=t.ray.origin.distanceTo(u);w<t.near||w>t.far||e.push({distance:w,point:f.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Rl=new O,Cl=new O;class qc extends Xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Rl.fromBufferAttribute(e,s),Cl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rl.distanceTo(Cl);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rx extends Xc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class la extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pl=new kt,ca=new Fi,Bs=new en,ks=new O;class Ll extends ee{constructor(t=new ye,e=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(s),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;Pl.copy(s).invert(),ca.copy(t.ray).applyMatrix4(Pl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=u,v=m;x<v;x++){const p=c.getX(x);ks.fromBufferAttribute(f,p),Il(ks,p,l,s,t,e,this)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,v=m;x<v;x++)ks.fromBufferAttribute(f,x),Il(ks,x,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Il(i,t,e,n,s,r,a){const o=ca.distanceSqToPoint(i);if(o<e){const l=new O;ca.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class Ia extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],m=[];let x=0;const v=[],p=n/2;let d=0;b(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(m,2));function b(){const M=new O,S=new O;let w=0;const y=(e-t)/n;for(let A=0;A<=r;A++){const _=[],E=A/r,L=E*(e-t)+t;for(let U=0;U<=s;U++){const P=U/s,I=P*l+o,F=Math.sin(I),X=Math.cos(I);S.x=L*F,S.y=-E*n+p,S.z=L*X,f.push(S.x,S.y,S.z),M.set(F,y,X).normalize(),u.push(M.x,M.y,M.z),m.push(P,1-E),_.push(x++)}v.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){const E=v[_][A],L=v[_+1][A],U=v[_+1][A+1],P=v[_][A+1];h.push(E,L,P),h.push(L,U,P),w+=6}c.addGroup(d,w,0),d+=w}function g(M){const S=x,w=new wt,y=new O;let A=0;const _=M===!0?t:e,E=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*E,0),u.push(0,E,0),m.push(.5,.5),x++;const L=x;for(let U=0;U<=s;U++){const I=U/s*l+o,F=Math.cos(I),X=Math.sin(I);y.x=_*X,y.y=p*E,y.z=_*F,f.push(y.x,y.y,y.z),u.push(0,E,0),w.x=F*.5+.5,w.y=X*.5*E+.5,m.push(w.x,w.y),x++}for(let U=0;U<s;U++){const P=S+U,I=L+U;M===!0?h.push(I,I+1,P):h.push(I+1,I,P),A+=3}c.addGroup(d,A,M===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da extends Ia{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Da(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yc extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new O,u=new O,m=[],x=[],v=[],p=[];for(let d=0;d<=n;d++){const b=[],g=d/n;let M=0;d===0&&a===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const w=S/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+g*o),f.y=t*Math.cos(a+g*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+g*o),x.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(w+M,1-g),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){const g=h[d][b+1],M=h[d][b],S=h[d+1][b],w=h[d+1][b+1];(d!==0||a>0)&&m.push(g,M,w),(d!==n-1||l<Math.PI)&&m.push(M,S,w)}this.setIndex(m),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class l0 extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ax extends l0{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class En extends Dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Sn(i,t,e){return jc(i)?new i.constructor(i.subarray(t,e!==void 0?e:i.length)):i.slice(t,e)}function Vs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function c0(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Dl(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function Zc(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class cr{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class h0 extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ro,endingEnd:Ro}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Co:r=t,o=2*e-n;break;case Po:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Co:a=t,l=2*n-e;break;case Po:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,d=-u*p+2*u*v-u*x,b=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*x+1,g=(-1-m)*p+(1.5+m)*v+.5*x,M=m*p-m*v;for(let S=0;S!==o;++S)r[S]=d*a[h+S]+b*a[c+S]+g*a[l+S]+M*a[f+S];return r}}class u0 extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}}class f0 extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class nn{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new f0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new u0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new h0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Zs:e=this.InterpolantFactoryMethodLinear;break;case yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=Sn(n,r,a),this.values=Sn(this.values,r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jc(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=Sn(this.times),e=Sn(this.values),n=this.getValueSize(),s=this.getInterpolation()===yr,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{const f=o*n,u=f-n,m=f+n;for(let x=0;x!==n;++x){const v=e[f+x];if(v!==e[u+x]||v!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=Sn(t,0,a),this.values=Sn(e,0,a*n)):(this.times=t,this.values=e),this}clone(){const t=Sn(this.times,0),e=Sn(this.values,0),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Zs;class ki extends nn{}ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=js;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Kc extends nn{}Kc.prototype.ValueTypeName="color";class Js extends nn{}Js.prototype.ValueTypeName="number";class d0 extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}}class us extends nn{InterpolantFactoryMethodLinear(t){return new d0(this.times,this.values,this.getValueSize(),t)}}us.prototype.ValueTypeName="quaternion";us.prototype.DefaultInterpolation=Zs;us.prototype.InterpolantFactoryMethodSmooth=void 0;class Vi extends nn{}Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=js;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends nn{}Qs.prototype.ValueTypeName="vector";class ox{constructor(t,e=-1,n,s=Mu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=je(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(m0(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=c0(l);l=Dl(l,1,h),c=Dl(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Js(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(r);if(h&&h.length>1){const f=h[1];let u=s[f];u||(s[f]=u=[]),u.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,m,x,v){if(m.length!==0){const p=[],d=[];Zc(m,p,d,x),p.length!==0&&v.push(new f(u,p,d))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const m={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let v=0;v<u[x].morphTargets.length;v++)m[u[x].morphTargets[v]]=-1;for(const v in m){const p=[],d=[];for(let b=0;b!==u[x].morphTargets.length;++b){const g=u[x];p.push(g.time),d.push(g.morphTarget===v?1:0)}s.push(new Js(".morphTargetInfluence["+v+"]",p,d))}l=m.length*a}else{const m=".bones["+e[f].name+"]";n(Qs,m+".position",u,"pos",s),n(us,m+".quaternion",u,"rot",s),n(Qs,m+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function p0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return Kc;case"quaternion":return us;case"bool":case"boolean":return ki;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=p0(i.type);if(i.times===void 0){const e=[],n=[];Zc(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Ni={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class g0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}}const _0=new g0;class fs{constructor(t){this.manager=t!==void 0?t:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const un={};class x0 extends Error{constructor(t,e){super(t),this.response=e}}class lx extends fs{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ni.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(un[t]!==void 0){un[t].push({onLoad:e,onProgress:n,onError:s});return}un[t]=[],un[t].push({onLoad:e,onProgress:n,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=un[t],f=c.body.getReader(),u=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),m=u?parseInt(u):0,x=m!==0;let v=0;const p=new ReadableStream({start(d){b();function b(){f.read().then(({done:g,value:M})=>{if(g)d.close();else{v+=M.byteLength;const S=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let w=0,y=h.length;w<y;w++){const A=h[w];A.onProgress&&A.onProgress(S)}d.enqueue(M),b()}})}}});return new Response(p)}else throw new x0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(u);return c.arrayBuffer().then(x=>m.decode(x))}}}).then(c=>{Ni.add(t,c);const h=un[t];delete un[t];for(let f=0,u=h.length;f<u;f++){const m=h[f];m.onLoad&&m.onLoad(c)}}).catch(c=>{const h=un[t];if(h===void 0)throw this.manager.itemError(t),c;delete un[t];for(let f=0,u=h.length;f<u;f++){const m=h[f];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class v0 extends fs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ni.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=cs("img");function l(){h(),Ni.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class cx extends fs{constructor(t){super(t)}load(t,e,n,s){const r=new Te,a=new v0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ds extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class hx extends ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yr=new kt,Ul=new O,Nl=new O;class Ua{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class M0 extends Ua{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Di*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ux extends ds{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new M0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ol=new kt,Ki=new O,jr=new O;class y0 extends Ua{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ki.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ki),jr.copy(n.position),jr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jr),n.updateMatrixWorld(),s.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Ol.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol)}}class fx extends ds{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class S0 extends Ua{constructor(){super(new Oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dx extends ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new S0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class px extends ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class mx{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class gx extends fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ni.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){Ni.add(t,l),e&&e(l),r.manager.itemEnd(t)}).catch(function(l){s&&s(l),r.manager.itemError(t),r.manager.itemEnd(t)}),r.manager.itemStart(t)}}const Na="\\[\\]\\.:\\/",b0=new RegExp("["+Na+"]","g"),Oa="[^"+Na+"]",E0="[^"+Na.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Oa),T0=/(WCOD+)?/.source.replace("WCOD",E0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oa),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oa),C0=new RegExp("^"+w0+T0+A0+R0+"$"),P0=["material","materials","bones","map"];class L0{constructor(t,e,n){const s=n||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Xt{constructor(t,e,n){this.path=e,this.parsedPath=n||Xt.parseTrackName(e),this.node=Xt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Xt.Composite(t,e,n):new Xt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(t){const e=C0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Xt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xt.Composite=L0;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _x{constructor(t,e,n=0,s=1/0){this.ray=new Fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ha(t,this,n,e),n.sort(Fl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ha(t[s],this,n,e);return n.sort(Fl),n}}function Fl(i,t){return i.distance-t.distance}function ha(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)ha(s[r],t,e,!0)}}class zl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Hs=new O,te=new Aa;class xx extends qc{constructor(t){const e=new ye,n=new La({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(x,v){l(x),l(v)}function l(x){s.push(0,0,0),r.push(0,0,0),a[x]===void 0&&(a[x]=[]),a[x].push(s.length/3-1)}e.setAttribute("position",new me(s,3)),e.setAttribute("color",new me(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const c=new At(16755200),h=new At(16711680),f=new At(43775),u=new At(16777215),m=new At(3355443);this.setColors(c,h,f,u,m)}setColors(t,e,n,s,r){const o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap,n=1,s=1;te.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),ie("c",e,t,te,0,0,-1),ie("t",e,t,te,0,0,1),ie("n1",e,t,te,-n,-s,-1),ie("n2",e,t,te,n,-s,-1),ie("n3",e,t,te,-n,s,-1),ie("n4",e,t,te,n,s,-1),ie("f1",e,t,te,-n,-s,1),ie("f2",e,t,te,n,-s,1),ie("f3",e,t,te,-n,s,1),ie("f4",e,t,te,n,s,1),ie("u1",e,t,te,n*.7,s*1.1,-1),ie("u2",e,t,te,-n*.7,s*1.1,-1),ie("u3",e,t,te,0,s*2,-1),ie("cf1",e,t,te,-n,0,1),ie("cf2",e,t,te,n,0,1),ie("cf3",e,t,te,0,-s,1),ie("cf4",e,t,te,0,s,1),ie("cn1",e,t,te,-n,0,-1),ie("cn2",e,t,te,n,0,-1),ie("cn3",e,t,te,0,-s,-1),ie("cn4",e,t,te,0,s,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function ie(i,t,e,n,s,r,a){Hs.set(s,r,a).unproject(n);const o=t[i];if(o!==void 0){const l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Hs.x,Hs.y,Hs.z)}}const Gs=new gn;class vx extends qc{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(8*3),r=new ye;r.setIndex(new Me(n,1)),r.setAttribute("position",new Me(s,3)),super(r,new La({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Gs.setFromObject(this.object),Gs.isEmpty())return;const e=Gs.min,n=Gs.max,s=this.geometry.attributes.position,r=s.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);const Bl={type:"change"},Zr={type:"start"},kl={type:"end"},Ws=new Fi,Vl=new bn,I0=Math.cos(70*qu.DEG2RAD);class Mx extends Jn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qn.ROTATE,MIDDLE:Qn.DOLLY,RIGHT:Qn.PAN},this.touches={ONE:ti.ROTATE,TWO:ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",T),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",T),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Bl),n.update(),r=s.NONE},this.update=function(){const D=new O,Q=new Ln().setFromUnitVectors(t.up,new O(0,1,0)),dt=Q.clone().invert(),ot=new O,ft=new Ln,Tt=new O,Bt=2*Math.PI;return function(ut=null){const Y=n.object.position;D.copy(Y).sub(n.target),D.applyQuaternion(Q),o.setFromVector3(D),n.autoRotate&&r===s.NONE&&L(_(ut)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let nt=n.minAzimuthAngle,at=n.maxAzimuthAngle;isFinite(nt)&&isFinite(at)&&(nt<-Math.PI?nt+=Bt:nt>Math.PI&&(nt-=Bt),at<-Math.PI?at+=Bt:at>Math.PI&&(at-=Bt),nt<=at?o.theta=Math.max(nt,Math.min(at,o.theta)):o.theta=o.theta>(nt+at)/2?Math.max(nt,o.theta):Math.min(at,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.zoomToCursor&&w||n.object.isOrthographicCamera?o.radius=K(o.radius):o.radius=K(o.radius*c),D.setFromSpherical(o),D.applyQuaternion(dt),Y.copy(n.target).add(D),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Ot=!1;if(n.zoomToCursor&&w){let Gt=null;if(n.object.isPerspectiveCamera){const Yt=D.length();Gt=K(Yt*c);const Le=Yt-Gt;n.object.position.addScaledVector(M,Le),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const Yt=new O(S.x,S.y,0);Yt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ot=!0;const Le=new O(S.x,S.y,0);Le.unproject(n.object),n.object.position.sub(Le).add(Yt),n.object.updateMatrixWorld(),Gt=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Gt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Gt).add(n.object.position):(Ws.origin.copy(n.object.position),Ws.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ws.direction))<I0?t.lookAt(n.target):(Vl.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ws.intersectPlane(Vl,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ot=!0);return c=1,w=!1,Ot||ot.distanceToSquared(n.object.position)>a||8*(1-ft.dot(n.object.quaternion))>a||Tt.distanceToSquared(n.target)>0?(n.dispatchEvent(Bl),ot.copy(n.object.position),ft.copy(n.object.quaternion),Tt.copy(n.target),Ot=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",tt),n.domElement.removeEventListener("pointerdown",Ut),n.domElement.removeEventListener("pointercancel",Vt),n.domElement.removeEventListener("wheel",C),n.domElement.removeEventListener("pointermove",Ct),n.domElement.removeEventListener("pointerup",Vt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",T),n._domElementKeyEvents=null)};const n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const a=1e-6,o=new zl,l=new zl;let c=1;const h=new O,f=new wt,u=new wt,m=new wt,x=new wt,v=new wt,p=new wt,d=new wt,b=new wt,g=new wt,M=new O,S=new wt;let w=!1;const y=[],A={};function _(D){return D!==null?2*Math.PI/60*n.autoRotateSpeed*D:2*Math.PI/60/60*n.autoRotateSpeed}function E(){return Math.pow(.95,n.zoomSpeed)}function L(D){l.theta-=D}function U(D){l.phi-=D}const P=function(){const D=new O;return function(dt,ot){D.setFromMatrixColumn(ot,0),D.multiplyScalar(-dt),h.add(D)}}(),I=function(){const D=new O;return function(dt,ot){n.screenSpacePanning===!0?D.setFromMatrixColumn(ot,1):(D.setFromMatrixColumn(ot,0),D.crossVectors(n.object.up,D)),D.multiplyScalar(dt),h.add(D)}}(),F=function(){const D=new O;return function(dt,ot){const ft=n.domElement;if(n.object.isPerspectiveCamera){const Tt=n.object.position;D.copy(Tt).sub(n.target);let Bt=D.length();Bt*=Math.tan(n.object.fov/2*Math.PI/180),P(2*dt*Bt/ft.clientHeight,n.object.matrix),I(2*ot*Bt/ft.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(P(dt*(n.object.right-n.object.left)/n.object.zoom/ft.clientWidth,n.object.matrix),I(ot*(n.object.top-n.object.bottom)/n.object.zoom/ft.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function X(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function W(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(D){if(!n.zoomToCursor)return;w=!0;const Q=n.domElement.getBoundingClientRect(),dt=D.clientX-Q.left,ot=D.clientY-Q.top,ft=Q.width,Tt=Q.height;S.x=dt/ft*2-1,S.y=-(ot/Tt)*2+1,M.set(S.x,S.y,1).unproject(n.object).sub(n.object.position).normalize()}function K(D){return Math.max(n.minDistance,Math.min(n.maxDistance,D))}function Z(D){f.set(D.clientX,D.clientY)}function z(D){j(D),d.set(D.clientX,D.clientY)}function G(D){x.set(D.clientX,D.clientY)}function et(D){u.set(D.clientX,D.clientY),m.subVectors(u,f).multiplyScalar(n.rotateSpeed);const Q=n.domElement;L(2*Math.PI*m.x/Q.clientHeight),U(2*Math.PI*m.y/Q.clientHeight),f.copy(u),n.update()}function ht(D){b.set(D.clientX,D.clientY),g.subVectors(b,d),g.y>0?X(E()):g.y<0&&W(E()),d.copy(b),n.update()}function lt(D){v.set(D.clientX,D.clientY),p.subVectors(v,x).multiplyScalar(n.panSpeed),F(p.x,p.y),x.copy(v),n.update()}function mt(D){j(D),D.deltaY<0?W(E()):D.deltaY>0&&X(E()),n.update()}function xt(D){let Q=!1;switch(D.code){case n.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?U(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),Q=!0;break;case n.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?U(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),Q=!0;break;case n.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?L(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),Q=!0;break;case n.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?L(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),Q=!0;break}Q&&(D.preventDefault(),n.update())}function _t(){if(y.length===1)f.set(y[0].pageX,y[0].pageY);else{const D=.5*(y[0].pageX+y[1].pageX),Q=.5*(y[0].pageY+y[1].pageY);f.set(D,Q)}}function Dt(){if(y.length===1)x.set(y[0].pageX,y[0].pageY);else{const D=.5*(y[0].pageX+y[1].pageX),Q=.5*(y[0].pageY+y[1].pageY);x.set(D,Q)}}function Jt(){const D=y[0].pageX-y[1].pageX,Q=y[0].pageY-y[1].pageY,dt=Math.sqrt(D*D+Q*Q);d.set(0,dt)}function Pt(){n.enableZoom&&Jt(),n.enablePan&&Dt()}function k(){n.enableZoom&&Jt(),n.enableRotate&&_t()}function oe(D){if(y.length==1)u.set(D.pageX,D.pageY);else{const dt=q(D),ot=.5*(D.pageX+dt.x),ft=.5*(D.pageY+dt.y);u.set(ot,ft)}m.subVectors(u,f).multiplyScalar(n.rotateSpeed);const Q=n.domElement;L(2*Math.PI*m.x/Q.clientHeight),U(2*Math.PI*m.y/Q.clientHeight),f.copy(u)}function vt(D){if(y.length===1)v.set(D.pageX,D.pageY);else{const Q=q(D),dt=.5*(D.pageX+Q.x),ot=.5*(D.pageY+Q.y);v.set(dt,ot)}p.subVectors(v,x).multiplyScalar(n.panSpeed),F(p.x,p.y),x.copy(v)}function Rt(D){const Q=q(D),dt=D.pageX-Q.x,ot=D.pageY-Q.y,ft=Math.sqrt(dt*dt+ot*ot);b.set(0,ft),g.set(0,Math.pow(b.y/d.y,n.zoomSpeed)),X(g.y),d.copy(b)}function St(D){n.enableZoom&&Rt(D),n.enablePan&&vt(D)}function jt(D){n.enableZoom&&Rt(D),n.enableRotate&&oe(D)}function Ut(D){n.enabled!==!1&&(y.length===0&&(n.domElement.setPointerCapture(D.pointerId),n.domElement.addEventListener("pointermove",Ct),n.domElement.addEventListener("pointerup",Vt)),st(D),D.pointerType==="touch"?H(D):le(D))}function Ct(D){n.enabled!==!1&&(D.pointerType==="touch"?it(D):de(D))}function Vt(D){gt(D),y.length===0&&(n.domElement.releasePointerCapture(D.pointerId),n.domElement.removeEventListener("pointermove",Ct),n.domElement.removeEventListener("pointerup",Vt)),n.dispatchEvent(kl),r=s.NONE}function le(D){let Q;switch(D.button){case 0:Q=n.mouseButtons.LEFT;break;case 1:Q=n.mouseButtons.MIDDLE;break;case 2:Q=n.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case Qn.DOLLY:if(n.enableZoom===!1)return;z(D),r=s.DOLLY;break;case Qn.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enablePan===!1)return;G(D),r=s.PAN}else{if(n.enableRotate===!1)return;Z(D),r=s.ROTATE}break;case Qn.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enableRotate===!1)return;Z(D),r=s.ROTATE}else{if(n.enablePan===!1)return;G(D),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Zr)}function de(D){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;et(D);break;case s.DOLLY:if(n.enableZoom===!1)return;ht(D);break;case s.PAN:if(n.enablePan===!1)return;lt(D);break}}function C(D){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(D.preventDefault(),n.dispatchEvent(Zr),mt(D),n.dispatchEvent(kl))}function T(D){n.enabled===!1||n.enablePan===!1||xt(D)}function H(D){switch(rt(D),y.length){case 1:switch(n.touches.ONE){case ti.ROTATE:if(n.enableRotate===!1)return;_t(),r=s.TOUCH_ROTATE;break;case ti.PAN:if(n.enablePan===!1)return;Dt(),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ti.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Pt(),r=s.TOUCH_DOLLY_PAN;break;case ti.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;k(),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Zr)}function it(D){switch(rt(D),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;oe(D),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;vt(D),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;St(D),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;jt(D),n.update();break;default:r=s.NONE}}function tt(D){n.enabled!==!1&&D.preventDefault()}function st(D){y.push(D)}function gt(D){delete A[D.pointerId];for(let Q=0;Q<y.length;Q++)if(y[Q].pointerId==D.pointerId){y.splice(Q,1);return}}function rt(D){let Q=A[D.pointerId];Q===void 0&&(Q=new wt,A[D.pointerId]=Q),Q.set(D.pageX,D.pageY)}function q(D){const Q=D.pointerId===y[0].pointerId?y[1]:y[0];return A[Q.pointerId]}n.domElement.addEventListener("contextmenu",tt),n.domElement.addEventListener("pointerdown",Ut),n.domElement.addEventListener("pointercancel",Vt),n.domElement.addEventListener("wheel",C,{passive:!1}),this.update()}}const Hn=Object.freeze([["snowMountain","Alta montaña nevada","cold","alpine","granite","Tundra"],["tundra","Tundra","polar","plain","mixed","Tundra"],["taiga","Taiga","coldWet","hills","mixed","Tundra"],["dryMountain","Montaña árida","arid","mountain","sandstone","Desert"],["temperate","Bosque templado","temperateWet","hills","limestone","Temperate"],["prairie","Pradera","temperate","plain","sedimentary","Temperate"],["steppe","Estepa","continentalDry","plateau","sedimentary","Temperate"],["mediterranean","Bosque mediterráneo","mediterranean","hills","limestone","Temperate"],["desert","Desierto","hotArid","plain","sandstone","Desert"],["canyon","Cañones","arid","canyon","sandstone","Desert"],["savanna","Sabana","tropicalDry","plain","mixed","Temperate"],["jungle","Selva","tropicalWet","hills","mixed","Jungle"],["swamp","Pantano","temperateWet","lowland","clay","Temperate"],["islands","Archipiélago","temperate","islands","mixed","Temperate"],["volcanic","Región volcánica","variable","volcanic","volcanic","Volcanic"],["glacier","Glaciar","polar","alpine","granite","Tundra"]].map(([i,t,e,n,s,r])=>Object.freeze({id:i,label:t,climate:e,relief:n,geology:s,biome:r}))),tr=new Map(Hn.map(i=>[i.id,i])),$c=()=>{throw new Error("invalidRegionalProfile")},Ti=(i,t,e)=>{let n=Math.imul(t|0,73856093)^Math.imul(e|0,19349663)^Math.imul(i|0,83492791);return n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296},D0=Object.freeze([{id:"snowMountain",weight:60},{id:"volcanic",weight:20},{id:"temperate",weight:20}].map(Object.freeze));function Jc(i,t=$c,e=0){if(e>4)return t();if(i==null)return null;if(typeof i!="object"||i.version!==1||!["all","random","custom"].includes(i.mode)||!Array.isArray(i.regions)||!i.regions.length||i.regions.length>Hn.length)return t();const n=new Set,s=[];let r=0;for(const u of i.regions){if(!u||!tr.has(u.id)||n.has(u.id)||!Number.isInteger(u.weight)||u.weight<1||u.weight>100)return t();n.add(u.id),r+=u.weight,s.push({id:u.id,weight:u.weight})}if(r!==100)return t();let a=null;if(i.protectedBounds!=null){const u=i.protectedBounds;if(!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3])return t();a=[...u]}if(i.reliefVersion!==void 0&&i.reliefVersion!==1)return t();let o=null;if(i.reliefProtectedBounds!=null){const u=i.reliefProtectedBounds;if(i.reliefVersion!==1||!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3])return t();o=[...u]}if(i.geologyVersion!==void 0&&i.geologyVersion!==1)return t();let l=null;if(i.geologyProtectedBounds!=null){const u=i.geologyProtectedBounds;if(i.geologyVersion!==1||!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3])return t();l=[...u]}if(i.cavesVersion!==void 0&&(i.cavesVersion!==1||i.geologyVersion!==1||i.reliefVersion!==1))return t();let c=null;if(i.cavesProtectedBounds!=null){const u=i.cavesProtectedBounds;if(i.cavesVersion!==1||!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3])return t();c=[...u]}if(i.volcanoVersion!==void 0&&(i.volcanoVersion!==1||i.cavesVersion!==1))return t();let h=null;if(i.volcanoProtectedBounds!=null){const u=i.volcanoProtectedBounds;if(i.volcanoVersion!==1||!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3])return t();h=[...u]}if(i.hydrologyVersion!==void 0&&(i.hydrologyVersion!==1||i.reliefVersion!==1))return t();let f={};if(i.evolutionBounds!==void 0){const u=i.evolutionBounds;if(!Array.isArray(u)||u.length!==4||!u.every(m=>Number.isSafeInteger(m)&&Math.abs(m)<=1000200)||u[0]>u[2]||u[1]>u[3]||!Object.hasOwn(i,"previousProfile")||i.previousProfile===void 0)return t();f={evolutionBounds:[...u],previousProfile:Jc(i.previousProfile,t,e+1)}}else if(i.previousProfile!==void 0)return t();return i.watershedVersion!==void 0&&(i.watershedVersion!==1||i.hydrologyVersion!==1)||i.processVersion!==void 0&&(![2,3].includes(i.processVersion)||i.processVersion===3&&i.watershedVersion!==1||i.hydrologyVersion!==1||i.volcanoVersion!==1)?t():{...f,...i.watershedVersion===1?{watershedVersion:1}:{},...i.processVersion?{processVersion:i.processVersion}:{},version:1,mode:i.mode,regions:s,protectedBounds:a,...i.hydrologyVersion===1?{hydrologyVersion:1}:{},...i.reliefVersion===1?{reliefVersion:1,reliefProtectedBounds:o}:{},...i.geologyVersion===1?{geologyVersion:1,geologyProtectedBounds:l}:{},...i.cavesVersion===1?{cavesVersion:1,cavesProtectedBounds:c}:{},...i.volcanoVersion===1?{volcanoVersion:1,volcanoProtectedBounds:h}:{}}}function yx(i,t,e=D0){let n;if(i==="custom")n=e;else if(i==="all"){const s=Hn.length;n=Hn.map((r,a)=>({id:r.id,weight:Math.floor(100/s)+(a<100%s?1:0)}))}else if(i==="random"){const s=3+Math.floor(Ti(t,7,9)*5),r=[...Hn].sort((o,l)=>Ti(t,Hn.indexOf(o),11)-Ti(t,Hn.indexOf(l),11)).slice(0,s);let a=100;n=r.map((o,l)=>{const c=s-l-1,h=c?Math.max(1,Math.min(a-c,Math.floor(a/(c+1)*(.6+Ti(t,l,31)*.8)))):a;return a-=h,{id:o.id,weight:h}})}else return $c();return Jc({version:1,mode:i,regions:n,protectedBounds:null,reliefVersion:1,geologyVersion:1,cavesVersion:1,volcanoVersion:1})}function Sx(i,t=[]){var c,h,f,u,m,x,v,p,d,b,g,M,S,w,y,A;let e=1/0,n=1/0,s=-1/0,r=-1/0;const a=(_,E)=>{!Number.isFinite(_)||!Number.isFinite(E)||(e=Math.min(e,_),n=Math.min(n,E),s=Math.max(s,_),r=Math.max(r,E))},o=_=>{const[E,L]=_.split(",").map(Number);a(E*32,L*32),a(E*32+31,L*32+31)};for(const _ of[...((c=i.exploration)==null?void 0:c.explored)||[],...t])o(_);for(const _ of Object.keys(i.world.blocks||{})){const[E,L,U,,P]=_.split(",").map(Number);a(E+U,L+P)}for(const _ of Object.keys(i.world.stations||{})){const[E,,L]=_.split(",").map(Number);a(E,L)}for(const _ of[(h=i.player)==null?void 0:h.position,(f=i.player)==null?void 0:f.respawnPoint])_&&a(_[0],_[2]);for(const _ of((u=i.exploration)==null?void 0:u.markers)||[])a(_.x,_.z);for(const _ of((m=i.exploration)==null?void 0:m.visitedPois)||[]){const[,E,L]=_.split(":");o(E+","+L)}const l=i.world.hydrology||{};for(const _ of[l.cells,l.flows,l.suppressed,l.pressure,l.pressureInlets,l.pressureDrains,(x=l.environment)==null?void 0:x.water,(v=l.environment)==null?void 0:v.snow,(p=l.environment)==null?void 0:p.soil,(d=l.environment)==null?void 0:d.ash,(b=l.environment)==null?void 0:b.aquifer,l.regionalLava,l.regionalLavaTerrain,l.regionalLavaSources,(g=l.basins)==null?void 0:g.columns,(M=l.basins)==null?void 0:M.displaced,(S=l.basins)==null?void 0:S.continuity,(w=l.basins)==null?void 0:w.riverFrontier,(y=l.basins)==null?void 0:y.cooling])for(const E of _||[])a(E[0],E[1]);for(const _ of l.pressureDrains||[])a(_[2],_[3]);return(A=l.basins)!=null&&A.focus&&a(...l.basins.focus),Number.isFinite(e)||a(32,32),[Math.floor(e/32)*32-128,Math.floor(n/32)*32-128,Math.floor(s/32)*32+159,Math.floor(r/32)*32+159]}const Hl=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Zn=8192;function Qc(i,t,e,n){const s=i.protectedBounds,r=i.regions;let a=0;if(s){const c=r.findIndex(h=>h.id==="temperate");c>=0&&(a=c)}const o=s?s[3]+97:0,l=190*Math.sin(e/260+t*.013)+100*Math.sin(e/93+t*.037);return{start:a,p:((n-o+l)%Zn+Zn)%Zn}}function ua(i,t,e,n){if(i=In(i,e,n),!i)return null;const s=i.protectedBounds;if(s){const h=Math.max(s[0]-e,0,e-s[2],s[1]-n,0,n-s[3]);if(h<=0||h<96&&Ti(t,e,n)>=h/96)return null}const r=i.regions,{start:a,p:o}=Qc(i,t,e,n),l=Zn;let c=(o/l*100+(Ti(t,e,n)-.5)*96/l*100+100)%100;for(let h=0;h<r.length;h++){const f=r[(h+a)%r.length];if(c<f.weight)return tr.get(f.id);c-=f.weight}return tr.get(r[a].id)}function bx(i,t,e,n,s){var r;return((r=ua(i,t,e,n))==null?void 0:r.biome)??s}function Fa(i,t,e,n){if(i=In(i,e,n),!i)return[{region:null,weight:1}];const s=i.protectedBounds,r=s?Math.max(s[0]-e,0,e-s[2],s[1]-n,0,n-s[3]):96;if(r<=0)return[{region:null,weight:1}];const a=Hl(r/96),o=i.regions,{start:l,p:c}=Qc(i,t,e,n),h=48,f=[];a<1&&f.push({region:null,weight:1-a});const u=x=>Hl((x+h)/(2*h));let m=0;for(let x=0;x<o.length;x++){const v=o[(x+l)%o.length],p=m+v.weight/100*Zn;let d=0;for(const b of[-Zn,0,Zn])d+=u(p+b-c)-u(m+b-c);d>1e-10&&f.push({region:tr.get(v.id),weight:d*a}),m=p}return f}function za(i,t,e){const n=i==null?void 0:i.evolutionBounds;return n?Math.max(n[0]-t,0,t-n[2],n[1]-e,0,e-n[3]):1/0}function In(i,t,e){for(;i!=null&&i.evolutionBounds&&za(i,t,e)<=0;)i=i.previousProfile;return i}function th(i,t,e){const n=In(i,t,e);return(n==null?void 0:n.hydrologyVersion)===1&&(!n.evolutionBounds||za(n,t,e)>=96)}const U0=.4,eh=1.01,Kr=()=>(typeof performance>"u"?Date.now():performance.now())*.001,N0=i=>Math.max(0,Math.min(1,i));function Gl(i,t){if(!i)return null;const e=i.duration>0?N0((t-i.start)/i.duration):1,n=e*e*(3-2*e);return i.from+(i.to-i.from)*n}class O0{constructor(){Gi(this,"records",new Map);Gi(this,"owners",new Map);Gi(this,"aliases",new Map)}begin(t){this.pending=new Set,this.owner=t}target(t,e,n,s=e,r=U0){var o,l;(o=this.pending)==null||o.add(t);let a=this.records.get(t);if(a)Math.abs(a.to-e)>1e-7&&(a.from=Gl(a,n),a.to=e,a.start=n,a.duration=r);else{const c=(l=/^(surface|cave):[^:]+/.exec(t))==null?void 0:l[0];if(c){let h=null;for(const f of this.aliases.get(c)||[]){const u=this.records.get(f);u&&Math.abs(u.to-e)<eh&&(!h||Math.abs(u.to-e)<Math.abs(h.to-e))&&(h=u)}h&&(s=Gl(h,n)),this.aliases.has(c)||this.aliases.set(c,new Set),this.aliases.get(c).add(t)}a={from:s,to:e,start:n,duration:r,owners:new Set,alias:c},this.records.set(t,a)}return this.owner!==void 0&&a.owners.add(this.owner),a}end(){const t=this.owners.get(this.owner)||new Set;for(const e of t)this.pending.has(e)||this.drop(e,this.owner);this.owners.set(this.owner,this.pending),this.pending=null,this.owner=void 0}drop(t,e){const n=this.records.get(t);if(n&&(n.owners.delete(e),!n.owners.size&&(this.records.delete(t),n.alias))){const s=this.aliases.get(n.alias);s==null||s.delete(t),s!=null&&s.size||this.aliases.delete(n.alias)}}release(t){for(const e of this.owners.get(t)||[])this.drop(e,t);this.owners.delete(t)}clear(){this.records.clear(),this.owners.clear(),this.aliases.clear()}}function nh(i,t){return!!i&&!!t&&i.open!==!1&&t.open!==!1&&!i.drying&&!t.drying&&i.kind!=="frozen"&&t.kind!=="frozen"&&i.kind!=="lava"&&t.kind!=="lava"&&Math.abs(i.top-t.top)<eh&&Math.min(i.top,t.top)>Math.max(i.bottom,t.bottom)+.001}function F0(i,t,e,n,s,r=null){var j,K;const a=i+e*.5,o=t+n*.5,l=`${i},${t},${a},${o}`;if(r!=null&&r.has(l))return r.get(l);const c=[];for(const Z of[Math.floor(o),Math.ceil(o)])for(const z of[Math.floor(a),Math.ceil(a)]){const G=s(z,Z);G&&c.push({x:z,z:Z,water:G})}const h=c.findIndex(Z=>Z.x===i&&Z.z===t);if(h<0)return null;let f=1<<h;const u=[h];for(const Z of u)for(let z=0;z<c.length;z++){if(f&1<<z)continue;const G=c[Z],et=c[z];Math.abs(G.x-et.x)+Math.abs(G.z-et.z)!==1||!nh(G.water,et.water)||(f|=1<<z,u.push(z))}let m=0,x=0,v=-1/0,p=0,d=0,b=0,g=0,M=0,S=0,w=0,y=0,A=0,_=0;const E=[],L=[],U=[];for(let Z=0;Z<c.length;Z++)if(f&1<<Z){const z=c[Z],G=z.water;E.push(z),m++,x+=G.top,v=Math.max(v,G.bottom+.001),z.x>a?(d+=G.top,S++):(p+=G.top,M++),z.z>o?(g+=G.top,y++):(b+=G.top,w++),A+=((j=G.flow)==null?void 0:j[0])||0,_+=((K=G.flow)==null?void 0:K[1])||0,L.push([z.x,z.z,G.bottom]),U.push(`${z.x},${z.z}@${G.bottom}`)}const P=Math.max(v,x/m),I=(S?d/S:P)-(M?p/M:P),F=(y?g/y:P)-(w?b/w:P),X=Math.hypot(I,1,F),W={top:P,flow:[A/m,_/m],flowSamples:L,normal:[-I/X,1/X,-F/X],key:`${a},${o}:${U.join(";")}`};if(r)for(const Z of E)r.set(`${Z.x},${Z.z},${a},${o}`,W);return W}function wn(i){if(!i||i.drying||i.kind==="frozen"||i.kind==="lava")return[0,0];let t=Number(i.flowX)||0,e=Number(i.flowZ)||0;if(!Number.isFinite(t)||!Number.isFinite(e))return[0,0];const n=Math.hypot(t,e);if(n<1e-7)return[0,0];if(i.finite){const s=Number.isFinite(i.volume)?i.volume:Number(i.depth);if(!Number.isFinite(s)||s<=.001)return[0,0];const r=Math.min(1/Math.max(.05,s),1.5/n);t*=r,e*=r}else{if(i.kind!=="river"||i.dynamic)return[0,0];t*=.3/n,e*=.3/n}return[t,e]}function Ex(i){const t=wn(i),e=i.renderedFlow||[0,0],n=Math.hypot(...t),s=Math.hypot(...e);return n<5e-4&&s>=5e-4?!0:Math.hypot(t[0]-e[0],t[1]-e[1])>Math.max(.003,s*.2)}function z0(i,t){const e=new Map,n=[],s=new Map;for(let r=0;r<t.length;r++){const a=t[r].flowSamples;if(!(a!=null&&a.length))continue;const o=a.map(c=>{const h=c.join(",");return e.has(h)||(e.set(h,n.length),n.push(c)),e.get(h)}),l=o.join(":");s.has(l)||s.set(l,{sources:o,vertices:[]}),s.get(l).vertices.push(r)}i.userData??(i.userData={}),i.userData.waterFlowBindings={sources:n,groups:[...s.values()],values:new Float32Array(n.length*2)}}function B0(i,t){var l,c;const e=((l=i.getAttribute)==null?void 0:l.call(i,"waterFlow"))??i.waterFlow,n=(c=i.userData)==null?void 0:c.waterFlowBindings;if(!e||!n)return!1;const{sources:s,groups:r,values:a}=n;for(let h=0;h<s.length;h++){const f=t(...s[h]);a[h*2]=(f==null?void 0:f[0])||0,a[h*2+1]=(f==null?void 0:f[1])||0}let o=!1;for(const h of r){let f=0,u=0;for(const m of h.sources)f+=a[m*2],u+=a[m*2+1];f/=h.sources.length,u/=h.sources.length;for(const m of h.vertices){const x=m*2;(Math.abs(e.array[x]-f)>1e-5||Math.abs(e.array[x+1]-u)>1e-5)&&(e.array[x]=f,e.array[x+1]=u,o=!0)}}return o&&(e.needsUpdate=!0),o}const _n=new Map,as=(i,t,e,n=0,s=0,r=0)=>({halfX:i,halfY:t,halfZ:e,offsetX:n,offsetY:s,offsetZ:r}),ih=(i,t)=>{let e=i.offsetX,n=i.offsetZ;for(let s=0;s<t;s++)[e,n]=[n,-e];return{...i,halfX:t%2?i.halfZ:i.halfX,halfZ:t%2?i.halfX:i.halfZ,offsetX:e,offsetZ:n}};for(const[i,t]of[[33,"stone"],[34,"wood"],[47,"stone"],[48,"wood"]])_n.set(i,{id:i,material:t,kind:"slab",q:0,upper:i>=47,boxes:[as(.5,.25,.5,0,i>=47?.25:-.25,0)]});for(const[i,t,e]of[[35,"stone","stairs"],[39,"wood","stairs"],[43,"tile","roof"]])for(let n=0;n<4;n++){const s=e==="stairs"?[as(.5,.25,.5,0,-.25,0),as(.5,.25,.25,0,.25,.25)]:Array.from({length:8},(r,a)=>as(.5,(a+1)/16,.0625,0,-.5+(a+1)/16,-.5+(a+.5)/8));_n.set(i+n,{id:i+n,kind:e,q:n,material:t,boxes:s.map(r=>ih(r,n))})}for(const i of[49,50])_n.set(i,{id:i,kind:"ridge",q:i-49,material:"tile",boxes:Array.from({length:8},(t,e)=>{const n=-.5+(e+.5)/8,s=-Math.abs(n)+1/16;return ih(as(.5,(s+.5)/2,1/16,0,(s-.5)/2,n),i-49)})});const k0=i=>i>=35&&i<=38?35:i>=39&&i<=42?39:i>=43&&i<=46?43:i===47?33:i===48?34:i===50?49:i;function wx(i,t={x:0,z:1},e={y:1}){const n=k0(i),s=(Math.round(Math.atan2(t.x,t.z)/(Math.PI/2))%4+4)%4;return[35,39,43].includes(n)?n+s:n===49?49+s%2:(n===33||n===34)&&e.y<0?n+14:n}const V0=(i,t,e)=>[e,t,-e,-t][i];function Ba(i,t=0,e=0){const n=_n.get(i);if(!n)return .5;if(n.kind==="slab")return n.upper?.5:0;const s=V0(n.q,t,e);return n.kind==="stairs"?s>=0?.5:0:n.kind==="roof"?s:-Math.abs(s)}function H0(i){const t=_n.get(i);return t?(t.kind==="stairs"||t.kind==="ridge"?[[-.5,0],[0,.5]]:[[-.5,.5]]).map(([n,s])=>{const r=t.kind==="stairs"?n<0?0:.5:null;return{corners:[[-.5,n],[.5,n],[.5,s],[-.5,s]].map(([o,l])=>{let c=o,h=l;for(let f=0;f<t.q;f++)[c,h]=[h,-c];return[c,h,r??Ba(i,c,h)]})}}):[{corners:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]}]}function fa(i,t,e){let n=0,s=1/0,r={x:0,y:0,z:0};for(const[o,l,c,h]of i){const f=o*t.x+l*t.y+c*t.z-h,u=o*e.x+l*e.y+c*e.z;if(Math.abs(u)<1e-10){if(f>1e-9)return null;continue}const m=-f/u;if(u<0?m>n&&(n=m,r={x:o,y:l,z:c}):s=Math.min(s,m),n>s+1e-9)return null}if(s<0)return null;const a=Math.abs(r.y)>=Math.max(Math.abs(r.x),Math.abs(r.z))?"y":Math.abs(r.x)>Math.abs(r.z)?"x":"z";return{distance:n,normal:{x:0,y:0,z:0,[a]:Math.sign(r[a])}}}function Tx(i,t,e){const n={x:t.x-(i.offsetX||0),y:t.y-(i.offsetY||0),z:t.z-(i.offsetZ||0)};return fa([[1,0,0,i.halfX],[-1,0,0,i.halfX],[0,1,0,i.halfY],[0,-1,0,i.halfY],[0,0,1,i.halfZ],[0,0,-1,i.halfZ]],n,e)}function Ax(i,t,e){const n=_n.get(i);if(!n)return null;if(n.kind==="roof"||n.kind==="ridge"){const[r,a]=[[0,1],[1,0],[0,-1],[-1,0]][n.q],o=[[1,0,0,.5],[-1,0,0,.5],[0,0,1,.5],[0,0,-1,.5],[0,-1,0,.5]];return n.kind==="roof"?o.push([-r,1,-a,0]):o.push([r,1,a,0],[-r,1,-a,0]),fa(o,t,e)}let s=null;for(const r of n.boxes){const a={x:t.x-r.offsetX,y:t.y-r.offsetY,z:t.z-r.offsetZ},o=fa([[1,0,0,r.halfX],[-1,0,0,r.halfX],[0,1,0,r.halfY],[0,-1,0,r.halfY],[0,0,1,r.halfZ],[0,0,-1,r.halfZ]],a,e);o&&(!s||o.distance<s.distance)&&(s=o)}return s}const ka=Object.freeze({1:Object.freeze({name:"grass",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),2:Object.freeze({name:"dirt",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),3:Object.freeze({name:"stone",soil:"rock",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.6,harvest:1,heat:0}),4:Object.freeze({name:"coalOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.6,harvest:1,heat:0}),5:Object.freeze({name:"ironOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0}),8:Object.freeze({name:"sand",soil:"sand",seepage:.035,permeability:.0012,fertility:.12,retention:.15,hardness:.2,harvest:0,heat:0}),10:Object.freeze({name:"snowCoveredSoil",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.8,retention:.6,hardness:.2,harvest:0,heat:0}),14:Object.freeze({name:"jungleGrass",soil:"dirt",seepage:.009,permeability:35e-5,fertility:.85,retention:.7,hardness:.2,harvest:0,heat:0}),19:Object.freeze({name:"basalt",soil:"rock",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.8,harvest:1,heat:0}),27:Object.freeze({name:"deepslate",soil:"impermeable",seepage:0,permeability:0,fertility:.02,retention:.05,hardness:.85,harvest:1,heat:0}),29:Object.freeze({name:"goldOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0}),30:Object.freeze({name:"emeraldOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.8,harvest:3,heat:0}),31:Object.freeze({name:"diamondOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.9,harvest:3,heat:0}),54:Object.freeze({name:"mud",soil:"clay",seepage:.003,permeability:1e-4,fertility:.55,retention:.8,hardness:.25,harvest:0,heat:0}),55:Object.freeze({name:"clay",soil:"clay",seepage:5e-4,permeability:4e-5,fertility:.25,retention:.9,hardness:.4,harvest:0,heat:0}),56:Object.freeze({name:"gravel",soil:"gravel",seepage:.05,permeability:.002,fertility:.15,retention:.2,hardness:.3,harvest:0,heat:0}),57:Object.freeze({name:"granite",soil:"rock",seepage:0,permeability:0,fertility:.03,retention:.05,hardness:.9,harvest:2,heat:0}),58:Object.freeze({name:"limestone",soil:"rock",seepage:.004,permeability:2e-4,fertility:.12,retention:.15,hardness:.55,harvest:1,heat:0}),59:Object.freeze({name:"sandstone",soil:"sand",seepage:.015,permeability:6e-4,fertility:.08,retention:.2,hardness:.45,harvest:1,heat:0}),60:Object.freeze({name:"obsidian",soil:"impermeable",seepage:0,permeability:0,fertility:0,retention:0,hardness:1,harvest:3,heat:0}),61:Object.freeze({name:"magmaRock",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.03,hardness:.8,harvest:2,heat:0}),62:Object.freeze({name:"copperOre",soil:"rock",seepage:0,permeability:0,fertility:0,retention:.05,hardness:.7,harvest:2,heat:0})}),hr=i=>ka[i]??null,G0=i=>{var t;return((t=ka[i])==null?void 0:t.seepage)??0},Rx=i=>{var t;return((t=ka[i])==null?void 0:t.permeability)??0},W0=i=>i!==10&&hr(i)!==null;function sh(i){return i===54?.65:i===1||i===14?.4:.15}function X0(i){return i>=.82?3:i>=.55?2:i>=.28?1:0}function q0(i,t){const e=X0(t),n=hr(i);return!n||i===10?1:1-(n.soil==="dirt"||i===54?.36:n.soil==="rock"||n.soil==="impermeable"?.16:.26)*e/3}function Y0(i,t,{covered:e=!1,wet:n=!1,rain:s=0,jungle:r=!1,scorching:a=!1}={}){return e?i:!n&&a&&(i===1||i===14)&&t.dry>=30?2:i===2&&t.moisture>=.92&&(n||s>=.65)?54:i===54&&!n&&t.dry>=30?2:i===2&&!a&&!n&&t.growth>=1?r?14:1:(i===1||i===14)&&t.dry>=180?2:i}const Cx=Object.freeze({plain:"Llanuras",hills:"Colinas y valles",plateau:"Mesetas",mountain:"Montañas",alpine:"Alta montaña",canyon:"Cañones",lowland:"Depresiones húmedas",islands:"Islas",volcanic:"Conos y cráteres"}),rh=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Gn=i=>(i=rh(i),i*i*(3-2*i)),Xs=(i,t,e,n)=>{let s=Math.imul(i,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791)^n;return s=Math.imul(s^s>>>16,73244475),((s^s>>>16)>>>0)/4294967296};function ah(i,t,e){const s=Math.floor(i/224),r=Math.floor(t/224),a=(s+.5)*224+(Xs(s,r,e,23)-.5)*36,o=(r+.5)*224+(Xs(s,r,e,81)-.5)*36,l=73+Xs(s,r,e,103)*17;return{x:a,z:o,radius:l,activity:Xs(s,r,e,173),cx:s,cz:r}}function j0(i,t,e){const n=ah(i,t,e),s=Math.hypot(i-n.x,t-n.z)/n.radius,r=52*Math.pow(1-Gn(s),.95),a=20*(1-Gn(s/.22));return r-a}function oh(i,t,e,n,s){const r=t.terrain.waterOffset,a=t.seed,o=i.noise((n+247)/230,(s-91)/230),l=i.noise((n-73)/72,(s+149)/72),c=i.noise((n+33)/28,(s-53)/28),h=Gn((o+.45)/1.15),f=1-Math.abs(l);switch(e){case"plain":return r+5+3*o+1.6*l+.8*c;case"hills":return r+6+13*h+5*l+1.6*c;case"plateau":return r+8+20*Gn((o+.22)/.42)+2.5*l+c;case"mountain":return r+8+29*h+17*Math.pow(f,1.8)*h+4*c;case"alpine":return r+12+38*h+17*Math.pow(f,1.5)*h+4*c;case"canyon":{const u=1-Gn(Math.abs(l)/.32);return r+23+10*h-21*u+2*c}case"lowland":return r+1.5+3*o+1.4*l+.5*c;case"islands":return r-5+24*Gn((o-.12)/.65)+3*l+c;case"volcanic":return r+7+4*o+2*l+j0(n,s,a);default:return r+5}}function Px(i,t,e,n,s,r,a,o=80){if(!a||a.reliefVersion!==1||e==="lava")return r;const l=a.reliefProtectedBounds,c=l?Math.max(l[0]-n,0,n-l[2],l[1]-s,0,s-l[3]):128;if(c<=0)return r;const h=Gn(c/128),f=Fa(a,t.seed,n,s);let u=0;for(const{region:m,weight:x}of f)m&&(u+=x*(oh(i,t,m.relief,n,s)-r));return rh(Math.round(r+u*h),1,o-9)}const Z0=.025,Wl=24,lh=new Set([1,2,3,4,5,8,10,14,15,16,17,18,19,26,27,...Array.from({length:34},(i,t)=>t+29)]),Lx=i=>lh.has(i);function Ix(i,t,e,n=null){const s=ps(i,t);if(!s)return!0;if(typeof n=="function"){const r=Math.ceil(s.top-.5);return lh.has(n(r))}return Number.isFinite(e)&&e>=s.top-.01}function ps(i,t){if(!i||!Number.isFinite(i.y))return null;const e=i.finite&&Number.isFinite(i.bed)?i.bed:Number.isFinite(t)?t:Number.isFinite(i.bed)?i.bed:i.y+.25-(Number(i.depth)||0);if(!Number.isFinite(e))return null;const n=i.finite?e:Math.round(e-.5)+.5,s=Math.max(0,Number.isFinite(i.depth)?i.depth:i.y+.25-e),r=i.finite?.001:Z0;if(s<=r)return null;if(i.dynamic||i.kind==="river"||i.kind==="lava"&&i.finite){const o=i.finite?256:i.dynamic?Wl:1,l=Math.min(o,s);return l<=r?null:{kind:i.kind,bottom:n,top:n+l,layers:Math.ceil(l)}}const a=Math.max(1,Math.min(Wl,Math.ceil(s-1e-8)));return{kind:i.kind,bottom:n,top:n+a,layers:a}}function Dx(i,t,e,n=!1){if(!i||t&&t.top>=i.top-1e-7)return null;const s=!!t&&(i.top-t.top>=1.05||n&&i.top-t.top>.05),r=t?t.top:Number.isFinite(e)?e:i.bottom,a=s&&n?t.top:Math.max(i.bottom,r);return i.top>a+1e-7?{top:i.top,bottom:a,waterfall:s}:null}function Ux(i,t,e,n){if(i!=null&&i.finite&&t&&i.fallEdges)return(i.fallEdges[e>0?0:e<0?1:n>0?2:3]||0)>1e-7;if(!i||!t||i.dynamic&&!i.fallRate||i.kind!=="river"&&!i.finite||!["river","lake","oasis","lava"].includes(t.kind))return!1;const s=Number(i.flowX)||0,r=Number(i.flowZ)||0;return!Number.isFinite(s)||!Number.isFinite(r)?!1:i.waterfall?e!==0?s*e>1e-7:r*n>1e-7:e!==0?s*e>0&&Math.abs(s)>=Math.abs(r):r*n>0&&Math.abs(r)>=Math.abs(s)}function Nx(i,t){const e=new Uint8Array(i*i),n=[],s=(r,a)=>!!a&&r.kind===a.kind&&Math.abs(r.top-a.top)<1e-6&&!!r.sourceDebug==!!a.sourceDebug&&r.flowKey===a.flowKey;for(let r=0;r<i;r++)for(let a=0;a<i;a++){const o=r*i+a,l=t[o];if(!l||e[o])continue;let c=1,h=1;for(;a+c<i&&!e[o+c]&&s(l,t[o+c]);)c++;t:for(;r+h<i;){for(let f=0;f<c;f++){const u=(r+h)*i+a+f;if(e[u]||!s(l,t[u]))break t}h++}for(let f=0;f<h;f++)for(let u=0;u<c;u++)e[(r+f)*i+a+u]=1;n.push({x:a,z:r,width:c,depth:h,top:l.top,kind:l.kind,sourceDebug:!!l.sourceDebug})}return n}const K0=new Set([1,2,3,4,5,6,8,10,11,13,14,15,16,18,19,26,27,28,...Array.from({length:34},(i,t)=>t+29)]),hs=i=>K0.has(i);function Oi(i,t,e=[],n=null){if(!Number.isFinite(i)||!Number.isFinite(t)||t<=i)return[];const s=e.map(a=>[a.bottom,a.top]);if(n){for(let a=Math.floor(i+.5);a<t+.5;a++)if(hs(n(a))){const o=n(a);s.push(o===33||o===34?[a-.5,a]:o===47||o===48?[a,a+.5]:[a-.5,a+.5])}}let r=[[i,t]];for(const[a,o]of s){const l=[];for(const[c,h]of r){if(o<=c||a>=h){l.push([c,h]);continue}a>c&&l.push([c,Math.min(a,h)]),o<h&&l.push([Math.max(o,c),h])}r=l}return r.filter(([a,o])=>o-a>.001).map(([a,o])=>({bottom:a,top:o}))}function er(i,t){if(!t)return!0;const e=n=>{const s=t(n);return hs(s)?s===33||s===34?i-n<=1e-4:s===47||s===48?i-n>=-1e-4:!0:!1};return!e(Math.floor(i+.4999))&&!e(Math.floor(i+.5001))}function ch(i){const t=new Map,e=[];for(const n of i){const s=Math.round(n.top*1e4)/1e4,r=`${n.kind??"river"},${s}`;t.has(r)||t.set(r,new Map),t.get(r).set(`${n.x},${n.z}`,{...n,top:s})}for(const n of t.values())for(const s of[...n.values()].sort((r,a)=>r.z-a.z||r.x-a.x)){if(!n.has(`${s.x},${s.z}`))continue;let r=1,a=1;for(;n.has(`${s.x+r},${s.z}`);)r++;t:for(;;){for(let o=0;o<r;o++)if(!n.has(`${s.x+o},${s.z+a}`))break t;a++}for(let o=0;o<a;o++)for(let l=0;l<r;l++)n.delete(`${s.x+l},${s.z+o}`);e.push({...s,width:r,depth:a})}return e}function mn(i){return i===0||i===9||i===21?0:hs(i)?i:3}function $0(i,t){return!Number.isFinite(i)||!Number.isFinite(t)||t-i<=.001?null:{kind:"lava",bed:i,y:t-.25,depth:t-i,finite:!0,dynamic:!1,stable:!0,source:!1,flowX:0,flowZ:0}}function Ox(i,t){if(i.type!=="lava")return;const e=i.size.width,n=e*e;if(i.waterColumns||(i.waterColumns=Array(n).fill(null)),!i.hydrologyGround){i.hydrologyGround=new Float32Array(n).fill(-.5);for(let s=0;s<e;s++)for(let r=0;r<e;r++){let a=Math.min(i.size.height-1,i.maxFilledY);for(;a>=0&&!mn(i.getBlockId(r,a,s));)a--;i.hydrologyGround[s*e+r]=a+.5}}for(let s=0;s<n;s++){const r=i.hydrologyGround[s],a=i.waterColumns[s],o=(a==null?void 0:a.kind)==="lava"?ps(a,r):null,l=t?i.params.terrain.waterOffset+.4:-1/0,c=$0((o==null?void 0:o.bottom)??r,Math.max((o==null?void 0:o.top)??-1/0,l));c&&(a!=null&&a.source)&&(c.source=!0),c&&a&&(c.flowX=a.flowX||0,c.flowZ=a.flowZ||0),i.waterColumns[s]=c}}function da(i,t,e){if(!i)return[];const n=t&&t.kind!=="lava"?ps(t,t.bed):null;return Oi(i.bottom,i.top,n?[n]:[],s=>mn(e(s)))}function Fx(i,t){var c,h,f,u,m,x;if(!i||!(t!=null&&t.position)||!Number.isFinite(t.height)||t.height<=0)return!1;const{x:e,y:n,z:s}=t.position,r=t.radius??.5,a=n-t.height;if(![e,n,s,r].every(Number.isFinite)||r<=0)return!1;const o=((c=i.chunkSize)==null?void 0:c.width)??32,l=.002;for(let v=Math.floor(s-r+.5);v<=Math.floor(s+r+.5);v++)for(let p=Math.floor(e-r+.5);p<=Math.floor(e+r+.5);p++){const d=Math.max(0,Math.abs(e-p)-.5),b=Math.max(0,Math.abs(s-v)-.5);if(d*d+b*b>=(r-l)**2)continue;const g=(h=i.getChunk)==null?void 0:h.call(i,Math.floor(p/o),Math.floor(v/o));if(!(g!=null&&g.loaded))continue;const M=p-g.position.x,S=v-g.position.z,w=S*o+M,y=(f=g.waterColumns)==null?void 0:f[w],A=[];if((y==null?void 0:y.kind)==="lava"){const L=ps(y,(u=g.hydrologyGround)==null?void 0:u[w]);L&&A.push(L)}for(const L of[...(g.dynamicRegionalLavaLayers??[g.dynamicRegionalLavaColumns]).map(U=>U==null?void 0:U.get(w)),g.regionalLavaRuntimeOwned?null:(m=g.regionalLavaColumns)==null?void 0:m.get(w)])L&&!L.crust&&(A.push(...da(L,y,U=>i.getBlockId(p,U,v))),Number.isFinite(L.fallTop)&&L.fallTop>L.top&&A.push(...da({bottom:L.top,top:L.fallTop},y,U=>i.getBlockId(p,U,v))));const _=(x=i.hydrology)==null?void 0:x.environment,E=_==null?void 0:_.columns.get(p+","+v);if((E==null?void 0:E.chunk)===g)for(const L of E.cavities??[]){if(L.kind!=="lava")continue;const U=_.water.get(p+","+v+","+L.bottom)||0;U>.001&&A.push({bottom:L.bottom,top:Math.min(L.roof,L.bottom+U)})}for(const L of A){const U=Math.max(a,L.bottom),P=Math.min(n,L.top);if(P-U<=l)continue;if(Oi(U,P,[],F=>mn(i.getBlockId(p,F,v))).some(F=>F.top-F.bottom>l))return!0}}return!1}const J0=i=>Math.max(0,Math.min(1,i)),Xl=i=>(i=J0(i),i*i*(3-2*i)),Q0=(i,t,e)=>i?Math.max(i[0]-t,0,t-i[2],i[1]-e,0,e-i[3]):1/0,ql=(i,t,e)=>Math.min(...[i.protectedBounds,i.reliefProtectedBounds,i.geologyProtectedBounds,i.cavesProtectedBounds,i.volcanoProtectedBounds].map(n=>Q0(n,t,e)));function zx(i,t,e){const n=In(i,t,e);return(n==null?void 0:n.volcanoVersion)===1&&n.hydrologyVersion!==1}const t_=i=>i<.4?"active":i<.75?"dormant":"extinct";function Va(i,t,e,n){var a,o;if(i=In(i,e,n),i!=null&&i.evolutionBounds&&za(i,e,n)<96||(i==null?void 0:i.volcanoVersion)!==1||!i.regions.some(l=>l.id==="volcanic"))return null;const s=ah(e,n,t),r=Math.hypot(e-s.x,n-s.z);return r>=s.radius||ql(i,s.x,s.z)<s.radius+96||ql(i,e,n)<=0||((a=ua(i,t,s.x,s.z))==null?void 0:a.id)!=="volcanic"||((o=ua(i,t,e,n))==null?void 0:o.id)!=="volcanic"?null:{...s,distance:r,state:t_(s.activity)}}function Bx(i,t,e,n,s,r,{water:a=!1,bank:o=!1,mix:l=1,type:c="classic",supported:h=!0}={}){if(a||o||l<1||c==="lava"||!h||s<=t.terrain.waterOffset+2)return null;const f=Va(r,t.seed,e,n);if(!f||f.state!=="active"||f.distance>f.radius*.14)return null;const u=oh(i,t,"volcanic",f.x,f.z),m=Math.min(70.25,Math.round(u)+2.25),x=s+.5;return m-x<.2||m-x>5?null:{bottom:x,top:m,kind:"lava"}}function hh(i,t){if(i.state==="extinct")return{stage:"extinct",pressure:0,output:0};const e=i.state==="active"?8:28,s=(((Math.max(1,(t==null?void 0:t.day)??1)-1+((t==null?void 0:t.timeMs)??0)/12e5)/e+i.activity*3)%1+1)%1;return s<.56?{stage:"repose",pressure:s/.56*.55,output:0}:s<.79?{stage:"pressure",pressure:.55+(s-.56)/.23*.45,output:0}:s<.91?{stage:"eruption",pressure:1-(s-.79)/.12,output:Math.sin(Math.PI*(s-.79)/.12)}:{stage:"cooling",pressure:0,output:0}}function kx(i,t,e,n,s,r){const a=Va(i,t,e,n);if(!a)return null;if(a.state==="extinct")return{heat:0,ash:0,state:"extinct"};const o=1-Xl(a.distance/a.radius),l=(a.state==="active"?30:12)*o+Math.max(0,12-s)*.6*o,c=(r.day??1)+(r.timeMs??0)/12e5+a.activity*7,h=a.state==="active"?o*Xl((Math.sin(c*Math.PI*.7)-.05)/.7)*.8:0;if(i.hydrologyVersion!==1)return{heat:l,ash:h,state:a.state};const f=hh(a,r);return{heat:l+o*(f.output*25+f.pressure*5),ash:Math.max(h*.35,o*f.output),state:a.state,stage:f.stage,pressure:f.pressure}}function Vx(i,t,e,n,s){if(!i||i.state==="extinct"||n<4||n>s-3)return!1;const r=Math.hypot(t-i.x,e-i.z),a=i.radius*.17,o=(r/a)**2+((n-12)/6)**2<1,l=r<2.8+1.6*Math.sin(n*.19)&&n>=12;return o||l}function Hx(i,t,e,n,s=i,r=()=>null){const a=[],o=(f,u,m,x)=>a.push(...f,...u,...m,...f,...m,...x),l=(f,u)=>f>=0&&u>=0&&f<t&&u<t?s.get(u*t+f):r(f,u),c=(f,u)=>da(l(f,u),n(f,u),m=>e(f,m,u)),h=(f,u,m,x,v)=>{if(v.crust)return v.top;const p=[];for(const b of[-1,0])for(const g of[-1,0]){const M=m+b,S=x+g,w=l(M,S);w&&p.push({nx:M,nz:S,n:w})}if(p.length<2||!p.some(b=>Math.abs(b.nx-f)+Math.abs(b.nz-u)===1)||p.some(({nx:b,nz:g,n:M})=>M.crust||Math.abs(M.bottom-v.bottom)>.001||Math.floor(M.top+.5)!==Math.floor(v.top+.5)||Math.abs(M.top-v.top)>.22||n(b,g)||!er(M.top,S=>mn(e(b,S,g)))))return v.top;const d=p.map(b=>b.n.top);return Math.max(...d)-Math.min(...d)>.22||p.length===2&&Math.abs(p[0].nx-p[1].nx)+Math.abs(p[0].nz-p[1].nz)!==1?v.top:d.reduce((b,g)=>b+g,0)/d.length};for(const[f,u]of i){const m=f%t,x=Math.floor(f/t),v=d=>mn(e(m,d,x)),p=Math.max(u.fallTop??-1/0,u.riseTop??-1/0);if(Number.isFinite(p)&&p>u.top+.01)for(const d of Oi(u.top,p,[],v)){const g=m-.45,M=m+.45,S=x-.45,w=x+.45,y=(U,P)=>{const I=l(m+U,x+P);return I&&!I.crust&&Number.isFinite(I.fallTop)&&I.fallTop>=d.top-.001&&I.top<=d.bottom+.001&&!Array.from({length:Math.max(1,Math.ceil(d.top-.5)-Math.floor(d.bottom+.5)+1)},(F,X)=>Math.floor(d.bottom+.5)+X).some(F=>mn(e(m+U,F,x+P)))},A=y(-1,0)?m-.5:g,_=y(1,0)?m+.5:M,E=y(0,-1)?x-.5:S,L=y(0,1)?x+.5:w;y(0,-1)||o([A,d.bottom,E],[A,d.top,E],[_,d.top,E],[_,d.bottom,E]),y(1,0)||o([_,d.bottom,E],[_,d.top,E],[_,d.top,L],[_,d.bottom,L]),y(0,1)||o([_,d.bottom,L],[_,d.top,L],[A,d.top,L],[A,d.bottom,L]),y(-1,0)||o([A,d.bottom,L],[A,d.top,L],[A,d.top,E],[A,d.bottom,E])}for(const d of c(m,x)){const b=m-.5,g=m+.5,M=x-.5,S=x+.5,w=d.top,y=(A,_)=>Math.abs(w-u.top)<.001?h(m,x,Math.round(A+.5),Math.round(_+.5),u):w;Math.abs(w-u.top)<.001&&er(w,v)&&o([b,y(b,M),M],[b,y(b,S),S],[g,y(g,S),S],[g,y(g,M),M]);for(const[A,_,E,L]of[[0,-1,[b,M],[g,M]],[1,0,[g,M],[g,S]],[0,1,[g,S],[b,S]],[-1,0,[b,S],[b,M]]])for(const U of Oi(d.bottom,d.top,c(m+A,x+_),P=>mn(e(m+A,P,x+_)))){const P=l(m+A,x+_),I=Z=>Math.abs(U.top-w)<.001?y(Z[0],Z[1]):U.top,F=Z=>P&&!P.crust&&Math.abs(U.bottom-P.top)<.001?h(m+A,x+_,Math.round(Z[0]+.5),Math.round(Z[1]+.5),P):U.bottom,X=F(E),W=F(L),j=Math.max(X,I(E)),K=Math.max(W,I(L));(j-X>1e-4||K-W>1e-4)&&o([E[0],X,E[1]],[E[0],j,E[1]],[L[0],K,L[1]],[L[0],W,L[1]])}}}return a}function Gx(i,t,e,n,s){if(!i||i.state==="extinct"||n<5||n>s-2)return!1;const r=t-i.x,a=e-i.z,o=Math.hypot(r,a),l=i.radius*.14,c=(o/l)**2+((n-12)/5)**2<1,h=o<2&&n>=12,f=i.activity*2*Math.PI,u=r*Math.cos(f)+a*Math.sin(f),m=-r*Math.sin(f)+a*Math.cos(f),x=u>0&&u<l*1.5&&Math.abs(m)<.7&&n>9&&n<17;return c||h||x}function Wx(i,t,e){if(i.state==="extinct"||!Number.isFinite(t)||!Number.isFinite(e)||e<=t)return 0;const n=(i.state==="active"?8:28)*1200,s=.24/Math.PI,r=a=>{const o=a/n+i.activity*3,l=Math.floor(o),c=o-l,h=c<=.79?0:c>=.91?s:.12/Math.PI*(1-Math.cos(Math.PI*(c-.79)/.12));return n*(l*s+h)};return Math.max(0,r(e)-r(t))}const Qe=20*60*1e3,e_=7,n_=Math.round(Qe*8/24),uh=()=>({day:1,timeMs:n_});function i_(i,t=()=>{throw new Error("invalidFile")}){return i===void 0?uh():!i||Array.isArray(i)||typeof i!="object"||!Number.isSafeInteger(i.day)||i.day<1||i.day>1e6||!Number.isSafeInteger(i.timeMs)||i.timeMs<0||i.timeMs>=Qe?t():{day:i.day,timeMs:i.timeMs}}class Xx{constructor(){this.restore(uh())}restore(t){const e=i_(t);this.day=e.day,this.timeMs=e.timeMs}snapshot(){return{day:this.day,timeMs:Math.floor(this.timeMs)}}get hour(){return this.timeMs*24/Qe}get isNight(){return this.hour>=19||this.hour<6}tick(t){if(!Number.isFinite(t)||t<=0)return!1;const e=Math.min(t,250),n=this.timeMs+e;return n>=Qe?(this.day+=Math.floor(n/Qe),this.timeMs=n%Qe):this.timeMs=n,!0}sleep(){return this.isNight?(this.hour>=19&&(this.day+=1),this.timeMs=Math.round(Qe*e_/24),!0):!1}}function qx(i){const t=Math.floor(i.timeMs/Qe*24*60)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}const Yl=Object.freeze({classic:[["clear",34],["cloudy",30],["rain",21],["storm",11],["snow",4]],ocean:[["clear",23],["cloudy",24],["rain",34],["storm",19]],jungle:[["clear",19],["cloudy",22],["rain",35],["storm",24]],desert:[["clear",65],["cloudy",18],["dust",17]],snow:[["clear",22],["cloudy",28],["snow",44],["storm",6]],lava:[["clear",20],["cloudy",31],["ash",49]],polar:[["clear",31],["cloudy",27],["snow",38],["storm",4]],cold:[["clear",25],["cloudy",27],["snow",38],["storm",10]],coldWet:[["clear",18],["cloudy",25],["snow",42],["storm",15]],arid:[["clear",65],["cloudy",16],["rain",8],["dust",11]],temperateWet:[["clear",25],["cloudy",27],["rain",35],["storm",13]],temperate:[["clear",42],["cloudy",28],["rain",23],["storm",7]],continentalDry:[["clear",52],["cloudy",24],["rain",15],["storm",4],["dust",5]],mediterranean:[["clear",57],["cloudy",20],["rain",17],["storm",6]],hotArid:[["clear",72],["cloudy",12],["rain",3],["dust",13]],tropicalDry:[["clear",45],["cloudy",22],["rain",24],["storm",9]],tropicalWet:[["clear",15],["cloudy",23],["rain",40],["storm",22]],variable:[["clear",42],["cloudy",28],["rain",23],["storm",7]]}),s_=i=>Math.max(0,Math.min(1,i)),r_=i=>(i=s_(i),i*i*(3-2*i));function ns(i,t,e){let n=(Math.imul(i|0,2654435761)^Math.imul(t|0,2246822507)^e)>>>0;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function jl(i,t,e){const n=Yl[t]||Yl.classic;let s=ns(i,e,1102093347)*100,r=n[n.length-1][0];for(const[u,m]of n)if(s-=m,s<0){r=u;break}const a=.75+.25*ns(i,e,1908946745),o={clear:.16,cloudy:.66,rain:.85,storm:.97,snow:.79,dust:.65,ash:.83}[r]*a,l={rain:.68,storm:1,snow:.68,dust:.58,ash:.54}[r]||0,c=t==="snow"&&r==="storm",h=ns(i,e,392885601)*Math.PI*2,f=(.45+ns(i,e,850139151)*.85)*(r==="storm"?2.15:1);return{kind:r,cloudCover:o,rain:(r==="rain"||r==="storm")&&!c?l:0,snow:r==="snow"||c?l:0,ash:r==="ash"?l:0,dust:r==="dust"?l:0,storm:r==="storm"&&!c?1:0,windX:Math.cos(h)*f,windZ:Math.sin(h)*f}}function a_(i,t,e){const n=Number.isFinite(e==null?void 0:e.timeMs)?e.timeMs:Qe/3,s=Number.isSafeInteger(e==null?void 0:e.day)?e.day:1,r=(Math.max(1,s)-1)*24+n/Qe*24,a=Math.floor(r/4),o=r/4-a,l=jl(i,t,a),c=jl(i,t,a-1),h=r_(o/.12),f=d=>c[d]+(l[d]-c[d])*h,u={cloudCover:f("cloudCover"),rain:f("rain"),snow:f("snow"),ash:f("ash"),dust:f("dust"),storm:f("storm"),windX:f("windX"),windZ:f("windZ")},m=Math.max(u.rain,u.snow,u.ash,u.dust);u.storm>.42&&u.rain>.2?u.kind="storm":m>.14?u.kind=["rain","snow","ash","dust"].reduce((d,b)=>u[d]>=u[b]?d:b):u.kind=u.cloudCover>.45?"cloudy":"clear";const x=r/.18,v=Math.floor(x),p=x-v;return u.lightning=u.storm>.45&&ns(i,v,359380141)>.72&&p<.013?u.storm*(1-p/.013):0,u}const o_=Object.freeze({snowMountain:[.7,1.1,1,1.05,5],glacier:[.52,.9,.7,1.05,5],tundra:[.36,.8,.6,.9,4],taiga:[.7,1.15,1,1.15,4],dryMountain:[.23,.72,.5,.75,5],temperate:[.68,1.12,1,1.15,4],prairie:[.48,.95,.75,1,4],steppe:[.26,.78,.5,.8,5],mediterranean:[.35,.86,.65,.9,5],desert:[.09,.62,.2,.65,6],canyon:[.22,.75,.45,.75,5],savanna:[.41,.94,.7,1,4],jungle:[.76,1.35,1.1,1.3,4],swamp:[.65,1.3,.9,1.45,2],islands:[.44,.85,.65,1.05,4],volcanic:[.24,.75,.4,.8,5]}),l_=[.6,1,1,1,5];function Yx(i,t,e,n){const s=[0,0,0,0,0];for(const{region:h,weight:f}of Fa(i,t,e,n)){const u=o_[h==null?void 0:h.id]??l_;for(let m=0;m<s.length;m++)s[m]+=u[m]*f}const[r,a,o,l,c]=s;return{sourceChance:r,widthScale:a,tributaryScale:o,lakeScale:l,minHead:c}}const c_=new Set(["arid","hotArid","continentalDry","mediterranean"]),Zl=new Set(["polar","cold","coldWet"]),pa=(i,t,e)=>Math.max(t,Math.min(e,i));function jx(i,t,e,n,s){if((i==null?void 0:i.hydrologyVersion)!==1||!s)return 1;const r=Math.max(1,s.day||1),a=s.timeMs||0,o=.5+.5*Math.sin(2*Math.PI*(r-6)/48);let l=0;for(const{region:c,weight:h}of Fa(i,t,e,n)){if(!c){l+=h;continue}let f=0,u=0;for(let x=0;x<4;x++){const v=a_(t,c.climate,{day:Math.max(1,r-x),timeMs:a});f+=v.rain/4,u+=v.snow/4}const m=c_.has(c.climate)?.38:Zl.has(c.climate)?.58:.78;l+=h*pa(m+f*.85+u*o*.45+(Zl.has(c.climate)?o*.35:0),.18,1.65)}return pa(l,.18,1.65)}const h_=2;function u_(i,{rain:t=0,melt:e=0,conductance:n=0,dt:s=0}={}){const r=Math.max(0,t)*Math.min(8,Math.max(0,s))*.012+Math.max(0,e)*.25,a=Math.min(Math.max(0,h_-i),r*pa(n/.009,0,1));return{volume:i+a,admitted:a}}function f_(i,t,e,n){return Math.max(0,Math.min(i,t,Math.max(0,e)*Math.sqrt(Math.max(0,i))*Math.max(0,n)))}const fh={value:0},dh={value:1};function Zx(i,t="high"){fh.value=(Number(i)||0)*.001%8192,dh.value=t==="low"?0:t==="medium"?.55:1}const Kx=i=>i.crust?i.hotSkin?-2:-1:i.thermalBand??3,d_=i=>({heat:[.17,.4,.7,1][i]??0,crust:i<0?1:0,underHeat:i===-2?1:0}),p_=`
 uniform float lavaTime;
 uniform float lavaQuality;
 varying float lavaSurfaceUp;
 vec4 lavaPattern(vec3 p,float up,float heat,float crust,float underHeat){
  // Pixel art stays locked to world space, not to the moving camera.
  // Time only advects the molten pattern. The skin never slides.
  float t=lavaTime*lavaQuality*mix(.065,.58,heat)*(1.0-crust);
  vec2 q=mix(vec2(p.x+p.z*.73,p.y),p.xz,up);
  q=(floor(q*32.0)+.5)/32.0;
  vec2 v=q*vec2(2.4,mix(1.05,2.4,up));
  v+=vec2(t*.28,t*mix(1.35,-.18,up));
  // Uneven, branching, elongated veins instead of a regular lattice.
  vec2 w=v+vec2(sin(v.y*1.13+sin(v.x*.63)*.9),cos(v.x*.83+sin(v.y*.71)*1.1))*.83;
  float a=sin(w.x+sin(w.y*1.15)*1.05);
  float b=sin(w.y*.81+sin(w.x*.89)*1.32);
  float seam=min(abs(a),abs(b+.27*sin(w.x*2.7+w.y*.83)));
  float crack=1.0-smoothstep(.045,.15,seam);
  float wide=1.0-smoothstep(.12,.58,seam);
  float ripple=.5+.5*sin(w.x*.81+w.y*1.4+sin(w.y*.94));
  float grain=fract(sin(dot(floor(q*32.0),vec2(12.9898,78.233)))*43758.5453);
  float plate=.5+.5*sin(w.x*2.15-w.y*.9+sin(w.y*1.7));
  float rockTone=clamp(plate*.68+grain*.32,0.,1.);
  vec3 darkRock=mix(vec3(.012,.012,.016),vec3(.09,.077,.081),rockTone);
  vec3 hot=mix(vec3(.21,.006,.001),vec3(1.,.23,.008),heat);
  vec3 bright=mix(vec3(.70,.035,.001),vec3(1.,.62,.13),heat);
  float molten=mix(wide,.28+.72*ripple,heat*heat);
  vec3 liquid=mix(hot*.74,bright,molten);
  liquid=mix(liquid,hot*.50,(1.0-up)*.15*(1.0-ripple));
  float stone=clamp((1.0-heat)*1.25*(1.0-wide),0.,1.);
  liquid=mix(liquid,darkRock,stone);
  float flicker=1.0; if(lavaQuality>0.0)flicker=.92+.08*sin(lavaTime*.85+q.x*.47+q.y*.63)*lavaQuality;
  // Dark fractured plates with a narrow red/orange interior and bright core.
  vec3 skin=mix(darkRock*.50,darkRock*1.30,1.0-wide);
  skin=mix(skin,vec3(.55,.025,.001),wide*underHeat*.65);
  skin=mix(skin,vec3(1.,.31,.012),crack*underHeat*.95);
  float glow=mix((.08+heat*.86)*(.18+.82*molten)*(1.0-stone*.9),crack*underHeat*.72,crust);
  return vec4(mix(liquid,skin,crust),glow*flicker);
 }`;function ph(i,t,e){i.uniforms.lavaTime=fh,i.uniforms.lavaQuality=dh,i.vertexShader=`varying float lavaSurfaceUp;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lavaSurfaceUp=abs(normal.y);`),i.fragmentShader=p_+`
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   vec4 lavaAppearance=${e};
   diffuseColor.rgb=lavaAppearance.rgb;
   totalEmissiveRadiance=lavaAppearance.rgb*lavaAppearance.a;`)}function $x(i,t){const e=d_(t);return i.onBeforeCompile=n=>{n.vertexShader=`varying vec3 lavaWorldPosition;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lavaWorldPosition=(modelMatrix*vec4(transformed,1.0)).xyz;`),n.fragmentShader=`varying vec3 lavaWorldPosition; uniform float lavaHeat; uniform float lavaCrust; uniform float lavaUnderHeat;
`+n.fragmentShader,n.uniforms.lavaHeat={value:e.heat},n.uniforms.lavaCrust={value:e.crust},n.uniforms.lavaUnderHeat={value:e.underHeat},ph(n,"lavaWorldPosition","lavaPattern(lavaWorldPosition,lavaSurfaceUp,lavaHeat,lavaCrust,lavaUnderHeat)")},i.customProgramCacheKey=()=>"minecraft-regional-lava-v15617",i}function m_(i){ph(i,"waterWorldPosition","lavaPattern(waterWorldPosition,lavaSurfaceUp,smoothstep(.16,.65,diffuseColor.r),1.0-smoothstep(.16,.22,diffuseColor.r),0.0)")}function Jx(i,t){const e=((t*.65+i*.381966)%1+1)%1,n=i*2.399963,s=.12+e*.85;return[Math.cos(n)*s,Math.max(0,e*(1-e)*2.1),Math.sin(n)*s]}function Qx(i,t,e=1,n=0,s=0){const r=((t*.22+i*.61803398875)%1+1)%1,a=i*2.399963+r*2,o=.12+r*(.8+2*e);return[Math.cos(a)*o+n*r*3,r*(2+8*e),Math.sin(a)*o+s*r*3]}function tv(i,t=0){return(i==null?void 0:i.stage)==="eruption"?Math.min(1,.35+i.gas*.4+t*3):(i==null?void 0:i.stage)==="blocked"?.25*i.gas:(i==null?void 0:i.stage)==="pressure"?.12*i.gas:0}const mh=192;function g_(i){return i==="low"?48:i==="medium"?112:mh}function __(i,t,e=12){const n=[];for(const s of i??[]){if(![s.x,s.y,s.z,s.life,s.strength].every(Number.isFinite)||s.life<=0||s.strength<=0)continue;const r=(s.x-t.x)**2+(s.y-t.y)**2+(s.z-t.z)**2;r<=1600&&n.push({event:s,d:r})}return n.sort((s,r)=>s.d-r.d).slice(0,e).map(s=>s.event)}function x_(i,t){const e=Math.max(0,Math.min(1,i));return Math.ceil((t==="low"?4:t==="medium"?8:12)*(1+e*2))}function v_(i,t,e){const n=Math.max(0,Math.min(1,e)),s=((t*.38+i*.61803398875)%1+1)%1,r=i*2.399963+s*.9,a=.08+s*(.28+1.5*n);return[Math.cos(r)*a,s*(.8+3.2*n),Math.sin(r)*a]}function M_(){const i=new Uint8Array(1024);for(let t=0;t<16;t++)for(let e=0;e<16;e++){const n=(t*16+e)*4,s=Math.hypot((e-7.5)/7.5,(t-7.5)/7.5);i[n]=i[n+1]=i[n+2]=255,i[n+3]=Math.round(255*Math.max(0,Math.min(1,(1-s)*2.1)))}return i}function y_(i,t,e){const[n,s,r]=t,a=i.x+n,o=i.y+s,l=i.z+r,c=Math.round(i.y);for(let f=c;f<=Math.round(o);f++)if(!e(Math.round(i.x),f,Math.round(i.z)))return null;const h=Math.max(1,Math.ceil(Math.hypot(n,r)*2));for(let f=1;f<=h;f++)if(!e(Math.round(i.x+n*f/h),Math.round(o),Math.round(i.z+r*f/h)))return null;return[a,o,l]}function ev(i,t,e){if(!Number.isFinite(i.temperature)||i.temperature<550||(i.x-t.x)**2+(i.y-t.y)**2+(i.z-t.z)**2>100)return null;let s=null,r=1/0;for(const[a,o,l]of[[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]]){const c=i.x+a,h=i.y+o,f=i.z+l;if(!e(c,h,f))continue;const u=(c-t.x)**2+(h-t.y)**2+(f-t.z)**2;u<r&&(r=u,s={x:c,y:h,z:f,band:i.temperature>=850?3:2})}return s}const gh={value:0},_h={value:0},xh={value:1},vh=(i,t=0,e=1)=>Math.max(t,Math.min(e,Number.isFinite(i)?i:t)),Kl=Object.freeze({river:{shallow:[.39,.72,.7],deep:[.085,.3,.45]},lake:{shallow:[.47,.75,.71],deep:[.09,.35,.49]},ocean:{shallow:[.34,.68,.77],deep:[.055,.22,.4]},jungle:{shallow:[.34,.7,.61],deep:[.065,.32,.33]},oasis:{shallow:[.49,.79,.67],deep:[.065,.42,.36]},frozen:{shallow:[.77,.88,.9],deep:[.52,.71,.81]},lava:{shallow:[1,.44,.11],deep:[.63,.11,.025]}});function $l(i,t,e,n=0){const s=Kl[i==="river"&&t==="ocean"?"ocean":i==="lake"&&t==="jungle"?"jungle":i]||Kl.river,r=vh((e-.6)/5.6),a=r*r*(3-2*r),o=s.shallow.map((l,c)=>l+(s.deep[c]-l)*a);if(i==="lava"&&n>0){const l=[0,.28,.66,.92][Math.max(0,Math.min(3,Math.floor(n)))];return o.map((c,h)=>c*(1-l)+[.075,.062,.052][h]*l)}return o}function nv(i,t){return i==="lava"||t==="lava"?.94:i==="frozen"?.86:i==="oasis"?.64:t==="ocean"?.69:i==="lake"?.58:.52}function S_(i,t=!1){const e=Math.sqrt(vh((Number(i)||0)/.6));return t?.025+.05*e:.32+.175*e}function Jl(i,t,e=!1,n=!1,s=!1){if(t==="frozen")return i;const r=t==="lava";return s=s&&!r,i.onBeforeCompile=a=>{a.uniforms.waterClock=gh,a.uniforms.waterWaves=xh,(n||s)&&(a.uniforms.waterAnimationTime=_h),a.vertexShader=(n?`attribute vec3 waterHeightMotion; attribute vec4 waterAlphaMotion; uniform float waterAnimationTime; varying float waterOpacityMix;
`:"")+`varying vec3 waterWorldPosition;
`+(s?`attribute vec2 waterFlow; varying vec2 waterCurrent; varying float waterSurfaceMix;
`+(n?"":`uniform float waterAnimationTime;
`):"")+(e?`attribute float waterFall; varying float waterfallMix;
`:"")+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(n?`float heightProgress=waterHeightMotion.z>0.0?clamp((waterAnimationTime-waterHeightMotion.y)/waterHeightMotion.z,0.0,1.0):1.0;
heightProgress=heightProgress*heightProgress*(3.0-2.0*heightProgress);
transformed.y=mix(waterHeightMotion.x,position.y,heightProgress);
float alphaProgress=waterAlphaMotion.w>0.0?clamp((waterAnimationTime-waterAlphaMotion.z)/waterAlphaMotion.w,0.0,1.0):1.0;
alphaProgress=alphaProgress*alphaProgress*(3.0-2.0*alphaProgress);
waterOpacityMix=mix(waterAlphaMotion.x,waterAlphaMotion.y,alphaProgress);
`:"")+"waterWorldPosition=(modelMatrix*vec4(transformed,1.0)).xyz;"+(s?`
waterCurrent=waterFlow; waterSurfaceMix=abs(normal.y);`:"")+(e?`
waterfallMix=waterFall;`:"")),a.fragmentShader=(n?`varying float waterOpacityMix;
`:"")+`varying vec3 waterWorldPosition; uniform float waterClock; uniform float waterWaves;
`+(e?`varying float waterfallMix;
`:"")+(s?`varying vec2 waterCurrent; varying float waterSurfaceMix; uniform float waterAnimationTime;
`:"")+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
`)+"}"),r&&m_(a),e&&!r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(.055,.105,.13)*min(1.0,waterfallMix);`))},i.customProgramCacheKey=()=>`minecraft-water-v15612-${t==="lava"?"lava":"liquid"}-${e?"falls":"flat"}-${n?"transition":"fixed"}-${s?"current":"still"}`,i}function iv(i,t="high",e=!1){xh.value=e||t==="low"?0:t==="medium"?.55:1,e||(_h.value=(Number(i)||0)*.001),e||(gh.value=(Number(i)||0)*.001%8192)}const ma=(i,t,e)=>Math.max(t,Math.min(e,i)),Mh=.075,ga=i=>!!i.vertical&&i.rate<=Mh;function b_(i,t){const e=Math.max(0,Number(i)||0),n=Math.max(0,Number(t)||0);return ma(Math.sqrt(e/.3)*Math.sqrt(n/3),0,1)}function _a(i,t){return i<.06||t<.75?0:Math.min(.24,.09*Math.sqrt(i/.1)*Math.sqrt(t))}function E_(i,t,e,n){const s=Math.max(i[0][1]-i[3][1],i[1][1]-i[2][1]),r=_a(n,s);if(!r||!t&&!e)return[i];const a=(c,h,f)=>c.map((u,m)=>u+(h[m]-u)*f+(m===0?t:m===2?e:0)*r*4*f*(1-f)),o=a(i[0],i[3],.38),l=a(i[1],i[2],.38);return[[i[0],i[1],l,o],[o,l,i[2],i[3]]]}function sv(i,t,e,n,s,r=!1,a=!0,o=null){if(!Number.isFinite(s)||s<=0||n-e<.04)return null;const l={x:i,z:t,low:e,high:n,rate:s,drip:r&&s<=Mh,wet:a,sheet:o,strength:b_(s,n-e)};return l.drip&&(l.dripPattern=Ha(l)),l}function rv(i,t){return t>=3?20:t>=2||i==="low"?36:t===1||i==="medium"?64:120}const vi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),w_=[.5,.075,.925,.285,.715];function T_(i,t,e){const n=i.quad,s=vi(n[0],n[1],t),r=vi(n[3],n[2],t);if(!i.bend)return vi(s,r,e);const a=vi(i.bend[0],i.bend[1],t);return e<=.38?vi(s,a,e/.38):vi(a,r,(e-.38)/.62)}function Ha(i){if(i.dripPattern)return i.dripPattern;const t=Math.sqrt(2*Math.max(0,i.high-i.low)/9.81),e=ma(.008/Math.max(5e-4,i.rate),.14,16),n=ma(Math.ceil((t+.18)/e),1,5);return{fallTime:t,lanes:n,period:Math.max(t+.18,e*n)}}function av(i){return i.drip?2*Ha(i).lanes:i.sheet?8+Math.floor(i.strength*2):Math.min(9,2+Math.floor(i.strength*7))}function ov(i,t,e){const n=Math.sin(i.x*12.9898+i.z*78.233+t*17.71)*43758.5453,s=n-Math.floor(n),r=s*6.2831853;if(i.sheet&&!i.drip){const u=w_[t%5],m=T_(i.sheet,u,1),x=.65+s*.4,v=(e+s*x)%x;if(i.wet&&t>=5){if(v>x*.65)return null;const g=.035+.11*i.strength*(.4+.6*v/x);return[m[0]+Math.cos(r)*g,m[1]+.018,m[2]+Math.sin(r)*g]}const p=.16+.18*i.strength;if(v>p)return null;const d=v/p,b=(.025+.12*i.strength)*d;return[m[0]+Math.cos(r)*b,m[1]+.015+(.045+.16*i.strength)*4*d*(1-d),m[2]+Math.sin(r)*b]}if(i.drip){const u=Ha(i),m=Math.floor(t/2);if(m>=u.lanes)return null;const x=Math.sin(i.x*12.9898+i.z*78.233)*43758.5453,v=(e+(x-Math.floor(x))*u.period+m*u.period/u.lanes)%u.period,p=m*2.39996323,d=m===0?0:Math.min(.18,.055*Math.sqrt(m)),b=i.x+Math.cos(p)*d,g=i.z+Math.sin(p)*d;if(t%2===0)return v>u.fallTime?null:[b,Math.max(i.low,i.high-.5*9.81*v*v),g];const M=v-u.fallTime,S=.14+.04*i.strength;if(M<0||M>S)return null;const w=M/S,y=(.025+.065*i.strength)*w;return[b+Math.cos(r)*y,i.low+.012+(.025+.065*i.strength)*4*w*(1-w),g+Math.sin(r)*y]}const a=.65+s*.4,o=(e+s*a)%a;if(!i.drip&&i.wet&&t>=4&&t%2===0){if(o>a*.65)return null;const u=.035+.11*i.strength*(.4+.6*o/a);return[i.x+Math.cos(r)*u,i.low+.018,i.z+Math.sin(r)*u]}const l=.16+.18*i.strength,c=o;if(c<0||c>l)return null;const h=c/l,f=(.025+.12*i.strength)*h;return[i.x+Math.cos(r)*f,i.low+.015+(.045+.16*i.strength)*4*h*(1-h),i.z+Math.sin(r)*f]}function yh(i,t={},e=12){if(Number.isFinite(t.temperature))return t.temperature;const n={classic:4,mixed:4,snow:-8,jungle:22,desert:18,ocean:9,lava:45}[i]??4,s=Number.isFinite(t.hour)?t.hour:12,r=Math.max(0,Math.sin((s-6)*Math.PI/12));let a=n+(r-.5)*16-Math.max(0,e-12)*.18;return t.snow>.12&&(a=Math.min(-2,a)),a}function A_(i={},t={},e=0,n="classic",s=12){e=Math.min(8,Math.max(0,e)),i=i??{};let r=i.depth||0,a=Math.min(r,i.ice||0),o=i.cold||0;const l=yh(n,t,s),c=Math.max(0,t.snow||0);if(c>.12&&l<=1&&(r=Math.min(.18,r+c*.0025*e)),l<=0&&r>.001)o=Math.min(120,o+e),o>=30&&(a=Math.min(r,a+Math.min(6,-l)*8e-4*e));else if(o=0,l>0){const h=(12e-5*l+Math.max(0,t.rain||0)*.005)*e;r=Math.max(a,r-h);const f=Math.min(a,(45e-6*l+Math.max(0,t.rain||0)*.001)*e);a-=f,r=Math.max(0,r-f)}return{depth:r,ice:Math.min(a,r),cold:o}}const R_=new Set([1,2,3,4,5,8,10,14,19,27,29,30,31,54,55,56,57,58,59,60,61,62]);function nr(i,t){return R_.has(i)&&(t==null?void 0:t.ice)>=.045&&t.ice>=t.depth*.8}const Sh=5e-4;function bh(i,t,e,n,s,r=!1){if(!t||!i||t.outdoor&&i.outdoor!==!1||!(n>0)||!(e/n>=Sh)||!r&&(i.bottom-t.bottom<.5||Math.abs(i.x-t.x)+Math.abs(i.z-t.z)!==1))return;const a=r?t.roof:Math.min(i.bottom+.025,s,t.roof);if(!Number.isFinite(a)||a<=t.bottom+.04)return;const o={x:i.x,z:i.z,bottom:i.bottom,top:a,rate:e/n,vertical:r};return(t.incomingFalls??(t.incomingFalls=[])).push(o),o}function Ql(i,t,e,n){const s=Math.min(i.roof,i.bottom+Math.max(0,e)),r=Math.min(i.roof,t.top);if(r-s<.04||t.rate<Sh)return null;const o=Oi(s,r,[],n).find(g=>Math.abs(g.top-r)<.002);if(!o||o.top-o.bottom<.04)return null;const l=t.x-i.x,c=t.z-i.z;if(!t.vertical&&Math.abs(l)+Math.abs(c)!==1)return null;const h=S_(t.rate,t.vertical),f=t.vertical?h:h*.94,u=i.x+(t.vertical?0:l*.485),m=i.z+(t.vertical?0:c*.485),x=e>.025&&Math.abs(o.bottom-s)<.002&&er(s,n),v=x?Math.max(i.bottom,o.bottom-.006):o.bottom,p=(g,M)=>M==="x"?[[u-g,o.top,m],[u+g,o.top,m],[u+f,v,m],[u-f,v,m]]:[[u,o.top,m-g],[u,o.top,m+g],[u,v,m+f],[u,v,m-f]],d=t.vertical?[p(h,"x"),p(h,"z")]:[p(h,l?"z":"x")];let b=null;if(x){const g=i.x+l*.32*(t.vertical?0:1),M=i.z+c*.32*(t.vertical?0:1),S=Math.min(.18,h*.65),w=s+.012;b=[[g-S,w,M-S],[g-S,w,M+S],[g+S,w,M+S],[g+S,w,M-S]]}return{curtains:d,foam:b,low:o.bottom,high:o.top,half:h}}const C_=1.5,P_=2.5,tc=5e-4,xa=i=>i.peer??i.x+","+i.z+","+i.bottom+","+Number(i.vertical);function L_(i,t,e,n=()=>!0){if(!(i!=null&&i.length)&&!(t!=null&&t.length))return null;const s=new Map((i??[]).map(o=>[xa(o),o])),r=[],a=1-Math.exp(-Math.max(0,e)/.65);for(const o of t??[]){const l=xa(o),c=s.get(l);if(s.delete(l),!n(o))continue;const h=c?c.rate+(o.rate-c.rate)*a:o.rate;r.push({...o,rate:Math.max(tc,h),age:0})}for(const o of s.values()){if(!n(o))continue;const l=(o.age||0)+Math.max(0,e);if(l>=P_)continue;const c=l<=C_?o.rate:o.rate*Math.exp(-e*2);r.push({...o,age:l,rate:Math.max(tc,c)})}return r.length?r:null}function ec(i,t,e,n,s){if(!i||!t||!(e>1e-5||i.sourceRate>0))return!1;if(s.vertical)return!0;const r=Math.max(i.bottom,t.bottom);return i.bottom-t.bottom>=.5&&Math.abs(i.x-t.x)+Math.abs(i.z-t.z)===1&&Math.min(i.roof??1/0,t.roof)>r+.001&&Math.min(s.top??i.bottom+.025,t.roof)>t.bottom+n+.04}function nc(i){return(i==null?void 0:i.map(t=>xa(t)+","+Math.round(Math.sqrt(Math.max(0,t.rate)/.6)*22)+","+(t.vertical?Math.round(Math.log2(1+t.rate/5e-4)*8):0)+","+Math.round(t.top*250)).sort().join(";"))||""}function Eh(i){return G0(i)}function ic(i,t,e){let n=1/0,s=0;for(let r=Math.ceil(i);r<t;r++)if(n=Math.min(n,Eh(e(r))),s++,!n)return 0;return s&&Number.isFinite(n)?Math.min(.03,n)/s:0}function I_(i,t){return!(i>0)||!(t>0)?0:Math.min(.09,i*Math.min(3,Math.sqrt(t)))}const lv=.15;function wh(i,t=(...e)=>e.join(",")){const e=new Map;return(...n)=>{const s=t(...n);return e.has(s)||e.set(s,i(...n)),e.get(s)}}function cv(i,t){if(!i.byColumn)return null;const e=i.byColumn.get(t);return e?Array.from(e,n=>[n,i.get(n)]):[]}const D_=.45;function U_({position:i,urgent:t,changed:e,elapsed:n,waterPlanned:s}){return t||e&&(!i||n>=D_&&(!s||n>=.9))}function N_(i,{heat:t=0,pressure:e=0,dt:n=0,capacity:s=0}={}){return Math.max(0,Math.min(i,s,Math.max(0,n)*Math.max(0,t)*(.002+Math.max(0,e)*.008)))}function O_(i,t,e,n){var l;if(!th(i.regions,t,e)||!(((l=In(i.regions,t,e))==null?void 0:l.processVersion)>=2))return null;const s=Va(i.regions,i.params.seed,t,e);if(!s||s.state==="extinct"||s.distance>s.radius*.7||((Math.imul(t,73856093)^Math.imul(e,19349663)^i.params.seed)>>>0)%67!==0)return null;const a=hh(s,n);return{heat:(1-s.distance/s.radius)*(s.state==="active"?1:.45),pressure:a.pressure,geyser:a.stage==="pressure"&&a.pressure>.8}}function F_(i={},t={},e=0,{type:n="classic",height:s=12,covered:r=!1,wet:a=!1,neighbor:o=!1,id:l=2}={}){e=Math.min(8,Math.max(0,e));const c=yh(n,t,s),h=t.hour??12,f=Math.max(0,Math.sin((h-6)*Math.PI/12)),u=hr(l),m=(u==null?void 0:u.retention)??.6,x=!r&&!a&&(t.volcanicHeat||0)>15&&(t.ash||0)>.3,v=r?0:Math.max(0,t.rain||0),p=a?.1:v*(.035+.012*m),d=(u==null?void 0:u.soil)==="gravel"?.012:(u==null?void 0:u.soil)==="sand"?.007:0,b=l===1||l===2||l===14,g=r||c<=0?0:b?c*f*12e-5:(.0015+c*f*22e-5)*(1.5-m)+d;let M=i.moisture??sh(l),S=i.growth||0,w=i.dry||0;M=Math.max(0,Math.min(1,M+(p-g*(Number.isFinite(t.humidity)?1-.45*t.humidity*(t.regionalWeight??1):1))*e));const y=((u==null?void 0:u.fertility)??0)>=.5;l===2&&y&&!x&&!r&&!a&&f>.2&&c>0&&M>.28&&M<.9?S=Math.min(1,S+e*(u.fertility/.8)/(o?75:240)):S=Math.max(0,S-e/150);const A=l===54?M<.22&&c>0&&!r&&!a:M<.04&&c>22&&!r&&!a;return x&&(M=Math.max(0,M-e*.012*(t.ash||0))),w=A||x?Math.min(240,w+e):0,{moisture:M,growth:S,dry:w}}const $i=16384,z_=65536,B_=65536,Ai=.25,$r=[[1,0],[-1,0],[0,1],[0,-1]],bi=new Set([0,9,21]),Jr=new Set([1,2,3,4,5,6,7,8,10,11,12,14,15,16,17,18,19,20,26,27,28,...Array.from({length:34},(i,t)=>t+29)]),Ht=(i,t)=>`${i},${t}`,Ke=i=>`${i.x},${i.z},${i.bottom}`,Th=(i,t,e)=>Math.max(t,Math.min(e,i));function Ji(i){return Eh(i)}function Be(i,t,e){var h,f,u,m;const n=((h=i.chunkSize)==null?void 0:h.width)??32,s=(f=i.getChunk)==null?void 0:f.call(i,Math.floor(t/n),Math.floor(e/n));if(!(s!=null&&s.loaded))return null;const r=t-s.position.x,a=e-s.position.z,o=a*n+r,l=(u=s.waterColumns)==null?void 0:u[o],c=ps(l,(m=s.hydrologyGround)==null?void 0:m[o]);return c?{...c,x:t,z:e,chunk:s,index:o,column:l}:null}function k_(i,t){var o,l;const e=Math.floor(t.x+.5),n=Math.floor(t.z+.5),s=Math.floor(t.y+.5);if(!bi.has(i.getBlockId(e,s,n)))return null;const r=Be(i,e,n);if(r&&t.y>=r.bottom&&t.y<r.top-.015)return{...r,depth:r.top-t.y};const a=(o=i.hydrology)==null?void 0:o.environment;for(const c of((l=a==null?void 0:a.columns.get(Ht(e,n)))==null?void 0:l.cavities)??[]){const h=a.water.get(Ke(c))??0,f=c.bottom+Math.min(c.roof-c.bottom,h);if(t.y>=c.bottom&&t.y<f-.015)return{bottom:c.bottom,top:f,depth:f-t.y,kind:"underground"}}return null}function V_(i,t,e=Ai,n=1,s=!1,r=!1){e=Th(Number(e)||0,0,Ai);const a=new Map,o=new Map,l=new Map,c=(b,g)=>a.set(b,(a.get(b)||0)+g),h=new Map;for(const[b,g]of i){r||(g.incomingFalls=null);const M=Ht(g.x,g.z);h.has(M)||h.set(M,[]),h.get(M).push([b,g]);const S=t.get(b)||0;o.set(b,Math.max(g.bottom+S,S>=g.roof-g.bottom-.001?g.boundaryHead??-1/0:-1/0))}const f=[];for(const[b,g]of i)for(const[M,S]of[[1,0],[0,1]])for(const[w,y]of h.get(Ht(g.x+M,g.z+S))??[]){const A=Math.max(g.bottom,y.bottom),_=Math.min(g.roof,y.roof);_>A+.02&&f.push({k:b,nk:w,sill:A,roof:_})}const u=new Map([...i.keys()].map(b=>[b,[]]));for(const b of f)u.get(b.k).push([b.nk,b]),u.get(b.nk).push([b.k,b]);const m=[...i.keys()].sort((b,g)=>o.get(g)-o.get(b));for(let b=0;b<m.length&&b<i.size*8;b++){const g=m[b],M=o.get(g);for(const[S,w]of u.get(g)){const y=i.get(S);(t.get(S)||0)<y.roof-y.bottom-.001||M<=w.sill+.02||M>o.get(S)+.001&&(o.set(S,M),m.push(S))}}const x=[],v=new Map;for(const b of f){let g=b.k,M=b.nk;o.get(g)<o.get(M)&&([g,M]=[M,g]);const S=o.get(g),w=S-Math.max(o.get(M),b.sill);if(w<=.003||S<=b.sill+.003)continue;const y=Math.min(.35*e,w*.55*e);x.push({from:g,to:M,amount:y}),v.set(g,(v.get(g)||0)+y)}for(const{from:b,to:g,amount:M}of x){const S=t.get(b)||0,w=i.get(g),y=S*.45,A=M*Math.min(1,y/(v.get(b)||1)),_=Math.max(0,w.roof-w.bottom-(t.get(g)||0)-(a.get(g)||0)),E=Math.min(A,_,Math.max(0,S-(l.get(b)||0)));c(b,-E),c(g,E),l.set(b,(l.get(b)||0)+E);const L=i.get(b),U=bh(L,w,E,e,Math.min(L.roof,L.bottom+S));U&&(U.peer=b)}let p=0;const d=s?t:new Map(t);for(const[b,g]of i){let M=Math.max(0,(t.get(b)||0)+(a.get(b)||0));const S=Math.min(M,(g.drain??0)*M*e*n);M-=S,p+=S,d.set(b,M)}return{volumes:d,drained:p,heads:o}}class H_ extends Map{constructor(e){super();Gi(this,"byColumn",new Map);if(e)for(const[n,s]of e)this.set(n,s)}set(e,n){if(!this.has(e)){const s=e.slice(0,e.lastIndexOf(","));this.byColumn.has(s)||this.byColumn.set(s,new Set),this.byColumn.get(s).add(e)}return super.set(e,n)}delete(e){const n=super.delete(e);if(n){const s=e.slice(0,e.lastIndexOf(",")),r=this.byColumn.get(s);r==null||r.delete(e),r!=null&&r.size||this.byColumn.delete(s)}return n}clear(){super.clear(),this.byColumn.clear()}}class sc extends Map{constructor(){super(),this.byChunk=new Map}chunkKey(t,e){return Ht(Math.floor(t/32),Math.floor(e/32))}set(t,e){if(!this.has(t)){const n=this.chunkKey(e.x,e.z);this.byChunk.has(n)||this.byChunk.set(n,new Set),this.byChunk.get(n).add(t)}return super.set(t,e)}delete(t){const e=this.get(t);if(!super.delete(t))return!1;const n=this.chunkKey(e.x,e.z),s=this.byChunk.get(n);return s==null||s.delete(t),s!=null&&s.size||this.byChunk.delete(n),!0}clear(){super.clear(),this.byChunk.clear()}*loadedEntries(t){var e,n;if(!((e=t.chunkIndex)!=null&&e.values)||((n=t.chunkSize)==null?void 0:n.width)!==32){yield*this;return}for(const s of t.chunkIndex.values())if(s.loaded)for(const r of this.byChunk.get(this.chunkKey(s.position.x,s.position.z))??[]){const a=this.get(r);a&&(yield[r,a])}}}class hv{constructor(t,e=()=>{}){this.world=t,this.onChange=e,this.clear()}clear(){this.aquiferIterator=null,this.geothermalEvents=[],this.regionalLedger={recharged:0,geothermal:0,vaporized:0},this.aquifer=new Map,this.ash=new sc,this.water=new H_,this.snow=new sc,this.soil=new Map,this.columns=new Map,this.snowRevision=(this.snowRevision??0)+1,this.soilPhysicalBudget=1,this.elapsed=0,this.seconds=0,this.cursor=0,this.scanCenter="",this.scan=[],this.revision=(this.revision??0)+1,this.epoch=-1,this.ledger={initial:0,inflow:0,drainage:0,displaced:0}}invalidate(t,e){this.columns.delete(Ht(t,e)),this.revision++}balanceError(){const t=[...this.water].filter(([n])=>{var a,o;const[s,r]=n.split(",").map(Number);return!((o=(a=this.world.hydrology)==null?void 0:a.basins)!=null&&o.ownsColumn(s,r))}).reduce((n,[,s])=>n+s,0),e=this.ledger;return t-(e.initial+e.inflow-e.drainage-e.displaced)}readColumn(t,e){var v,p,d,b,g,M,S,w,y,A;const n=this.world,s=((v=n.chunkSize)==null?void 0:v.width)??32,r=(p=n.getChunk)==null?void 0:p.call(n,Math.floor(t/s),Math.floor(e/s));if(!(r!=null&&r.loaded))return null;const a=this.columns.get(Ht(t,e)),o=(b=(d=n.hydrology)==null?void 0:d.basins)==null?void 0:b.columns.get(Ht(t,e));if((o==null?void 0:o.chunk)===r){const _=o.nodes.filter(P=>!P.outdoor),E=o.nodes.find(P=>P.outdoor)??null,L=!!((g=E==null?void 0:E.visualIncomingFalls)!=null&&g.length)||_.some(P=>{var I,F;return((I=P.visualIncomingFalls)==null?void 0:I.length)??((F=P.incomingFalls)==null?void 0:F.length)}),U={x:t,z:e,chunk:r,top:o.top,snowTop:o.snowTop??o.top,cavities:_,outdoorFallReceiver:E,incomingVisual:L,basinOwned:!0,snowTime:(a==null?void 0:a.chunk)===r&&(a.snowTop??a.top)===(o.snowTop??o.top)?a.snowTime:void 0};this.columns.set(Ht(t,e),U);for(const P of U.cavities)this.water.set(Ke(P),P.volume);return U}if((a==null?void 0:a.chunk)===r)return a;let l=[];const c=n.chunkSize.height;let h=null,f=-1;for(let _=1;_<c;_++){const E=n.getBlockId(t,_,e);if(bi.has(E))h===null&&(h=_);else if(f=_,h!==null){const L=n.getBlockId(t,h-1,e),U=L===33||L===34?h-1:h-.5,P=E===47||E===48?_:_-.5;l.push({x:t,z:e,bottom:U,roof:P,drain:Ji(n.getBlockId(t,h-1,e))*.9+([3,4,5,19,27].includes(n.getBlockId(t,h-1,e))?.004:0)}),h=null}}const u=Be(n,t,e);u&&(l=l.filter(_=>!(u.bottom<=_.bottom+.001&&u.top>_.bottom+.001)));const m={x:t,z:e,chunk:r,cavities:l,top:f},x=[...this.water.byColumn.get(Ht(t,e))||[]].map(_=>[_,this.water.get(_)]);for(const[_,E]of x){if(l.some(P=>Ke(P)===_))continue;const L=Number(_.split(",")[2]),U=l.find(P=>P.bottom<L+E+.001&&P.roof>L);if(U){const P=Ke(U);this.water.set(P,(this.water.get(P)||0)+E)}else this.ledger.displaced+=E;this.water.delete(_)}for(const _ of l){const E=Ke(_);let L=!1;for(let I=Math.ceil(_.bottom);I<_.roof;I++)if(((S=(M=n.dataStore)==null?void 0:M.get)==null?void 0:S.call(M,r.position.x,r.position.z,t-r.position.x,I,e-r.position.z))===0){L=!0;break}const U=Math.max(5,(n.params.terrain.waterOffset??4)+2)+1.7*Math.sin((t+n.params.seed%157)/43)+1.2*Math.cos(e/51);if(_.natural=!((y=(w=n.hydrology)==null?void 0:w.regionalWater)!=null&&y.enabled(t,e))&&!((A=r.magmaticInitialColumns)!=null&&A.has((e-r.position.z)*s+t-r.position.x))&&!L&&_.bottom<20?Math.min(.65,Math.max(0,U-_.bottom)):0,!this.water.has(E)&&this.water.size<z_){const I=_.natural;this.water.set(E,I),this.ledger.initial+=I}const P=this.water.get(E)||0;P>_.roof-_.bottom&&(this.ledger.displaced+=P-(_.roof-_.bottom),this.water.set(E,_.roof-_.bottom))}return this.columns.set(Ht(t,e),m),this.revision++,m}update(t,e,n={},s=!0){var c,h,f,u,m,x,v,p,d,b,g;if(!s||!e||this.world.type==="lava")return;if(this.seconds+=Math.max(0,t),this.geothermalEvents=this.geothermalEvents.filter(M=>(M.life-=Math.max(0,t))>0),this.epoch!==this.world.terrainEpoch){for(const[M,S]of this.columns)(h=(c=this.world.hydrology)==null?void 0:c.basins)!=null&&h.ownsColumn(S.x,S.z)||this.columns.delete(M);this.scanCenter="",this.epoch=this.world.terrainEpoch,this.revision++}const r=Math.round(e.x/8)*8,a=Math.round(e.z/8)*8;if(this.scanCenter!==Ht(r,a)){this.scanCenter=Ht(r,a),this.scan=[],this.cursor=0;for(let M=-20;M<=20;M++)for(let S=-20;S<=20;S++)S*S+M*M<=400&&this.scan.push([r+S,a+M]);if(this.scan.sort((M,S)=>(M[0]-r)**2+(M[1]-a)**2-((S[0]-r)**2+(S[1]-a)**2)),this.soil.size>$i-2048){let M=0,S=0;for(const[w,y]of this.soil){if(++M>2048||S>=512)break;if(Math.max(Math.abs(y.x-r),Math.abs(y.z-a))<=64)continue;const A=((f=this.world.chunkSize)==null?void 0:f.width)??32,_=(m=(u=this.world).getChunk)==null?void 0:m.call(u,Math.floor(y.x/A),Math.floor(y.z/A));(x=_==null?void 0:_.setSoilTint)==null||x.call(_,y.x-_.position.x,y.y,y.z-_.position.z,1),this.soil.delete(w),S++}S&&this.onChange()}for(const[M,S]of this.columns)(Math.abs(S.x-r)>32||Math.abs(S.z-a)>32)&&!((p=(v=this.world.hydrology)==null?void 0:v.basins)!=null&&p.ownsColumn(S.x,S.z))&&this.columns.delete(M)}if(this.elapsed=Math.min(.5,this.elapsed+Math.max(0,t)),this.elapsed<Ai)return;this.elapsed-=Ai;const o=(d=this.diagnostics)==null?void 0:d.begin();this.soilPhysicalBudget=1,this.heatPhysicalBudget=1;for(let M=0;M<48&&this.scan.length;M++){const[S,w]=this.scan[this.cursor++%this.scan.length],y=this.readColumn(S,w);if(y){const A=Math.max(0,this.seconds-(y.snowTime??this.seconds)),_=this.snow.get(Ht(S,w)),E=(_==null?void 0:_.depth)||0,L=y.snowTop??y.top,U=n.localWeatherAt,P=(W,j)=>{var Z,z,G;const K=((G=(z=(Z=this.world.hydrology)==null?void 0:Z.regionalLava)==null?void 0:z.surfaceHeatAt)==null?void 0:G.call(z,S,j,w))||0;return K?{...W,temperature:(W.temperature??15)+K,volcanicHeat:(W.volcanicHeat||0)+K}:W},I=P(U?U(S,w,L):n,L),F=U&&y.top!==L?P(U(S,w,y.top),y.top):I;this.updateSnow(y,I,A);const X=(_==null?void 0:_.y)===(y.snowTop??y.top)&&Jr.has(this.world.getBlockId(S,y.snowTop??y.top,w))&&!Be(this.world,S,w)?Math.max(0,E-(((b=this.snow.get(Ht(S,w)))==null?void 0:b.depth)||0)):0;this.updateRegionalSurface(y,F,A,X),this.updateSoil(y,F,A,this.regionalEnabled(S,w)?X*.75:X),y.snowTime=this.seconds}}o&&this.diagnostics.end("environmentScan",o);const l=(g=this.diagnostics)==null?void 0:g.begin();this.step(Ai),this.stepAquifers(Ai,e),l&&this.diagnostics.end("cavityStep",l)}stepAquifers(t,e){var s;const n=Math.min(64,this.aquifer.size);this.aquiferIterator??(this.aquiferIterator=this.aquifer.keys());for(let r=0;r<n;r++){let a=this.aquiferIterator.next();if(a.done&&(this.aquiferIterator=this.aquifer.keys(),a=this.aquiferIterator.next()),a.done)break;const o=a.value,l=this.columns.get(o);if(!(!l||!l.chunk.loaded||!this.regionalEnabled(l.x,l.z)||!(((s=In(this.world.regions,l.x,l.z))==null?void 0:s.processVersion)>=2)||Math.hypot(l.x-e.x,l.z-e.z)>96))for(const[c,h]of[[1,0],[0,1]]){const f=Ht(l.x+c,l.z+h),u=this.columns.get(f);if(!(u!=null&&u.chunk.loaded)||!this.regionalEnabled(u.x,u.z))continue;const m=Math.min(Ji(this.world.getBlockId(l.x,l.top,l.z)),Ji(this.world.getBlockId(u.x,u.top,u.z)));if(m<=0)continue;const x=this.aquifer.get(o)||0,v=this.aquifer.get(f)||0;if(!this.aquifer.has(f)&&this.aquifer.size>=$i)continue;const p=Math.max(-v,Math.min(x,(x-v)*Math.min(.25,m*t*4)));Math.abs(p)<1e-10||(this.aquifer.set(o,x-p),this.aquifer.set(f,v+p),this.onChange())}}}step(t){var h,f,u,m,x,v,p,d,b;const e=new Map,n=new Map,s=(g,M)=>{const S=Ht(g,M);return n.has(S)||n.set(S,Be(this.world,g,M)),n.get(S)};for(const g of this.columns.values())if(!(!g.chunk.loaded||this.world.getChunk(Math.floor(g.x/32),Math.floor(g.z/32))!==g.chunk)&&!((f=(h=this.world.hydrology)==null?void 0:h.basins)!=null&&f.ownsColumn(g.x,g.z)))for(const M of g.cavities)this.water.has(Ke(M))&&e.set(Ke(M),M);let r=0,a=.25*t;for(const[g,M]of e){M.incomingFalls=null;let S=this.water.get(g)||0;const w=s(M.x,M.z);if(w&&w.bottom<=M.bottom+.001&&w.top>M.bottom+.001){this.ledger.displaced+=S,this.water.set(g,0),e.delete(g);continue}const y=M.natural||0;let A=Math.min(Math.max(0,y-S),(M.drain??0)*y*t);if(this.regionalEnabled(M.x,M.z)){const U=Ht(M.x,M.z),P=(u=this.world.hydrology)==null?void 0:u.regionalWater,I=this.columns.get(U),F=P==null?void 0:P.enabled(M.x,M.z),X=F?P.groundwater(M.x,M.z):this.aquifer.get(U)||0,W=X>0&&(I==null?void 0:I.top)>=0?ic(M.roof,I.top+.5,j=>this.world.getBlockId(M.x,j,M.z)):0;if(A=f_(X,M.roof-M.bottom-S,W,t),F)A=P.withdraw(M.x,M.z,A,!0)||0;else if(A){const j=X-A;j>1e-9?this.aquifer.set(U,j):this.aquifer.delete(U)}}S+=A,r+=A;let _=0;const E=[];M.boundaryHead=null;const L=s(M.x,M.z);if(L&&L.bottom>=M.roof-.001){const U=ic(M.roof,L.bottom,I=>this.world.getBlockId(M.x,I,M.z)),P=I_(U,L.top-L.bottom);P>0&&E.push([L,P*t,!0])}for(const[U,P]of $r){const I=s(M.x+U,M.z+P);if(!I||I.top<=M.bottom+.01||I.bottom>=M.roof)continue;const F=Math.max(M.bottom,I.bottom),X=M.bottom+S,W=Math.floor(F+.51);if(!(!bi.has(this.world.getBlockId(M.x,W,M.z))||!bi.has(this.world.getBlockId(M.x+U,W,M.z+P)))){if(I.top>X+.01)E.push([I,Math.min(.12,(I.top-Math.max(X,F))*.22)*t]),M.boundaryHead=Math.max(M.boundaryHead??-1/0,I.top);else if(X>I.top+.01&&X>F){const j=Math.min(S*.25,.12*t,(X-Math.max(I.top,F))*.22*t),K=(x=(m=this.world.hydrology)==null?void 0:m.basins)!=null&&x.ownsColumn(I.x,I.z)?this.world.hydrology.basins.exchange(I.x,I.z,I.bottom,j):j;S-=K,this.ledger.drainage+=K}}}for(const[U,P,I=!1]of E){const F=Math.min(P,Math.max(0,M.roof-M.bottom-S-_),a),X=this.takeSurface(U,F);_+=X,a-=X,bh(U,M,X,t,U.top,I)}S+=_,r+=_,this.water.set(g,S)}const o=[...e.keys()].reduce((g,M)=>g+(this.water.get(M)||0),0),l=V_(e,this.water,t,1,!0,!0);this.ledger.inflow+=r,this.ledger.drainage+=l.drained;let c=!1;for(const[g,M]of e){const S=this.water.get(g)||0;if((v=M.incomingFalls)!=null&&v.length||(p=M.visualIncomingFalls)!=null&&p.length){const w=nc(M.visualIncomingFalls);M.visualIncomingFalls=L_(M.visualIncomingFalls,M.incomingFalls,t,y=>{const A=e.get(y.peer??y.x+","+y.z+","+y.bottom);if(A&&!y.vertical)return ec(A,M,this.water.get(Ke(A))||0,S,y);const _=s(y.x,y.z);if(!_||Math.abs(_.bottom-y.bottom)>.001)return!1;if(y.vertical){for(let L=Math.ceil(M.roof);L<_.bottom;L++)if(Ji(this.world.getBlockId(M.x,L,M.z))<=0)return!1;return _.bottom>=M.roof-.001&&M.roof>M.bottom+S+.04}const E=Math.floor(Math.max(M.bottom,_.bottom)+.51);return bi.has(this.world.getBlockId(M.x,E,M.z))&&bi.has(this.world.getBlockId(_.x,E,_.z))&&ec(_,M,_.top-_.bottom,S,y)}),c||(c=w!==nc(M.visualIncomingFalls))}if(!(Math.abs(S-(M.surfaceRenderVolume??-1))<.035)){M.surfaceRenderVolume=S;for(const[w,y]of $r){const A=M.x+w,_=M.z+y;s(A,_)&&((b=(d=this.world.hydrology)==null?void 0:d.pressureDirtyChunks)==null||b.add(Ht(Math.floor(A/32),Math.floor(_/32))))}}}(r||l.drained||o||c)&&(this.revision++,(r||l.drained||o)&&this.onChange())}lavaWaterAt(t,e,n,s){var c,h,f,u,m,x,v;const r=(u=(f=this.world).getChunk)==null?void 0:u.call(f,Math.floor(t/(((c=this.world.chunkSize)==null?void 0:c.width)??32)),Math.floor(e/(((h=this.world.chunkSize)==null?void 0:h.width)??32)));if(!(r!=null&&r.loaded)||!(s>n))return null;const a=p=>p&&p.kind!=="lava"&&Math.min(s,p.top)-Math.max(n,p.bottom)>.001,o=(m=this.world.hydrology)==null?void 0:m.basins;if(o!=null&&o.ownsColumn(t,e)){for(const p of((x=o.columns.get(Ht(t,e)))==null?void 0:x.nodes)??[]){const d={x:t,z:e,bottom:p.bottom,top:p.bottom+Math.min(p.volume,p.roof-p.bottom),kind:p.kind,lavaDomain:"basin"};if(a(d))return d}return null}const l=Be(this.world,t,e);if(a(l))return l;for(const p of((v=this.columns.get(Ht(t,e)))==null?void 0:v.cavities)??[]){const d={x:t,z:e,bottom:p.bottom,top:p.bottom+Math.min(p.roof-p.bottom,this.water.get(Ke(p))??0),lavaDomain:"cave"};if(a(d))return d}return null}takeLavaWater(t,e){if(!(e>0))return 0;let n=0;if(t.lavaDomain==="basin")n=Math.max(0,-this.world.hydrology.basins.exchange(t.x,t.z,t.bottom,-e));else if(t.lavaDomain==="cave"){const s=Ke(t),r=this.water.get(s)??0;n=Math.min(r,e),n&&(this.water.set(s,r-n),this.ledger.drainage+=n,this.revision++)}else n=Math.max(0,this.takeSurface(t,e));return n&&(this.regionalLedger.vaporized+=n,this.onChange()),n}meltLavaSnow(t,e,n){const s=Ht(t,e),r=this.snow.get(s);if(!r||!(n>0))return 0;const a=Math.min(r.depth,n),o=r.depth-a;return o<=1e-9?this.snow.delete(s):this.snow.set(s,{...r,depth:o,ice:Math.min(r.ice||0,o)}),a&&(this.snowRevision++,this.regionalLedger.vaporized+=a,this.onChange()),a}takeSurface(t,e){var c,h,f;const n=this.world.hydrology;if(!e)return 0;if((c=n==null?void 0:n.basins)!=null&&c.ownsColumn(t.x,t.z))return-n.basins.exchange(t.x,t.z,t.bottom,-e);if(this.regionalEnabled(t.x,t.z)&&((h=n==null?void 0:n.basins)!=null&&h.seedColumn))return n.basins.seedColumn(t.x,t.z),n.basins.ownsColumn(t.x,t.z)?-n.basins.exchange(t.x,t.z,t.bottom,-e):0;if(!((n==null?void 0:n.pressureVolumes)instanceof Map))return e;const s=Ht(t.x,t.z),r=n.pressureVolumes.get(s)||0,o=((f=t.chunk.naturalWaterColumns)==null?void 0:f[t.index])||n.flowCells.get(s)?e:Math.min(e,r),l=Math.min(r,o);return l&&(r>l?n.pressureVolumes.set(s,r-l):n.pressureVolumes.delete(s),n.pressureDirtyChunks.add(Ht(Math.floor(t.x/32),Math.floor(t.z/32)))),o}updateSnow(t,e,n){var v;const s=t.snowTop??t.top;if(s<0)return;const{x:r,z:a}=t,o=this.world,l=Ht(r,a),c=o.getBlockId(r,s,a),h=[33,34,49,50].includes(c)?0:.5,f=Be(o,r,a),u=f&&f.top>s+h+.005&&f.bottom<=s+h+.01;let m=this.snow.get(l);if(m&&m.y!==s&&(this.snow.delete(l),m=null,this.snowRevision++,this.onChange()),u){m&&(this.snow.delete(l),this.snowRevision++,this.onChange()),c===10&&((v=o.washSnowBlock)==null||v.call(o,r,s,a),this.onChange());return}if(!Jr.has(c)){m&&(this.snow.delete(l),this.snowRevision++,this.onChange());return}const x=A_(m,e,n,o.type,s);if(x.depth<=1e-9){m&&(this.snow.delete(l),this.snowRevision++,this.onChange());return}!m&&this.snow.size>=B_||(this.snow.set(l,{x:r,z:a,y:s,...x}),(!m||Math.floor(x.depth/.004)!==Math.floor(m.depth/.004)||Math.floor(x.ice/.004)!==Math.floor((m.ice||0)/.004))&&this.snowRevision++,(!m||x.depth!==m.depth||x.ice!==(m.ice||0)||x.cold!==(m.cold||0))&&this.onChange())}regionalEnabled(t,e){var n;return th(this.world.regions,t,e)&&!((n=this.world.hybridProtectedSet)!=null&&n.has(Ht(Math.floor(t/32),Math.floor(e/32))))}updateRegionalSurface(t,e,n,s){var v,p,d,b,g,M,S,w,y,A;if(!this.regionalEnabled(t.x,t.z)||n<=0||t.top<0)return;const r=this.world,a=Ht(t.x,t.z),o=r.getBlockId(t.x,t.top,t.z);if(!(r.getBlockId(t.x,t.top+1,t.z)===0))return;if(((v=In(r.regions,t.x,t.z))==null?void 0:v.processVersion)>=2&&[6,7,11,12].includes(o)){const _=t.chunk.position.x,E=t.chunk.position.z,L=(d=(p=r.dataStore)==null?void 0:p.contains)==null?void 0:d.call(p,_,E,t.x-_,t.top,t.z-E);t.heatExposure=!L&&(e.volcanicHeat||0)>20&&(e.ash||0)>.3?(t.heatExposure||0)+Math.min(8,n):0,t.heatExposure>=12&&this.heatPhysicalBudget>0&&(b=r.removeBlock)!=null&&b.call(r,t.x,t.top,t.z)&&(this.heatPhysicalBudget--,t.heatExposure=0,this.onChange())}const c=this.aquifer.get(a)||0;if(!((M=(g=r.hydrology)==null?void 0:g.regionalWater)!=null&&M.enabled(t.x,t.z))&&(c||this.aquifer.size<$i)&&!Be(r,t.x,t.z)){const _=u_(c,{rain:e.rain||0,melt:s,conductance:Ji(o),dt:n});_.admitted&&(this.aquifer.set(a,_.volume),this.regionalLedger.recharged+=_.admitted,this.onChange())}const h=O_(r,t.x,t.z,(S=r.hydrology)==null?void 0:S.regionalClock);if(h&&this.geothermalEvents.length<64){const _=(w=r.hydrology)==null?void 0:w.regionalWater,E=_==null?void 0:_.enabled(t.x,t.z),L=E?_.groundwater(t.x,t.z):this.aquifer.get(a)||0,U=N_(L,{...h,dt:Math.min(8,n),capacity:.3});let P=0;U>0&&((A=(y=r.hydrology)==null?void 0:y.basins)!=null&&A.seedColumn)&&(r.hydrology.basins.seedColumn(t.x,t.z),P=Math.max(0,r.hydrology.basins.exchange(t.x,t.z,t.top+.5,U))),P&&(E?_.withdraw(t.x,t.z,P,!0):this.aquifer.set(a,L-P),this.regionalLedger.geothermal+=P,this.onChange());const I={x:t.x,y:t.top+.6,z:t.z,life:8,strength:h.heat,geyser:h.geyser&&P>0},F=this.geothermalEvents.findIndex(X=>X.x===t.x&&X.z===t.z);F>=0?this.geothermalEvents[F]=I:this.geothermalEvents.push(I)}const f=this.ash.get(a),u=(f==null?void 0:f.y)===t.top?f.depth:0,x=Jr.has(o)&&!Be(r,t.x,t.z)?Th(u+Math.min(8,n)*((e.ash||0)*.0015-(e.rain||0)*.003),0,.18):0;x>1e-8&&(f||this.ash.size<$i)?(this.ash.set(a,{x:t.x,z:t.z,y:t.top,depth:x}),(x!==u||(f==null?void 0:f.y)!==t.top)&&(this.snowRevision++,this.onChange())):f&&(this.ash.delete(a),this.snowRevision++,this.onChange())}updateSoil(t,e,n,s=0){var A,_;const{x:r,z:a,chunk:o}=t,l=t.top,c=Ht(r,a),h=this.world,f=h.getBlockId(r,l,a),u=this.soil.get(c),m=(E,L)=>{var U;return(U=o==null?void 0:o.setSoilTint)==null?void 0:U.call(o,r-o.position.x,E,a-o.position.z,L)};if(u&&u.y!==l&&m(u.y,1),!W0(f)||h.getBlockId(r,l+1,a)!==0){u&&(m(u.y,1),this.soil.delete(c),this.onChange());return}if(!u&&this.soil.size>=$i)return;const x=(u==null?void 0:u.y)===l&&(u.id===void 0||u.id===f)?u:{moisture:sh(f),growth:0,dry:0},v=(((A=this.snow.get(c))==null?void 0:A.depth)||0)>.004,p=Be(h,r,a),d=!!p&&p.top>l+.51;let b=!1;if(f===2)for(const[E,L]of $r)for(const U of[-1,0,1])[1,14].includes(h.getBlockId(r+E,l+U,a+L))&&(b=!0);const g=F_({...x,moisture:Math.min(1,x.moisture+s)},e,n,{type:h.type,height:l,covered:v,wet:d,neighbor:b,id:f});let M=f;const S=Y0(f,g,{covered:v,wet:d,rain:e.rain||0,scorching:(e.volcanicHeat||0)>15&&(e.ash||0)>.3,jungle:e.biome?e.biome==="Jungle":h.type==="jungle"}),w=f===54||S===54;S!==f&&(!w||this.soilPhysicalBudget>0)&&((_=h.replaceBlock)!=null&&_.call(h,r,l,a,S,w))&&(w&&this.soilPhysicalBudget--,M=S,g.growth=0,g.dry=0),M!==2&&(g.growth=0),this.soil.set(c,{x:r,z:a,y:l,id:M,...g});const y=this.ash.get(c);m(l,v?1:q0(M,g.moisture)*((y==null?void 0:y.y)===l?1-.45*Math.min(1,y.depth/.08):1)),(!u||u.y!==l||u.id!==M||g.moisture!==u.moisture||g.growth!==u.growth||g.dry!==u.dry)&&this.onChange()}clearSurface(t,e,n,s="broom"){const r=Ht(t,n),a=this.snow.get(r),o=this.ash.get(r);if(s==="broom"&&(o==null?void 0:o.y)===e&&this.world.getBlockId(t,e,n)&&this.world.getBlockId(t,e+1,n)===0)return o.depth=Math.max(0,o.depth-.06),o.depth<=.001&&this.ash.delete(r),this.snowRevision++,this.onChange(),!0;if(!a||a.y!==e||!this.world.getBlockId(t,e,n)||this.world.getBlockId(t,e+1,n)!==0)return!1;if(s==="broom"){if(a.depth-(a.ice||0)<=.001)return!1;a.depth=Math.max(a.ice||0,a.depth-.06),a.depth<=.001&&this.snow.delete(r)}else if(s==="pickaxe"&&(a.ice||0)>.001)this.snow.delete(r);else return!1;return this.snowRevision++,this.onChange(),!0}snapshot(){return{water:[...this.water].filter(([t])=>{var s,r;const[e,n]=t.split(",").map(Number);return!((r=(s=this.world.hydrology)==null?void 0:s.basins)!=null&&r.ownsColumn(e,n))}).map(([t,e])=>[...t.split(",").map(Number),e]),...this.aquifer.size?{aquifer:[...this.aquifer].map(([t,e])=>[...t.split(",").map(Number),e])}:{},...this.ash.size?{ash:[...this.ash.values()].map(t=>[t.x,t.z,t.y,t.depth])}:{},...this.soil.size?{soil:[...this.soil.values()].map(t=>[t.x,t.z,t.y,t.moisture,t.growth,t.dry])}:{},snow:[...this.snow.values()].map(t=>[t.x,t.z,t.y,t.depth,...t.ice||t.cold?[t.ice||0,t.cold||0]:[]])}}restore(t){if(t){for(const[e,n,s]of t.aquifer??[])this.aquifer.set(Ht(e,n),s);for(const[e,n,s,r]of t.ash??[])this.ash.set(Ht(e,n),{x:e,z:n,y:s,depth:r});for(const[e,n,s,r]of t.water??[])this.water.set(`${e},${n},${s}`,r);for(const[e,n,s,r,a=0,o=0]of t.snow??[])this.snow.set(Ht(e,n),{x:e,z:n,y:s,depth:r,ice:a,cold:o});for(const[e,n,s,r,a,o]of t.soil??[])this.soil.set(Ht(e,n),{x:e,z:n,y:s,moisture:r,growth:a,dry:o});this.snowRevision++,this.ledger.initial=[...this.water.values()].reduce((e,n)=>e+n,0),this.revision++}}}const ir=Object.freeze({basic_pickaxe:{nameKey:"toolBasicPickaxe",level:0,kind:"pickaxe",color:11449273},wood_pickaxe:{nameKey:"itemWoodPickaxe",level:1,kind:"pickaxe",color:9527607},stone_pickaxe:{nameKey:"itemStonePickaxe",level:2,kind:"pickaxe",color:8490905},iron_pickaxe:{nameKey:"itemIronPickaxe",level:3,kind:"pickaxe",color:12967392},saw:{nameKey:"itemSaw",level:0,kind:"saw",color:12831699},sword:{nameKey:"itemSword",level:0,kind:"sword",color:12699616,reach:2.6},spear:{nameKey:"itemSpear",level:0,kind:"spear",color:13950432,reach:4.5},broom:{nameKey:"itemBroom",level:0,kind:"broom",color:13348977}}),G_=Object.freeze([18,21,22,23,24,25,26]),uv=i=>G_.includes(Number(i)),fv=i=>Object.hasOwn(ir,i);function dv(i,t){var e;return i==="sword"||i==="broom"||i==="spear"?-1:i==="saw"?[6,7,11,12,15,20,34,39,40,41,42,48].includes(t)?3:-1:((e=ir[i])==null?void 0:e.level)??0}function pv(i){return i>=54&&i<=62?hr(i).harvest:[30,31,52,53].includes(i)?3:[5,29,51].includes(i)?2:[3,4,16,19,26,27,33,35,36,37,38,47].includes(i)?1:0}const Mi=new En({color:8017717}),Qi=new En({color:12701912});function ve(i,t,e,n){const s=new Ce(new zi(...e),t);s.position.set(...n),s.castShadow=!1,i.add(s)}function mv(i="basic_pickaxe"){const t=ir[i]||ir.basic_pickaxe,e=new En({color:t.color}),n=new wi;if(t.kind==="pickaxe")ve(n,Mi,[.16,1.3,.15],[0,-.09,0]),ve(n,e,[1.18,.19,.22],[0,.45,0]),ve(n,e,[.2,.23,.22],[-.51,.36,0]),ve(n,e,[.2,.23,.22],[.51,.36,0]);else if(t.kind==="spear"){ve(n,Mi,[.1,1.9,.1],[0,-.12,0]);const s=new Ce(new Da(.14,.43,4),Qi);s.position.y=1.04,n.add(s),ve(n,Qi,[.16,.16,.16],[0,.8,0])}else if(t.kind==="broom"){ve(n,Mi,[.1,1.42,.1],[0,-.18,0]),ve(n,Mi,[.65,.13,.16],[0,.48,0]);for(let s=0;s<7;s++)ve(n,e,[.085,.4,.17],[(s-3)*.09,.7,0])}else if(t.kind==="saw"){ve(n,Mi,[.18,.66,.2],[0,-.42,0]),ve(n,Qi,[.19,1,.07],[0,.35,0]);for(let s=0;s<5;s++)ve(n,Qi,[.14,.12,.1],[.14,.02+s*.19,0])}else ve(n,Mi,[.16,.45,.16],[0,-.53,0]),ve(n,e,[.22,1.36,.12],[0,.35,0]),ve(n,Qi,[.72,.13,.18],[0,-.24,0]),ve(n,e,[.18,.16,.12],[0,1.08,0]);return n}const rc=Object.freeze({pickaxe:Object.freeze({position:[.6,-.3,-.5],scale:.5,rotation:[0,Math.PI+.2,Math.PI/2],swing:.32}),sword:Object.freeze({position:[.67,-.53,-.96],scale:.56,rotation:[-.18,-.34,-.22],swing:.46}),spear:Object.freeze({position:[.64,-.52,-1.1],scale:.48,rotation:[-.15,-.22,-.2],swing:.17}),broom:Object.freeze({position:[.67,-.51,-.92],scale:.55,rotation:[-.25,-.3,-.45],swing:.55}),saw:Object.freeze({position:[.67,-.51,-.92],scale:.59,rotation:[-.36,-.3,-.33],swing:.42})});function gv(i){return rc[i]||rc.pickaxe}const va=(i,t,e,n,s)=>i.push(...t,...e,...n,...t,...n,...s),Wn=.001,Kt=(i,t,e)=>i+(t-i)*e,Ah=i=>nr(i.id,i)?Math.min(i.depth,i.ice||0)-.001:0,Ma=(i,t=0,e=0)=>i.surfaceOffset??Ba(i.id,t,e),W_=i=>{var t;return i.y+(i.surfaceOffset!==void 0?i.surfaceOffset-1:(t=_n.get(i.id))!=null&&t.upper?0:-.5)};function ac(i,t,e,n,s,r,a,o){const l=(m,x,v,p,d,b)=>{if(Math.max(d-v,b-p)<=Wn)return;if(d<v){const y=(v-d)/(b-p+v-d);m=Kt(m,x,y),v=d=Kt(v,p,y)}if(b<p){const y=(d-v)/(d-v+p-b);x=Kt(m,x,y),p=b=Kt(v,p,y)}const g=Kt(t[0],e[0],m),M=Kt(t[2],e[2],m),S=Kt(t[0],e[0],x),w=Kt(t[2],e[2],x);va(i,[g,v,M],[g,d,M],[S,b,w],[S,p,w])};if(!o){l(0,1,n,s,r,a);return}const c=W_(o),h=Ah(o),f=_n.get(o.id),u=(f==null?void 0:f.kind)==="stairs"||(f==null?void 0:f.kind)==="ridge"?[0,.5,1]:[0,1];for(let m=1;m<u.length;m++){const x=u[m-1],v=u[m],p=Kt(n,s,x),d=Kt(n,s,v),b=Kt(r,a,x),g=Kt(r,a,v),M=A=>o.y+Ma(o,Kt(t[0],e[0],A)-o.x,Kt(t[2],e[2],A)-o.z)+.002+Math.max(0,o.depth-h),S=M((f==null?void 0:f.kind)==="stairs"?Kt(x,v,1e-6):x),w=M((f==null?void 0:f.kind)==="stairs"?Kt(v,x,1e-6):v);if(c<=Math.min(p,d)+Wn&&S>=b-Wn&&w>=g-Wn)continue;if(c>=Math.max(b,g)||S<=p&&w<=d){l(x,v,p,d,b,g);continue}const y=[0,1];for(const[A,_]of[[c-p,c-d],[c-b,c-g],[S-p,w-d],[S-b,w-g]])A*_<0&&y.push(A/(A-_));y.sort((A,_)=>A-_);for(let A=1;A<y.length;A++){const _=y[A-1],E=y[A];if(E-_<1e-8)continue;const L=Kt(p,d,_),U=Kt(p,d,E),P=Kt(b,g,_),I=Kt(b,g,E),F=Kt(x,v,_),X=Kt(x,v,E);l(F,X,L,U,Math.min(P,c),Math.min(I,c)),l(F,X,Math.max(L,Kt(S,w,_)),Math.max(U,Kt(S,w,E)),P,I)}}}function oc(i,t=null){const e=[],n=[],s=[],r=t??new Map(i.map(a=>[`${a.x},${a.z}`,a]));for(const a of i){const o=Math.min(a.depth,a.ice||0),l=nr(a.id,a),c=Ah(a);l&&a.depth-o<=Wn&&s.push({x:a.x,z:a.z,top:a.y+Ma(a)+.003,kind:"ice"});for(const[h,f,u]of[["ice",0,o],["powder",o,a.depth]]){if(u-f<=Wn||l&&h==="ice")continue;const m=h==="ice"?e:n,x=h==="ice"&&a.depth-o>Wn,v=_n.get(a.id);if(!v||v.kind==="slab"){const d=a.y+Ma(a)+.002-c,b=d+u,g=d+f;x||s.push({x:a.x,z:a.z,top:b,kind:h});const M=[[a.x-.5,d,a.z-.5],[a.x+.5,d,a.z-.5],[a.x+.5,d,a.z+.5],[a.x-.5,d,a.z+.5]],S=[[0,-1],[1,0],[0,1],[-1,0]];for(let w=0;w<4;w++){const[y,A]=S[w];ac(m,M[w],M[(w+1)%4],g,g,b,b,r.get(`${a.x+y},${a.z+A}`))}continue}const p=H0(a.id);for(const d of p){const b=d.corners.map(([g,M,S])=>[a.x+g,a.y+S+.002-c,a.z+M]);x||(p.length===1&&d.corners.every(g=>Math.abs(g[2]-d.corners[0][2])<1e-8)?s.push({x:a.x,z:a.z,top:b[0][1]+u,kind:h}):va(m,...[0,3,2,1].map(g=>[b[g][0],b[g][1]+u,b[g][2]])));for(let g=0;g<4;g++){const M=b[g],S=b[(g+1)%4],w=(M[0]+S[0])/2-a.x,y=(M[2]+S[2])/2-a.z;let A=0,_=0;if(Math.abs(w-.5)<1e-7?A=1:Math.abs(w+.5)<1e-7?A=-1:Math.abs(y-.5)<1e-7?_=1:Math.abs(y+.5)<1e-7&&(_=-1),!A&&!_){const E=d.corners.reduce((P,I)=>P+I[0],0)/4,L=d.corners.reduce((P,I)=>P+I[1],0)/4;if(Ba(a.id,w+(w-E)*1e-4,y+(y-L)*1e-4)>=(M[1]+S[1])/2-a.y-.002+c-1e-4)continue}ac(m,M,S,M[1]+f,S[1]+f,M[1]+u,S[1]+u,A||_?r.get(`${a.x+A},${a.z+_}`):null)}}}}for(const a of ch(s)){const o=a.kind==="ice"?e:n,l=a.x-.5,c=a.z-.5,h=a.top;va(o,[l,h,c],[l,h,c+a.depth],[l+a.width,h,c+a.depth],[l+a.width,h,c])}return{ice:e,powder:n}}const sr=(i,t,e,n)=>i.type==="lava"?mn(i.getBlockId(t,e,n)):i.getBlockId(t,e,n),lc=16,X_=.004,ze=(i,t)=>i+","+t,ts=(i,t)=>ze(Math.floor(i/lc),Math.floor(t/lc));function Ae(i,t,e){for(let n=Math.floor((e-1)/16);n<=Math.floor((e+1)/16);n++)for(let s=Math.floor((t-1)/16);s<=Math.floor((t+1)/16);s++)i.add(ze(s,n))}const yi=(i,t,e)=>{let n=i.get(t);n||i.set(t,n=[]),n.push(e)},cc=i=>{var n;const t=((n=i.chunkSize)==null?void 0:n.width)??32,e=wh((s,r)=>i.getChunk(s,r));return(s,r)=>{const a=e(Math.floor(s/t),Math.floor(r/t));return a!=null&&a.loaded?a:null}},qs=(i,t)=>Math.abs(i-t)<Math.min(X_,Math.max(5e-5,Math.abs(i)*.1)),hc=(i,t,e)=>{if(e.vertical)return!0;const n=Math.floor(Math.max(t.bottom,e.bottom)+.51);return!hs(sr(i,t.x,n,t.z))&&!hs(sr(i,e.x,n,e.z))},uc=(i,t,e)=>{if(!e.outdoor)return t.water.get(ze(e.x,e.z)+","+e.bottom)||0;const n=Be(i,e.x,e.z);return n&&Math.abs(n.bottom-e.bottom)<.001?n.top-n.bottom:Math.max(0,e.volume||0)},q_=(i,t)=>{var e,n,s,r,a,o;return(i==null?void 0:i.chunk)===(t==null?void 0:t.chunk)&&((e=i==null?void 0:i.water)==null?void 0:e.bottom)===((n=t==null?void 0:t.water)==null?void 0:n.bottom)&&((s=i==null?void 0:i.water)==null?void 0:s.top)===((r=t==null?void 0:t.water)==null?void 0:r.top)&&((a=i==null?void 0:i.water)==null?void 0:a.kind)===((o=t==null?void 0:t.water)==null?void 0:o.kind)};class Y_{constructor(t){this.world=t,this.clear()}clear(){this.caves=new Map,this.falls=new Map,this.surfaces=new Map,this.snow=new Map,this.ash=new Map,this.snowSupports=new Map,this.dirtyWater=new Set,this.dirtySnow=new Set,this.edited=new Set,this.nextExpiry=1/0}invalidate(t,e){Ae(this.dirtyWater,t,e),Ae(this.dirtySnow,t,e),this.edited.add(ze(t,e))}waterPlan(t,e){var x;const n=cc(this.world),s=new Map,r=new Map,a=new Map,o=new Map,l=new Map,c=this.dirtyWater;this.dirtyWater=new Set,this.nextExpiry=1/0;for(const v of t.columns.values()){const{x:p,z:d,chunk:b}=v;if(!b.loaded||n(p,d)!==b)continue;let g=!1;const M=(S,w)=>{const y=ze(p,d)+","+S.bottom;for(const A of(S.visualIncomingFalls===void 0?S.incomingFalls:S.visualIncomingFalls)??[]){if(!n(A.x,A.z)||!hc(this.world,S,A))continue;const _=y+":"+A.x+","+A.z+","+A.bottom+","+Number(A.vertical),E=Ql(S,A,w,I=>sr(this.world,p,I,d));if(!E)continue;const L=this.falls.get(_),U=L&&L.chunk===b&&!L.drying&&Math.abs(L.shape.low-E.low)<.004&&Math.abs(L.shape.high-E.high)<.004&&Math.abs(L.shape.half-E.half)<.008&&!!L.shape.foam==!!E.foam&&ga(L.fall)===ga(A)&&Math.abs(_a(L.fall.rate,L.shape.high-L.shape.low)-_a(A.rate,E.high-E.low))<.015,P={fallOnly:!0,id:_,x:p,z:d,chunk:b,shape:U?L.shape:E,fall:{...A},target:{x:p,z:d,bottom:S.bottom,roof:S.roof,outdoor:!!S.outdoor},drying:!1};r.set(_,P),yi(a,ts(p,d),P),U||Ae(c,p,d)}};v.outdoorFallReceiver&&M(v.outdoorFallReceiver,uc(this.world,t,v.outdoorFallReceiver));for(const S of v.cavities){const w=ze(p,d)+","+S.bottom,y=this.caves.get(w),A=t.water.get(w)||0,_=A>=(S.finite?.001:.025);if(M(S,A),!_&&!y)continue;const E=_?void 0:y.dryStart??e;if(!_&&e-E>.32)continue;_||(this.nextExpiry=Math.min(this.nextExpiry,E+.321));const L=y&&y.chunk===b&&y.roof===S.roof&&y.finite===!!S.finite&&y.wet===_,U=Math.min(S.roof-S.bottom,_?A:S.finite?.0011:.026),P=L&&qs(y.volume,U)&&y.volume>=S.roof-S.bottom-.001==U>=S.roof-S.bottom-.001?y.volume:U,I={c:{...S},x:p,z:d,id:w,chunk:b,roof:S.roof,finite:!!S.finite,wet:_,dryStart:E,volume:P};s.set(w,I),yi(a,ts(p,d),I),yi(o,ze(p,d),I),g=!0,(!L||y.volume!==P||(y.c.coolingStage||0)!==(S.coolingStage||0))&&Ae(c,p,d)}if(g)for(let S=-1;S<=1;S++)for(let w=-1;w<=1;w++){const y=p+w,A=d+S,_=ze(y,A);l.has(_)||l.set(_,[y,A])}}for(const[v,p]of this.caves)s.has(v)||Ae(c,p.x,p.z);const h=new Map;for(const[v,[p,d]]of l){const b=Be(this.world,p,d),g={chunk:n(p,d),water:b?{...b,column:{...b.column}}:null};h.set(v,g),q_(this.surfaces.get(v),g)||Ae(c,p,d)}for(const[v]of this.surfaces)if(!h.has(v)){const[p,d]=v.split(",").map(Number);Ae(c,p,d)}for(const[v,p]of this.falls)if(!r.has(v)){const d=n(p.x,p.z),b=t.columns.get(ze(p.x,p.z)),g=b==null?void 0:b.outdoorFallReceiver,M=p.target.outdoor?(g==null?void 0:g.bottom)===p.target.bottom&&g.roof===p.target.roof?g:null:b==null?void 0:b.cavities.find(A=>A.bottom===p.target.bottom&&A.roof===p.target.roof),S=t.columns.get(ze(p.fall.x,p.fall.z)),w=!!(M!=null&&M.outdoor)&&((x=S==null?void 0:S.outdoorFallReceiver)==null?void 0:x.bottom)===p.fall.bottom,y=p.until??e+.45;if(d===p.chunk&&M&&!w&&n(p.fall.x,p.fall.z)&&hc(this.world,M,p.fall)&&e<y){const A=Ql(M,p.fall,uc(this.world,t,M),_=>sr(this.world,p.x,_,p.z));if(A){const _={...p,shape:A,drying:!0,until:y};r.set(v,_),yi(a,ts(p.x,p.z),_),this.nextExpiry=Math.min(this.nextExpiry,y+.001),p.drying||Ae(c,p.x,p.z);continue}}Ae(c,p.x,p.z)}this.caves=s,this.falls=r,this.surfaces=h;const f=new Map,u=(v,p)=>{var d;return((d=h.get(ze(v,p)))==null?void 0:d.water)??null};return{groups:a,dirty:c,surfaceAt:u,volumesAt:(v,p)=>{const d=ze(v,p);if(f.has(d))return f.get(d);const b=[];for(const M of o.get(d)??[]){if(!M.wet||M.volume<=(M.finite?.001:.025))continue;const S=M.c,w=Math.min(S.roof,S.bottom+M.volume);b.push({bottom:S.bottom,top:w,kind:S.kind==="lava"?"lava":"river",flow:wn({...S,volume:M.volume}),open:w<S.roof-.001})}const g=u(v,p);return g&&b.push({...g,kind:g.kind==="lava"?"lava":"river",flow:wn(g.column)}),f.set(d,b),b}}}snowPlan(t){var c,h,f,u,m,x;const e=cc(this.world),n=new Map,s=new Map,r=new Map,a=this.dirtySnow;this.dirtySnow=new Set;for(const[v,p]of((h=(c=t.snow).loadedEntries)==null?void 0:h.call(c,this.world))??t.snow){const d=e(p.x,p.z);if(!d)continue;const b=this.snowSupports.get(v),g=(b==null?void 0:b.chunk)===d&&b.y===p.y&&!this.edited.has(v)?b:{chunk:d,y:p.y,id:this.world.getBlockId(p.x,p.y,p.z),above:this.world.getBlockId(p.x,p.y+1,p.z)};if(s.set(v,g),!g.id||![0,9,21].includes(g.above))continue;const M=g.id===28?(f=d.iceSurfaceAt)==null?void 0:f.call(d,p.x-d.position.x,p.y,p.z-d.position.z):null,S=Number.isFinite(M)?M+.003-p.y:void 0,w=this.snow.get(v),y=p.ice||0,A=w&&w.chunk===d&&w.y===p.y&&w.id===g.id&&w.surfaceOffset===S,_=A&&qs(w.depth,p.depth)&&w.depth>.001==p.depth>.001?w.depth:p.depth,E=A&&qs(w.ice,y)&&w.ice>.001==y>.001?Math.min(_,w.ice):Math.min(_,y),L=A&&(w.depth-w.ice>.001!=p.depth-y>.001||nr(w.id,w)!==nr(g.id,{depth:p.depth,ice:y})),U={x:p.x,z:p.z,y:p.y,depth:L?p.depth:_,ice:L?Math.min(p.depth,y):E,id:g.id,chunk:d,surfaceOffset:S};(!A||w.depth!==U.depth||w.ice!==U.ice)&&Ae(a,p.x,p.z),n.set(v,U),yi(r,ts(p.x,p.z),U)}for(const[v,p]of this.snow)n.has(v)||Ae(a,p.x,p.z);const o=new Map,l=new Map;for(const[v,p]of((m=(u=t.ash)==null?void 0:u.loadedEntries)==null?void 0:m.call(u,this.world))??t.ash??[]){if(p.depth<=.001||((x=n.get(v))==null?void 0:x.depth)>.001&&n.get(v).y===p.y)continue;const d=e(p.x,p.z);if(!d)continue;const b=this.world.getBlockId(p.x,p.y,p.z),g=this.world.getBlockId(p.x,p.y+1,p.z);if(!b||g!==0)continue;const M=this.ash.get(v),S=(M==null?void 0:M.chunk)===d&&M.y===p.y&&M.id===b,w=S&&qs(M.depth,p.depth)?M.depth:p.depth,y={...p,id:b,chunk:d,depth:w,ice:0};l.set(v,y),yi(o,ts(p.x,p.z),y),(!S||M.depth!==w)&&Ae(a,p.x,p.z)}for(const[v,p]of this.ash)l.has(v)||Ae(a,p.x,p.z);return this.ash=l,this.snow=n,this.snowSupports=s,this.edited.clear(),{groups:r,dirty:a,neighbors:n,ashGroups:o,ashNeighbors:l}}}function fc(i,t={x:0,z:0}){const e=new Set(i),n=[];for(;e.size;){const r=e.values().next().value,a=[r];e.delete(r);for(const o of a){const[l,c]=o.split(",").map(Number);for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const u=l+f+","+(c+h);e.delete(u)&&a.push(u)}}n.push(a)}const s=r=>{const[a,o]=r.split(",").map(Number);return Math.hypot(a*16+8-t.x,o*16+8-t.z)};for(const r of n)r.sort((a,o)=>s(a)-s(o));return n.sort((r,a)=>s(r[0])-s(a[0]))}class j_{constructor(){this.jobs=[],this.completed=0,this.maxSliceMs=0,this.lastSliceMs=0}get pending(){return this.jobs.reduce((t,e)=>t+e.ids.length,0)}enqueue(t,e,n,s){for(const r of e)this.jobs.push({kind:t,ids:r,make:n,publish:s,index:0,prepared:[],iterator:null})}cancel(t=()=>!0){var s,r;const e={water:new Set,snow:new Set},n=[];for(const a of this.jobs){if(!t(a)){n.push(a);continue}(r=(s=a.iterator)==null?void 0:s.return)==null||r.call(s);for(const o of a.ids)e[a.kind].add(o)}return this.jobs=n,e}has(t){return this.jobs.some(e=>e.kind===t)}pump(t=4,e=()=>performance.now(),n=(s,r)=>r()){const s=e();for(;this.jobs.length;){const r=this.jobs.shift();if(r.index>=r.ids.length)n(r.kind,()=>r.publish(r.prepared)),this.completed++;else{r.iterator||(r.iterator=r.make(r.ids[r.index]));const a=n(r.kind,()=>r.iterator.next());a.done&&(r.prepared.push([r.ids[r.index],a.value]),r.iterator=null,r.index++),this.jobs.push(r)}if(e()-s>=t)break}this.lastSliceMs=e()-s,this.maxSliceMs=Math.max(this.maxSliceMs,this.lastSliceMs)}}function Z_(i){const t=Math.max(0,i);return{near:.12,far:Math.max(5,19-t*.7),darkness:Math.min(.62,.13+t*.025)}}class _v{constructor(t,e,n,s=[]){this.scene=t,this.renderer=e,this.world=n,this.sky=s,this.saved=null,this.color=new At}restore(){if(!this.saved)return;const t=this.saved;this.scene.fog.near=t.near,this.scene.fog.far=t.far,this.scene.fog.color.copy(t.color),this.renderer.setClearColor(t.clear,t.alpha);for(const[e,n]of t.visibility)e.visible=n;this.saved=null}update(t){if(this.world.type==="lava")return;const e=k_(this.world,t.position);if(!e||!this.scene.fog)return;const n=this.scene.fog;this.saved={near:n.near,far:n.far,color:n.color.clone(),clear:this.renderer.getClearColor(new At),alpha:this.renderer.getClearAlpha(),visibility:this.sky.filter(Boolean).map(o=>[o,o.visible])};const s=Z_(e.depth),r=Math.max(.16,Math.min(1,this.saved.color.r+this.saved.color.g+this.saved.color.b));this.color.setHex(e.kind==="underground"?1460564:2321792),this.color.multiplyScalar(r*(1-s.darkness));const a=Math.min(1,e.depth/.1);n.near=this.saved.near+(s.near-this.saved.near)*a,n.far=this.saved.far+(s.far-this.saved.far)*a,n.color.lerp(this.color,a),this.renderer.setClearColor(n.color);for(const o of this.sky)o&&(o.visible=!1)}}function K_(i,t,e,n,s){i.push(...t,...e,...n,...t,...n,...s)}class xv{constructor(t,e){this.world=e,this.group=new wi,t.add(this.group),this.waterMaterial=Jl(new En({color:3636619,transparent:!0,opacity:.48,depthWrite:!1,side:Re}),"river",!0,!0,!0),this.waterMaterial.forceSinglePass=!0,this.waterMaterial.polygonOffset=!0,this.waterMaterial.polygonOffsetFactor=-1,this.waterMaterial.polygonOffsetUnits=-1,this.lavaMaterial=Jl(new En({color:16777215,vertexColors:!0,emissive:10232320,emissiveIntensity:.55,transparent:!0,opacity:1,depthWrite:!0,side:Re}),"lava",!0,!0,!1),this.lavaMaterial.forceSinglePass=!0,this.snowMaterial=new En({color:15922682,side:Re}),this.iceMaterial=new En({color:10931677,side:Re}),this.ashMaterial=new En({color:7827820,side:Re}),this.snowMeshes=[],this.snowRevision=-1,this.snowChunkRevision=-1,this.meshes=[],this.revision=-1,this.flowRevision=-1,this.elapsed=0,this.waterElapsed=0,this.snowElapsed=0,this.transitions=new O0,this.sectors=new Y_(e),this.waterSectors=new Map,this.snowSectors=new Map,this.modelIdentity=null,this.work=new j_,this.reusedBuffers=0,this.createdBuffers=0,this.queueChunkRevision=-1,this.lastWaterRebuilt=0,this.lastSnowRebuilt=0,this.totalWaterRebuilt=0,this.totalSnowRebuilt=0,e.environmentVisuals=this;const n=new ye;n.setAttribute("position",new Me(new Float32Array(192*3),3)),this.gasPoints=new Ll(n,new la({color:14279910,size:.65,transparent:!0,opacity:.38,depthWrite:!1})),this.group.add(this.gasPoints),this.gasPoints.frustumCulled=!1,this.contactSteam=null,this.steamNext=0,this.steamIdentity=null}updateGeothermal(t,e,n,s="high"){const r=t.geothermalEvents||[],a=this.gasPoints.geometry.getAttribute("position");let o=0;for(const l of r)if(!(o>=192||Math.hypot(l.x-e.x,l.z-e.z)>96))for(let c=0;c<3&&o<192;c++){const h=((n*.45+c*.31)%1+1)%1,f=l.geyser?5:2;a.setXYZ(o++,l.x+Math.sin(c*2.1+n)*h*.35,l.y+h*f,l.z+Math.cos(c*2.1+n)*h*.35)}a.needsUpdate=!0,this.gasPoints.geometry.setDrawRange(0,o),this.gasPoints.visible=o>0,this.updateContactSteam(e,n,s)}updateContactSteam(t,e,n){var x,v;const s=(x=this.world.hydrology)==null?void 0:x.regionalLava,r=s==null?void 0:s.steam;if(this.steamIdentity!==(s==null?void 0:s.cells)&&(this.steamIdentity=s==null?void 0:s.cells,this.steamNext=0,this.contactSteam&&(this.contactSteam.visible=!1)),!(r!=null&&r.length)){this.contactSteam&&(this.contactSteam.visible=!1),this.steamNext=0;return}if(e<this.steamNext)return;this.steamNext=e+.1;const a=__(r,t,n==="low"?6:12);if(!a.length){this.contactSteam&&(this.contactSteam.visible=!1);return}if(!this.contactSteam){const p=new ye,d=new Gc(M_(),16,16);d.magFilter=he,d.minFilter=he,d.needsUpdate=!0,p.setAttribute("position",new Me(new Float32Array(mh*3),3)),p.setDrawRange(0,0),this.contactSteam=new Ll(p,new la({color:15331571,map:d,size:1.15,transparent:!0,opacity:.48,depthWrite:!1})),this.contactSteam.frustumCulled=!1,this.contactSteam.visible=!1,this.group.add(this.contactSteam)}const o=this.contactSteam,l=o.geometry.getAttribute("position"),c=g_(n),h=this.world,f=((v=h.chunkSize)==null?void 0:v.width)??32,u=(p,d,b)=>{var g,M,S;return d>=0&&d<(((g=h.chunkSize)==null?void 0:g.height)??80)&&!!((S=(M=h.getChunk)==null?void 0:M.call(h,Math.floor(p/f),Math.floor(b/f)))!=null&&S.loaded)&&h.getBlockId(p,d,b)===0};let m=0;for(const p of a){const d=x_(p.strength,n);for(let b=0;b<d&&m<c;b++){const g=y_(p,v_(b,e,p.strength),u);g&&l.setXYZ(m++,...g)}if(m>=c)break}o.geometry.setDrawRange(0,m),o.visible=m>0,m&&(l.needsUpdate=!0)}invalidate(t,e){const n=new Set;Ae(n,t,e),this.cancelWork(s=>s.ids.some(r=>n.has(r))),this.sectors.invalidate(t,e)}cancelWork(t){const e=this.work.cancel(t);for(const n of e.water)this.sectors.dirtyWater.add(n);for(const n of e.snow)this.sectors.dirtySnow.add(n)}attribute(t,e,n,s){const r=t.getAttribute(e);if(r&&r.array.length===n.length&&r.itemSize===s)return r.array.set(n),r.needsUpdate=!0,this.reusedBuffers++,r;const a=new me(n,s);return a.setUsage(Lo),t.setAttribute(e,a),this.createdBuffers++,a}reusableMesh(t,e,n,s){let r=t==null?void 0:t.find(a=>a.material===n&&a.geometry.getAttribute("position").count===e.length/3);return r||(r=new Ce(new ye,n),r.layers.set(s),r.receiveShadow=!0,this.group.add(r)),this.attribute(r.geometry,"position",e,3),r.geometry.computeVertexNormals(),r}disposeMeshes(t){for(const e of t)this.group.remove(e),e.geometry.dispose()}resetIfNeeded(t){this.modelIdentity!==t.water&&(this.work.cancel(),this.disposeMeshes(this.meshes),this.disposeMeshes(this.snowMeshes),this.meshes=[],this.snowMeshes=[],this.waterSectors.clear(),this.snowSectors.clear(),this.transitions.clear(),this.sectors.clear(),this.queueChunkRevision=-1,this.waterElapsed=0,this.snowElapsed=0,this.modelIdentity=t.water,this.revision=-1,this.snowRevision=-1,this.snowChunkRevision=-1,this.waterChunkRevision=-1)}rebuild(t,e=Kr()){this.resetIfNeeded(t);const n=this.sectors.waterPlan(t,e);this.lastWaterRebuilt=0;for(const s of n.dirty){const r=n.groups.get(s),a=this.waterSectors.get(s);if(!(r!=null&&r.length)){a&&(this.disposeMeshes(a.meshes),this.transitions.release(s),this.waterSectors.delete(s));continue}this.rebuildWaterSector(s,r,n,e,a),this.lastWaterRebuilt++}this.totalWaterRebuilt+=this.lastWaterRebuilt,this.meshes=[...this.waterSectors.values()].flatMap(s=>s.meshes)}rebuildWaterSector(t,e,n,s,r){const a=this.prepareWaterSector(t,e,n,s,r);let o;do o=a.next();while(!o.done);this.publishWaterSector(t,o.value,s)}*prepareWaterSector(t,e,n,s,r){const a=[],o=[],l=[],c=this.world.type==="lava",h=(y,A,_)=>c?mn(this.world.getBlockId(y,A,_)):this.world.getBlockId(y,A,_),f=this.transitions,u=(r==null?void 0:r.presented)??new Map,m=new Map,x=(y,A,_,E,L)=>{K_(a,y,A,_,E);for(const U of[0,1,2,0,2,3])l.push(L[U])},{volumesAt:v,surfaceAt:p}=n,d=y=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([A,_])=>F0(y.x,y.z,A,_,(E,L)=>{if(E===y.x&&L===y.z)return{...y,kind:c?"lava":"river",flow:wn(y),open:y.top<y.roof-.001};let U=null,P=1/0;for(const I of v(E,L)){if(Math.min(I.top,y.top)<=Math.max(I.bottom,y.bottom)+.001)continue;const F=Math.abs(I.top-y.top);F<P&&(U=I,P=F)}return U})),b=(y,A,_,E=!0)=>({key:"cave:"+A.key,from:c||u.has(y.id)?_:y.bottom,fixed:c||!Number.isFinite(A.top)||Math.abs(_-A.top)>1e-6,alphaKey:"cave-cell:"+y.id,alpha:y.drying?0:1,fromAlpha:c||u.has(y.id)?1:0,...c?{tint:$l("lava","lava",1,y.coolingStage||0)}:{},flow:A.flow||wn(y),flowSamples:A.flowSamples||[[y.x,y.z,y.bottom]],normal:E?A.normal:null});let g=0;for(const y of e){if(g++%16===15&&(yield),y.fallOnly){const{id:K,shape:Z,drying:z}=y,G=u.has(K);m.set(K,{fall:!0});const et=(ht,lt=1)=>({key:"fall-height:"+K,fixed:!0,alphaKey:"fall-alpha:"+K+":"+lt,alpha:z?0:lt,fromAlpha:c||G?lt:0,flow:[0,0],fall:ht});if(c||!ga(y.fall)){const ht=y.fall.vertical?0:y.x-y.fall.x,lt=y.fall.vertical?0:y.z-y.fall.z;for(const mt of Z.curtains)for(const xt of c?[mt]:E_(mt,ht,lt,y.fall.rate))x(...xt,xt.map((_t,Dt)=>et(Dt>=2?1.35:1)))}continue}const{c:A,id:_,volume:E}=y,L=!y.wet;m.set(_,{top:A.bottom+E,dryStart:y.dryStart});const U=Math.min(A.roof,A.bottom+E),P=A.x,I=A.z,F={...A,id:_,top:U,volume:E,drying:L};let X=null;const W=()=>X??(X=d(F)),j=p(P,I);if(!(j&&j.bottom<=A.bottom+.001&&j.top>=U-.001)){U<A.roof-.001&&er(U,K=>h(P,K,I))&&o.push({x:P,z:I,top:U,kind:c?"lava":"river",corners:W(),cell:F});for(const[K,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){const z=v(P+K,I+Z);if(!z.some(G=>nh({...F,kind:c?"lava":"river"},G)))for(const G of Oi(A.bottom,U,z,et=>h(P+K,et,I+Z))){const et=G.bottom,ht=G.top,lt=W(),mt=K>0?[lt[1],lt[2]]:K<0?[lt[0],lt[3]]:Z>0?[lt[3],lt[2]]:[lt[0],lt[1]],xt=Math.max(et,Math.min(ht,mt[0].top)),_t=Math.max(et,Math.min(ht,mt[1].top)),Dt={key:`bottom:${_}:${et}`,top:et},Jt=[b(F,Dt,et,!1),b(F,mt[0],xt,!1),b(F,mt[1],_t,!1),b(F,Dt,et,!1)];Jt[0].fixed=!0,Jt[3].fixed=!0,K?x([P+K*.5,et,I-.5],[P+K*.5,xt,I-.5],[P+K*.5,_t,I+.5],[P+K*.5,et,I+.5],Jt):x([P-.5,et,I+Z*.5],[P-.5,xt,I+Z*.5],[P+.5,_t,I+Z*.5],[P+.5,et,I+Z*.5],Jt)}}}}yield;const M=new Map(o.map(y=>[`${y.x},${y.z},${Math.round(y.top*1e4)}`,y])),S=o.filter(y=>!c&&wn(y.cell).every(A=>Math.abs(A)<1e-7)&&y.corners.every(A=>Math.abs(A.top-y.top)<1e-7)&&(!u.size||y.corners.every(A=>{const _=f.records.get("cave:"+A.key);return!_||_.to===y.top&&s>=_.start+_.duration}))),w=new Set(S.map(y=>`${y.x},${y.z},${Math.round(y.top*1e4)}`));for(const y of ch(S)){g++%32===31&&(yield);const{x:A,z:_,top:E,width:L,depth:U}=y,I=[[A,_,0],[A,_+U-1,3],[A+L-1,_+U-1,2],[A+L-1,_,1]].map(([F,X,W])=>{const j=M.get(`${F},${X},${Math.round(E*1e4)}`);return b(j.cell,j.corners[W],E)});x([A-.5,E,_-.5],[A-.5,E,_+U-.5],[A+L-.5,E,_+U-.5],[A+L-.5,E,_-.5],I)}for(const y of o){if(g++%32===31&&(yield),w.has(`${y.x},${y.z},${Math.round(y.top*1e4)}`))continue;const{x:A,z:_,corners:E,cell:L}=y;x([A-.5,E[0].top,_-.5],[A-.5,E[3].top,_+.5],[A+.5,E[2].top,_+.5],[A+.5,E[1].top,_-.5],[0,3,2,1].map(U=>b(L,E[U],E[U].top)))}return{water:a,motion:l,nextPresented:m,old:r}}publishWaterSector(t,e,n){var h,f,u;if(!e){const m=this.waterSectors.get(t);m&&this.disposeMeshes(m.meshes),this.transitions.release(t),this.waterSectors.delete(t);return}const{water:s,motion:r,nextPresented:a,old:o}=e,l=[],c=this.transitions;c.begin(t);for(const[m,x,v]of[[s,this.world.type==="lava"?this.lavaMaterial:this.waterMaterial,1]]){if(!m.length)continue;const p=this.reusableMesh(o==null?void 0:o.meshes,m,x,v),d=p.geometry;if(x===this.lavaMaterial){const b=[];for(const g of r)b.push(...g.tint||$l("lava","lava",1));this.attribute(d,"color",b,3)}if(v===1){const b=[],g=[],M=[],S=[];for(let w=0;w<r.length;w++){const y=r[w],A=m[w*3+1],_=y.fixed?{from:A,start:n,duration:0}:c.target(y.key,A,n,y.from),E=c.target(y.alphaKey,y.alpha,n,y.fromAlpha);S.push(y.fall||0),M.push(...y.flow||[0,0]),b.push(_.from,_.start,_.duration),g.push(E.from,E.to,E.start,E.duration),y.normal&&d.attributes.normal.setXYZ(w,...y.normal)}this.attribute(d,"waterHeightMotion",b,3),this.attribute(d,"waterAlphaMotion",g,4),this.attribute(d,"waterFlow",M,2),this.attribute(d,"waterFall",S,1),(u=(f=(h=d.getAttribute)==null?void 0:h.call(d,"waterFlow"))==null?void 0:f.setUsage)==null||u.call(f,Lo),z0(d,r),d.computeBoundingBox();for(let w=0;w<b.length;w+=3)d.boundingBox.min.y=Math.min(d.boundingBox.min.y,b[w]),d.boundingBox.max.y=Math.max(d.boundingBox.max.y,b[w]);d.boundingSphere=d.boundingBox.getBoundingSphere(new en)}l.push(p)}c.end(),o&&this.disposeMeshes(o.meshes.filter(m=>!l.includes(m))),this.waterSectors.set(t,{meshes:l,presented:a})}rebuildSnow(t){this.resetIfNeeded(t);const e=this.sectors.snowPlan(t);this.lastSnowRebuilt=0;for(const n of e.dirty){const s=e.groups.get(n),r=e.ashGroups.get(n),a=this.snowSectors.get(n);if(!(s!=null&&s.length)&&!(r!=null&&r.length)){a&&this.disposeMeshes(a),this.snowSectors.delete(n);continue}this.publishSnowSector(n,this.prepareSnowAndAsh(n,e)),this.lastSnowRebuilt++}this.totalSnowRebuilt+=this.lastSnowRebuilt,this.snowMeshes=[...this.snowSectors.values()].flat()}prepareSnowAndAsh(t,e){const n=e.groups.get(t),s=e.ashGroups.get(t);return!(n!=null&&n.length)&&!(s!=null&&s.length)?null:{...n!=null&&n.length?oc(n,e.neighbors):{powder:[],ice:[]},ash:s!=null&&s.length?oc(s,e.ashNeighbors).powder:[]}}publishSnowSector(t,e){const n=this.snowSectors.get(t),s=[];if(e){for(const[r,a]of[[e.powder,this.snowMaterial],[e.ice,this.iceMaterial],[e.ash??[],this.ashMaterial]])if(r.length){const o=this.reusableMesh(n,r,a,0);o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),s.push(o)}}n&&this.disposeMeshes(n.filter(r=>!s.includes(r))),s.length?this.snowSectors.set(t,s):this.snowSectors.delete(t)}enqueueWater(t,e,n){const s=this.sectors.waterPlan(t,e),r=[...s.dirty].filter(o=>s.groups.has(o)||this.waterSectors.has(o));this.lastWaterRebuilt=0;const a=this;this.work.enqueue("water",fc(r,n),function*(o){const l=s.groups.get(o);return l!=null&&l.length?yield*a.prepareWaterSector(o,l,s,e,a.waterSectors.get(o)):null},o=>{const l=Kr();for(const[c,h]of o)this.publishWaterSector(c,h,l),h&&(this.lastWaterRebuilt++,this.totalWaterRebuilt++);this.meshes=[...this.waterSectors.values()].flatMap(c=>c.meshes)})}enqueueSnow(t,e){const n=this.sectors.snowPlan(t),s=[...n.dirty].filter(a=>n.groups.has(a)||n.ashGroups.has(a)||this.snowSectors.has(a));this.lastSnowRebuilt=0;const r=this;this.work.enqueue("snow",fc(s,e),function*(a){return r.prepareSnowAndAsh(a,n)},a=>{for(const[o,l]of a)this.publishSnowSector(o,l),l&&(this.lastSnowRebuilt++,this.totalSnowRebuilt++);this.snowMeshes=[...this.snowSectors.values()].flat()})}measure(t,e){var s;const n=(s=this.diagnostics)==null?void 0:s.begin();try{return e()}finally{n&&this.diagnostics.end(t==="water"?"caveWaterMesh":"snowMesh",n)}}update(t,e=null){var l;const n=(l=this.world.hydrology)==null?void 0:l.environment;if(!n)return;if(this.resetIfNeeded(n),this.group.visible=!0,e&&this.queueChunkRevision!==this.world.snowChunkRevision&&(this.cancelWork(),this.queueChunkRevision=this.world.snowChunkRevision),this.elapsed+=t,this.waterElapsed+=t,this.snowElapsed+=t,this.elapsed<.15){e&&this.work.pending&&this.work.pump(4,()=>performance.now(),(c,h)=>this.measure(c,h));return}this.elapsed=0;const s=Kr(),r=this.waterChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtyWater.size||s>=this.sectors.nextExpiry;let a=!1;if(!this.work.has("water")&&(r||this.revision!==n.revision&&(!e||this.waterElapsed>=.3))&&(a=!0,this.waterElapsed=0,this.measure("water",()=>e?this.enqueueWater(n,s,e):this.rebuild(n,s)),this.revision=n.revision,this.waterChunkRevision=this.world.snowChunkRevision),this.flowRevision!==n.flowRevision){this.flowRevision=n.flowRevision;const c=wh((h,f,u)=>{var v;const m=Be(this.world,h,f);if(m&&Math.abs(m.bottom-u)<.001)return wn(m.column);const x=(v=n.columns.get(`${h},${f}`))==null?void 0:v.cavities.find(p=>Math.abs(p.bottom-u)<.001);return x?wn({...x,volume:n.water.get(`${h},${f},${u}`)||0}):[0,0]});for(const h of this.meshes)h.material===this.waterMaterial&&B0(h.geometry,c)}const o=this.snowChunkRevision!==this.world.snowChunkRevision||this.sectors.dirtySnow.size>0;this.world.type!=="lava"&&!this.work.has("snow")&&U_({position:e,urgent:o,changed:this.snowRevision!==n.snowRevision,elapsed:this.snowElapsed,waterPlanned:a})&&(this.snowElapsed=0,this.snowRevision=n.snowRevision,this.snowChunkRevision=this.world.snowChunkRevision,this.measure("snow",()=>e?this.enqueueSnow(n,e):this.rebuildSnow(n))),e&&this.work.pending&&this.work.pump(4,()=>performance.now(),(c,h)=>this.measure(c,h))}}export{B0 as $,nv as A,ye as B,At as C,Re as D,Kr as E,me as F,wi as G,U0 as H,wn as I,mn as J,er as K,Nx as L,En as M,he as N,Ux as O,Ca as P,nh as Q,Dx as R,_n as S,J_ as T,Oi as U,_a as V,O0 as W,sv as X,Lo as Y,z0 as Z,en as _,Me as a,ax as a$,kt as a0,sx as a1,W0 as a2,O as a3,$l as a4,F0 as a5,Sl as a6,Qe as a7,a_ as a8,yh as a9,q0 as aA,Jn as aB,or as aC,Ax as aD,Tx as aE,wt as aF,Ne as aG,xx as aH,_x as aI,Ia as aJ,fv as aK,uv as aL,mv as aM,ir as aN,gv as aO,k0 as aP,wx as aQ,dv as aR,pv as aS,Yc as aT,fs as aU,mx as aV,lx as aW,tn as aX,ux as aY,fx as aZ,dx as a_,kx as aa,tv as ab,th as ac,bx as ad,hs as ae,Rx as af,cv as ag,jx as ah,wh as ai,ic as aj,Ex as ak,nc as al,tc as am,S_ as an,I_ as ao,bh as ap,lv as aq,L_ as ar,ec as as,Be as at,hh as au,Wx as av,ah as aw,hv as ax,Lx as ay,hr as az,tx as b,Fh as b$,ee as b0,gx as b1,nx as b2,ke as b3,os as b4,na as b5,la as b6,Dn as b7,La as b8,l0 as b9,gn as bA,cr as bB,Jc as bC,uh as bD,yx as bE,Sx as bF,Xx as bG,i_ as bH,D0 as bI,Hn as bJ,Cx as bK,G_ as bL,Vg as bM,Su as bN,qx as bO,Ka as bP,Jx as bQ,Qx as bR,ev as bS,ga as bT,E_ as bU,Ha as bV,av as bW,ov as bX,rv as bY,Fx as bZ,n0 as b_,Xt as ba,ix as bb,qc as bc,Xc as bd,rx as be,Ll as bf,qu as bg,Oc as bh,Wc as bi,ox as bj,r0 as bk,Zs as bl,He as bm,Ln as bn,eo as bo,hu as bp,mr as bq,Ye as br,ia as bs,js as bt,Pn as bu,Hc as bv,Te as bw,Qs as bx,Js as by,us as bz,Q_ as c,ex as c0,Vc as c1,Mx as c2,xv as c3,_v as c4,z_ as c5,B_ as c6,$i as c7,px as c8,iv as c9,Zx as ca,hx as cb,vx as cc,zi as d,cx as e,Pc as f,$t as g,Px as h,Yx as i,za as j,Ox as k,ua as l,zx as m,In as n,Va as o,Gx as p,Vx as q,Fa as r,Ix as s,Bx as t,Kx as u,ps as v,Hx as w,$x as x,Ce as y,Jl as z};
//# sourceMappingURL=environmentVisuals-15977d0d.js.map
