/* Three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uh=0,kc=1,Oh=2;var ur=1,Bh=2,ms=3,Vn=0,Ct=1,Mn=2,Sn=0,_i=1,Vc=2,Gc=3,Hc=4,kh=5;var jn=100,Vh=101,Gh=102,Hh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,ca=204,la=205,Jh=206,$h=207,Kh=208,jh=209,Qh=210,eu=211,tu=212,nu=213,iu=214,ha=0,ua=1,da=2,vi=3,fa=4,xa=5,ya=6,pa=7,Wc=0,su=1,ru=2,fn=0,Xc=1,qc=2,Yc=3,Zc=4,Jc=5,$c=6,Kc=7;var jc=300,ai=301,Ti=302,Ha=303,Wa=304,dr=306,ma=1e3,mn=1001,za=1002,At=1003,au=1004;var fr=1005;var wt=1006,Xa=1007;var oi=1008;var Ht=1009,Qc=1010,el=1011,zs=1012,qa=1013,xn=1014,sn=1015,An=1016,Ya=1017,Za=1018,gs=1020,tl=35902,nl=35899,il=1021,sl=1022,rn=1023,zn=1026,ci=1027,Ja=1028,$a=1029,Ei=1030,Ka=1031;var ja=1033,xr=33776,yr=33777,pr=33778,mr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,co=37490,lo=37491,ho=37808,uo=37809,fo=37810,xo=37811,yo=37812,po=37813,mo=37814,zo=37815,go=37816,_o=37817,vo=37818,bo=37819,Mo=37820,So=37821,Ao=36492,Po=36494,To=36495,Eo=36283,wo=36284,Co=36285,Io=36286;var Gs=2300,ga=2301,oa=2302,Ic=2303,Rc=2400,Dc=2401,Lc=2402;var ou=3200;var rl=0,cu=1,Hn="",Ut="srgb",bi="srgb-linear",Hs="linear",je="srgb";var gi=7680;var Fc=519,lu=512,hu=513,uu=514,Ro=515,du=516,fu=517,Do=518,xu=519,_a=35044;var al="300 es",un=2e3,is=2001;function W1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function X1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=Ws("canvas");return i.style.display="block",i}var oh={},ss=null;function Xs(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=pu(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=pu(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qs(...i){let e=i.join(" ");e in oh||(oh[e]=!0,Ce(...i))}function mu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zu={[ha]:ua,[da]:ya,[fa]:pa,[vi]:xa,[ua]:ha,[ya]:da,[pa]:fa,[xa]:vi},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,ks=Math.PI/180,rs=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function ol(i,e){return(i%e+e)%e}function q1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Y1(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Z1(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function J1(i,e=1){return e-Math.abs(ol(i,e*2)-e)}function $1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function K1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function j1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Q1(i,e){return i+Math.random()*(e-i)}function ed(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(ch=i);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function nd(i){return i*ks}function id(i){return i*rs}function sd(i){return(i&i-1)===0&&i!==0}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ad(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function od(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),x=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*x,o*c);break;case"YXY":i.set(l*x,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*x,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wi={DEG2RAD:ks,RAD2DEG:rs,generateUUID:Bn,clamp:Ve,euclideanModulo:ol,mapLinear:q1,inverseLerp:Y1,lerp:Vs,damp:Z1,pingpong:J1,smoothstep:$1,smootherstep:K1,randInt:j1,randFloat:Q1,randFloatSpread:ed,seededRandom:td,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:ad,setQuaternionFromProperEuler:od,normalize:tt,denormalize:hn},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],x=r[a+1],p=r[a+2],g=r[a+3];if(d!==g||l!==h||c!==x||u!==p){let y=l*h+c*x+u*p+d*g;y<0&&(h=-h,x=-x,p=-p,g=-g,y=-y);let f=1-o;if(y<.9995){let v=Math.acos(y),S=Math.sin(v);f=Math.sin(f*v)/S,o=Math.sin(o*v)/S,l=l*f+h*o,c=c*f+x*o,u=u*f+p*o,d=d*f+g*o}else{l=l*f+h*o,c=c*f+x*o,u=u*f+p*o,d=d*f+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],x=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*x-c*h,e[t+1]=l*p+u*h+c*d-o*x,e[t+2]=c*p+u*x+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"YXZ":this._x=h*u*d+c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"ZXY":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d-h*x*p;break;case"ZYX":this._x=h*u*d-c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d+h*x*p;break;case"YZX":this._x=h*u*d+c*x*p,this._y=c*x*d+h*u*p,this._z=c*u*p-h*x*d,this._w=c*u*d-h*x*p;break;case"XZY":this._x=h*u*d-c*x*p,this._y=c*x*d-h*u*p,this._z=c*u*p+h*x*d,this._w=c*u*d+h*x*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>d){let x=2*Math.sqrt(1+n-o-d);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>d){let x=2*Math.sqrt(1+o-n-d);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+d-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new D,lh=new Bt,Ne=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],x=n[5],p=n[8],g=s[0],y=s[3],f=s[6],v=s[1],S=s[4],b=s[7],E=s[2],P=s[5],w=s[8];return r[0]=a*g+o*v+l*E,r[3]=a*y+o*S+l*P,r[6]=a*f+o*b+l*w,r[1]=c*g+u*v+d*E,r[4]=c*y+u*S+d*P,r[7]=c*f+u*b+d*w,r[2]=h*g+x*v+p*E,r[5]=h*y+x*S+p*P,r[8]=h*f+x*b+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,x=c*r-a*l,p=t*d+n*h+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(s*c-u*n)*g,e[2]=(o*n-s*a)*g,e[3]=h*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=x*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ne,hh=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:Hs,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:je,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var qe=cd();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Ws("canvas")),Bi.width=e.width,Bi.height=e.height;let s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,as=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var hd=0,hc=new D,kt=class i extends gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=wt,a=oi,o=rn,l=Ht,c=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Bn(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ma:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ma:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=jc;kt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],x=l[5],p=l[9],g=l[2],y=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-y)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+y)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(x+1)/2,E=(f+1)/2,P=(u+h)/4,w=(d+g)/4,z=(p+y)/4;return S>b&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=w/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=z/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=z/r),this.set(n,s,r,t),this}let v=Math.sqrt((y-p)*(y-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(y-p)/v,this.y=(d-g)/v,this.z=(h-u)/v,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new as(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class i{constructor(e,t,n,s,r,a,o,l,c,u,d,h,x,p,g,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,x,p,g,y)}set(e,t,n,s,r,a,o,l,c,u,d,h,x,p,g,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=x,f[7]=p,f[11]=g,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,x=a*d,p=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=x+p*c,t[5]=h-g*c,t[9]=-o*l,t[2]=g-h*c,t[6]=p+x*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,x=l*d,p=c*u,g=c*d;t[0]=h+g*o,t[4]=p*o-x,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=x*o-p,t[6]=g+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,x=l*d,p=c*u,g=c*d;t[0]=h-g*o,t[4]=-a*d,t[8]=p+x*o,t[1]=x+p*o,t[5]=a*u,t[9]=g-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,x=a*d,p=o*u,g=o*d;t[0]=l*u,t[4]=p*c-x,t[8]=h*c+g,t[1]=l*d,t[5]=g*c+h,t[9]=x*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,x=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=g-h*d,t[8]=p*d+x,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*d+p,t[10]=h-g*d}else if(e.order==="XZY"){let h=a*l,x=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+g,t[5]=a*u,t[9]=x*d-p,t[2]=p*d-x,t[6]=o*u,t[10]=g*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),qn.crossVectors(n,Yt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),qn.crossVectors(n,Yt)),qn.normalize(),Fr.crossVectors(Yt,qn),s[0]=qn.x,s[4]=Fr.x,s[8]=Yt.x,s[1]=qn.y,s[5]=Fr.y,s[9]=Yt.y,s[2]=qn.z,s[6]=Fr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],x=n[13],p=n[2],g=n[6],y=n[10],f=n[14],v=n[3],S=n[7],b=n[11],E=n[15],P=s[0],w=s[4],z=s[8],M=s[12],W=s[1],T=s[5],I=s[9],N=s[13],B=s[2],O=s[6],U=s[10],k=s[14],j=s[3],K=s[7],J=s[11],se=s[15];return r[0]=a*P+o*W+l*B+c*j,r[4]=a*w+o*T+l*O+c*K,r[8]=a*z+o*I+l*U+c*J,r[12]=a*M+o*N+l*k+c*se,r[1]=u*P+d*W+h*B+x*j,r[5]=u*w+d*T+h*O+x*K,r[9]=u*z+d*I+h*U+x*J,r[13]=u*M+d*N+h*k+x*se,r[2]=p*P+g*W+y*B+f*j,r[6]=p*w+g*T+y*O+f*K,r[10]=p*z+g*I+y*U+f*J,r[14]=p*M+g*N+y*k+f*se,r[3]=v*P+S*W+b*B+E*j,r[7]=v*w+S*T+b*O+E*K,r[11]=v*z+S*I+b*U+E*J,r[15]=v*M+S*N+b*k+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],x=e[14],p=e[3],g=e[7],y=e[11],f=e[15],v=l*x-c*h,S=o*x-c*d,b=o*h-l*d,E=a*x-c*u,P=a*h-l*u,w=a*d-o*u;return t*(g*v-y*S+f*b)-n*(p*v-y*E+f*P)+s*(p*S-g*E+f*w)-r*(p*b-g*P+y*w)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],x=e[11],p=e[12],g=e[13],y=e[14],f=e[15],v=t*o-n*a,S=t*l-s*a,b=t*c-r*a,E=n*l-s*o,P=n*c-r*o,w=s*c-r*l,z=u*g-d*p,M=u*y-h*p,W=u*f-x*p,T=d*y-h*g,I=d*f-x*g,N=h*f-x*y,B=v*N-S*I+b*T+E*W-P*M+w*z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/B;return e[0]=(o*N-l*I+c*T)*O,e[1]=(s*I-n*N-r*T)*O,e[2]=(g*w-y*P+f*E)*O,e[3]=(h*P-d*w-x*E)*O,e[4]=(l*W-a*N-c*M)*O,e[5]=(t*N-s*W+r*M)*O,e[6]=(y*b-p*w-f*S)*O,e[7]=(u*w-h*b+x*S)*O,e[8]=(a*I-o*W+c*z)*O,e[9]=(n*W-t*I-r*z)*O,e[10]=(p*P-g*b+f*v)*O,e[11]=(d*b-u*P-x*v)*O,e[12]=(o*M-a*T-l*z)*O,e[13]=(t*T-n*M+s*z)*O,e[14]=(g*S-p*E-y*v)*O,e[15]=(u*E-d*S+h*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,x=r*u,p=r*d,g=a*u,y=a*d,f=o*d,v=l*c,S=l*u,b=l*d,E=n.x,P=n.y,w=n.z;return s[0]=(1-(g+f))*E,s[1]=(x+b)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(x-b)*P,s[5]=(1-(h+f))*P,s[6]=(y+v)*P,s[7]=0,s[8]=(p+S)*w,s[9]=(y-v)*w,s[10]=(1-(h+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ki.set(s[0],s[1],s[2]).length(),o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,u=1/o,d=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),x=(n+s)/(n-s),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===un)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===is)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),x=-(n+s)/(n-s),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===un)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===is)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ki=new D,on=new Qe,ud=new D(0,0,0),dd=new D(1,1,1),qn=new D,Fr=new D,Yt=new D,dh=new Qe,fh=new Bt,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,xh=new D,Vi=new Bt,Dn=new Qe,Nr=new D,Cs=new D,xd=new D,yd=new Bt,yh=new D(1,0,0),ph=new D(0,1,0),mh=new D(0,0,1),zh={type:"added"},pd={type:"removed"},Gi={type:"childadded",child:null},uc={type:"childremoved",child:null},yt=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new dn,n=new Bt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ne}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nr.copy(e):Nr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Cs,Nr,this.up):Dn.lookAt(Nr,Cs,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),x=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let y=t.getJointPose(g,n),f=this._getHandJoint(c,g);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),x=.02,p=.005;c.inputState.pinching&&h>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=ol(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dc(a,r,e+1/3),this.g=dc(a,r,e),this.b=dc(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return qe.workingToColorSpace(Dt.copy(this),e),Math.round(Ve(Dt.r*255,0,255))*65536+Math.round(Ve(Dt.g*255,0,255))*256+Math.round(Ve(Dt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ut){qe.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Ur);let n=Vs(Yn.h,Ur.h,t),s=Vs(Yn.s,Ur.s,t),r=Vs(Yn.l,Ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Ge;Ge.NAMES=gu;var ls=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cn=new D,Ln=new D,fc=new D,Fn=new D,Hi=new D,Wi=new D,gh=new D,xc=new D,yc=new D,pc=new D,mc=new ht,zc=new ht,gc=new ht,On=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),cn.subVectors(e,t),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){cn.subVectors(s,t),Ln.subVectors(n,t),fc.subVectors(e,t);let a=cn.dot(cn),o=cn.dot(Ln),l=cn.dot(fc),c=Ln.dot(Ln),u=Ln.dot(fc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,x=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-x-p,p,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return mc.setScalar(0),zc.setScalar(0),gc.setScalar(0),mc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,n,s){return cn.subVectors(n,t),Ln.subVectors(e,t),cn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),cn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Wi.subVectors(r,n),xc.subVectors(e,n);let l=Hi.dot(xc),c=Wi.dot(xc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,s);let u=Hi.dot(yc),d=Wi.dot(yc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Hi,a);pc.subVectors(e,r);let x=Hi.dot(pc),p=Wi.dot(pc);if(p>=0&&x<=p)return t.copy(r);let g=x*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wi,o);let y=u*p-x*d;if(y<=0&&d-u>=0&&x-p>=0)return gh.subVectors(r,s),o=(d-u)/(d-u+(x-p)),t.copy(s).addScaledVector(gh,o);let f=1/(y+g+h);return a=g*f,o=h*f,t.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),Br.subVectors(this.max,Is),Xi.subVectors(e.a,Is),qi.subVectors(e.b,Is),Yi.subVectors(e.c,Is),Zn.subVectors(qi,Xi),Jn.subVectors(Yi,qi),yi.subVectors(Xi,Yi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-yi.z,yi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,yi.z,0,-yi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-yi.y,yi.x,0];return!_c(t,Xi,qi,Yi,Br)||(t=[1,0,0,0,1,0,0,0,1],!_c(t,Xi,qi,Yi,Br))?!1:(kr.crossVectors(Zn,Jn),t=[kr.x,kr.y,kr.z],_c(t,Xi,qi,Yi,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nn=[new D,new D,new D,new D,new D,new D,new D,new D],ln=new D,Or=new tn,Xi=new D,qi=new D,Yi=new D,Zn=new D,Jn=new D,yi=new D,Is=new D,Br=new D,kr=new D,pi=new D;function _c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var mt=new D,Vr=new Te,zd=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_a,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_a&&(e.usage=this.usage),e}};var Zs=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},gd=new tn,Rs=new D,vc=new D,nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(vc)),this.expandByPoint(Rs.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_d=0,jt=new Qe,bc=new yt,Zi=new D,Zt=new tn,Ds=new tn,St=new D,Pt=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?Js:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Zt.min,Ds.min),Zt.expandByPoint(St),St.addVectors(Zt.max,Ds.max),Zt.expandByPoint(St)):(Zt.expandByPoint(Ds.min),Zt.expandByPoint(Ds.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)St.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),St.add(Zi)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new D,l[z]=new D;let c=new D,u=new D,d=new D,h=new Te,x=new Te,p=new Te,g=new D,y=new D;function f(z,M,W){c.fromBufferAttribute(n,z),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,W),h.fromBufferAttribute(r,z),x.fromBufferAttribute(r,M),p.fromBufferAttribute(r,W),u.sub(c),d.sub(c),x.sub(h),p.sub(h);let T=1/(x.x*p.y-p.x*x.y);isFinite(T)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(T),y.copy(d).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(T),o[z].add(g),o[M].add(g),o[W].add(g),l[z].add(y),l[M].add(y),l[W].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let z=0,M=v.length;z<M;++z){let W=v[z],T=W.start,I=W.count;for(let N=T,B=T+I;N<B;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new D,b=new D,E=new D,P=new D;function w(z){E.fromBufferAttribute(s,z),P.copy(E);let M=o[z];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),b.crossVectors(P,M);let T=b.dot(l[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,T)}for(let z=0,M=v.length;z<M;++z){let W=v[z],T=W.start,I=W.count;for(let N=T,B=T+I;N<B;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,x=e.count;h<x;h+=3){let p=e.getX(h+0),g=e.getX(h+1),y=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),x=0,p=0;for(let g=0,y=l.length;g<y;g++){o.isInterleavedBufferAttribute?x=l[g]*o.data.stride+o.offset:x=l[g]*u;for(let f=0;f<u;f++)h[p++]=c[x++]}return new Ot(h,u,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],x=e(h,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let x=c[d];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,x=d.length;h<x;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_a,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new D,$s=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),s=tt(s,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vd=0,_n=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=_i,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=la,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hs=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ji,Ls=new D,$i=new D,Ki=new D,ji=new Te,Fs=new Te,_u=new Qe,Gr=new D,Ns=new D,Hr=new D,_h=new Te,Mc=new Te,vh=new Te,Ks=class extends yt{constructor(e=new hs){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sa(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new $s(n,3,0,!1)),Ji.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new Te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),_u.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Ki.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wr(Gr.set(-.5,-.5,0),Ki,a,$i,s,r),Wr(Ns.set(.5,-.5,0),Ki,a,$i,s,r),Wr(Hr.set(.5,.5,0),Ki,a,$i,s,r),_h.set(0,0),Mc.set(1,0),vh.set(1,1);let o=e.ray.intersectTriangle(Gr,Ns,Hr,!1,Ls);if(o===null&&(Wr(Ns.set(-.5,.5,0),Ki,a,$i,s,r),Mc.set(0,1),o=e.ray.intersectTriangle(Gr,Hr,Ns,!1,Ls),o===null))return;let l=e.ray.origin.distanceTo(Ls);l<e.near||l>e.far||t.push({distance:l,point:Ls.clone(),uv:On.getInterpolation(Ls,Gr,Ns,Hr,_h,Mc,vh,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wr(i,e,t,n,s,r){ji.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*ji.x-s*ji.y,Fs.y=s*ji.x+r*ji.y):Fs.copy(ji),i.copy(e),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(_u)}var Un=new D,Sc=new D,Xr=new D,$n=new D,Ac=new D,qr=new D,Pc=new D,vn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=$n.dot(this.direction),l=-$n.dot(Xr),c=$n.lengthSq(),u=Math.abs(1-a*a),d,h,x,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let g=1/u;d*=g,h*=g,x=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),x=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),x=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sc).addScaledVector(Xr,h),x}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ac.subVectors(t,e),qr.subVectors(n,e),Pc.crossVectors(Ac,qr);let a=this.direction.dot(Pc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,e);let l=o*this.direction.dot(qr.crossVectors($n,qr));if(l<0)return null;let c=o*this.direction.dot(Ac.cross($n));if(c<0||l+c>a)return null;let u=-o*$n.dot(Pc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new Qe,mi=new vn,Yr=new nn,Mh=new D,Zr=new D,Jr=new D,$r=new D,Tc=new D,Kr=new D,Sh=new D,jr=new D,gt=class extends yt{constructor(e=new Pt,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Tc.fromBufferAttribute(d,e),a?Kr.addScaledVector(Tc,u):Kr.addScaledVector(Tc.sub(t),u))}t.add(Kr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(Yr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Yr,Mh)===null||mi.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),mi.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let y=h[p],f=a[y.materialIndex],v=Math.max(y.start,x.start),S=Math.min(o.count,Math.min(y.start+y.count,x.start+x.count));for(let b=v,E=S;b<E;b+=3){let P=o.getX(b),w=o.getX(b+1),z=o.getX(b+2);s=Qr(this,f,e,n,c,u,d,P,w,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,x.start),g=Math.min(o.count,x.start+x.count);for(let y=p,f=g;y<f;y+=3){let v=o.getX(y),S=o.getX(y+1),b=o.getX(y+2);s=Qr(this,a,e,n,c,u,d,v,S,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=h.length;p<g;p++){let y=h[p],f=a[y.materialIndex],v=Math.max(y.start,x.start),S=Math.min(l.count,Math.min(y.start+y.count,x.start+x.count));for(let b=v,E=S;b<E;b+=3){let P=b,w=b+1,z=b+2;s=Qr(this,f,e,n,c,u,d,P,w,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let y=p,f=g;y<f;y+=3){let v=y,S=y+1,b=y+2;s=Qr(this,a,e,n,c,u,d,v,S,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function bd(i,e,t,n,s,r,a,o){let l;if(e.side===Ct?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vn,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jr);return c<t.near||c>t.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zr),i.getVertexPosition(l,Jr),i.getVertexPosition(c,$r);let u=bd(i,e,t,n,Zr,Jr,$r,Sh);if(u){let d=new D;On.getBarycoord(Sh,Zr,Jr,$r,d),s&&(u.uv=On.getInterpolatedAttribute(s,o,l,c,d,new Te)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,d,new Te)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};On.getNormal(Zr,Jr,$r,h.normal),u.face=h,u.barycoord=d}return u}var js=class extends kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,u=At,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new Qe,Ah=new Qe,ea=[],Ph=new tn,Md=new Qe,Us=new gt,Os=new nn,us=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Ph.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Ph)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Os.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),Ah.multiplyMatrices(n,Qi),Us.matrixWorld=Ah,Us.raycast(e,ea);for(let a=0,o=ea.length;a<o;a++){let l=ea[a];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,Ja,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ec=new D,Sd=new D,Ad=new Ne,Qt=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ec.subVectors(n,t).cross(Sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new nn,Pd=new Te(.5,.5),ta=new D,ds=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],x=r[7],p=r[8],g=r[9],y=r[10],f=r[11],v=r[12],S=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,x-u,f-p,E-v).normalize(),s[1].setComponents(c+a,x+u,f+p,E+v).normalize(),s[2].setComponents(c+o,x+d,f+g,E+S).normalize(),s[3].setComponents(c-o,x-d,f-g,E-S).normalize(),n)s[4].setComponents(l,h,y,b).normalize(),s[5].setComponents(c-l,x-h,f-y,E-b).normalize();else if(s[4].setComponents(c-l,x-h,f-y,E-b).normalize(),t===un)s[5].setComponents(c+l,x+h,f+y,E+b).normalize();else if(t===is)s[5].setComponents(l,h,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=Pd.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qn=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new D,Pa=new D,Th=new Qe,Bs=new vn,na=new nn,wc=new D,Eh=new D,Si=class extends yt{constructor(e=new Pt,t=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Pa);e.setAttribute("lineDistance",new zt(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Th.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(Th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=x,y=p-1;g<y;g+=c){let f=u.getX(g),v=u.getX(g+1),S=ia(this,e,Bs,l,f,v,g);S&&t.push(S)}if(this.isLineLoop){let g=u.getX(p-1),y=u.getX(x),f=ia(this,e,Bs,l,g,y,p-1);f&&t.push(f)}}else{let x=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=x,y=p-1;g<y;g+=c){let f=ia(this,e,Bs,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=ia(this,e,Bs,l,p-1,x,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Aa.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),t.distanceSqToSegment(Aa,Pa,wc,Eh)>n)return;wc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:Eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wh=new D,Ch=new D,er=class extends Si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wh.fromBufferAttribute(t,s),Ch.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wh.distanceTo(Ch);e.setAttribute("lineDistance",new zt(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends kt{constructor(e=[],t=ai,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nr=class extends kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class extends kt{constructor(e,t,n=xn,s,r,a,o=At,l=At,c,u=zn,d=1){if(u!==zn&&u!==ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends ei{constructor(e,t=xn,n=ai,s,r,a=At,o=At,l,c=zn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fs=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,x=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function p(g,y,f,v,S,b,E,P,w,z,M){let W=b/w,T=E/z,I=b/2,N=E/2,B=P/2,O=w+1,U=z+1,k=0,j=0,K=new D;for(let J=0;J<U;J++){let se=J*T-N;for(let le=0;le<O;le++){let Se=le*W-I;K[g]=Se*v,K[y]=se*S,K[f]=B,c.push(K.x,K.y,K.z),K[g]=0,K[y]=0,K[f]=P>0?1:-1,u.push(K.x,K.y,K.z),d.push(le/w),d.push(1-J/z),k+=1}}for(let J=0;J<z;J++)for(let se=0;se<w;se++){let le=h+se+O*J,Se=h+se+O*(J+1),Xe=h+(se+1)+O*(J+1),Ye=h+(se+1)+O*J;l.push(le,Se,Ye),l.push(Se,Xe,Ye),j+=6}o.addGroup(x,j,M),x+=j,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ai=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],x=[],p=0,g=[],y=n/2,f=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(x,2));function v(){let b=new D,E=new D,P=0,w=(t-e)/n;for(let z=0;z<=r;z++){let M=[],W=z/r,T=W*(t-e)+e;for(let I=0;I<=s;I++){let N=I/s,B=N*l+o,O=Math.sin(B),U=Math.cos(B);E.x=T*O,E.y=-W*n+y,E.z=T*U,d.push(E.x,E.y,E.z),b.set(O,w,U).normalize(),h.push(b.x,b.y,b.z),x.push(N,1-W),M.push(p++)}g.push(M)}for(let z=0;z<s;z++)for(let M=0;M<r;M++){let W=g[M][z],T=g[M+1][z],I=g[M+1][z+1],N=g[M][z+1];(e>0||M!==0)&&(u.push(W,T,N),P+=3),(t>0||M!==r-1)&&(u.push(T,I,N),P+=3)}c.addGroup(f,P,0),f+=P}function S(b){let E=p,P=new Te,w=new D,z=0,M=b===!0?e:t,W=b===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,y*W,0),h.push(0,W,0),x.push(.5,.5),p++;let T=p;for(let I=0;I<=s;I++){let B=I/s*l+o,O=Math.cos(B),U=Math.sin(B);w.x=M*U,w.y=y*W,w.z=M*O,d.push(w.x,w.y,w.z),h.push(0,W,0),P.x=O*.5+.5,P.y=U*.5*W+.5,x.push(P.x,P.y),p++}for(let I=0;I<s;I++){let N=E+I,B=T+I;b===!0?u.push(B,B+1,N):u.push(B+1,B,N),z+=3}c.addGroup(f,z,b===!0?1:2),f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class i extends Ai{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rr=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,x=[],p=[],g=[],y=[];for(let f=0;f<u;f++){let v=f*h-a;for(let S=0;S<c;S++){let b=S*d-r;p.push(b,-v,0),g.push(0,0,1),y.push(S/o),y.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let S=v+c*f,b=v+c*(f+1),E=v+1+c*(f+1),P=v+1+c*f;x.push(S,b,P),x.push(b,E,P)}this.setIndex(x),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pi=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,h=new D,x=[],p=[],g=[],y=[];for(let f=0;f<=n;f++){let v=[],S=f/n,b=0;f===0&&a===0?b=.5/t:f===n&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let P=E/t;d.x=-e*Math.cos(s+P*r)*Math.sin(a+S*o),d.y=e*Math.cos(a+S*o),d.z=e*Math.sin(s+P*r)*Math.sin(a+S*o),p.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),y.push(P+b,1-S),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let S=u[f][v+1],b=u[f][v],E=u[f+1][v],P=u[f+1][v+1];(f!==0||a>0)&&x.push(S,b,P),(f!==n-1||l<Math.PI)&&x.push(b,E,P)}this.setIndex(x),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(g,3)),this.setAttribute("uv",new zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Ci(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var vu={clone:Ci,merge:Ft},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ea=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ti=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wa=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,o=2*t-n;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=e,l=2*n-t;break;case Lc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,x=this._weightNext,p=(n-t)/(s-t),g=p*p,y=g*p,f=-h*y+2*h*g-h*p,v=(1+h)*y+(-1.5-2*h)*g+(-.5+h)*p+1,S=(-1-x)*y+(1.5+x)*g+.5*p,b=x*y-x*g;for(let E=0;E!==o;++E)r[E]=f*a[u+E]+v*a[c+E]+S*a[l+E]+b*a[d+E];return r}},Ra=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Da=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let g=(n-t)/(s-t),y=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*g;return r}let x=o*2,p=e-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],v=p*x+g*2,S=h[v],b=h[v+1],E=e*x+g*2,P=d[E],w=d[E+1],z=(n-t)/(s-t),M,W,T,I,N;for(let B=0;B<8;B++){M=z*z,W=M*z,T=1-z,I=T*T,N=I*T;let U=N*t+3*I*z*S+3*T*M*P+W*s-n;if(Math.abs(U)<1e-10)break;let k=3*I*(S-t)+6*T*z*(P-S)+3*M*(s-P);if(Math.abs(k)<1e-10)break;z=z-U/k,z=Math.max(0,Math.min(1,z))}r[g]=N*y+3*I*z*b+3*T*M*w+W*f}return r}},Kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case ga:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break;case Ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&X1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,x=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[h+p]||g!==t[x+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let x=0;x!==n;++x)t[h+x]=t[d+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kt.prototype.ValueTypeName="";Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=ga;var ii=class extends Kt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Gs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Na=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ar=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Kt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Gs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Kt{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let x=c[d],p=c[d+1];if(x.global&&(x.lastIndex=0),x.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new Ba,ka=class{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xs=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new Qe,Ih=new D,Rh=new D,Nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Ht,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===is||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new D,aa=new Bt,pn=new D,cr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,aa,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,pn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ra,aa,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Kn=new D,Dh=new Te,Lh=new Te,Lt=class extends cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Lh),t.subVectors(Lh,Dh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gn=class extends cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends Nc{constructor(){super(new Gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var es=-90,ts=1,Va=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Lt(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Lt(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Lt(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new Lt(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new Lt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,x),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ll="\\[\\]\\.:\\/",Cd=new RegExp("["+ll+"]","g"),hl="[^"+ll+"]",Id="[^"+ll.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",hl),Dd=/(WCOD+)?/.source.replace("WCOD",Id),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),Nd=new RegExp("^"+Rd+Dd+Ld+Fd+"$"),Ud=["material","materials","bones","map"],Oc=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(e){let t=Nd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Oc;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new Float32Array(1);var Fh=new Qe,lr=class{constructor(e,t,n=0,s=1/0){this.ray=new vn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ie("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fh),this}intersectObject(e,t=!0,n=[]){return Bc(e,this,n,t),n.sort(Nh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bc(e[s],this,n,t);return n.sort(Nh),n}};function Nh(i,e){return i.distance-e.distance}function Bc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bc(r[a],e,t,!0)}}var ps=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ve(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hr=class extends gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ce("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ul(i,e,t,n){let s=Od(n);switch(t){case il:return i*e;case Ja:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case sl:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case ja:return i*e*4/s.components*s.byteLength;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case co:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ao:case Po:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eo:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Od(i){switch(i){case Ht:case Qc:return{byteLength:1,components:1};case zs:case el:case An:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case xn:case qa:case sn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kd(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((x,p)=>x.start-p.start);let h=0;for(let x=1;x<d.length;x++){let p=d[h],g=d[x];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let x=0,p=d.length;x<p;x++){let g=d[x];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`#define PI 3.141592653589793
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
} // validated`,df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#endif`,Lf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,kf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vf=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ry=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ly=`#define PHONG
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
}`,hy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,uy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,fy=`#define TOON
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
}`,xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,yy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,zy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Vd,alphahash_pars_fragment:Gd,alphamap_fragment:Hd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:jd,bsdfs:Qd,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:cf,color_pars_vertex:lf,color_vertex:hf,common:uf,cube_uv_reflection_fragment:df,defaultnormal_vertex:ff,displacementmap_pars_vertex:xf,displacementmap_vertex:yf,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:zf,colorspace_pars_fragment:gf,envmap_fragment:_f,envmap_common_pars_fragment:vf,envmap_pars_fragment:bf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Lf,envmap_vertex:Sf,fog_vertex:Af,fog_pars_vertex:Pf,fog_fragment:Tf,fog_pars_fragment:Ef,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Cf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Rf,lights_pars_begin:Df,lights_toon_fragment:Ff,lights_toon_pars_fragment:Nf,lights_phong_fragment:Uf,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:kf,lights_fragment_begin:Vf,lights_fragment_maps:Gf,lights_fragment_end:Hf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:ex,morphcolor_vertex:tx,morphnormal_vertex:nx,morphtarget_pars_vertex:ix,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ax,normal_pars_fragment:ox,normal_pars_vertex:cx,normal_vertex:lx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:xx,opaque_fragment:yx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:zx,dithering_fragment:gx,dithering_pars_fragment:_x,roughnessmap_fragment:vx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:Ax,shadowmask_pars_fragment:Px,skinbase_vertex:Tx,skinning_pars_vertex:Ex,skinning_vertex:wx,skinnormal_vertex:Cx,specularmap_fragment:Ix,specularmap_pars_fragment:Rx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Lx,transmission_fragment:Fx,transmission_pars_fragment:Nx,uv_pars_fragment:Ux,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:kx,background_vert:Vx,background_frag:Gx,backgroundCube_vert:Hx,backgroundCube_frag:Wx,cube_vert:Xx,cube_frag:qx,depth_vert:Yx,depth_frag:Zx,distance_vert:Jx,distance_frag:$x,equirect_vert:Kx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:ey,meshbasic_vert:ty,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:ay,meshnormal_vert:oy,meshnormal_frag:cy,meshphong_vert:ly,meshphong_frag:hy,meshphysical_vert:uy,meshphysical_frag:dy,meshtoon_vert:fy,meshtoon_frag:xy,points_vert:yy,points_frag:py,shadow_vert:my,shadow_frag:zy,sprite_vert:gy,sprite_frag:_y},he={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Tn={basic:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ft([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ft([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ft([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ft([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ft([he.points,he.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ft([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ft([he.common,he.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ft([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ft([he.sprite,he.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Ft([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Ft([he.lights,he.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Tn.physical={uniforms:Ft([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Lo={r:0,b:0,g:0},Ii=new dn,vy=new Qe;function by(i,e,t,n,s,r){let a=new Ge(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function x(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let b=v.backgroundBlurriness>0;S=e.get(S,b)}return S}function p(v){let S=!1,b=x(v);b===null?y(a,o):b&&b.isColor&&(y(b,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,S){let b=x(S);b&&(b.isCubeTexture||b.mapping===dr)?(c===void 0&&(c=new gt(new fs(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ci(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ii.copy(S.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(Ii)),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==je,(u!==b||d!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new gt(new rr(2,2),new $t({name:"BackgroundMaterial",uniforms:Ci(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function y(v,S){v.getRGB(Lo,cl(i)),t.buffers.color.setClear(Lo.r,Lo.g,Lo.b,S,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,y(a,o)},render:p,addToRenderList:g,dispose:f}}function My(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(T,I,N,B,O){let U=!1,k=d(T,B,N,I);r!==k&&(r=k,c(r.object)),U=x(T,B,N,O),U&&p(T,B,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(T,I,N,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,I,N,B){let O=B.wireframe===!0,U=n[I.id];U===void 0&&(U={},n[I.id]=U);let k=T.isInstancedMesh===!0?T.id:0,j=U[k];j===void 0&&(j={},U[k]=j);let K=j[N.id];K===void 0&&(K={},j[N.id]=K);let J=K[O];return J===void 0&&(J=h(l()),K[O]=J),J}function h(T){let I=[],N=[],B=[];for(let O=0;O<t;O++)I[O]=0,N[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:T,attributes:{},index:null}}function x(T,I,N,B){let O=r.attributes,U=I.attributes,k=0,j=N.getAttributes();for(let K in j)if(j[K].location>=0){let se=O[K],le=U[K];if(le===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),se===void 0||se.attribute!==le||le&&se.data!==le.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function p(T,I,N,B){let O={},U=I.attributes,k=0,j=N.getAttributes();for(let K in j)if(j[K].location>=0){let se=U[K];se===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(se=T.instanceColor));let le={};le.attribute=se,se&&se.data&&(le.data=se.data),O[K]=le,k++}r.attributes=O,r.attributesNum=k,r.index=B}function g(){let T=r.newAttributes;for(let I=0,N=T.length;I<N;I++)T[I]=0}function y(T){f(T,0)}function f(T,I){let N=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;N[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),O[T]!==I&&(i.vertexAttribDivisor(T,I),O[T]=I)}function v(){let T=r.newAttributes,I=r.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==T[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function S(T,I,N,B,O,U,k){k===!0?i.vertexAttribIPointer(T,I,N,O,U):i.vertexAttribPointer(T,I,N,B,O,U)}function b(T,I,N,B){g();let O=B.attributes,U=N.getAttributes(),k=I.defaultAttributeValues;for(let j in U){let K=U[j];if(K.location>=0){let J=O[j];if(J===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let se=J.normalized,le=J.itemSize,Se=e.get(J);if(Se===void 0)continue;let Xe=Se.buffer,Ye=Se.type,X=Se.bytesPerElement,ee=Ye===i.INT||Ye===i.UNSIGNED_INT||J.gpuType===qa;if(J.isInterleavedBufferAttribute){let ie=J.data,Re=ie.stride,ve=J.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<K.locationSize;we++)f(K.location+we,ie.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<K.locationSize;we++)y(K.location+we);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let we=0;we<K.locationSize;we++)S(K.location+we,le/K.locationSize,Ye,se,Re*X,(ve+le/K.locationSize*we)*X,ee)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<K.locationSize;ie++)f(K.location+ie,J.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<K.locationSize;ie++)y(K.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ie=0;ie<K.locationSize;ie++)S(K.location+ie,le/K.locationSize,Ye,se,le*X,le/K.locationSize*ie*X,ee)}}else if(k!==void 0){let se=k[j];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(K.location,se);break;case 3:i.vertexAttrib3fv(K.location,se);break;case 4:i.vertexAttrib4fv(K.location,se);break;default:i.vertexAttrib1fv(K.location,se)}}}}v()}function E(){M();for(let T in n){let I=n[T];for(let N in I){let B=I[N];for(let O in B){let U=B[O];for(let k in U)u(U[k].object),delete U[k];delete B[O]}}delete n[T]}}function P(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let N in I){let B=I[N];for(let O in B){let U=B[O];for(let k in U)u(U[k].object),delete U[k];delete B[O]}}delete n[T.id]}function w(T){for(let I in n){let N=n[I];for(let B in N){let O=N[B];if(O[T.id]===void 0)continue;let U=O[T.id];for(let k in U)u(U[k].object),delete U[k];delete O[T.id]}}}function z(T){for(let I in n){let N=n[I],B=T.isInstancedMesh===!0?T.id:0,O=N[B];if(O!==void 0){for(let U in O){let k=O[U];for(let j in k)u(k[j].object),delete k[j];delete O[U]}delete N[B],Object.keys(N).length===0&&delete n[I]}}}function M(){W(),a=!0,r!==s&&(r=s,c(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:W,dispose:E,releaseStatesOfGeometry:P,releaseStatesOfObject:z,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:y,disableUnusedAttributes:v}}function Sy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];t.update(x,n,1)}function l(c,u,d,h){if(d===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<c.length;p++)a(c[p],u[p],h[p]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g]*h[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==rn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let z=w===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ht&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==sn&&!z)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:x,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:E,samples:P}}function Py(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let x=d.length!==0||h||n!==0||s;return s=h,n=d.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,x){let p=d.clippingPlanes,g=d.clipIntersection,y=d.clipShadows,f=i.get(d);if(!s||p===null||p.length===0||r&&!y)r?u(null):c();else{let v=r?0:n,S=v*4,b=f.clippingState||null;l.value=b,b=u(p,h,S,x);for(let E=0;E!==S;++E)b[E]=t[E];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,x,p){let g=d!==null?d.length:0,y=null;if(g!==0){if(y=l.value,p!==!0||y===null){let f=x+g*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(y===null||y.length<f)&&(y=new Float32Array(f));for(let S=0,b=x;S!==g;++S,b+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(y,b),y[b+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,y}}var li=4,Mu=[.125,.215,.35,.446,.526,.582],Di=20,Ty=256,zr=new Gn,Su=new Ge,dl=null,fl=0,xl=0,yl=!1,Ey=new D,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ey}=r;dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,fl,xl),this._renderer.xr.enabled=yl,e.scissorTest=!1,_s(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ai||e.mapping===Ti?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:An,format:rn,colorSpace:bi,depthBuffer:!1},s=Au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wy(r)),this._blurMaterial=Iy(r,e,t),this._ggxMaterial=Cy(r,e,t)}return s}_compileMaterial(e){let t=new gt(new Pt,e);this._renderer.compile(t,zr)}_sceneToCubeUV(e,t,n,s,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,x=d.toneMapping;d.getClearColor(Su),d.toneMapping=fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gt(new fs,new Mi({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,y=g.material,f=!1,v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,f=!0):(y.color.copy(Su),f=!0);for(let S=0;S<6;S++){let b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let E=this._cubeSize;_s(s,b*E,S>2?E:0,E,E),d.setRenderTarget(s),f&&d.render(g,l),d.render(e,l)}d.toneMapping=x,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ai||e.mapping===Ti;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;_s(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,zr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,x=d*h,{_lodMax:p}=this,g=this._sizeLods[n],y=3*g*(n>p-li?n-p+li:0),f=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=x,l.mipInt.value=p-t,_s(r,y,f,3*g,2*g),s.setRenderTarget(r),s.render(o,zr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,_s(e,y,f,3*g,2*g),s.setRenderTarget(e),s.render(o,zr)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,x=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*Di-1),g=r/p,y=isFinite(r)?1+Math.floor(u*g):Di;y>Di&&Ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Di}`);let f=[],v=0;for(let w=0;w<Di;++w){let z=w/g,M=Math.exp(-z*z/2);f.push(M),w===0?v+=M:w<y&&(v+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/v;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-n;let b=this._sizeLods[s],E=3*b*(s>S-li?s-S+li:0),P=4*(this._cubeSize-b);_s(t,E,P,3*b,2*b),l.setRenderTarget(t),l.render(d,zr)}};function wy(i){let e=[],t=[],n=[],s=i,r=i-li+1+Mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-li?l=Mu[a-i+li-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],x=6,p=6,g=3,y=2,f=1,v=new Float32Array(g*p*x),S=new Float32Array(y*p*x),b=new Float32Array(f*p*x);for(let P=0;P<x;P++){let w=P%3*2/3-1,z=P>2?0:-1,M=[w,z,0,w+2/3,z,0,w+2/3,z+1,0,w,z,0,w+2/3,z+1,0,w,z+1,0];v.set(M,g*p*P),S.set(h,y*p*P);let W=[P,P,P,P,P,P];b.set(W,f*p*P)}let E=new Pt;E.setAttribute("position",new Ot(v,g)),E.setAttribute("uv",new Ot(S,y)),E.setAttribute("faceIndex",new Ot(b,f)),n.push(new gt(E,null)),s>li&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Au(i,e,t){let n=new Jt(i,e,t);return n.texture.mapping=dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _s(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cy(i,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ty,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Bo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Iy(i,e,t){let n=new Float32Array(Di),s=new D(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Pu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Tu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}var Uo=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Sn});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=wt),new Va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Ry(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Ha||x===Wa)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let g=new Uo(p.height);return g.fromEquirectangularTexture(i,h),e.set(h,g),h.addEventListener("dispose",c),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let x=h.mapping,p=x===Ha||x===Wa,g=x===ai||x===Ti;if(p||g){let y=t.get(h),f=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new No(i)),y=p?n.fromEquirectangular(h,y):n.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),y.texture;if(y!==void 0)return y.texture;{let v=h.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new No(i)),y=p?n.fromEquirectangular(h):n.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),h.addEventListener("dispose",u),y.texture):null}}}return h}function o(h,x){return x===Ha?h.mapping=ai:x===Wa&&(h.mapping=Ti),h}function l(h){let x=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&x++;return x===p}function c(h){let x=h.target;x.removeEventListener("dispose",c);let p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function u(h){let x=h.target;x.removeEventListener("dispose",u);let p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Dy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,e,t,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete s[h.id];let x=r.get(h);x&&(e.remove(x),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let x in h)e.update(h[x],i.ARRAY_BUFFER)}function c(d){let h=[],x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;if(x!==null){let v=x.array;g=x.version;for(let S=0,b=v.length;S<b;S+=3){let E=v[S+0],P=v[S+1],w=v[S+2];h.push(E,P,P,w,w,E)}}else{let v=p.array;g=p.version;for(let S=0,b=v.length/3-1;S<b;S+=3){let E=S+0,P=S+1,w=S+2;h.push(E,P,P,w,w,E)}}let y=new(p.count>=65535?Js:Zs)(h,1);y.version=g;let f=r.get(d);f&&e.remove(f),r.set(d,y)}function u(d){let h=r.get(d);if(h){let x=d.index;x!==null&&h.version<x.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Fy(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,x){i.drawElements(n,x,r,h*a),t.update(x,n,1)}function c(h,x,p){p!==0&&(i.drawElementsInstanced(n,x,r,h*a,p),t.update(x,n,p))}function u(h,x,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,h,0,p);let y=0;for(let f=0;f<p;f++)y+=x[f];t.update(y,n,1)}function d(h,x,p,g){if(p===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let f=0;f<h.length;f++)c(h[f]/a,x[f],g[f]);else{y.multiDrawElementsInstancedWEBGL(n,x,0,r,h,0,g,0,p);let f=0;for(let v=0;v<p;v++)f+=x[v]*g[v];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ny(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let x=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;x===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let b=o.attributes.position.count*S,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*E*4*d),w=new Ys(P,b,E,d);w.type=sn,w.needsUpdate=!0;let z=S*4;for(let W=0;W<d;W++){let T=y[W],I=f[W],N=v[W],B=b*E*4*W;for(let O=0;O<T.count;O++){let U=O*z;x===!0&&(s.fromBufferAttribute(T,O),P[B+U+0]=s.x,P[B+U+1]=s.y,P[B+U+2]=s.z,P[B+U+3]=0),p===!0&&(s.fromBufferAttribute(I,O),P[B+U+4]=s.x,P[B+U+5]=s.y,P[B+U+6]=s.z,P[B+U+7]=0),g===!0&&(s.fromBufferAttribute(N,O),P[B+U+8]=s.x,P[B+U+9]=s.y,P[B+U+10]=s.z,P[B+U+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new Te(b,E)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let p=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Oy(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var By={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function ky(i,e,t,n,s){let r=new Jt(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Jt(e,t,{type:An,depthBuffer:!1,stencilBuffer:!1}),o=new Pt;o.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new zt([0,2,0,0,2,0],2));let l=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new gt(o,l),u=new Gn(-1,1,1,-1,0,1),d=null,h=null,x=!1,p,g=null,y=[],f=!1;this.setSize=function(v,S){r.setSize(v,S),a.setSize(v,S);for(let b=0;b<y.length;b++){let E=y[b];E.setSize&&E.setSize(v,S)}},this.setEffects=function(v){y=v,f=y.length>0&&y[0].isRenderPass===!0;let S=r.width,b=r.height;for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(S,b)}},this.begin=function(v,S){if(x||v.toneMapping===fn&&y.length===0)return!1;if(g=S,S!==null){let b=S.width,E=S.height;(r.width!==b||r.height!==E)&&this.setSize(b,E)}return f===!1&&v.setRenderTarget(r),p=v.toneMapping,v.toneMapping=fn,!0},this.hasRenderPass=function(){return f},this.end=function(v,S){v.toneMapping=p,x=!0;let b=r,E=a;for(let P=0;P<y.length;P++){let w=y[P];if(w.enabled!==!1&&(w.render(v,E,b,S),w.needsSwap!==!1)){let z=b;b=E,E=z}}if(d!==v.outputColorSpace||h!==v.toneMapping){d=v.outputColorSpace,h=v.toneMapping,l.defines={},qe.getTransfer(d)===je&&(l.defines.SRGB_TRANSFER="");let P=By[h];P&&(l.defines[P]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(g),v.render(c,u),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var qu=new kt,zl=new ei(1,1),Yu=new Ys,Zu=new Ma,Ju=new tr,Eu=[],wu=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Ru=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),vt(t,n)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),vt(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),vt(t,n)}}function Zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function n2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=t.isReversedDepthBuffer()?Do:Ro,r=zl):r=qu,t.setTexture2D(e||r,s)}function i2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zu,s)}function s2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ju,s)}function r2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function a2(i){switch(i){case 5126:return Vy;case 35664:return Gy;case 35665:return Hy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return $y;case 35669:case 35673:return Ky;case 5125:return jy;case 36294:return Qy;case 36295:return e2;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function o2(i,e){i.uniform1fv(this.addr,e)}function c2(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function l2(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function h2(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function u2(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d2(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f2(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x2(i,e){i.uniform1iv(this.addr,e)}function y2(i,e){i.uniform2iv(this.addr,e)}function p2(i,e){i.uniform3iv(this.addr,e)}function m2(i,e){i.uniform4iv(this.addr,e)}function z2(i,e){i.uniform1uiv(this.addr,e)}function g2(i,e){i.uniform2uiv(this.addr,e)}function _2(i,e){i.uniform3uiv(this.addr,e)}function v2(i,e){i.uniform4uiv(this.addr,e)}function b2(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl:a=qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M2(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function S2(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ju,r[a])}function A2(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);_t(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yu,r[a])}function P2(i){switch(i){case 5126:return o2;case 35664:return c2;case 35665:return l2;case 35666:return h2;case 35674:return u2;case 35675:return d2;case 35676:return f2;case 5124:case 35670:return x2;case 35667:case 35671:return y2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return z2;case 36294:return g2;case 36295:return _2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return A2}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a2(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P2(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function T2(i,e,t){let n=i.name,s=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),a=pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(t,c===void 0?new gl(o,i,e):new _l(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new vl(o),Du(t,d)),t=d}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);T2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Lu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E2=37297,w2=0;function C2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fu=new Ne;function I2(i){qe._getMatrix(Fu,qe.workingColorSpace,i);let e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Hs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+C2(i.getShaderSource(e),o)}else return r}function R2(i,e){let t=I2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var D2={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[Zc]:"ACESFilmic",[$c]:"AgX",[Kc]:"Neutral",[Jc]:"Custom"};function L2(i,e){let t=D2[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new D;function F2(){qe.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function U2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function Uu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(B2,V2)}var k2=new Map;function V2(i,e){let t=Oe[e];if(t===void 0){let n=k2.get(e);if(n!==void 0)t=Oe[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}var G2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(G2,H2)}function H2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var W2={[ur]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function X2(i){return W2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var q2={[ai]:"ENVMAP_TYPE_CUBE",[Ti]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE_UV"};function Y2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":q2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Z2={[Ti]:"ENVMAP_MODE_REFRACTION"};function J2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $2={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function K2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$2[i.combine]||"ENVMAP_BLENDING_NONE"}function j2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X2(t),c=Y2(t),u=J2(t),d=K2(t),h=j2(t),x=N2(t),p=U2(r),g=s.createProgram(),y,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_r).join(`
`),f.length>0&&(f+=`
`)):(y=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),f=[ku(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==fn?L2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,R2("linearToOutputTexel",t.outputColorSpace),F2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=bl(a),a=Uu(a,t),a=Ou(a,t),o=bl(o),o=Uu(o,t),o=Ou(o,t),a=Bu(a),o=Bu(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=v+y+a,b=v+f+o,E=Lu(s,s.VERTEX_SHADER,S),P=Lu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,E),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(P)||"",O=I.trim(),U=N.trim(),k=B.trim(),j=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,P);else{let J=Nu(s,E,"vertex"),se=Nu(s,P,"fragment");Ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+J+`
`+se)}else O!==""?Ce("WebGLProgram: Program Info Log:",O):(U===""||k==="")&&(K=!1);K&&(T.diagnostics={runnable:j,programLog:O,vertexShader:{log:U,prefix:y},fragmentShader:{log:k,prefix:f}})}s.deleteShader(E),s.deleteShader(P),z=new vs(s,g),M=O2(s,g)}let z;this.getUniforms=function(){return z===void 0&&w(this),z};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(g,E2)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}var ep=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=ep++,this.code=e,this.usedTimes=0}};function tp(i,e,t,n,s,r){let a=new os,o=new Ml,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(z){return l.add(z),z===0?"uv":`uv${z}`}function g(z,M,W,T,I){let N=T.fog,B=I.geometry,O=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?T.environment:null,U=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,k=e.get(z.envMap||O,U),j=k&&k.mapping===dr?k.image.height:null,K=x[z.type];z.precision!==null&&(h=n.getMaxPrecision(z.precision),h!==z.precision&&Ce("WebGLProgram.getParameters:",z.precision,"not supported, using",h,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=J!==void 0?J.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let Se,Xe,Ye,X;if(K){let et=Tn[K];Se=et.vertexShader,Xe=et.fragmentShader}else Se=z.vertexShader,Xe=z.fragmentShader,o.update(z),Ye=o.getVertexShaderID(z),X=o.getFragmentShaderID(z);let ee=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Re=I.isInstancedMesh===!0,ve=I.isBatchedMesh===!0,we=!!z.map,dt=!!z.matcap,We=!!k,Ze=!!z.aoMap,$e=!!z.lightMap,Ue=!!z.bumpMap,ft=!!z.normalMap,C=!!z.displacementMap,pt=!!z.emissiveMap,Ke=!!z.metalnessMap,at=!!z.roughnessMap,be=z.anisotropy>0,A=z.clearcoat>0,m=z.dispersion>0,L=z.iridescence>0,Z=z.sheen>0,$=z.transmission>0,Y=be&&!!z.anisotropyMap,pe=A&&!!z.clearcoatMap,oe=A&&!!z.clearcoatNormalMap,Ee=A&&!!z.clearcoatRoughnessMap,De=L&&!!z.iridescenceMap,Q=L&&!!z.iridescenceThicknessMap,re=Z&&!!z.sheenColorMap,me=Z&&!!z.sheenRoughnessMap,ge=!!z.specularMap,fe=!!z.specularColorMap,Be=!!z.specularIntensityMap,R=$&&!!z.transmissionMap,ce=$&&!!z.thicknessMap,ae=!!z.gradientMap,ye=!!z.alphaMap,te=z.alphaTest>0,q=!!z.alphaHash,ze=!!z.extensions,Le=fn;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ot={shaderID:K,shaderType:z.type,shaderName:z.name,vertexShader:Se,fragmentShader:Xe,defines:z.defines,customVertexShaderID:Ye,customFragmentShaderID:X,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:h,batching:ve,batchingColor:ve&&I._colorsTexture!==null,instancing:Re,instancingColor:Re&&I.instanceColor!==null,instancingMorph:Re&&I.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:bi,alphaToCoverage:!!z.alphaToCoverage,map:we,matcap:dt,envMap:We,envMapMode:We&&k.mapping,envMapCubeUVHeight:j,aoMap:Ze,lightMap:$e,bumpMap:Ue,normalMap:ft,displacementMap:C,emissiveMap:pt,normalMapObjectSpace:ft&&z.normalMapType===cu,normalMapTangentSpace:ft&&z.normalMapType===rl,metalnessMap:Ke,roughnessMap:at,anisotropy:be,anisotropyMap:Y,clearcoat:A,clearcoatMap:pe,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ee,dispersion:m,iridescence:L,iridescenceMap:De,iridescenceThicknessMap:Q,sheen:Z,sheenColorMap:re,sheenRoughnessMap:me,specularMap:ge,specularColorMap:fe,specularIntensityMap:Be,transmission:$,transmissionMap:R,thicknessMap:ce,gradientMap:ae,opaque:z.transparent===!1&&z.blending===_i&&z.alphaToCoverage===!1,alphaMap:ye,alphaTest:te,alphaHash:q,combine:z.combine,mapUv:we&&p(z.map.channel),aoMapUv:Ze&&p(z.aoMap.channel),lightMapUv:$e&&p(z.lightMap.channel),bumpMapUv:Ue&&p(z.bumpMap.channel),normalMapUv:ft&&p(z.normalMap.channel),displacementMapUv:C&&p(z.displacementMap.channel),emissiveMapUv:pt&&p(z.emissiveMap.channel),metalnessMapUv:Ke&&p(z.metalnessMap.channel),roughnessMapUv:at&&p(z.roughnessMap.channel),anisotropyMapUv:Y&&p(z.anisotropyMap.channel),clearcoatMapUv:pe&&p(z.clearcoatMap.channel),clearcoatNormalMapUv:oe&&p(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(z.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&p(z.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&p(z.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(z.sheenColorMap.channel),sheenRoughnessMapUv:me&&p(z.sheenRoughnessMap.channel),specularMapUv:ge&&p(z.specularMap.channel),specularColorMapUv:fe&&p(z.specularColorMap.channel),specularIntensityMapUv:Be&&p(z.specularIntensityMap.channel),transmissionMapUv:R&&p(z.transmissionMap.channel),thicknessMapUv:ce&&p(z.thicknessMap.channel),alphaMapUv:ye&&p(z.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ft||be),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(we||ye),fog:!!N,useFog:z.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:z.wireframe===!1&&(z.flatShading===!0||B.attributes.normal===void 0&&ft===!1&&(z.isMeshLambertMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isMeshPhysicalMaterial)),sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:z.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:we&&z.map.isVideoTexture===!0&&qe.getTransfer(z.map.colorSpace)===je,decodeVideoTextureEmissive:pt&&z.emissiveMap.isVideoTexture===!0&&qe.getTransfer(z.emissiveMap.colorSpace)===je,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===Mn,flipSided:z.side===Ct,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:ze&&z.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&z.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function y(z){let M=[];if(z.shaderID?M.push(z.shaderID):(M.push(z.customVertexShaderID),M.push(z.customFragmentShaderID)),z.defines!==void 0)for(let W in z.defines)M.push(W),M.push(z.defines[W]);return z.isRawShaderMaterial===!1&&(f(M,z),v(M,z),M.push(i.outputColorSpace)),M.push(z.customProgramCacheKey),M.join()}function f(z,M){z.push(M.precision),z.push(M.outputColorSpace),z.push(M.envMapMode),z.push(M.envMapCubeUVHeight),z.push(M.mapUv),z.push(M.alphaMapUv),z.push(M.lightMapUv),z.push(M.aoMapUv),z.push(M.bumpMapUv),z.push(M.normalMapUv),z.push(M.displacementMapUv),z.push(M.emissiveMapUv),z.push(M.metalnessMapUv),z.push(M.roughnessMapUv),z.push(M.anisotropyMapUv),z.push(M.clearcoatMapUv),z.push(M.clearcoatNormalMapUv),z.push(M.clearcoatRoughnessMapUv),z.push(M.iridescenceMapUv),z.push(M.iridescenceThicknessMapUv),z.push(M.sheenColorMapUv),z.push(M.sheenRoughnessMapUv),z.push(M.specularMapUv),z.push(M.specularColorMapUv),z.push(M.specularIntensityMapUv),z.push(M.transmissionMapUv),z.push(M.thicknessMapUv),z.push(M.combine),z.push(M.fogExp2),z.push(M.sizeAttenuation),z.push(M.morphTargetsCount),z.push(M.morphAttributeCount),z.push(M.numDirLights),z.push(M.numPointLights),z.push(M.numSpotLights),z.push(M.numSpotLightMaps),z.push(M.numHemiLights),z.push(M.numRectAreaLights),z.push(M.numDirLightShadows),z.push(M.numPointLightShadows),z.push(M.numSpotLightShadows),z.push(M.numSpotLightShadowsWithMaps),z.push(M.numLightProbes),z.push(M.shadowMapType),z.push(M.toneMapping),z.push(M.numClippingPlanes),z.push(M.numClipIntersection),z.push(M.depthPacking)}function v(z,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),z.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),z.push(a.mask)}function S(z){let M=x[z.type],W;if(M){let T=Tn[M];W=vu.clone(T.uniforms)}else W=z.uniforms;return W}function b(z,M){let W=u.get(M);return W!==void 0?++W.usedTimes:(W=new Q2(i,M,z,s),c.push(W),u.set(M,W)),W}function E(z){if(--z.usedTimes===0){let M=c.indexOf(z);c[M]=c[c.length-1],c.pop(),u.delete(z.cacheKey),z.destroy()}}function P(z){o.remove(z)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:S,acquireProgram:b,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:w}}function np(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,p,g,y,f){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:x,material:p,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:y,group:f},i[e]=v):(v.id=h.id,v.object=h,v.geometry=x,v.material=p,v.materialVariant=a(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=y,v.group=f),e++,v}function l(h,x,p,g,y,f){let v=o(h,x,p,g,y,f);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(h,x,p,g,y,f){let v=o(h,x,p,g,y,f);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,x){t.length>1&&t.sort(h||ip),n.length>1&&n.sort(x||Vu),s.length>1&&s.sort(x||Vu)}function d(){for(let h=e,x=i.length;h<x;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function sp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gu,i.set(n,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ap(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var op=0;function cp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lp(i){let e=new rp,t=ap(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Qe,a=new Qe;function o(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let x=0,p=0,g=0,y=0,f=0,v=0,S=0,b=0,E=0,P=0,w=0;c.sort(cp);for(let M=0,W=c.length;M<W;M++){let T=c[M],I=T.color,N=T.intensity,B=T.distance,O=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ei?O=T.shadow.map.texture:O=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=I.r*N,d+=I.g*N,h+=I.b*N;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],N);w++}else if(T.isDirectionalLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,j=t.get(T);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,n.directionalShadow[x]=j,n.directionalShadowMap[x]=O,n.directionalShadowMatrix[x]=T.shadow.matrix,v++}n.directional[x]=U,x++}else if(T.isSpotLight){let U=e.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(I).multiplyScalar(N),U.distance=B,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[g]=U;let k=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,k.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[g]=k.matrix,T.castShadow){let j=t.get(T);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,n.spotShadow[g]=j,n.spotShadowMap[g]=O,b++}g++}else if(T.isRectAreaLight){let U=e.get(T);U.color.copy(I).multiplyScalar(N),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[y]=U,y++}else if(T.isPointLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let k=T.shadow,j=t.get(T);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,j.shadowCameraNear=k.camera.near,j.shadowCameraFar=k.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=T.shadow.matrix,S++}n.point[p]=U,p++}else if(T.isHemisphereLight){let U=e.get(T);U.skyColor.copy(T.color).multiplyScalar(N),U.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[f]=U,f++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let z=n.hash;(z.directionalLength!==x||z.pointLength!==p||z.spotLength!==g||z.rectAreaLength!==y||z.hemiLength!==f||z.numDirectionalShadows!==v||z.numPointShadows!==S||z.numSpotShadows!==b||z.numSpotMaps!==E||z.numLightProbes!==w)&&(n.directional.length=x,n.spot.length=g,n.rectArea.length=y,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=w,z.directionalLength=x,z.pointLength=p,z.spotLength=g,z.rectAreaLength=y,z.hemiLength=f,z.numDirectionalShadows=v,z.numPointShadows=S,z.numSpotShadows=b,z.numSpotMaps=E,z.numLightProbes=w,n.version=op++)}function l(c,u){let d=0,h=0,x=0,p=0,g=0,y=u.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let S=c[f];if(S.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),d++}else if(S.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),x++}else if(S.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(y),a.identity(),r.copy(S.matrixWorld),r.premultiply(y),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(y),h++}else if(S.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(y),g++}}}return{setup:o,setupView:l,state:n}}function Hu(i){let e=new lp(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function hp(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hu(i),e.set(s,[o])):r>=a.length?(o=new Hu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fp=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],xp=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Wu=new Qe,gr=new D,ml=new D;function yp(i,e,t){let n=new ds,s=new Te,r=new Te,a=new ht,o=new wa,l=new Ca,c={},u=t.maxTextureSize,d={[Vn]:Ct,[Ct]:Vn,[Mn]:Mn},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:up,fragmentShader:dp}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gt(p,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let f=this.type;this.render=function(P,w,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;this.type===Bh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ur);let M=i.getRenderTarget(),W=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Sn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=f!==this.type;N&&w.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(O=>O.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,O=P.length;B<O;B++){let U=P[B],k=U.shadow;if(k===void 0){Ce("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ms){if(U.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jt(s.x,s.y,{format:Ei,type:An,minFilter:wt,magFilter:wt,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new ei(s.x,s.y,sn),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=zn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At}else U.isPointLight?(k.map=new Uo(s.x),k.map.depthTexture=new Ta(s.x,xn)):(k.map=new Jt(s.x,s.y),k.map.depthTexture=new ei(s.x,s.y,xn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=zn,this.type===ur?(k.map.depthTexture.compareFunction=K?Do:Ro,k.map.depthTexture.minFilter=wt,k.map.depthTexture.magFilter=wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At);k.camera.updateProjectionMatrix()}let J=k.map.isWebGLCubeRenderTarget?6:1;for(let se=0;se<J;se++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());let le=k.getViewport(se);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),I.viewport(a)}if(U.isPointLight){let le=k.camera,Se=k.matrix,Xe=U.distance||le.far;Xe!==le.far&&(le.far=Xe,le.updateProjectionMatrix()),gr.setFromMatrixPosition(U.matrixWorld),le.position.copy(gr),ml.copy(le.position),ml.add(fp[se]),le.up.copy(xp[se]),le.lookAt(ml),le.updateMatrixWorld(),Se.makeTranslation(-gr.x,-gr.y,-gr.z),Wu.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Wu,le.coordinateSystem,le.reversedDepth)}else k.updateMatrices(U);n=k.getFrustum(),b(w,z,k.camera,U,this.type)}k.isPointLightShadow!==!0&&this.type===ms&&v(k,z),k.needsUpdate=!1}f=this.type,y.needsUpdate=!1,i.setRenderTarget(M,W,T)};function v(P,w){let z=e.update(g);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Jt(s.x,s.y,{format:Ei,type:An})),h.uniforms.shadow_pass.value=P.map.depthTexture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(w,null,z,h,g,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(w,null,z,x,g,null)}function S(P,w,z,M){let W=null,T=z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)W=T;else if(W=z.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=W.uuid,N=w.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let O=B[N];O===void 0&&(O=W.clone(),B[N]=O,w.addEventListener("dispose",E)),W=O}if(W.visible=w.visible,W.wireframe=w.wireframe,M===ms?W.side=w.shadowSide!==null?w.shadowSide:w.side:W.side=w.shadowSide!==null?w.shadowSide:d[w.side],W.alphaMap=w.alphaMap,W.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,W.map=w.map,W.clipShadows=w.clipShadows,W.clippingPlanes=w.clippingPlanes,W.clipIntersection=w.clipIntersection,W.displacementMap=w.displacementMap,W.displacementScale=w.displacementScale,W.displacementBias=w.displacementBias,W.wireframeLinewidth=w.wireframeLinewidth,W.linewidth=w.linewidth,z.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let I=i.properties.get(W);I.light=z}return W}function b(P,w,z,M,W){if(P.visible===!1)return;if(P.layers.test(w.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&W===ms)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,P.matrixWorld);let N=e.update(P),B=P.material;if(Array.isArray(B)){let O=N.groups;for(let U=0,k=O.length;U<k;U++){let j=O[U],K=B[j.materialIndex];if(K&&K.visible){let J=S(P,K,M,W);P.onBeforeShadow(i,P,w,z,N,J,j),i.renderBufferDirect(z,null,N,J,P,j),P.onAfterShadow(i,P,w,z,N,J,j)}}}else if(B.visible){let O=S(P,B,M,W);P.onBeforeShadow(i,P,w,z,N,O,null),i.renderBufferDirect(z,null,N,O,P,null),P.onAfterShadow(i,P,w,z,N,O,null)}}let I=P.children;for(let N=0,B=I.length;N<B;N++)b(I[N],w,z,M,W)}function E(P){P.target.removeEventListener("dispose",E);for(let z in c){let M=c[z],W=P.target.uuid;W in M&&(M[W].dispose(),delete M[W])}}}function pp(i,e){function t(){let R=!1,ce=new ht,ae=null,ye=new ht(0,0,0,0);return{setMask:function(te){ae!==te&&!R&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){R=te},setClear:function(te,q,ze,Le,ot){ot===!0&&(te*=Le,q*=Le,ze*=Le),ce.set(te,q,ze,Le),ye.equals(ce)===!1&&(i.clearColor(te,q,ze,Le),ye.copy(ce))},reset:function(){R=!1,ae=null,ye.set(-1,0,0,0)}}}function n(){let R=!1,ce=!1,ae=null,ye=null,te=null;return{setReversed:function(q){if(ce!==q){let ze=e.get("EXT_clip_control");q?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ce=q;let Le=te;te=null,this.setClear(Le)}},getReversed:function(){return ce},setTest:function(q){q?ee(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(q){ae!==q&&!R&&(i.depthMask(q),ae=q)},setFunc:function(q){if(ce&&(q=zu[q]),ye!==q){switch(q){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=q}},setLocked:function(q){R=q},setClear:function(q){te!==q&&(te=q,ce&&(q=1-q),i.clearDepth(q))},reset:function(){R=!1,ae=null,ye=null,te=null,ce=!1}}}function s(){let R=!1,ce=null,ae=null,ye=null,te=null,q=null,ze=null,Le=null,ot=null;return{setTest:function(et){R||(et?ee(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(et){ce!==et&&!R&&(i.stencilMask(et),ce=et)},setFunc:function(et,In,Rn){(ae!==et||ye!==In||te!==Rn)&&(i.stencilFunc(et,In,Rn),ae=et,ye=In,te=Rn)},setOp:function(et,In,Rn){(q!==et||ze!==In||Le!==Rn)&&(i.stencilOp(et,In,Rn),q=et,ze=In,Le=Rn)},setLocked:function(et){R=et},setClear:function(et){ot!==et&&(i.clearStencil(et),ot=et)},reset:function(){R=!1,ce=null,ae=null,ye=null,te=null,q=null,ze=null,Le=null,ot=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,x=[],p=null,g=!1,y=null,f=null,v=null,S=null,b=null,E=null,P=null,w=new Ge(0,0,0),z=0,M=!1,W=null,T=null,I=null,N=null,B=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(j)[1]),U=k>=1):j.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),U=k>=2);let K=null,J={},se=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Se=new ht().fromArray(se),Xe=new ht().fromArray(le);function Ye(R,ce,ae,ye){let te=new Uint8Array(4),q=i.createTexture();i.bindTexture(R,q),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ae;ze++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(ce+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return q}let X={};X[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(vi),Ue(!1),ft(kc),ee(i.CULL_FACE),Ze(Sn);function ee(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function ie(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Re(R,ce){return d[R]!==ce?(i.bindFramebuffer(R,ce),d[R]=ce,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function ve(R,ce){let ae=x,ye=!1;if(R){ae=h.get(ce),ae===void 0&&(ae=[],h.set(ce,ae));let te=R.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let q=0,ze=te.length;q<ze;q++)ae[q]=i.COLOR_ATTACHMENT0+q;ae.length=te.length,ye=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ae)}function we(R){return p!==R?(i.useProgram(R),p=R,!0):!1}let dt={[jn]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};dt[Hh]=i.MIN,dt[Wh]=i.MAX;let We={[Xh]:i.ZERO,[qh]:i.ONE,[Yh]:i.SRC_COLOR,[ca]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[Kh]:i.DST_COLOR,[Jh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(R,ce,ae,ye,te,q,ze,Le,ot,et){if(R===Sn){g===!0&&(ie(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),R!==kh){if(R!==y||et!==M){if((f!==jn||b!==jn)&&(i.blendEquation(i.FUNC_ADD),f=jn,b=jn),et)switch(R){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",R);break}else switch(R){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",R);break}v=null,S=null,E=null,P=null,w.set(0,0,0),z=0,y=R,M=et}return}te=te||ce,q=q||ae,ze=ze||ye,(ce!==f||te!==b)&&(i.blendEquationSeparate(dt[ce],dt[te]),f=ce,b=te),(ae!==v||ye!==S||q!==E||ze!==P)&&(i.blendFuncSeparate(We[ae],We[ye],We[q],We[ze]),v=ae,S=ye,E=q,P=ze),(Le.equals(w)===!1||ot!==z)&&(i.blendColor(Le.r,Le.g,Le.b,ot),w.copy(Le),z=ot),y=R,M=!1}function $e(R,ce){R.side===Mn?ie(i.CULL_FACE):ee(i.CULL_FACE);let ae=R.side===Ct;ce&&(ae=!ae),Ue(ae),R.blending===_i&&R.transparent===!1?Ze(Sn):Ze(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ye=R.stencilWrite;o.setTest(ye),ye&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),pt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(R){W!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),W=R)}function ft(R){R!==Uh?(ee(i.CULL_FACE),R!==T&&(R===kc?i.cullFace(i.BACK):R===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),T=R}function C(R){R!==I&&(U&&i.lineWidth(R),I=R)}function pt(R,ce,ae){R?(ee(i.POLYGON_OFFSET_FILL),(N!==ce||B!==ae)&&(N=ce,B=ae,a.getReversed()&&(ce=-ce),i.polygonOffset(ce,ae))):ie(i.POLYGON_OFFSET_FILL)}function Ke(R){R?ee(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function at(R){R===void 0&&(R=i.TEXTURE0+O-1),K!==R&&(i.activeTexture(R),K=R)}function be(R,ce,ae){ae===void 0&&(K===null?ae=i.TEXTURE0+O-1:ae=K);let ye=J[ae];ye===void 0&&(ye={type:void 0,texture:void 0},J[ae]=ye),(ye.type!==R||ye.texture!==ce)&&(K!==ae&&(i.activeTexture(ae),K=ae),i.bindTexture(R,ce||X[R]),ye.type=R,ye.texture=ce)}function A(){let R=J[K];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Z(){try{i.texSubImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function $(){try{i.texSubImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function oe(){try{i.texStorage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Ee(){try{i.texStorage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function De(){try{i.texImage2D(...arguments)}catch(R){Ie("WebGLState:",R)}}function Q(){try{i.texImage3D(...arguments)}catch(R){Ie("WebGLState:",R)}}function re(R){Se.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Se.copy(R))}function me(R){Xe.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Xe.copy(R))}function ge(R,ce){let ae=c.get(ce);ae===void 0&&(ae=new WeakMap,c.set(ce,ae));let ye=ae.get(R);ye===void 0&&(ye=i.getUniformBlockIndex(ce,R.name),ae.set(R,ye))}function fe(R,ce){let ye=c.get(ce).get(R);l.get(ce)!==ye&&(i.uniformBlockBinding(ce,ye,R.__bindingPointIndex),l.set(ce,ye))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,J={},d={},h=new WeakMap,x=[],p=null,g=!1,y=null,f=null,v=null,S=null,b=null,E=null,P=null,w=new Ge(0,0,0),z=0,M=!1,W=null,T=null,I=null,N=null,B=null,Se.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:ie,bindFramebuffer:Re,drawBuffers:ve,useProgram:we,setBlending:Ze,setMaterial:$e,setFlipSided:Ue,setCullFace:ft,setLineWidth:C,setPolygonOffset:pt,setScissorTest:Ke,activeTexture:at,bindTexture:be,unbindTexture:A,compressedTexImage2D:m,compressedTexImage3D:L,texImage2D:De,texImage3D:Q,updateUBOMapping:ge,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Ee,texSubImage2D:Z,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:pe,scissor:re,viewport:me,reset:Be}}function mp(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,d,h=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,m){return x?new OffscreenCanvas(A,m):Ws("canvas")}function g(A,m,L){let Z=1,$=be(A);if(($.width>L||$.height>L)&&(Z=L/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Y=Math.floor(Z*$.width),pe=Math.floor(Z*$.height);d===void 0&&(d=p(Y,pe));let oe=m?p(Y,pe):d;return oe.width=Y,oe.height=pe,oe.getContext("2d").drawImage(A,0,0,Y,pe),Ce("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+pe+")."),oe}else return"data"in A&&Ce("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function y(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,m,L,Z,$=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=m;if(m===i.RED&&(L===i.FLOAT&&(Y=i.R32F),L===i.HALF_FLOAT&&(Y=i.R16F),L===i.UNSIGNED_BYTE&&(Y=i.R8)),m===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.R8UI),L===i.UNSIGNED_SHORT&&(Y=i.R16UI),L===i.UNSIGNED_INT&&(Y=i.R32UI),L===i.BYTE&&(Y=i.R8I),L===i.SHORT&&(Y=i.R16I),L===i.INT&&(Y=i.R32I)),m===i.RG&&(L===i.FLOAT&&(Y=i.RG32F),L===i.HALF_FLOAT&&(Y=i.RG16F),L===i.UNSIGNED_BYTE&&(Y=i.RG8)),m===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RG8UI),L===i.UNSIGNED_SHORT&&(Y=i.RG16UI),L===i.UNSIGNED_INT&&(Y=i.RG32UI),L===i.BYTE&&(Y=i.RG8I),L===i.SHORT&&(Y=i.RG16I),L===i.INT&&(Y=i.RG32I)),m===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),L===i.UNSIGNED_INT&&(Y=i.RGB32UI),L===i.BYTE&&(Y=i.RGB8I),L===i.SHORT&&(Y=i.RGB16I),L===i.INT&&(Y=i.RGB32I)),m===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),L===i.UNSIGNED_INT&&(Y=i.RGBA32UI),L===i.BYTE&&(Y=i.RGBA8I),L===i.SHORT&&(Y=i.RGBA16I),L===i.INT&&(Y=i.RGBA32I)),m===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),m===i.RGBA){let pe=$?Hs:qe.getTransfer(Z);L===i.FLOAT&&(Y=i.RGBA32F),L===i.HALF_FLOAT&&(Y=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Y=pe===je?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(A,m){let L;return A?m===null||m===xn||m===gs?L=i.DEPTH24_STENCIL8:m===sn?L=i.DEPTH32F_STENCIL8:m===zs&&(L=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===xn||m===gs?L=i.DEPTH_COMPONENT24:m===sn?L=i.DEPTH_COMPONENT32F:m===zs&&(L=i.DEPTH_COMPONENT16),L}function E(A,m){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==At&&A.minFilter!==wt?Math.log2(Math.max(m.width,m.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?m.mipmaps.length:1}function P(A){let m=A.target;m.removeEventListener("dispose",P),z(m),m.isVideoTexture&&u.delete(m)}function w(A){let m=A.target;m.removeEventListener("dispose",w),W(m)}function z(A){let m=n.get(A);if(m.__webglInit===void 0)return;let L=A.source,Z=h.get(L);if(Z){let $=Z[m.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(A),Object.keys(Z).length===0&&h.delete(L)}n.remove(A)}function M(A){let m=n.get(A);i.deleteTexture(m.__webglTexture);let L=A.source,Z=h.get(L);delete Z[m.__cacheKey],a.memory.textures--}function W(A){let m=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(m.__webglFramebuffer[Z]))for(let $=0;$<m.__webglFramebuffer[Z].length;$++)i.deleteFramebuffer(m.__webglFramebuffer[Z][$]);else i.deleteFramebuffer(m.__webglFramebuffer[Z]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[Z])}else{if(Array.isArray(m.__webglFramebuffer))for(let Z=0;Z<m.__webglFramebuffer.length;Z++)i.deleteFramebuffer(m.__webglFramebuffer[Z]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let Z=0;Z<m.__webglColorRenderbuffer.length;Z++)m.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[Z]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=A.textures;for(let Z=0,$=L.length;Z<$;Z++){let Y=n.get(L[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(L[Z])}n.remove(A)}let T=0;function I(){T=0}function N(){let A=T;return A>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),T+=1,A}function B(A){let m=[];return m.push(A.wrapS),m.push(A.wrapT),m.push(A.wrapR||0),m.push(A.magFilter),m.push(A.minFilter),m.push(A.anisotropy),m.push(A.internalFormat),m.push(A.format),m.push(A.type),m.push(A.generateMipmaps),m.push(A.premultiplyAlpha),m.push(A.flipY),m.push(A.unpackAlignment),m.push(A.colorSpace),m.join()}function O(A,m){let L=n.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&L.__version!==A.version){let Z=A.image;if(Z===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{X(L,A,m);return}}else A.isExternalTexture&&(L.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+m)}function U(A,m){let L=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&L.__version!==A.version){X(L,A,m);return}else A.isExternalTexture&&(L.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+m)}function k(A,m){let L=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&L.__version!==A.version){X(L,A,m);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+m)}function j(A,m){let L=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&L.__version!==A.version){ee(L,A,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+m)}let K={[ma]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},J={[At]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},se={[lu]:i.NEVER,[xu]:i.ALWAYS,[hu]:i.LESS,[Ro]:i.LEQUAL,[uu]:i.EQUAL,[Do]:i.GEQUAL,[du]:i.GREATER,[fu]:i.NOTEQUAL};function le(A,m){if(m.type===sn&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===wt||m.magFilter===Xa||m.magFilter===fr||m.magFilter===oi||m.minFilter===wt||m.minFilter===Xa||m.minFilter===fr||m.minFilter===oi)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[m.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[m.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[m.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[m.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[m.minFilter]),m.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,se[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===At||m.minFilter!==fr&&m.minFilter!==oi||m.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Se(A,m){let L=!1;A.__webglInit===void 0&&(A.__webglInit=!0,m.addEventListener("dispose",P));let Z=m.source,$=h.get(Z);$===void 0&&($={},h.set(Z,$));let Y=B(m);if(Y!==A.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),$[Y].usedTimes++;let pe=$[A.__cacheKey];pe!==void 0&&($[A.__cacheKey].usedTimes--,pe.usedTimes===0&&M(m)),A.__cacheKey=Y,A.__webglTexture=$[Y].texture}return L}function Xe(A,m,L){return Math.floor(Math.floor(A/L)/m)}function Ye(A,m,L,Z){let Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,L,Z,m.data);else{Y.sort((Q,re)=>Q.start-re.start);let pe=0;for(let Q=1;Q<Y.length;Q++){let re=Y[pe],me=Y[Q],ge=re.start+re.count,fe=Xe(me.start,m.width,4),Be=Xe(re.start,m.width,4);me.start<=ge+1&&fe===Be&&Xe(me.start+me.count-1,m.width,4)===fe?re.count=Math.max(re.count,me.start+me.count-re.start):(++pe,Y[pe]=me)}Y.length=pe+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let Q=0,re=Y.length;Q<re;Q++){let me=Y[Q],ge=Math.floor(me.start/4),fe=Math.ceil(me.count/4),Be=ge%m.width,R=Math.floor(ge/m.width),ce=fe,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),t.texSubImage2D(i.TEXTURE_2D,0,Be,R,ce,ae,L,Z,m.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function X(A,m,L){let Z=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(Z=i.TEXTURE_3D);let $=Se(A,m),Y=m.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+L);let pe=n.get(Y);if(Y.version!==pe.__version||$===!0){t.activeTexture(i.TEXTURE0+L);let oe=qe.getPrimaries(qe.workingColorSpace),Ee=m.colorSpace===Hn?null:qe.getPrimaries(m.colorSpace),De=m.colorSpace===Hn||oe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Q=g(m.image,!1,s.maxTextureSize);Q=at(m,Q);let re=r.convert(m.format,m.colorSpace),me=r.convert(m.type),ge=S(m.internalFormat,re,me,m.colorSpace,m.isVideoTexture);le(Z,m);let fe,Be=m.mipmaps,R=m.isVideoTexture!==!0,ce=pe.__version===void 0||$===!0,ae=Y.dataReady,ye=E(m,Q);if(m.isDepthTexture)ge=b(m.format===ci,m.type),ce&&(R?t.texStorage2D(i.TEXTURE_2D,1,ge,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ge,Q.width,Q.height,0,re,me,null));else if(m.isDataTexture)if(Be.length>0){R&&ce&&t.texStorage2D(i.TEXTURE_2D,ye,ge,Be[0].width,Be[0].height);for(let te=0,q=Be.length;te<q;te++)fe=Be[te],R?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,re,me,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,re,me,fe.data);m.generateMipmaps=!1}else R?(ce&&t.texStorage2D(i.TEXTURE_2D,ye,ge,Q.width,Q.height),ae&&Ye(m,Q,re,me)):t.texImage2D(i.TEXTURE_2D,0,ge,Q.width,Q.height,0,re,me,Q.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){R&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ge,Be[0].width,Be[0].height,Q.depth);for(let te=0,q=Be.length;te<q;te++)if(fe=Be[te],m.format!==rn)if(re!==null)if(R){if(ae)if(m.layerUpdates.size>0){let ze=ul(fe.width,fe.height,m.format,m.type);for(let Le of m.layerUpdates){let ot=fe.data.subarray(Le*ze/fe.data.BYTES_PER_ELEMENT,(Le+1)*ze/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,fe.width,fe.height,1,re,ot)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,Q.depth,re,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,Q.depth,0,fe.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,Q.depth,re,me,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ge,fe.width,fe.height,Q.depth,0,re,me,fe.data)}else{R&&ce&&t.texStorage2D(i.TEXTURE_2D,ye,ge,Be[0].width,Be[0].height);for(let te=0,q=Be.length;te<q;te++)fe=Be[te],m.format!==rn?re!==null?R?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,re,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,fe.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,re,me,fe.data):t.texImage2D(i.TEXTURE_2D,te,ge,fe.width,fe.height,0,re,me,fe.data)}else if(m.isDataArrayTexture)if(R){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ge,Q.width,Q.height,Q.depth),ae)if(m.layerUpdates.size>0){let te=ul(Q.width,Q.height,m.format,m.type);for(let q of m.layerUpdates){let ze=Q.data.subarray(q*te/Q.data.BYTES_PER_ELEMENT,(q+1)*te/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,Q.width,Q.height,1,re,me,ze)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,re,me,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,Q.width,Q.height,Q.depth,0,re,me,Q.data);else if(m.isData3DTexture)R?(ce&&t.texStorage3D(i.TEXTURE_3D,ye,ge,Q.width,Q.height,Q.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,re,me,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ge,Q.width,Q.height,Q.depth,0,re,me,Q.data);else if(m.isFramebufferTexture){if(ce)if(R)t.texStorage2D(i.TEXTURE_2D,ye,ge,Q.width,Q.height);else{let te=Q.width,q=Q.height;for(let ze=0;ze<ye;ze++)t.texImage2D(i.TEXTURE_2D,ze,ge,te,q,0,re,me,null),te>>=1,q>>=1}}else if(Be.length>0){if(R&&ce){let te=be(Be[0]);t.texStorage2D(i.TEXTURE_2D,ye,ge,te.width,te.height)}for(let te=0,q=Be.length;te<q;te++)fe=Be[te],R?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,me,fe):t.texImage2D(i.TEXTURE_2D,te,ge,re,me,fe);m.generateMipmaps=!1}else if(R){if(ce){let te=be(Q);t.texStorage2D(i.TEXTURE_2D,ye,ge,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,me,Q)}else t.texImage2D(i.TEXTURE_2D,0,ge,re,me,Q);y(m)&&f(Z),pe.__version=Y.version,m.onUpdate&&m.onUpdate(m)}A.__version=m.version}function ee(A,m,L){if(m.image.length!==6)return;let Z=Se(A,m),$=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+L);let Y=n.get($);if($.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+L);let pe=qe.getPrimaries(qe.workingColorSpace),oe=m.colorSpace===Hn?null:qe.getPrimaries(m.colorSpace),Ee=m.colorSpace===Hn||pe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let De=m.isCompressedTexture||m.image[0].isCompressedTexture,Q=m.image[0]&&m.image[0].isDataTexture,re=[];for(let q=0;q<6;q++)!De&&!Q?re[q]=g(m.image[q],!0,s.maxCubemapSize):re[q]=Q?m.image[q].image:m.image[q],re[q]=at(m,re[q]);let me=re[0],ge=r.convert(m.format,m.colorSpace),fe=r.convert(m.type),Be=S(m.internalFormat,ge,fe,m.colorSpace),R=m.isVideoTexture!==!0,ce=Y.__version===void 0||Z===!0,ae=$.dataReady,ye=E(m,me);le(i.TEXTURE_CUBE_MAP,m);let te;if(De){R&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Be,me.width,me.height);for(let q=0;q<6;q++){te=re[q].mipmaps;for(let ze=0;ze<te.length;ze++){let Le=te[ze];m.format!==rn?ge!==null?R?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze,0,0,Le.width,Le.height,ge,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze,Be,Le.width,Le.height,0,Le.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze,0,0,Le.width,Le.height,ge,fe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze,Be,Le.width,Le.height,0,ge,fe,Le.data)}}}else{if(te=m.mipmaps,R&&ce){te.length>0&&ye++;let q=be(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Be,q.width,q.height)}for(let q=0;q<6;q++)if(Q){R?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,re[q].width,re[q].height,ge,fe,re[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Be,re[q].width,re[q].height,0,ge,fe,re[q].data);for(let ze=0;ze<te.length;ze++){let ot=te[ze].image[q].image;R?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze+1,0,0,ot.width,ot.height,ge,fe,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze+1,Be,ot.width,ot.height,0,ge,fe,ot.data)}}else{R?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ge,fe,re[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Be,ge,fe,re[q]);for(let ze=0;ze<te.length;ze++){let Le=te[ze];R?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze+1,0,0,ge,fe,Le.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze+1,Be,ge,fe,Le.image[q])}}}y(m)&&f(i.TEXTURE_CUBE_MAP),Y.__version=$.version,m.onUpdate&&m.onUpdate(m)}A.__version=m.version}function ie(A,m,L,Z,$,Y){let pe=r.convert(L.format,L.colorSpace),oe=r.convert(L.type),Ee=S(L.internalFormat,pe,oe,L.colorSpace),De=n.get(m),Q=n.get(L);if(Q.__renderTarget=m,!De.__hasExternalTextures){let re=Math.max(1,m.width>>Y),me=Math.max(1,m.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Y,Ee,re,me,m.depth,0,pe,oe,null):t.texImage2D($,Y,Ee,re,me,0,pe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),pt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,$,Q.__webglTexture,0,C(m)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,$,Q.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,m,L){if(i.bindRenderbuffer(i.RENDERBUFFER,A),m.depthBuffer){let Z=m.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,Y=b(m.stencilBuffer,$),pe=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(m),Y,m.width,m.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(m),Y,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Y,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,A)}else{let Z=m.textures;for(let $=0;$<Z.length;$++){let Y=Z[$],pe=r.convert(Y.format,Y.colorSpace),oe=r.convert(Y.type),Ee=S(Y.internalFormat,pe,oe,Y.colorSpace);pt(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,C(m),Ee,m.width,m.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,C(m),Ee,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(A,m,L){let Z=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(m.depthTexture);if($.__renderTarget=m,(!$.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),Z){if($.__webglInit===void 0&&($.__webglInit=!0,m.depthTexture.addEventListener("dispose",P)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),le(i.TEXTURE_CUBE_MAP,m.depthTexture);let De=r.convert(m.depthTexture.format),Q=r.convert(m.depthTexture.type),re;m.depthTexture.format===zn?re=i.DEPTH_COMPONENT24:m.depthTexture.format===ci&&(re=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,re,m.width,m.height,0,De,Q,null)}}else O(m.depthTexture,0);let Y=$.__webglTexture,pe=C(m),oe=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,Ee=m.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===zn)pt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Y,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Y,0);else if(m.depthTexture.format===ci)pt(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Y,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Y,0);else throw new Error("Unknown depthTexture format")}function we(A){let m=n.get(A),L=A.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),Z){let $=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),m.__depthDisposeCallback=$}m.__boundDepthTexture=Z}if(A.depthTexture&&!m.__autoAllocateDepthBuffer)if(L)for(let Z=0;Z<6;Z++)ve(m.__webglFramebuffer[Z],A,Z);else{let Z=A.texture.mipmaps;Z&&Z.length>0?ve(m.__webglFramebuffer[0],A,0):ve(m.__webglFramebuffer,A,0)}else if(L){m.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[Z]),m.__webglDepthbuffer[Z]===void 0)m.__webglDepthbuffer[Z]=i.createRenderbuffer(),Re(m.__webglDepthbuffer[Z],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=m.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Re(m.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(A,m,L){let Z=n.get(A);m!==void 0&&ie(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&we(A)}function We(A){let m=A.texture,L=n.get(A),Z=n.get(m);A.addEventListener("dispose",w);let $=A.textures,Y=A.isWebGLCubeRenderTarget===!0,pe=$.length>1;if(pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=m.version,a.memory.textures++),Y){L.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer[oe]=[];for(let Ee=0;Ee<m.mipmaps.length;Ee++)L.__webglFramebuffer[oe][Ee]=i.createFramebuffer()}else L.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer=[];for(let oe=0;oe<m.mipmaps.length;oe++)L.__webglFramebuffer[oe]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(pe)for(let oe=0,Ee=$.length;oe<Ee;oe++){let De=n.get($[oe]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){let Ee=$[oe];L.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[oe]);let De=r.convert(Ee.format,Ee.colorSpace),Q=r.convert(Ee.type),re=S(Ee.internalFormat,De,Q,Ee.colorSpace,A.isXRRenderTarget===!0),me=C(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,L.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(L.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),le(i.TEXTURE_CUBE_MAP,m);for(let oe=0;oe<6;oe++)if(m.mipmaps&&m.mipmaps.length>0)for(let Ee=0;Ee<m.mipmaps.length;Ee++)ie(L.__webglFramebuffer[oe][Ee],A,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee);else ie(L.__webglFramebuffer[oe],A,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);y(m)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let oe=0,Ee=$.length;oe<Ee;oe++){let De=$[oe],Q=n.get(De),re=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Q.__webglTexture),le(re,De),ie(L.__webglFramebuffer,A,De,i.COLOR_ATTACHMENT0+oe,re,0),y(De)&&f(re)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),le(oe,m),m.mipmaps&&m.mipmaps.length>0)for(let Ee=0;Ee<m.mipmaps.length;Ee++)ie(L.__webglFramebuffer[Ee],A,m,i.COLOR_ATTACHMENT0,oe,Ee);else ie(L.__webglFramebuffer,A,m,i.COLOR_ATTACHMENT0,oe,0);y(m)&&f(oe),t.unbindTexture()}A.depthBuffer&&we(A)}function Ze(A){let m=A.textures;for(let L=0,Z=m.length;L<Z;L++){let $=m[L];if(y($)){let Y=v(A),pe=n.get($).__webglTexture;t.bindTexture(Y,pe),f(Y),t.unbindTexture()}}}let $e=[],Ue=[];function ft(A){if(A.samples>0){if(pt(A)===!1){let m=A.textures,L=A.width,Z=A.height,$=i.COLOR_BUFFER_BIT,Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(A),oe=m.length>1;if(oe)for(let De=0;De<m.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let Ee=A.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<m.length;De++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[De]);let Q=n.get(m[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,L,Z,0,0,L,Z,$,i.NEAREST),l===!0&&($e.length=0,Ue.length=0,$e.push(i.COLOR_ATTACHMENT0+De),A.depthBuffer&&A.resolveDepthBuffer===!1&&($e.push(Y),Ue.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let De=0;De<m.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,pe.__webglColorRenderbuffer[De]);let Q=n.get(m[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let m=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function C(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let m=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Ke(A){let m=a.render.frame;u.get(A)!==m&&(u.set(A,m),A.update())}function at(A,m){let L=A.colorSpace,Z=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||L!==bi&&L!==Hn&&(qe.getTransfer(L)===je?(Z!==rn||$!==Ht)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",L)),m}function be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=j,this.rebindTextures=dt,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=pt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function zp(i,e){function t(n,s=Hn){let r,a=qe.getTransfer(s);if(n===Ht)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===el)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===sl)return i.RGB;if(n===rn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===xr||n===yr||n===pr||n===mr)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===uo||n===fo||n===xo||n===yo||n===po||n===mo||n===zo||n===go||n===_o||n===vo||n===bo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Po||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===wo||n===Co||n===Io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_p=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:gp,fragmentShader:_p,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,x=null,p=null,g=typeof XRWebGLBinding<"u",y=new Al,f={},v=t.getContextAttributes(),S=null,b=null,E=[],P=[],w=new Te,z=null,M=new Lt;M.viewport=new ht;let W=new Lt;W.viewport=new ht;let T=[M,W],I=new Ga,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=E[X];return ee===void 0&&(ee=new cs,E[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=E[X];return ee===void 0&&(ee=new cs,E[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=E[X];return ee===void 0&&(ee=new cs,E[X]=ee),ee.getHandSpace()};function O(X){let ee=P.indexOf(X.inputSource);if(ee===-1)return;let ie=E[ee];ie!==void 0&&(ie.update(X.inputSource,X.frame,c||a),ie.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let X=0;X<E.length;X++){let ee=P[X];ee!==null&&(P[X]=null,E[X].disconnect(ee))}N=null,B=null,y.reset();for(let X in f)delete f[X];e.setRenderTarget(S),x=null,h=null,d=null,s=null,b=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Re=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?ci:zn,Re=v.stencil?gs:xn);let we={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(we),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Jt(h.textureWidth,h.textureHeight,{format:rn,type:Ht,depthTexture:new ei(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new Jt(x.framebufferWidth,x.framebufferHeight,{format:rn,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(X){for(let ee=0;ee<X.removed.length;ee++){let ie=X.removed[ee],Re=P.indexOf(ie);Re>=0&&(P[Re]=null,E[Re].disconnect(ie))}for(let ee=0;ee<X.added.length;ee++){let ie=X.added[ee],Re=P.indexOf(ie);if(Re===-1){for(let we=0;we<E.length;we++)if(we>=P.length){P.push(ie),Re=we;break}else if(P[we]===null){P[we]=ie,Re=we;break}if(Re===-1)break}let ve=E[Re];ve&&ve.connect(ie)}}let j=new D,K=new D;function J(X,ee,ie){j.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(ie.matrixWorld);let Re=j.distanceTo(K),ve=ee.projectionMatrix.elements,we=ie.projectionMatrix.elements,dt=ve[14]/(ve[10]-1),We=ve[14]/(ve[10]+1),Ze=(ve[9]+1)/ve[5],$e=(ve[9]-1)/ve[5],Ue=(ve[8]-1)/ve[0],ft=(we[8]+1)/we[0],C=dt*Ue,pt=dt*ft,Ke=Re/(-Ue+ft),at=Ke*-Ue;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(at),X.translateZ(Ke),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ve[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let be=dt+Ke,A=We+Ke,m=C-at,L=pt+(Re-at),Z=Ze*We/A*be,$=$e*We/A*be;X.projectionMatrix.makePerspective(m,L,Z,$,be,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ee=X.near,ie=X.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(ie=y.depthFar)),I.near=W.near=M.near=ee,I.far=W.far=M.far=ie,(N!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,B=I.far),I.layers.mask=X.layers.mask|6,M.layers.mask=I.layers.mask&-5,W.layers.mask=I.layers.mask&-3;let Re=X.parent,ve=I.cameras;se(I,Re);for(let we=0;we<ve.length;we++)se(ve[we],Re);ve.length===2?J(I,M,W):I.projectionMatrix.copy(M.projectionMatrix),le(X,I,Re)};function le(X,ee,ie){ie===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(I)},this.getCameraTexture=function(X){return f[X]};let Se=null;function Xe(X,ee){if(u=ee.getViewerPose(c||a),p=ee,u!==null){let ie=u.views;x!==null&&(e.setRenderTargetFramebuffer(b,x.framebuffer),e.setRenderTarget(b));let Re=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,Re=!0);for(let We=0;We<ie.length;We++){let Ze=ie[We],$e=null;if(x!==null)$e=x.getViewport(Ze);else{let ft=d.getViewSubImage(h,Ze);$e=ft.viewport,We===0&&(e.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(b))}let Ue=T[We];Ue===void 0&&(Ue=new Lt,Ue.layers.enable(We),Ue.viewport=new ht,T[We]=Ue),Ue.matrix.fromArray(Ze.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ze.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set($e.x,$e.y,$e.width,$e.height),We===0&&(I.matrix.copy(Ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Re===!0&&I.cameras.push(Ue)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let We=d.getDepthInformation(ie[0]);We&&We.isValid&&We.texture&&y.init(We,s.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<ie.length;We++){let Ze=ie[We].camera;if(Ze){let $e=f[Ze];$e||($e=new ir,f[Ze]=$e);let Ue=d.getCameraImage(Ze);$e.sourceTexture=Ue}}}}for(let ie=0;ie<E.length;ie++){let Re=P[ie],ve=E[ie];Re!==null&&ve!==void 0&&ve.update(Re,ee,c||a)}Se&&Se(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let Ye=new Xu;Ye.setAnimationLoop(Xe),this.setAnimationLoop=function(X){Se=X},this.dispose=function(){}}},Ri=new dn,vp=new Qe;function bp(i,e){function t(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function n(y,f){f.color.getRGB(y.fogColor.value,cl(i)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function s(y,f,v,S,b){f.isMeshBasicMaterial?r(y,f):f.isMeshLambertMaterial?(r(y,f),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(y,f),d(y,f)):f.isMeshPhongMaterial?(r(y,f),u(y,f),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(y,f),h(y,f),f.isMeshPhysicalMaterial&&x(y,f,b)):f.isMeshMatcapMaterial?(r(y,f),p(y,f)):f.isMeshDepthMaterial?r(y,f):f.isMeshDistanceMaterial?(r(y,f),g(y,f)):f.isMeshNormalMaterial?r(y,f):f.isLineBasicMaterial?(a(y,f),f.isLineDashedMaterial&&o(y,f)):f.isPointsMaterial?l(y,f,v,S):f.isSpriteMaterial?c(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,t(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===Ct&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,t(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===Ct&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,t(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,t(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);let v=e.get(f),S=v.envMap,b=v.envMapRotation;S&&(y.envMap.value=S,Ri.copy(b),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),y.envMapRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Ri)),y.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,y.aoMapTransform))}function a(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform))}function o(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function l(y,f,v,S){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*v,y.scale.value=S*.5,f.map&&(y.map.value=f.map,t(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function c(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,t(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,t(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function u(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function d(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function h(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function x(y,f,v){y.ior.value=f.ior,f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=v.texture,y.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,y.specularIntensityMapTransform))}function p(y,f){f.matcap&&(y.matcap.value=f.matcap)}function g(y,f){let v=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(v.matrixWorld),y.nearDistance.value=v.shadow.camera.near,y.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mp(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){let b=S.program;n.uniformBlockBinding(v,b)}function c(v,S){let b=s[v.id];b===void 0&&(p(v),b=u(v),s[v.id]=b,v.addEventListener("dispose",y));let E=S.program;n.updateUBOMapping(v,E);let P=e.render.frame;r[v.id]!==P&&(h(v),r[v.id]=P)}function u(v){let S=d();v.__bindingPointIndex=S;let b=i.createBuffer(),E=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let S=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,w=b.length;P<w;P++){let z=Array.isArray(b[P])?b[P]:[b[P]];for(let M=0,W=z.length;M<W;M++){let T=z[M];if(x(T,P,M,E)===!0){let I=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],B=0;for(let O=0;O<N.length;O++){let U=N[O],k=g(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+B,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,B),B+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(v,S,b,E){let P=v.value,w=S+"_"+b;if(E[w]===void 0)return typeof P=="number"||typeof P=="boolean"?E[w]=P:E[w]=P.clone(),!0;{let z=E[w];if(typeof P=="number"||typeof P=="boolean"){if(z!==P)return E[w]=P,!0}else if(z.equals(P)===!1)return z.copy(P),!0}return!1}function p(v){let S=v.uniforms,b=0,E=16;for(let w=0,z=S.length;w<z;w++){let M=Array.isArray(S[w])?S[w]:[S[w]];for(let W=0,T=M.length;W<T;W++){let I=M[W],N=Array.isArray(I.value)?I.value:[I.value];for(let B=0,O=N.length;B<O;B++){let U=N[B],k=g(U),j=b%E,K=j%k.boundary,J=j+K;b+=K,J!==0&&E-J<k.storage&&(b+=E-J),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=k.storage}}}let P=b%E;return P>0&&(b+=E-P),v.__size=b,v.__cache={},this}function g(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ce("WebGLRenderer: Unsupported uniform value type.",v),S}function y(v){let S=v.target;S.removeEventListener("dispose",y);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Sp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function Ap(){return Pn===null&&(Pn=new js(Sp,16,16,Ei,An),Pn.name="DFG_LUT",Pn.minFilter=wt,Pn.magFilter=wt,Pn.wrapS=mn,Pn.wrapT=mn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Oo=class{constructor(e={}){let{canvas:t=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:x=Ht}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=x,y=new Set([ja,Ka,$a]),f=new Set([Ht,xn,zs,gs,Ya,Za]),v=new Uint32Array(4),S=new Int32Array(4),b=null,E=null,P=[],w=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,W=!1;this._outputColorSpace=Ut;let T=0,I=0,N=null,B=-1,O=null,U=new ht,k=new ht,j=null,K=new Ge(0),J=0,se=t.width,le=t.height,Se=1,Xe=null,Ye=null,X=new ht(0,0,se,le),ee=new ht(0,0,se,le),ie=!1,Re=new ds,ve=!1,we=!1,dt=new Qe,We=new D,Ze=new ht,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ft(){return N===null?Se:1}let C=n;function pt(_,F){return t.getContext(_,F)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ot,!1),C===null){let F="webgl2";if(C=pt(F,_),C===null)throw pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw Ie("WebGLRenderer: "+_.message),_}let Ke,at,be,A,m,L,Z,$,Y,pe,oe,Ee,De,Q,re,me,ge,fe,Be,R,ce,ae,ye;function te(){Ke=new Dy(C),Ke.init(),ce=new zp(C,Ke),at=new Ay(C,Ke,e,ce),be=new pp(C,Ke),at.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),A=new Ny(C),m=new np,L=new mp(C,Ke,be,m,at,ce,A),Z=new Ry(M),$=new kd(C),ae=new My(C,$),Y=new Ly(C,$,A,ae),pe=new Oy(C,Y,$,ae,A),fe=new Uy(C,at,L),re=new Py(m),oe=new tp(M,Z,Ke,at,ae,re),Ee=new bp(M,m),De=new sp,Q=new hp(Ke),ge=new by(M,Z,be,pe,p,l),me=new yp(M,pe,at),ye=new Mp(C,A,at,be),Be=new Sy(C,Ke,A),R=new Fy(C,Ke,A),A.programs=oe.programs,M.capabilities=at,M.extensions=Ke,M.properties=m,M.renderLists=De,M.shadowMap=me,M.state=be,M.info=A}te(),g!==Ht&&(z=new ky(g,t.width,t.height,s,r));let q=new Pl(M,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let _=Ke.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ke.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(_){_!==void 0&&(Se=_,this.setSize(se,le,!1))},this.getSize=function(_){return _.set(se,le)},this.setSize=function(_,F,H=!0){if(q.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}se=_,le=F,t.width=Math.floor(_*Se),t.height=Math.floor(F*Se),H===!0&&(t.style.width=_+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(se*Se,le*Se).floor()},this.setDrawingBufferSize=function(_,F,H){se=_,le=F,Se=H,t.width=Math.floor(_*H),t.height=Math.floor(F*H),this.setViewport(0,0,_,F)},this.setEffects=function(_){if(g===Ht){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let F=0;F<_.length;F++)if(_[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(U)},this.getViewport=function(_){return _.copy(X)},this.setViewport=function(_,F,H,G){_.isVector4?X.set(_.x,_.y,_.z,_.w):X.set(_,F,H,G),be.viewport(U.copy(X).multiplyScalar(Se).round())},this.getScissor=function(_){return _.copy(ee)},this.setScissor=function(_,F,H,G){_.isVector4?ee.set(_.x,_.y,_.z,_.w):ee.set(_,F,H,G),be.scissor(k.copy(ee).multiplyScalar(Se).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(_){be.setScissorTest(ie=_)},this.setOpaqueSort=function(_){Xe=_},this.setTransparentSort=function(_){Ye=_},this.getClearColor=function(_){return _.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,H=!0){let G=0;if(_){let V=!1;if(N!==null){let ue=N.texture.format;V=y.has(ue)}if(V){let ue=N.texture.type,xe=f.has(ue),de=ge.getClearColor(),_e=ge.getClearAlpha(),Ae=de.r,Fe=de.g,ke=de.b;xe?(v[0]=Ae,v[1]=Fe,v[2]=ke,v[3]=_e,C.clearBufferuiv(C.COLOR,0,v)):(S[0]=Ae,S[1]=Fe,S[2]=ke,S[3]=_e,C.clearBufferiv(C.COLOR,0,S))}else G|=C.COLOR_BUFFER_BIT}F&&(G|=C.DEPTH_BUFFER_BIT),H&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),ge.dispose(),De.dispose(),Q.dispose(),m.dispose(),Z.dispose(),pe.dispose(),ae.dispose(),ye.dispose(),oe.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ql),q.removeEventListener("sessionend",eh),fi.stop()};function ze(_){_.preventDefault(),Xs("WebGLRenderer: Context Lost."),W=!0}function Le(){Xs("WebGLRenderer: Context Restored."),W=!1;let _=A.autoReset,F=me.enabled,H=me.autoUpdate,G=me.needsUpdate,V=me.type;te(),A.autoReset=_,me.enabled=F,me.autoUpdate=H,me.needsUpdate=G,me.type=V}function ot(_){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let F=_.target;F.removeEventListener("dispose",et),In(F)}function In(_){Rn(_),m.remove(_)}function Rn(_){let F=m.get(_).programs;F!==void 0&&(F.forEach(function(H){oe.releaseProgram(H)}),_.isShaderMaterial&&oe.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,H,G,V,ue){F===null&&(F=$e);let xe=V.isMesh&&V.matrixWorld.determinant()<0,de=O1(_,F,H,G,V);be.setMaterial(G,xe);let _e=H.index,Ae=1;if(G.wireframe===!0){if(_e=Y.getWireframeAttribute(H),_e===void 0)return;Ae=2}let Fe=H.drawRange,ke=H.attributes.position,Pe=Fe.start*Ae,nt=(Fe.start+Fe.count)*Ae;ue!==null&&(Pe=Math.max(Pe,ue.start*Ae),nt=Math.min(nt,(ue.start+ue.count)*Ae)),_e!==null?(Pe=Math.max(Pe,0),nt=Math.min(nt,_e.count)):ke!=null&&(Pe=Math.max(Pe,0),nt=Math.min(nt,ke.count));let xt=nt-Pe;if(xt<0||xt===1/0)return;ae.setup(V,G,de,H,_e);let ut,it=Be;if(_e!==null&&(ut=$.get(_e),it=R,it.setIndex(ut)),V.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*ft()),it.setMode(C.LINES)):it.setMode(C.TRIANGLES);else if(V.isLine){let It=G.linewidth;It===void 0&&(It=1),be.setLineWidth(It*ft()),V.isLineSegments?it.setMode(C.LINES):V.isLineLoop?it.setMode(C.LINE_LOOP):it.setMode(C.LINE_STRIP)}else V.isPoints?it.setMode(C.POINTS):V.isSprite&&it.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)qs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let It=V._multiDrawStarts,Me=V._multiDrawCounts,qt=V._multiDrawCount,Je=_e?$.get(_e).bytesPerElement:1,an=m.get(G).currentProgram.getUniforms();for(let yn=0;yn<qt;yn++)an.setValue(C,"_gl_DrawID",yn),it.render(It[yn]/Je,Me[yn])}else if(V.isInstancedMesh)it.renderInstances(Pe,xt,V.count);else if(H.isInstancedBufferGeometry){let It=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,It);it.renderInstances(Pe,xt,Me)}else it.render(Pe,xt)};function jl(_,F,H){_.transparent===!0&&_.side===Mn&&_.forceSinglePass===!1?(_.side=Ct,_.needsUpdate=!0,Lr(_,F,H),_.side=Vn,_.needsUpdate=!0,Lr(_,F,H),_.side=Mn):Lr(_,F,H)}this.compile=function(_,F,H=null){H===null&&(H=_),E=Q.get(H),E.init(F),w.push(E),H.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),_!==H&&_.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights();let G=new Set;return _.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let xe=0;xe<ue.length;xe++){let de=ue[xe];jl(de,H,V),G.add(de)}else jl(ue,H,V),G.add(ue)}),E=w.pop(),G},this.compileAsync=function(_,F,H=null){let G=this.compile(_,F,H);return new Promise(V=>{function ue(){if(G.forEach(function(xe){m.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){V(_);return}setTimeout(ue,10)}Ke.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let rc=null;function U1(_){rc&&rc(_)}function Ql(){fi.stop()}function eh(){fi.start()}let fi=new Xu;fi.setAnimationLoop(U1),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(_){rc=_,q.setAnimationLoop(_),_===null?fi.stop():fi.start()},q.addEventListener("sessionstart",Ql),q.addEventListener("sessionend",eh),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;let H=q.enabled===!0&&q.isPresenting===!0,G=z!==null&&(N===null||H)&&z.begin(M,N);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,F,N),E=Q.get(_,w.length),E.init(F),w.push(E),dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Re.setFromProjectionMatrix(dt,un,F.reversedDepth),we=this.localClippingEnabled,ve=re.init(this.clippingPlanes,we),b=De.get(_,P.length),b.init(),P.push(b),q.enabled===!0&&q.isPresenting===!0){let xe=M.xr.getDepthSensingMesh();xe!==null&&ac(xe,F,-1/0,M.sortObjects)}ac(_,F,0,M.sortObjects),b.finish(),M.sortObjects===!0&&b.sort(Xe,Ye),Ue=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ue&&ge.addToRenderList(b,_),this.info.render.frame++,ve===!0&&re.beginShadows();let V=E.state.shadowsArray;if(me.render(V,_,F),ve===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&z.hasRenderPass())===!1){let xe=b.opaque,de=b.transmissive;if(E.setupLights(),F.isArrayCamera){let _e=F.cameras;if(de.length>0)for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++){let ke=_e[Ae];nh(xe,de,_,ke)}Ue&&ge.render(_);for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++){let ke=_e[Ae];th(b,_,ke,ke.viewport)}}else de.length>0&&nh(xe,de,_,F),Ue&&ge.render(_),th(b,_,F)}N!==null&&I===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),G&&z.end(M),_.isScene===!0&&_.onAfterRender(M,_,F),ae.resetDefaultState(),B=-1,O=null,w.pop(),w.length>0?(E=w[w.length-1],ve===!0&&re.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,P.pop(),P.length>0?b=P[P.length-1]:b=null};function ac(_,F,H,G){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Re.intersectsSprite(_)){G&&Ze.setFromMatrixPosition(_.matrixWorld).applyMatrix4(dt);let xe=pe.update(_),de=_.material;de.visible&&b.push(_,xe,de,H,Ze.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Re.intersectsObject(_))){let xe=pe.update(_),de=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ze.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ze.copy(xe.boundingSphere.center)),Ze.applyMatrix4(_.matrixWorld).applyMatrix4(dt)),Array.isArray(de)){let _e=xe.groups;for(let Ae=0,Fe=_e.length;Ae<Fe;Ae++){let ke=_e[Ae],Pe=de[ke.materialIndex];Pe&&Pe.visible&&b.push(_,xe,Pe,H,Ze.z,ke)}}else de.visible&&b.push(_,xe,de,H,Ze.z,null)}}let ue=_.children;for(let xe=0,de=ue.length;xe<de;xe++)ac(ue[xe],F,H,G)}function th(_,F,H,G){let{opaque:V,transmissive:ue,transparent:xe}=_;E.setupLightsView(H),ve===!0&&re.setGlobalState(M.clippingPlanes,H),G&&be.viewport(U.copy(G)),V.length>0&&Dr(V,F,H),ue.length>0&&Dr(ue,F,H),xe.length>0&&Dr(xe,F,H),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function nh(_,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Pe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Jt(1,1,{generateMipmaps:!0,type:Pe?An:Ht,minFilter:oi,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ue=E.state.transmissionRenderTarget[G.id],xe=G.viewport||U;ue.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);let de=M.getRenderTarget(),_e=M.getActiveCubeFace(),Ae=M.getActiveMipmapLevel();M.setRenderTarget(ue),M.getClearColor(K),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&ge.render(H);let Fe=M.toneMapping;M.toneMapping=fn;let ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ve===!0&&re.setGlobalState(M.clippingPlanes,G),Dr(_,H,G),L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let nt=0,xt=F.length;nt<xt;nt++){let ut=F[nt],{object:it,geometry:It,material:Me,group:qt}=ut;if(Me.side===Mn&&it.layers.test(G.layers)){let Je=Me.side;Me.side=Ct,Me.needsUpdate=!0,ih(it,H,G,It,Me,qt),Me.side=Je,Me.needsUpdate=!0,Pe=!0}}Pe===!0&&(L.updateMultisampleRenderTarget(ue),L.updateRenderTargetMipmap(ue))}M.setRenderTarget(de,_e,Ae),M.setClearColor(K,J),ke!==void 0&&(G.viewport=ke),M.toneMapping=Fe}function Dr(_,F,H){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ue=_.length;V<ue;V++){let xe=_[V],{object:de,geometry:_e,group:Ae}=xe,Fe=xe.material;Fe.allowOverride===!0&&G!==null&&(Fe=G),de.layers.test(H.layers)&&ih(de,F,H,_e,Fe,Ae)}}function ih(_,F,H,G,V,ue){_.onBeforeRender(M,F,H,G,V,ue),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),V.onBeforeRender(M,F,H,G,_,ue),V.transparent===!0&&V.side===Mn&&V.forceSinglePass===!1?(V.side=Ct,V.needsUpdate=!0,M.renderBufferDirect(H,F,G,V,_,ue),V.side=Vn,V.needsUpdate=!0,M.renderBufferDirect(H,F,G,V,_,ue),V.side=Mn):M.renderBufferDirect(H,F,G,V,_,ue),_.onAfterRender(M,F,H,G,V,ue)}function Lr(_,F,H){F.isScene!==!0&&(F=$e);let G=m.get(_),V=E.state.lights,ue=E.state.shadowsArray,xe=V.state.version,de=oe.getParameters(_,V.state,ue,F,H),_e=oe.getProgramCacheKey(de),Ae=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=Z.get(_.envMap||G.environment,Fe),G.envMapRotation=G.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",et),Ae=new Map,G.programs=Ae);let ke=Ae.get(_e);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===xe)return rh(_,de),ke}else de.uniforms=oe.getUniforms(_),_.onBeforeCompile(de,M),ke=oe.acquireProgram(de,_e),Ae.set(_e,ke),G.uniforms=de.uniforms;let Pe=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pe.clippingPlanes=re.uniform),rh(_,de),G.needsLights=k1(_),G.lightsStateVersion=xe,G.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function sh(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=vs.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function rh(_,F){let H=m.get(_);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function O1(_,F,H,G,V){F.isScene!==!0&&(F=$e),L.resetTextureUnits();let ue=F.fog,xe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,de=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bi,_e=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ae=Z.get(G.envMap||xe,_e),Fe=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!H.morphAttributes.position,nt=!!H.morphAttributes.normal,xt=!!H.morphAttributes.color,ut=fn;G.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ut=M.toneMapping);let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,It=it!==void 0?it.length:0,Me=m.get(G),qt=E.state.lights;if(ve===!0&&(we===!0||_!==O)){let Mt=_===O&&G.id===B;re.setState(G,_,Mt)}let Je=!1;G.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==qt.state.version||Me.outputColorSpace!==de||V.isBatchedMesh&&Me.batching===!1||!V.isBatchedMesh&&Me.batching===!0||V.isBatchedMesh&&Me.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Me.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Me.instancing===!1||!V.isInstancedMesh&&Me.instancing===!0||V.isSkinnedMesh&&Me.skinning===!1||!V.isSkinnedMesh&&Me.skinning===!0||V.isInstancedMesh&&Me.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Me.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Me.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Me.instancingMorph===!1&&V.morphTexture!==null||Me.envMap!==Ae||G.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==re.numPlanes||Me.numIntersection!==re.numIntersection)||Me.vertexAlphas!==Fe||Me.vertexTangents!==ke||Me.morphTargets!==Pe||Me.morphNormals!==nt||Me.morphColors!==xt||Me.toneMapping!==ut||Me.morphTargetsCount!==It)&&(Je=!0):(Je=!0,Me.__version=G.version);let an=Me.currentProgram;Je===!0&&(an=Lr(G,F,V));let yn=!1,xi=!1,Ui=!1,rt=an.getUniforms(),Et=Me.uniforms;if(be.useProgram(an.program)&&(yn=!0,xi=!0,Ui=!0),G.id!==B&&(B=G.id,xi=!0),yn||O!==_){be.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),rt.setValue(C,"projectionMatrix",_.projectionMatrix),rt.setValue(C,"viewMatrix",_.matrixWorldInverse);let Xn=rt.map.cameraPosition;Xn!==void 0&&Xn.setValue(C,We.setFromMatrixPosition(_.matrixWorld)),at.logarithmicDepthBuffer&&rt.setValue(C,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(C,"isOrthographic",_.isOrthographicCamera===!0),O!==_&&(O=_,xi=!0,Ui=!0)}if(Me.needsLights&&(qt.state.directionalShadowMap.length>0&&rt.setValue(C,"directionalShadowMap",qt.state.directionalShadowMap,L),qt.state.spotShadowMap.length>0&&rt.setValue(C,"spotShadowMap",qt.state.spotShadowMap,L),qt.state.pointShadowMap.length>0&&rt.setValue(C,"pointShadowMap",qt.state.pointShadowMap,L)),V.isSkinnedMesh){rt.setOptional(C,V,"bindMatrix"),rt.setOptional(C,V,"bindMatrixInverse");let Mt=V.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),rt.setValue(C,"boneTexture",Mt.boneTexture,L))}V.isBatchedMesh&&(rt.setOptional(C,V,"batchingTexture"),rt.setValue(C,"batchingTexture",V._matricesTexture,L),rt.setOptional(C,V,"batchingIdTexture"),rt.setValue(C,"batchingIdTexture",V._indirectTexture,L),rt.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&rt.setValue(C,"batchingColorTexture",V._colorsTexture,L));let Wn=H.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&fe.update(V,H,an),(xi||Me.receiveShadow!==V.receiveShadow)&&(Me.receiveShadow=V.receiveShadow,rt.setValue(C,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Et.envMapIntensity.value=F.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=Ap()),xi&&(rt.setValue(C,"toneMappingExposure",M.toneMappingExposure),Me.needsLights&&B1(Et,Ui),ue&&G.fog===!0&&Ee.refreshFogUniforms(Et,ue),Ee.refreshMaterialUniforms(Et,G,Se,le,E.state.transmissionRenderTarget[_.id]),vs.upload(C,sh(Me),Et,L)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vs.upload(C,sh(Me),Et,L),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(C,"center",V.center),rt.setValue(C,"modelViewMatrix",V.modelViewMatrix),rt.setValue(C,"normalMatrix",V.normalMatrix),rt.setValue(C,"modelMatrix",V.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Mt=G.uniformsGroups;for(let Xn=0,Oi=Mt.length;Xn<Oi;Xn++){let ah=Mt[Xn];ye.update(ah,an),ye.bind(ah,an)}}return an}function B1(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function k1(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,F,H){let G=m.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),m.get(_.texture).__webglTexture=F,m.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){let H=m.get(_);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let V1=C.createFramebuffer();this.setRenderTarget=function(_,F=0,H=0){N=_,T=F,I=H;let G=null,V=!1,ue=!1;if(_){let de=m.get(_);if(de.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(C.FRAMEBUFFER,de.__webglFramebuffer),U.copy(_.viewport),k.copy(_.scissor),j=_.scissorTest,be.viewport(U),be.scissor(k),be.setScissorTest(j),B=-1;return}else if(de.__webglFramebuffer===void 0)L.setupRenderTarget(_);else if(de.__hasExternalTextures)L.rebindTextures(_,m.get(_.texture).__webglTexture,m.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Fe=_.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&m.has(Fe)&&(_.width!==Fe.image.width||_.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(_)}}let _e=_.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ue=!0);let Ae=m.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[F])?G=Ae[F][H]:G=Ae[F],V=!0):_.samples>0&&L.useMultisampledRTT(_)===!1?G=m.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?G=Ae[H]:G=Ae,U.copy(_.viewport),k.copy(_.scissor),j=_.scissorTest}else U.copy(X).multiplyScalar(Se).floor(),k.copy(ee).multiplyScalar(Se).floor(),j=ie;if(H!==0&&(G=V1),be.bindFramebuffer(C.FRAMEBUFFER,G)&&be.drawBuffers(_,G),be.viewport(U),be.scissor(k),be.setScissorTest(j),V){let de=m.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,de.__webglTexture,H)}else if(ue){let de=F;for(let _e=0;_e<_.textures.length;_e++){let Ae=m.get(_.textures[_e]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,H,de)}}else if(_!==null&&H!==0){let de=m.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,de.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(_,F,H,G,V,ue,xe,de=0){if(!(_&&_.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=m.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(_e=_e[xe]),_e){be.bindFramebuffer(C.FRAMEBUFFER,_e);try{let Ae=_.textures[de],Fe=Ae.format,ke=Ae.type;if(_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),!at.textureFormatReadable(Fe)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(ke)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-G&&H>=0&&H<=_.height-V&&C.readPixels(F,H,G,V,ce.convert(Fe),ce.convert(ke),ue)}finally{let Ae=N!==null?m.get(N).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,F,H,G,V,ue,xe,de=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=m.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&xe!==void 0&&(_e=_e[xe]),_e)if(F>=0&&F<=_.width-G&&H>=0&&H<=_.height-V){be.bindFramebuffer(C.FRAMEBUFFER,_e);let Ae=_.textures[de],Fe=Ae.format,ke=Ae.type;if(_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),!at.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),C.readPixels(F,H,G,V,ce.convert(Fe),ce.convert(ke),0);let nt=N!==null?m.get(N).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,nt);let xt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await mu(C,xt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(Pe),C.deleteSync(xt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,H=0){let G=Math.pow(2,-H),V=Math.floor(_.image.width*G),ue=Math.floor(_.image.height*G),xe=F!==null?F.x:0,de=F!==null?F.y:0;L.setTexture2D(_,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,xe,de,V,ue),be.unbindTexture()};let G1=C.createFramebuffer(),H1=C.createFramebuffer();this.copyTextureToTexture=function(_,F,H=null,G=null,V=0,ue=0){let xe,de,_e,Ae,Fe,ke,Pe,nt,xt,ut=_.isCompressedTexture?_.mipmaps[ue]:_.image;if(H!==null)xe=H.max.x-H.min.x,de=H.max.y-H.min.y,_e=H.isBox3?H.max.z-H.min.z:1,Ae=H.min.x,Fe=H.min.y,ke=H.isBox3?H.min.z:0;else{let Et=Math.pow(2,-V);xe=Math.floor(ut.width*Et),de=Math.floor(ut.height*Et),_.isDataArrayTexture?_e=ut.depth:_.isData3DTexture?_e=Math.floor(ut.depth*Et):_e=1,Ae=0,Fe=0,ke=0}G!==null?(Pe=G.x,nt=G.y,xt=G.z):(Pe=0,nt=0,xt=0);let it=ce.convert(F.format),It=ce.convert(F.type),Me;F.isData3DTexture?(L.setTexture3D(F,0),Me=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),Me=C.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),Me=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);let qt=C.getParameter(C.UNPACK_ROW_LENGTH),Je=C.getParameter(C.UNPACK_IMAGE_HEIGHT),an=C.getParameter(C.UNPACK_SKIP_PIXELS),yn=C.getParameter(C.UNPACK_SKIP_ROWS),xi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ut.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ut.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ae),C.pixelStorei(C.UNPACK_SKIP_ROWS,Fe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ke);let Ui=_.isDataArrayTexture||_.isData3DTexture,rt=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){let Et=m.get(_),Wn=m.get(F),Mt=m.get(Et.__renderTarget),Xn=m.get(Wn.__renderTarget);be.bindFramebuffer(C.READ_FRAMEBUFFER,Mt.__webglFramebuffer),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Oi=0;Oi<_e;Oi++)Ui&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,m.get(_).__webglTexture,V,ke+Oi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,m.get(F).__webglTexture,ue,xt+Oi)),C.blitFramebuffer(Ae,Fe,xe,de,Pe,nt,xe,de,C.DEPTH_BUFFER_BIT,C.NEAREST);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||_.isRenderTargetTexture||m.has(_)){let Et=m.get(_),Wn=m.get(F);be.bindFramebuffer(C.READ_FRAMEBUFFER,G1),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,H1);for(let Mt=0;Mt<_e;Mt++)Ui?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Et.__webglTexture,V,ke+Mt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Et.__webglTexture,V),rt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wn.__webglTexture,ue,xt+Mt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wn.__webglTexture,ue),V!==0?C.blitFramebuffer(Ae,Fe,xe,de,Pe,nt,xe,de,C.COLOR_BUFFER_BIT,C.NEAREST):rt?C.copyTexSubImage3D(Me,ue,Pe,nt,xt+Mt,Ae,Fe,xe,de):C.copyTexSubImage2D(Me,ue,Pe,nt,Ae,Fe,xe,de);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else rt?_.isDataTexture||_.isData3DTexture?C.texSubImage3D(Me,ue,Pe,nt,xt,xe,de,_e,it,It,ut.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Me,ue,Pe,nt,xt,xe,de,_e,it,ut.data):C.texSubImage3D(Me,ue,Pe,nt,xt,xe,de,_e,it,It,ut):_.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,Pe,nt,xe,de,it,It,ut.data):_.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,Pe,nt,ut.width,ut.height,it,ut.data):C.texSubImage2D(C.TEXTURE_2D,ue,Pe,nt,xe,de,it,It,ut);C.pixelStorei(C.UNPACK_ROW_LENGTH,qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Je),C.pixelStorei(C.UNPACK_SKIP_PIXELS,an),C.pixelStorei(C.UNPACK_SKIP_ROWS,yn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,xi),ue===0&&F.generateMipmaps&&C.generateMipmap(Me),be.unbindTexture()},this.initRenderTarget=function(_){m.get(_).__webglFramebuffer===void 0&&L.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?L.setTextureCube(_,0):_.isData3DTexture?L.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?L.setTexture2DArray(_,0):L.setTexture2D(_,0),be.unbindTexture()},this.resetState=function(){T=0,I=0,N=null,be.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var $u={type:"change"},El={type:"start"},ju={type:"end"},Vo=new vn,Ku=new Qt,Tp=Math.cos(70*wi.DEG2RAD),bt=new D,Wt=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tl=1e-6,Go=class extends hr{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bn.ROTATE,MIDDLE:bn.DOLLY,RIGHT:bn.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Bt,this._lastTargetPosition=new D,this._quat=new Bt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ps,this._sphericalDelta=new ps,this._scale=1,this._panOffset=new D,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new D,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wp.bind(this),this._onPointerDown=Ep.bind(this),this._onPointerUp=Cp.bind(this),this._onContextMenu=Up.bind(this),this._onMouseWheel=Dp.bind(this),this._onKeyDown=Lp.bind(this),this._onTouchStart=Fp.bind(this),this._onTouchMove=Np.bind(this),this._onMouseDown=Ip.bind(this),this._onMouseMove=Rp.bind(this),this._interceptControlDown=Op.bind(this),this._interceptControlUp=Bp.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($u),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wt:n>Math.PI&&(n-=Wt),s<-Math.PI?s+=Wt:s>Math.PI&&(s-=Wt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=bt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vo.origin.copy(this.object.position),Vo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vo.direction))<Tp?this.object.lookAt(this.target):(Ku.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vo.intersectPlane(Ku,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tl||this._lastTargetPosition.distanceToSquared(this.target)>Tl?(this.dispatchEvent($u),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wt/60*this.autoRotateSpeed*e:Wt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bt.copy(s).sub(this.target);let r=bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ep(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wp(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ju),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ip(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case bn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case bn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(El)}function Rp(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dp(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(El),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ju))}function Lp(i){this.enabled!==!1&&this._handleKeyDown(i)}function Fp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(El)}function Np(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function Up(i){this.enabled!==!1&&i.preventDefault()}function Op(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Bp(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ho={groups:[[1,"P 1","P 1","P1","P 1",!0,["x,y,z"]],[2,"P -1","P -1","P-1","-P 1",!0,["x,y,z","-x,-y,-z"]],[3,"P 1 2 1","P 1 2 1","P2","P 2y",!0,["x,y,z","-x,y,-z"]],[3,"P 1 1 2","P 1 1 2","P112","P 2",!1,["x,y,z","-x,-y,z"]],[3,"P 2 1 1","P 2 1 1","P211","P 2x",!1,["x,y,z","x,-y,-z"]],[4,"P 1 21 1","P 1 21 1","P21","P 2yb",!0,["x,y,z","-x,y+1/2,-z"]],[4,"P 1 1 21","P 1 1 21","P1121","P 2c",!1,["x,y,z","-x,-y,z+1/2"]],[4,"P 21 1 1","P 21 1 1","P2111","P 2xa",!1,["x,y,z","x+1/2,-y,-z"]],[5,"C 1 2 1","C 1 2 1","C2","C 2y",!0,["x,y,z","-x,y,-z","x+1/2,y+1/2,z","-x+1/2,y+1/2,-z"]],[5,"A 1 2 1","A 1 2 1","A2","A 2y",!1,["x,y,z","-x,y,-z","x,y+1/2,z+1/2","-x,y+1/2,-z+1/2"]],[5,"I 1 2 1","I 1 2 1","I2","I 2y",!1,["x,y,z","-x,y,-z","x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[5,"A 1 1 2","A 1 1 2","A112","A 2",!1,["x,y,z","-x,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2"]],[5,"B 1 1 2","B 1 1 2","B112","B 2",!1,["x,y,z","-x,-y,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2"]],[5,"I 1 1 2","I 1 1 2","I112","I 2",!1,["x,y,z","-x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2"]],[5,"B 2 1 1","B 2 1 1","B211","B 2x",!1,["x,y,z","x,-y,-z","x+1/2,y,z+1/2","x+1/2,-y,-z+1/2"]],[5,"C 2 1 1","C 2 1 1","C211","C 2x",!1,["x,y,z","x,-y,-z","x+1/2,y+1/2,z","x+1/2,-y+1/2,-z"]],[5,"I 2 1 1","I 2 1 1","I211","I 2x",!1,["x,y,z","x,-y,-z","x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2"]],[6,"P 1 m 1","P 1 m 1","Pm","P -2y",!0,["x,y,z","x,-y,z"]],[6,"P 1 1 m","P 1 1 m","P11m","P -2",!1,["x,y,z","x,y,-z"]],[6,"P m 1 1","P m 1 1","Pm11","P -2x",!1,["x,y,z","-x,y,z"]],[7,"P 1 c 1","P 1 c 1","Pc","P -2yc",!0,["x,y,z","x,-y,z+1/2"]],[7,"P 1 n 1","P 1 n 1","Pn","P -2yac",!1,["x,y,z","x+1/2,-y,z+1/2"]],[7,"P 1 a 1","P 1 a 1","Pa","P -2ya",!1,["x,y,z","x+1/2,-y,z"]],[7,"P 1 1 a","P 1 1 a","P11a","P -2a",!1,["x,y,z","x+1/2,y,-z"]],[7,"P 1 1 n","P 1 1 n","P11n","P -2ab",!1,["x,y,z","x+1/2,y+1/2,-z"]],[7,"P 1 1 b","P 1 1 b","P11b","P -2b",!1,["x,y,z","x,y+1/2,-z"]],[7,"P b 1 1","P b 1 1","Pb11","P -2xb",!1,["x,y,z","-x,y+1/2,z"]],[7,"P n 1 1","P n 1 1","Pn11","P -2xbc",!1,["x,y,z","-x,y+1/2,z+1/2"]],[7,"P c 1 1","P c 1 1","Pc11","P -2xc",!1,["x,y,z","-x,y,z+1/2"]],[8,"C 1 m 1","C 1 m 1","Cm","C -2y",!0,["x,y,z","x,-y,z","x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[8,"A 1 m 1","A 1 m 1","Am","A -2y",!1,["x,y,z","x,-y,z","x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[8,"I 1 m 1","I 1 m 1","Im","I -2y",!1,["x,y,z","x,-y,z","x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[8,"A 1 1 m","A 1 1 m","A11m","A -2",!1,["x,y,z","x,y,-z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2"]],[8,"B 1 1 m","B 1 1 m","B11m","B -2",!1,["x,y,z","x,y,-z","x+1/2,y,z+1/2","x+1/2,y,-z+1/2"]],[8,"I 1 1 m","I 1 1 m","I11m","I -2",!1,["x,y,z","x,y,-z","x+1/2,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2"]],[8,"B m 1 1","B m 1 1","Bm11","B -2x",!1,["x,y,z","-x,y,z","x+1/2,y,z+1/2","-x+1/2,y,z+1/2"]],[8,"C m 1 1","C m 1 1","Cm11","C -2x",!1,["x,y,z","-x,y,z","x+1/2,y+1/2,z","-x+1/2,y+1/2,z"]],[8,"I m 1 1","I m 1 1","Im11","I -2x",!1,["x,y,z","-x,y,z","x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,z+1/2"]],[9,"C 1 c 1","C 1 c 1","Cc","C -2yc",!0,["x,y,z","x,-y,z+1/2","x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[9,"A 1 n 1","A 1 n 1","An","A -2yab",!1,["x,y,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","x+1/2,-y,z+1/2"]],[9,"I 1 a 1","I 1 a 1","Ia","I -2ya",!1,["x,y,z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[9,"A 1 a 1","A 1 a 1","Aa","A -2ya",!1,["x,y,z","x+1/2,-y,z","x,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[9,"C 1 n 1","C 1 n 1","Cn","C -2yac",!1,["x,y,z","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","x,-y+1/2,z+1/2"]],[9,"I 1 c 1","I 1 c 1","Ic","I -2yc",!1,["x,y,z","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[9,"A 1 1 a","A 1 1 a","A11a","A -2a",!1,["x,y,z","x+1/2,y,-z","x,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2"]],[9,"B 1 1 n","B 1 1 n","B11n","B -2ab",!1,["x,y,z","x+1/2,y+1/2,-z","x+1/2,y,z+1/2","x,y+1/2,-z+1/2"]],[9,"I 1 1 b","I 1 1 b","I11b","I -2b",!1,["x,y,z","x,y+1/2,-z","x+1/2,y+1/2,z+1/2","x+1/2,y,-z+1/2"]],[9,"B 1 1 b","B 1 1 b","B11b","B -2b",!1,["x,y,z","x,y+1/2,-z","x+1/2,y,z+1/2","x+1/2,y+1/2,-z+1/2"]],[9,"A 1 1 n","A 1 1 n","A11n","A -2ab",!1,["x,y,z","x+1/2,y+1/2,-z","x,y+1/2,z+1/2","x+1/2,y,-z+1/2"]],[9,"I 1 1 a","I 1 1 a","I11a","I -2a",!1,["x,y,z","x+1/2,y,-z","x+1/2,y+1/2,z+1/2","x,y+1/2,-z+1/2"]],[9,"B b 1 1","B b 1 1","Bb11","B -2xb",!1,["x,y,z","-x,y+1/2,z","x+1/2,y,z+1/2","-x+1/2,y+1/2,z+1/2"]],[9,"C n 1 1","C n 1 1","Cn11","C -2xac",!1,["x,y,z","-x+1/2,y,z+1/2","x+1/2,y+1/2,z","-x,y+1/2,z+1/2"]],[9,"I c 1 1","I c 1 1","Ic11","I -2xc",!1,["x,y,z","-x,y,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,z"]],[9,"C c 1 1","C c 1 1","Cc11","C -2xc",!1,["x,y,z","-x,y,z+1/2","x+1/2,y+1/2,z","-x+1/2,y+1/2,z+1/2"]],[9,"B n 1 1","B n 1 1","Bn11","B -2xab",!1,["x,y,z","-x+1/2,y+1/2,z","x+1/2,y,z+1/2","-x,y+1/2,z+1/2"]],[9,"I b 1 1","I b 1 1","Ib11","I -2xb",!1,["x,y,z","-x,y+1/2,z","x+1/2,y+1/2,z+1/2","-x+1/2,y,z+1/2"]],[10,"P 1 2/m 1","P 1 2/m 1","P2/m","-P 2y",!0,["x,y,z","-x,y,-z","-x,-y,-z","x,-y,z"]],[10,"P 1 1 2/m","P 1 1 2/m","P112/m","-P 2",!1,["x,y,z","-x,-y,z","-x,-y,-z","x,y,-z"]],[10,"P 2/m 1 1","P 2/m 1 1","P2/m11","-P 2x",!1,["x,y,z","x,-y,-z","-x,-y,-z","-x,y,z"]],[11,"P 1 21/m 1","P 1 21/m 1","P21/m","-P 2yb",!0,["x,y,z","-x,y+1/2,-z","-x,-y,-z","x,-y+1/2,z"]],[11,"P 1 1 21/m","P 1 1 21/m","P1121/m","-P 2c",!1,["x,y,z","-x,-y,z+1/2","-x,-y,-z","x,y,-z+1/2"]],[11,"P 21/m 1 1","P 21/m 1 1","P21/m11","-P 2xa",!1,["x,y,z","x+1/2,-y,-z","-x,-y,-z","-x+1/2,y,z"]],[12,"C 1 2/m 1","C 1 2/m 1","C2/m","-C 2y",!0,["x,y,z","-x,y,-z","-x,-y,-z","x,-y,z","x+1/2,y+1/2,z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z"]],[12,"A 1 2/m 1","A 1 2/m 1","A2/m","-A 2y",!1,["x,y,z","-x,y,-z","-x,-y,-z","x,-y,z","x,y+1/2,z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,-y+1/2,z+1/2"]],[12,"I 1 2/m 1","I 1 2/m 1","I2/m","-I 2y",!1,["x,y,z","-x,y,-z","-x,-y,-z","x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[12,"A 1 1 2/m","A 1 1 2/m","A112/m","-A 2",!1,["x,y,z","-x,-y,z","-x,-y,-z","x,y,-z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2"]],[12,"B 1 1 2/m","B 1 1 2/m","B112/m","-B 2",!1,["x,y,z","-x,-y,z","-x,-y,-z","x,y,-z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2"]],[12,"I 1 1 2/m","I 1 1 2/m","I112/m","-I 2",!1,["x,y,z","-x,-y,z","-x,-y,-z","x,y,-z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2"]],[12,"B 2/m 1 1","B 2/m 1 1","B2/m11","-B 2x",!1,["x,y,z","x,-y,-z","-x,-y,-z","-x,y,z","x+1/2,y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,-y,-z+1/2","-x+1/2,y,z+1/2"]],[12,"C 2/m 1 1","C 2/m 1 1","C2/m11","-C 2x",!1,["x,y,z","x,-y,-z","-x,-y,-z","-x,y,z","x+1/2,y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,-y+1/2,-z","-x+1/2,y+1/2,z"]],[12,"I 2/m 1 1","I 2/m 1 1","I2/m11","-I 2x",!1,["x,y,z","x,-y,-z","-x,-y,-z","-x,y,z","x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2"]],[13,"P 1 2/c 1","P 1 2/c 1","P2/c","-P 2yc",!0,["x,y,z","-x,y,-z+1/2","-x,-y,-z","x,-y,z+1/2"]],[13,"P 1 2/n 1","P 1 2/n 1","P2/n","-P 2yac",!1,["x,y,z","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,-y,z+1/2"]],[13,"P 1 2/a 1","P 1 2/a 1","P2/a","-P 2ya",!1,["x,y,z","-x+1/2,y,-z","-x,-y,-z","x+1/2,-y,z"]],[13,"P 1 1 2/a","P 1 1 2/a","P112/a","-P 2a",!1,["x,y,z","-x+1/2,-y,z","-x,-y,-z","x+1/2,y,-z"]],[13,"P 1 1 2/n","P 1 1 2/n","P112/n","-P 2ab",!1,["x,y,z","-x+1/2,-y+1/2,z","-x,-y,-z","x+1/2,y+1/2,-z"]],[13,"P 1 1 2/b","P 1 1 2/b","P112/b","-P 2b",!1,["x,y,z","-x,-y+1/2,z","-x,-y,-z","x,y+1/2,-z"]],[13,"P 2/b 1 1","P 2/b 1 1","P2/b11","-P 2xb",!1,["x,y,z","x,-y+1/2,-z","-x,-y,-z","-x,y+1/2,z"]],[13,"P 2/n 1 1","P 2/n 1 1","P2/n11","-P 2xbc",!1,["x,y,z","x,-y+1/2,-z+1/2","-x,-y,-z","-x,y+1/2,z+1/2"]],[13,"P 2/c 1 1","P 2/c 1 1","P2/c11","-P 2xc",!1,["x,y,z","x,-y,-z+1/2","-x,-y,-z","-x,y,z+1/2"]],[14,"P 1 21/c 1","P 1 21/c 1","P21/c","-P 2ybc",!0,["x,y,z","-x,y+1/2,-z+1/2","-x,-y,-z","x,-y+1/2,z+1/2"]],[14,"P 1 21/n 1","P 1 21/n 1","P21/n","-P 2yn",!1,["x,y,z","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x+1/2,-y+1/2,z+1/2"]],[14,"P 1 21/a 1","P 1 21/a 1","P21/a","-P 2yab",!1,["x,y,z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,-y+1/2,z"]],[14,"P 1 1 21/a","P 1 1 21/a","P1121/a","-P 2ac",!1,["x,y,z","-x+1/2,-y,z+1/2","-x,-y,-z","x+1/2,y,-z+1/2"]],[14,"P 1 1 21/n","P 1 1 21/n","P1121/n","-P 2n",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","-x,-y,-z","x+1/2,y+1/2,-z+1/2"]],[14,"P 1 1 21/b","P 1 1 21/b","P1121/b","-P 2bc",!1,["x,y,z","-x,-y+1/2,z+1/2","-x,-y,-z","x,y+1/2,-z+1/2"]],[14,"P 21/b 1 1","P 21/b 1 1","P21/b11","-P 2xab",!1,["x,y,z","x+1/2,-y+1/2,-z","-x,-y,-z","-x+1/2,y+1/2,z"]],[14,"P 21/n 1 1","P 21/n 1 1","P21/n11","-P 2xn",!1,["x,y,z","x+1/2,-y+1/2,-z+1/2","-x,-y,-z","-x+1/2,y+1/2,z+1/2"]],[14,"P 21/c 1 1","P 21/c 1 1","P21/c11","-P 2xac",!1,["x,y,z","x+1/2,-y,-z+1/2","-x,-y,-z","-x+1/2,y,z+1/2"]],[15,"C 1 2/c 1","C 1 2/c 1","C2/c","-C 2yc",!0,["x,y,z","-x,y,-z+1/2","-x,-y,-z","x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z+1/2"]],[15,"A 1 2/n 1","A 1 2/n 1","A2/n","-A 2yab",!1,["x,y,z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,-y,z+1/2"]],[15,"I 1 2/a 1","I 1 2/a 1","I2/a","-I 2ya",!1,["x,y,z","-x+1/2,y,-z","-x,-y,-z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x,-y+1/2,z+1/2"]],[15,"A 1 2/a 1","A 1 2/a 1","A2/a","-A 2ya",!1,["x,y,z","-x+1/2,y,-z","-x,-y,-z","x+1/2,-y,z","x,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[15,"C 1 2/n 1","C 1 2/n 1","C2/n","-C 2yac",!1,["x,y,z","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x,-y+1/2,z+1/2"]],[15,"I 1 2/c 1","I 1 2/c 1","I2/c","-I 2yc",!1,["x,y,z","-x,y,-z+1/2","-x,-y,-z","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z+1/2","x+1/2,-y+1/2,z"]],[15,"A 1 1 2/a","A 1 1 2/a","A112/a","-A 2a",!1,["x,y,z","-x+1/2,-y,z","-x,-y,-z","x+1/2,y,-z","x,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2"]],[15,"B 1 1 2/n","B 1 1 2/n","B112/n","-B 2ab",!1,["x,y,z","-x+1/2,-y+1/2,z","-x,-y,-z","x+1/2,y+1/2,-z","x+1/2,y,z+1/2","-x,-y+1/2,z+1/2","-x+1/2,-y,-z+1/2","x,y+1/2,-z+1/2"]],[15,"I 1 1 2/b","I 1 1 2/b","I112/b","-I 2b",!1,["x,y,z","-x,-y+1/2,z","-x,-y,-z","x,y+1/2,-z","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y,-z+1/2"]],[15,"B 1 1 2/b","B 1 1 2/b","B112/b","-B 2b",!1,["x,y,z","-x,-y+1/2,z","-x,-y,-z","x,y+1/2,-z","x+1/2,y,z+1/2","-x+1/2,-y+1/2,z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y+1/2,-z+1/2"]],[15,"A 1 1 2/n","A 1 1 2/n","A112/n","-A 2ab",!1,["x,y,z","-x+1/2,-y+1/2,z","-x,-y,-z","x+1/2,y+1/2,-z","x,y+1/2,z+1/2","-x+1/2,-y,z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y,-z+1/2"]],[15,"I 1 1 2/a","I 1 1 2/a","I112/a","-I 2a",!1,["x,y,z","-x+1/2,-y,z","-x,-y,-z","x+1/2,y,-z","x+1/2,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x+1/2,-y+1/2,-z+1/2","x,y+1/2,-z+1/2"]],[15,"B 2/b 1 1","B 2/b 1 1","B2/b11","-B 2xb",!1,["x,y,z","x,-y+1/2,-z","-x,-y,-z","-x,y+1/2,z","x+1/2,y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","-x+1/2,y+1/2,z+1/2"]],[15,"C 2/n 1 1","C 2/n 1 1","C2/n11","-C 2xac",!1,["x,y,z","x+1/2,-y,-z+1/2","-x,-y,-z","-x+1/2,y,z+1/2","x+1/2,y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","-x,y+1/2,z+1/2"]],[15,"I 2/c 1 1","I 2/c 1 1","I2/c11","-I 2xc",!1,["x,y,z","x,-y,-z+1/2","-x,-y,-z","-x,y,z+1/2","x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,z"]],[15,"C 2/c 1 1","C 2/c 1 1","C2/c11","-C 2xc",!1,["x,y,z","x,-y,-z+1/2","-x,-y,-z","-x,y,z+1/2","x+1/2,y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","-x+1/2,y+1/2,z+1/2"]],[15,"B 2/n 1 1","B 2/n 1 1","B2/n11","-B 2xab",!1,["x,y,z","x+1/2,-y+1/2,-z","-x,-y,-z","-x+1/2,y+1/2,z","x+1/2,y,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","-x,y+1/2,z+1/2"]],[15,"I 2/b 1 1","I 2/b 1 1","I2/b11","-I 2xb",!1,["x,y,z","x,-y+1/2,-z","-x,-y,-z","-x,y+1/2,z","x+1/2,y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,-y+1/2,-z+1/2","-x+1/2,y,z+1/2"]],[16,"P 2 2 2","P 2 2 2","P222","P 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z"]],[17,"P 2 2 21","P 2 2 21","P2221","P 2c 2",!0,["x,y,z","-x,-y,z+1/2","x,-y,-z","-x,y,-z+1/2"]],[17,"P 21 2 2","P 21 2 2","P2122","P 2a 2a",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z"]],[17,"P 2 21 2","P 2 21 2","P2212","P 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z"]],[18,"P 21 21 2","P 21 21 2","P21212","P 2 2ab",!0,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z"]],[18,"P 2 21 21","P 2 21 21","P22121","P 2bc 2",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y,-z","-x,y+1/2,-z+1/2"]],[18,"P 21 2 21","P 21 2 21","P21221","P 2ac 2ac",!1,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z"]],[19,"P 21 21 21","P 21 21 21","P212121","P 2ac 2ab",!0,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2"]],[20,"C 2 2 21","C 2 2 21","C2221","C 2c 2",!0,["x,y,z","-x,-y,z+1/2","x,-y,-z","-x,y,-z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z+1/2"]],[20,"A 21 2 2","A 21 2 2","A2122","A 2a 2a",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z","x,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2"]],[20,"B 2 21 2","B 2 21 2","B2212","B 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2"]],[21,"C 2 2 2","C 2 2 2","C222","C 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z"]],[21,"A 2 2 2","A 2 2 2","A222","A 2 2",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2"]],[21,"B 2 2 2","B 2 2 2","B222","B 2 2",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2"]],[22,"F 2 2 2","F 2 2 2","F222","F 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z"]],[23,"I 2 2 2","I 2 2 2","I222","I 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2"]],[24,"I 21 21 21","I 21 21 21","I212121","I 2b 2c",!0,["x,y,z","-x,-y+1/2,z","x,-y,-z+1/2","-x,y+1/2,-z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y,-z"]],[25,"P m m 2","P m m 2","Pmm2","P 2 -2",!0,["x,y,z","-x,-y,z","-x,y,z","x,-y,z"]],[25,"P 2 m m","P 2 m m","P2mm","P -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z"]],[25,"P m 2 m","P m 2 m","Pm2m","P -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z"]],[26,"P m c 21","P m c 21","Pmc21","P 2c -2",!0,["x,y,z","-x,-y,z+1/2","-x,y,z","x,-y,z+1/2"]],[26,"P c m 21","P c m 21","Pcm21","P 2c -2c",!1,["x,y,z","-x,-y,z+1/2","-x,y,z+1/2","x,-y,z"]],[26,"P 21 m a","P 21 m a","P21ma","P -2a 2a",!1,["x,y,z","x+1/2,y,-z","x+1/2,-y,-z","x,-y,z"]],[26,"P 21 a m","P 21 a m","P21am","P -2 2a",!1,["x,y,z","x,y,-z","x+1/2,-y,-z","x+1/2,-y,z"]],[26,"P b 21 m","P b 21 m","Pb21m","P -2 -2b",!1,["x,y,z","x,y,-z","-x,y+1/2,z","-x,y+1/2,-z"]],[26,"P m 21 b","P m 21 b","Pm21b","P -2b -2",!1,["x,y,z","x,y+1/2,-z","-x,y,z","-x,y+1/2,-z"]],[27,"P c c 2","P c c 2","Pcc2","P 2 -2c",!0,["x,y,z","-x,-y,z","-x,y,z+1/2","x,-y,z+1/2"]],[27,"P 2 a a","P 2 a a","P2aa","P -2a 2",!1,["x,y,z","x+1/2,y,-z","x,-y,-z","x+1/2,-y,z"]],[27,"P b 2 b","P b 2 b","Pb2b","P -2b -2b",!1,["x,y,z","x,y+1/2,-z","-x,y+1/2,z","-x,y,-z"]],[28,"P m a 2","P m a 2","Pma2","P 2 -2a",!0,["x,y,z","-x,-y,z","-x+1/2,y,z","x+1/2,-y,z"]],[28,"P b m 2","P b m 2","Pbm2","P 2 -2b",!1,["x,y,z","-x,-y,z","-x,y+1/2,z","x,-y+1/2,z"]],[28,"P 2 m b","P 2 m b","P2mb","P -2b 2",!1,["x,y,z","x,y+1/2,-z","x,-y,-z","x,-y+1/2,z"]],[28,"P 2 c m","P 2 c m","P2cm","P -2c 2",!1,["x,y,z","x,y,-z+1/2","x,-y,-z","x,-y,z+1/2"]],[28,"P c 2 m","P c 2 m","Pc2m","P -2c -2c",!1,["x,y,z","x,y,-z+1/2","-x,y,z+1/2","-x,y,-z"]],[28,"P m 2 a","P m 2 a","Pm2a","P -2a -2a",!1,["x,y,z","x+1/2,y,-z","-x+1/2,y,z","-x,y,-z"]],[29,"P c a 21","P c a 21","Pca21","P 2c -2ac",!0,["x,y,z","-x,-y,z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z"]],[29,"P b c 21","P b c 21","Pbc21","P 2c -2b",!1,["x,y,z","-x,-y,z+1/2","-x,y+1/2,z","x,-y+1/2,z+1/2"]],[29,"P 21 a b","P 21 a b","P21ab","P -2b 2a",!1,["x,y,z","x,y+1/2,-z","x+1/2,-y,-z","x+1/2,-y+1/2,z"]],[29,"P 21 c a","P 21 c a","P21ca","P -2ac 2a",!1,["x,y,z","x+1/2,y,-z+1/2","x+1/2,-y,-z","x,-y,z+1/2"]],[29,"P c 21 b","P c 21 b","Pc21b","P -2bc -2c",!1,["x,y,z","x,y+1/2,-z+1/2","-x,y,z+1/2","-x,y+1/2,-z"]],[29,"P b 21 a","P b 21 a","Pb21a","P -2a -2ab",!1,["x,y,z","x+1/2,y,-z","-x+1/2,y+1/2,z","-x,y+1/2,-z"]],[30,"P n c 2","P n c 2","Pnc2","P 2 -2bc",!0,["x,y,z","-x,-y,z","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[30,"P c n 2","P c n 2","Pcn2","P 2 -2ac",!1,["x,y,z","-x,-y,z","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[30,"P 2 n a","P 2 n a","P2na","P -2ac 2",!1,["x,y,z","x+1/2,y,-z+1/2","x,-y,-z","x+1/2,-y,z+1/2"]],[30,"P 2 a n","P 2 a n","P2an","P -2ab 2",!1,["x,y,z","x+1/2,y+1/2,-z","x,-y,-z","x+1/2,-y+1/2,z"]],[30,"P b 2 n","P b 2 n","Pb2n","P -2ab -2ab",!1,["x,y,z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","-x,y,-z"]],[30,"P n 2 b","P n 2 b","Pn2b","P -2bc -2bc",!1,["x,y,z","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","-x,y,-z"]],[31,"P m n 21","P m n 21","Pmn21","P 2ac -2",!0,["x,y,z","-x+1/2,-y,z+1/2","-x,y,z","x+1/2,-y,z+1/2"]],[31,"P n m 21","P n m 21","Pnm21","P 2bc -2bc",!1,["x,y,z","-x,-y+1/2,z+1/2","-x,y+1/2,z+1/2","x,-y,z"]],[31,"P 21 m n","P 21 m n","P21mn","P -2ab 2ab",!1,["x,y,z","x+1/2,y+1/2,-z","x+1/2,-y+1/2,-z","x,-y,z"]],[31,"P 21 n m","P 21 n m","P21nm","P -2 2ac",!1,["x,y,z","x,y,-z","x+1/2,-y,-z+1/2","x+1/2,-y,z+1/2"]],[31,"P n 21 m","P n 21 m","Pn21m","P -2 -2bc",!1,["x,y,z","x,y,-z","-x,y+1/2,z+1/2","-x,y+1/2,-z+1/2"]],[31,"P m 21 n","P m 21 n","Pm21n","P -2ab -2",!1,["x,y,z","x+1/2,y+1/2,-z","-x,y,z","-x+1/2,y+1/2,-z"]],[32,"P b a 2","P b a 2","Pba2","P 2 -2ab",!0,["x,y,z","-x,-y,z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[32,"P 2 c b","P 2 c b","P2cb","P -2bc 2",!1,["x,y,z","x,y+1/2,-z+1/2","x,-y,-z","x,-y+1/2,z+1/2"]],[32,"P c 2 a","P c 2 a","Pc2a","P -2ac -2ac",!1,["x,y,z","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x,y,-z"]],[33,"P n a 21","P n a 21","Pna21","P 2c -2n",!0,["x,y,z","-x,-y,z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[33,"P b n 21","P b n 21","Pbn21","P 2c -2ab",!1,["x,y,z","-x,-y,z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[33,"P 21 n b","P 21 n b","P21nb","P -2bc 2a",!1,["x,y,z","x,y+1/2,-z+1/2","x+1/2,-y,-z","x+1/2,-y+1/2,z+1/2"]],[33,"P 21 c n","P 21 c n","P21cn","P -2n 2a",!1,["x,y,z","x+1/2,y+1/2,-z+1/2","x+1/2,-y,-z","x,-y+1/2,z+1/2"]],[33,"P c 21 n","P c 21 n","Pc21n","P -2n -2ac",!1,["x,y,z","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z+1/2","-x,y+1/2,-z"]],[33,"P n 21 a","P n 21 a","Pn21a","P -2ac -2n",!1,["x,y,z","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z+1/2","-x,y+1/2,-z"]],[34,"P n n 2","P n n 2","Pnn2","P 2 -2n",!0,["x,y,z","-x,-y,z","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[34,"P 2 n n","P 2 n n","P2nn","P -2n 2",!1,["x,y,z","x+1/2,y+1/2,-z+1/2","x,-y,-z","x+1/2,-y+1/2,z+1/2"]],[34,"P n 2 n","P n 2 n","Pn2n","P -2n -2n",!1,["x,y,z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-x,y,-z"]],[35,"C m m 2","C m m 2","Cmm2","C 2 -2",!0,["x,y,z","-x,-y,z","-x,y,z","x,-y,z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[35,"A 2 m m","A 2 m m","A2mm","A -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2","x,-y+1/2,-z+1/2","x,-y+1/2,z+1/2"]],[35,"B m 2 m","B m 2 m","Bm2m","B -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z","x+1/2,y,z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x+1/2,y,-z+1/2"]],[36,"C m c 21","C m c 21","Cmc21","C 2c -2",!0,["x,y,z","-x,-y,z+1/2","-x,y,z","x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[36,"C c m 21","C c m 21","Ccm21","C 2c -2c",!1,["x,y,z","-x,-y,z+1/2","-x,y,z+1/2","x,-y,z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[36,"A 21 m a","A 21 m a","A21ma","A -2a 2a",!1,["x,y,z","x+1/2,y,-z","x+1/2,-y,-z","x,-y,z","x,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","x,-y+1/2,z+1/2"]],[36,"A 21 a m","A 21 a m","A21am","A -2 2a",!1,["x,y,z","x,y,-z","x+1/2,-y,-z","x+1/2,-y,z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[36,"B b 21 m","B b 21 m","Bb21m","B -2 -2b",!1,["x,y,z","x,y,-z","-x,y+1/2,z","-x,y+1/2,-z","x+1/2,y,z+1/2","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[36,"B m 21 b","B m 21 b","Bm21b","B -2b -2",!1,["x,y,z","x,y+1/2,-z","-x,y,z","-x,y+1/2,-z","x+1/2,y,z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[37,"C c c 2","C c c 2","Ccc2","C 2 -2c",!0,["x,y,z","-x,-y,z","-x,y,z+1/2","x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[37,"A 2 a a","A 2 a a","A2aa","A -2a 2",!1,["x,y,z","x+1/2,y,-z","x,-y,-z","x+1/2,-y,z","x,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2","x,-y+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[37,"B b 2 b","B b 2 b","Bb2b","B -2b -2b",!1,["x,y,z","x,y+1/2,-z","-x,y+1/2,z","-x,y,-z","x+1/2,y,z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-x+1/2,y,-z+1/2"]],[38,"A m m 2","A m m 2","Amm2","A 2 -2",!0,["x,y,z","-x,-y,z","-x,y,z","x,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[38,"B m m 2","B m m 2","Bmm2","B 2 -2",!1,["x,y,z","-x,-y,z","-x,y,z","x,-y,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[38,"B 2 m m","B 2 m m","B2mm","B -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z","x+1/2,y,z+1/2","x+1/2,y,-z+1/2","x+1/2,-y,-z+1/2","x+1/2,-y,z+1/2"]],[38,"C 2 m m","C 2 m m","C2mm","C -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z","x+1/2,y+1/2,z","x+1/2,y+1/2,-z","x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z"]],[38,"C m 2 m","C m 2 m","Cm2m","C -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z","x+1/2,y+1/2,z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","-x+1/2,y+1/2,-z"]],[38,"A m 2 m","A m 2 m","Am2m","A -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","-x,y+1/2,-z+1/2"]],[39,"A b m 2","A b m 2","Abm2","A 2 -2b",!0,["x,y,z","-x,-y,z","-x,y+1/2,z","x,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x,y,z+1/2","x,-y,z+1/2"]],[39,"B m a 2","B m a 2","Bma2","B 2 -2a",!1,["x,y,z","-x,-y,z","-x+1/2,y,z","x+1/2,-y,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x,y,z+1/2","x,-y,z+1/2"]],[39,"B 2 c m","B 2 c m","B2cm","B -2a 2",!1,["x,y,z","x+1/2,y,-z","x,-y,-z","x+1/2,-y,z","x+1/2,y,z+1/2","x,y,-z+1/2","x+1/2,-y,-z+1/2","x,-y,z+1/2"]],[39,"C 2 m b","C 2 m b","C2mb","C -2a 2",!1,["x,y,z","x+1/2,y,-z","x,-y,-z","x+1/2,-y,z","x+1/2,y+1/2,z","x,y+1/2,-z","x+1/2,-y+1/2,-z","x,-y+1/2,z"]],[39,"C m 2 a","C m 2 a","Cm2a","C -2a -2a",!1,["x,y,z","x+1/2,y,-z","-x+1/2,y,z","-x,y,-z","x+1/2,y+1/2,z","x,y+1/2,-z","-x,y+1/2,z","-x+1/2,y+1/2,-z"]],[39,"A c 2 m","A c 2 m","Ac2m","A -2b -2b",!1,["x,y,z","x,y+1/2,-z","-x,y+1/2,z","-x,y,-z","x,y+1/2,z+1/2","x,y,-z+1/2","-x,y,z+1/2","-x,y+1/2,-z+1/2"]],[40,"A m a 2","A m a 2","Ama2","A 2 -2a",!0,["x,y,z","-x,-y,z","-x+1/2,y,z","x+1/2,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[40,"B b m 2","B b m 2","Bbm2","B 2 -2b",!1,["x,y,z","-x,-y,z","-x,y+1/2,z","x,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[40,"B 2 m b","B 2 m b","B2mb","B -2b 2",!1,["x,y,z","x,y+1/2,-z","x,-y,-z","x,-y+1/2,z","x+1/2,y,z+1/2","x+1/2,y+1/2,-z+1/2","x+1/2,-y,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[40,"C 2 c m","C 2 c m","C2cm","C -2c 2",!1,["x,y,z","x,y,-z+1/2","x,-y,-z","x,-y,z+1/2","x+1/2,y+1/2,z","x+1/2,y+1/2,-z+1/2","x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z+1/2"]],[40,"C c 2 m","C c 2 m","Cc2m","C -2c -2c",!1,["x,y,z","x,y,-z+1/2","-x,y,z+1/2","-x,y,-z","x+1/2,y+1/2,z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z"]],[40,"A m 2 a","A m 2 a","Am2a","A -2a -2a",!1,["x,y,z","x+1/2,y,-z","-x+1/2,y,z","-x,y,-z","x,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-x,y+1/2,-z+1/2"]],[41,"A b a 2","A b a 2","Aba2","A 2 -2ab",!0,["x,y,z","-x,-y,z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[41,"B b a 2","B b a 2","Bba2","B 2 -2ab",!1,["x,y,z","-x,-y,z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[41,"B 2 c b","B 2 c b","B2cb","B -2ab 2",!1,["x,y,z","x+1/2,y+1/2,-z","x,-y,-z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","x,y+1/2,-z+1/2","x+1/2,-y,-z+1/2","x,-y+1/2,z+1/2"]],[41,"C 2 c b","C 2 c b","C2cb","C -2ac 2",!1,["x,y,z","x+1/2,y,-z+1/2","x,-y,-z","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","x,y+1/2,-z+1/2","x+1/2,-y+1/2,-z","x,-y+1/2,z+1/2"]],[41,"C c 2 a","C c 2 a","Cc2a","C -2ac -2ac",!1,["x,y,z","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x,y,-z","x+1/2,y+1/2,z","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","-x+1/2,y+1/2,-z"]],[41,"A c 2 a","A c 2 a","Ac2a","A -2ab -2ab",!1,["x,y,z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","-x,y,-z","x,y+1/2,z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x,y+1/2,-z+1/2"]],[42,"F m m 2","F m m 2","Fmm2","F 2 -2",!0,["x,y,z","-x,-y,z","-x,y,z","x,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[42,"F 2 m m","F 2 m m","F2mm","F -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2","x,-y+1/2,-z+1/2","x,-y+1/2,z+1/2","x+1/2,y,z+1/2","x+1/2,y,-z+1/2","x+1/2,-y,-z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","x+1/2,y+1/2,-z","x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z"]],[42,"F m 2 m","F m 2 m","Fm2m","F -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z","x,y+1/2,z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","-x,y+1/2,-z+1/2","x+1/2,y,z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x+1/2,y,-z+1/2","x+1/2,y+1/2,z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","-x+1/2,y+1/2,-z"]],[43,"F d d 2","F d d 2","Fdd2","F 2 -2d",!0,["x,y,z","-x,-y,z","-x+1/4,y+1/4,z+1/4","x+1/4,-y+1/4,z+1/4","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","-x+1/4,y+3/4,z+3/4","x+1/4,-y+3/4,z+3/4","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","-x+3/4,y+1/4,z+3/4","x+3/4,-y+1/4,z+3/4","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","-x+3/4,y+3/4,z+1/4","x+3/4,-y+3/4,z+1/4"]],[43,"F 2 d d","F 2 d d","F2dd","F -2d 2",!1,["x,y,z","x+1/4,y+1/4,-z+1/4","x,-y,-z","x+1/4,-y+3/4,z+3/4","x,y+1/2,z+1/2","x+1/4,y+3/4,-z+3/4","x,-y+1/2,-z+1/2","x+1/4,-y+1/4,z+1/4","x+1/2,y,z+1/2","x+3/4,y+1/4,-z+3/4","x+1/2,-y,-z+1/2","x+3/4,-y+3/4,z+1/4","x+1/2,y+1/2,z","x+3/4,y+3/4,-z+1/4","x+1/2,-y+1/2,-z","x+3/4,-y+1/4,z+3/4"]],[43,"F d 2 d","F d 2 d","Fd2d","F -2d -2d",!1,["x,y,z","x+1/4,y+1/4,-z+1/4","-x+1/4,y+1/4,z+1/4","-x,y+1/2,-z+1/2","x,y+1/2,z+1/2","x+1/4,y+3/4,-z+3/4","-x+1/4,y+3/4,z+3/4","-x,y,-z","x+1/2,y,z+1/2","x+3/4,y+1/4,-z+3/4","-x+3/4,y+1/4,z+3/4","-x+1/2,y+1/2,-z","x+1/2,y+1/2,z","x+3/4,y+3/4,-z+1/4","-x+3/4,y+3/4,z+1/4","-x+1/2,y,-z+1/2"]],[44,"I m m 2","I m m 2","Imm2","I 2 -2",!0,["x,y,z","-x,-y,z","-x,y,z","x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[44,"I 2 m m","I 2 m m","I2mm","I -2 2",!1,["x,y,z","x,y,-z","x,-y,-z","x,-y,z","x+1/2,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2"]],[44,"I m 2 m","I m 2 m","Im2m","I -2 -2",!1,["x,y,z","x,y,-z","-x,y,z","-x,y,-z","x+1/2,y+1/2,z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[45,"I b a 2","I b a 2","Iba2","I 2 -2c",!0,["x,y,z","-x,-y,z","-x,y,z+1/2","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[45,"I 2 c b","I 2 c b","I2cb","I -2a 2",!1,["x,y,z","x+1/2,y,-z","x,-y,-z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","x,y+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","x,-y+1/2,z+1/2"]],[45,"I c 2 a","I c 2 a","Ic2a","I -2b -2b",!1,["x,y,z","x,y+1/2,-z","-x,y+1/2,z","-x,y,-z","x+1/2,y+1/2,z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[46,"I m a 2","I m a 2","Ima2","I 2 -2a",!0,["x,y,z","-x,-y,z","-x+1/2,y,z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[46,"I b m 2","I b m 2","Ibm2","I 2 -2b",!1,["x,y,z","-x,-y,z","-x,y+1/2,z","x,-y+1/2,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[46,"I 2 m b","I 2 m b","I2mb","I -2b 2",!1,["x,y,z","x,y+1/2,-z","x,-y,-z","x,-y+1/2,z","x+1/2,y+1/2,z+1/2","x+1/2,y,-z+1/2","x+1/2,-y+1/2,-z+1/2","x+1/2,-y,z+1/2"]],[46,"I 2 c m","I 2 c m","I2cm","I -2c 2",!1,["x,y,z","x,y,-z+1/2","x,-y,-z","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","x+1/2,y+1/2,-z","x+1/2,-y+1/2,-z+1/2","x+1/2,-y+1/2,z"]],[46,"I c 2 m","I c 2 m","Ic2m","I -2c -2c",!1,["x,y,z","x,y,-z+1/2","-x,y,z+1/2","-x,y,-z","x+1/2,y+1/2,z+1/2","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","-x+1/2,y+1/2,-z+1/2"]],[46,"I m 2 a","I m 2 a","Im2a","I -2a -2a",!1,["x,y,z","x+1/2,y,-z","-x+1/2,y,z","-x,y,-z","x+1/2,y+1/2,z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[47,"P m m m","P m m m","Pmmm","-P 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z"]],[48,"P n n n","P n n n:1","Pnnn","P 2 2 -1n",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[48,"P n n n","P n n n:2","Pnnn","-P 2ab 2bc",!0,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z","-x,y+1/2,z+1/2","x+1/2,-y,z+1/2"]],[49,"P c c m","P c c m","Pccm","-P 2 2c",!0,["x,y,z","-x,-y,z","x,-y,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x,y,-z","-x,y,z+1/2","x,-y,z+1/2"]],[49,"P m a a","P m a a","Pmaa","-P 2a 2",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z","-x,y,z","x+1/2,-y,z"]],[49,"P b m b","P b m b","Pbmb","-P 2b 2b",!1,["x,y,z","-x,-y+1/2,z","x,-y+1/2,-z","-x,y,-z","-x,-y,-z","x,y+1/2,-z","-x,y+1/2,z","x,-y,z"]],[50,"P b a n","P b a n:1","Pban","P 2 2 -1ab",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[50,"P b a n","P b a n:2","Pban","-P 2ab 2b",!0,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x,y+1/2,z","x+1/2,-y,z"]],[50,"P n c b","P n c b:1","Pncb","P 2 2 -1bc",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[50,"P n c b","P n c b:2","Pncb","-P 2b 2bc",!1,["x,y,z","-x,-y+1/2,z","x,-y+1/2,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x,y+1/2,-z","-x,y+1/2,z+1/2","x,-y,z+1/2"]],[50,"P c n a","P c n a:1","Pcna","P 2 2 -1ac",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[50,"P c n a","P c n a:2","Pcna","-P 2a 2c",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x,y,z+1/2","x+1/2,-y,z+1/2"]],[51,"P m m a","P m m a","Pmma","-P 2a 2a",!0,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z","x,-y,z"]],[51,"P m m b","P m m b","Pmmb","-P 2b 2",!1,["x,y,z","-x,-y+1/2,z","x,-y,-z","-x,y+1/2,-z","-x,-y,-z","x,y+1/2,-z","-x,y,z","x,-y+1/2,z"]],[51,"P b m m","P b m m","Pbmm","-P 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z","-x,-y,-z","x,y,-z","-x,y+1/2,z","x,-y+1/2,z"]],[51,"P c m m","P c m m","Pcmm","-P 2c 2c",!1,["x,y,z","-x,-y,z+1/2","x,-y,-z+1/2","-x,y,-z","-x,-y,-z","x,y,-z+1/2","-x,y,z+1/2","x,-y,z"]],[51,"P m c m","P m c m","Pmcm","-P 2c 2",!1,["x,y,z","-x,-y,z+1/2","x,-y,-z","-x,y,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x,y,z","x,-y,z+1/2"]],[51,"P m a m","P m a m","Pmam","-P 2 2a",!1,["x,y,z","-x,-y,z","x+1/2,-y,-z","-x+1/2,y,-z","-x,-y,-z","x,y,-z","-x+1/2,y,z","x+1/2,-y,z"]],[52,"P n n a","P n n a","Pnna","-P 2a 2bc",!0,["x,y,z","-x+1/2,-y,z","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[52,"P n n b","P n n b","Pnnb","-P 2b 2n",!1,["x,y,z","-x,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","-x,-y,-z","x,y+1/2,-z","-x+1/2,y+1/2,z+1/2","x+1/2,-y,z+1/2"]],[52,"P b n n","P b n n","Pbnn","-P 2n 2b",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x,-y+1/2,-z","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x,y+1/2,z","x+1/2,-y,z+1/2"]],[52,"P c n n","P c n n","Pcnn","-P 2ab 2c",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z","-x,y,z+1/2","x+1/2,-y+1/2,z+1/2"]],[52,"P n c n","P n c n","Pncn","-P 2ab 2n",!1,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z+1/2","x,-y,z+1/2"]],[52,"P n a n","P n a n","Pnan","-P 2n 2bc",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,y,-z","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x+1/2,-y,z"]],[53,"P m n a","P m n a","Pmna","-P 2ac 2",!0,["x,y,z","-x+1/2,-y,z+1/2","x,-y,-z","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y,-z+1/2","-x,y,z","x+1/2,-y,z+1/2"]],[53,"P n m b","P n m b","Pnmb","-P 2bc 2bc",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y,-z","-x,-y,-z","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y,z"]],[53,"P b m n","P b m n","Pbmn","-P 2ab 2ab",!1,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x,y,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x,-y,z"]],[53,"P c n m","P c n m","Pcnm","-P 2 2ac",!1,["x,y,z","-x,-y,z","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y,-z","x,y,-z","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[53,"P n c m","P n c m","Pncm","-P 2 2bc",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x,-y,-z","x,y,-z","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[53,"P m a n","P m a n","Pman","-P 2ab 2",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x,y,z","x+1/2,-y+1/2,z"]],[54,"P c c a","P c c a","Pcca","-P 2a 2ac",!0,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z+1/2","x,-y,z+1/2"]],[54,"P c c b","P c c b","Pccb","-P 2b 2c",!1,["x,y,z","-x,-y+1/2,z","x,-y,-z+1/2","-x,y+1/2,-z+1/2","-x,-y,-z","x,y+1/2,-z","-x,y,z+1/2","x,-y+1/2,z+1/2"]],[54,"P b a a","P b a a","Pbaa","-P 2a 2b",!1,["x,y,z","-x+1/2,-y,z","x,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y,-z","-x,y+1/2,z","x+1/2,-y+1/2,z"]],[54,"P c a a","P c a a","Pcaa","-P 2ac 2c",!1,["x,y,z","-x+1/2,-y,z+1/2","x,-y,-z+1/2","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z+1/2","-x,y,z+1/2","x+1/2,-y,z"]],[54,"P b c b","P b c b","Pbcb","-P 2bc 2b",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y+1/2,-z","-x,y,-z+1/2","-x,-y,-z","x,y+1/2,-z+1/2","-x,y+1/2,z","x,-y,z+1/2"]],[54,"P b a b","P b a b","Pbab","-P 2b 2ab",!1,["x,y,z","-x,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y,-z","-x,-y,-z","x,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y,z"]],[55,"P b a m","P b a m","Pbam","-P 2 2ab",!0,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x,y,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[55,"P m c b","P m c b","Pmcb","-P 2bc 2",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y,-z","-x,y+1/2,-z+1/2","-x,-y,-z","x,y+1/2,-z+1/2","-x,y,z","x,-y+1/2,z+1/2"]],[55,"P c m a","P c m a","Pcma","-P 2ac 2ac",!1,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x,-y,z"]],[56,"P c c n","P c c n","Pccn","-P 2ab 2ac",!0,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y,-z+1/2","-x,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z","-x+1/2,y,z+1/2","x,-y+1/2,z+1/2"]],[56,"P n a a","P n a a","Pnaa","-P 2ac 2bc",!1,["x,y,z","-x+1/2,-y,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y,-z+1/2","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[56,"P b n b","P b n b","Pbnb","-P 2bc 2ab",!1,["x,y,z","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y,-z+1/2","-x,-y,-z","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y,z+1/2"]],[57,"P b c m","P b c m","Pbcm","-P 2c 2b",!0,["x,y,z","-x,-y,z+1/2","x,-y+1/2,-z","-x,y+1/2,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x,y+1/2,z","x,-y+1/2,z+1/2"]],[57,"P c a m","P c a m","Pcam","-P 2c 2ac",!1,["x,y,z","-x,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z","-x,-y,-z","x,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z"]],[57,"P m c a","P m c a","Pmca","-P 2ac 2a",!1,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y,-z","-x,y,-z+1/2","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y,z","x,-y,z+1/2"]],[57,"P m a b","P m a b","Pmab","-P 2b 2a",!1,["x,y,z","-x,-y+1/2,z","x+1/2,-y,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x,y+1/2,-z","-x+1/2,y,z","x+1/2,-y+1/2,z"]],[57,"P b m a","P b m a","Pbma","-P 2a 2ab",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y+1/2,-z","-x,y+1/2,-z","-x,-y,-z","x+1/2,y,-z","-x+1/2,y+1/2,z","x,-y+1/2,z"]],[57,"P c m b","P c m b","Pcmb","-P 2bc 2c",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y,-z+1/2","-x,y+1/2,-z","-x,-y,-z","x,y+1/2,-z+1/2","-x,y,z+1/2","x,-y+1/2,z"]],[58,"P n n m","P n n m","Pnnm","-P 2 2n",!0,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x,y,-z","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[58,"P m n n","P m n n","Pmnn","-P 2n 2",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x,-y,-z","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x,y,z","x+1/2,-y+1/2,z+1/2"]],[58,"P n m n","P n m n","Pnmn","-P 2n 2n",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y,-z","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x,-y,z"]],[59,"P m m n","P m m n:1","Pmmn","P 2 2ab -1ab",!1,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x,y,z","x,-y,z"]],[59,"P m m n","P m m n:2","Pmmn","-P 2ab 2a",!0,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y,-z","-x,y+1/2,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x+1/2,y,z","x,-y+1/2,z"]],[59,"P n m m","P n m m:1","Pnmm","P 2bc 2 -1bc",!1,["x,y,z","-x,-y+1/2,z+1/2","x,-y,-z","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,y,-z","-x,y+1/2,z+1/2","x,-y,z"]],[59,"P n m m","P n m m:2","Pnmm","-P 2c 2bc",!1,["x,y,z","-x,-y,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z","-x,-y,-z","x,y,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z"]],[59,"P m n m","P m n m:1","Pmnm","P 2ac 2ac -1ac",!1,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z","-x+1/2,-y,-z+1/2","x,y,-z","-x,y,z","x+1/2,-y,z+1/2"]],[59,"P m n m","P m n m:2","Pmnm","-P 2c 2a",!1,["x,y,z","-x,-y,z+1/2","x+1/2,-y,-z","-x+1/2,y,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x+1/2,y,z","x+1/2,-y,z+1/2"]],[60,"P b c n","P b c n","Pbcn","-P 2n 2ab",!0,["x,y,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x,y,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z","x,-y,z+1/2"]],[60,"P c a n","P c a n","Pcan","-P 2n 2c",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x,-y,-z+1/2","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x,y,z+1/2","x+1/2,-y+1/2,z"]],[60,"P n c a","P n c a","Pnca","-P 2a 2n",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x+1/2,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[60,"P n a b","P n a b","Pnab","-P 2bc 2n",!1,["x,y,z","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y,-z","-x,-y,-z","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y,z"]],[60,"P b n a","P b n a","Pbna","-P 2ac 2b",!1,["x,y,z","-x+1/2,-y,z+1/2","x,-y+1/2,-z","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y,-z+1/2","-x,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[60,"P c n b","P c n b","Pcnb","-P 2b 2ac",!1,["x,y,z","-x,-y+1/2,z","x+1/2,-y,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x,y+1/2,-z","-x+1/2,y,z+1/2","x+1/2,-y+1/2,z+1/2"]],[61,"P b c a","P b c a","Pbca","-P 2ac 2ab",!0,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z","x,-y+1/2,z+1/2"]],[61,"P c a b","P c a b","Pcab","-P 2bc 2ac",!1,["x,y,z","-x,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y+1/2,-z","-x,-y,-z","x,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y+1/2,z"]],[62,"P n m a","P n m a","Pnma","-P 2ac 2n",!0,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z+1/2","x,-y+1/2,z"]],[62,"P m n b","P m n b","Pmnb","-P 2bc 2a",!1,["x,y,z","-x,-y+1/2,z+1/2","x+1/2,-y,-z","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x,y+1/2,-z+1/2","-x+1/2,y,z","x+1/2,-y+1/2,z+1/2"]],[62,"P b n m","P b n m","Pbnm","-P 2c 2ab",!1,["x,y,z","-x,-y,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[62,"P c m n","P c m n","Pcmn","-P 2n 2ac",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x,y+1/2,-z","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x,-y+1/2,z"]],[62,"P m c n","P m c n","Pmcn","-P 2n 2a",!1,["x,y,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y,-z","-x,y+1/2,-z+1/2","-x,-y,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z","x,-y+1/2,z+1/2"]],[62,"P n a m","P n a m","Pnam","-P 2c 2n",!1,["x,y,z","-x,-y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z","-x,-y,-z","x,y,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[63,"C m c m","C m c m","Cmcm","-C 2c 2",!0,["x,y,z","-x,-y,z+1/2","x,-y,-z","-x,y,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x,y,z","x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[63,"C c m m","C c m m","Ccmm","-C 2c 2c",!1,["x,y,z","-x,-y,z+1/2","x,-y,-z+1/2","-x,y,-z","-x,-y,-z","x,y,-z+1/2","-x,y,z+1/2","x,-y,z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[63,"A m m a","A m m a","Amma","-A 2a 2a",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z","x,-y,z","x,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[63,"A m a m","A m a m","Amam","-A 2 2a",!1,["x,y,z","-x,-y,z","x+1/2,-y,-z","-x+1/2,y,-z","-x,-y,-z","x,y,-z","-x+1/2,y,z","x+1/2,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[63,"B b m m","B b m m","Bbmm","-B 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z","-x,-y,-z","x,y,-z","-x,y+1/2,z","x,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[63,"B m m b","B m m b","Bmmb","-B 2b 2",!1,["x,y,z","-x,-y+1/2,z","x,-y,-z","-x,y+1/2,-z","-x,-y,-z","x,y+1/2,-z","-x,y,z","x,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y+1/2,z+1/2"]],[64,"C m c a","C m c a","Cmca","-C 2ac 2",!0,["x,y,z","-x+1/2,-y,z+1/2","x,-y,-z","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y,-z+1/2","-x,y,z","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z","x,-y+1/2,z+1/2"]],[64,"C c m b","C c m b","Ccmb","-C 2ac 2ac",!1,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x,-y,z","x+1/2,y+1/2,z","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[64,"A b m a","A b m a","Abma","-A 2ab 2ab",!1,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x,y,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x,-y,z","x,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x,-y+1/2,z+1/2"]],[64,"A c a m","A c a m","Acam","-A 2 2ab",!1,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x,y,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[64,"B b c m","B b c m","Bbcm","-B 2 2ab",!1,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x,y,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[64,"B m a b","B m a b","Bmab","-B 2ab 2",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x,y,z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x,-y+1/2,z+1/2"]],[65,"C m m m","C m m m","Cmmm","-C 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[65,"A m m m","A m m m","Ammm","-A 2 2",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[65,"B m m m","B m m m","Bmmm","-B 2 2",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[66,"C c c m","C c c m","Cccm","-C 2 2c",!0,["x,y,z","-x,-y,z","x,-y,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x,y,-z","-x,y,z+1/2","x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[66,"A m a a","A m a a","Amaa","-A 2a 2",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z","-x,y,z","x+1/2,-y,z","x,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[66,"B b m b","B b m b","Bbmb","-B 2b 2b",!1,["x,y,z","-x,-y+1/2,z","x,-y+1/2,-z","-x,y,-z","-x,-y,-z","x,y+1/2,-z","-x,y+1/2,z","x,-y,z","x+1/2,y,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y,z+1/2"]],[67,"C m m a","C m m a","Cmma","-C 2a 2",!0,["x,y,z","-x+1/2,-y,z","x,-y,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z","-x,y,z","x+1/2,-y,z","x+1/2,y+1/2,z","-x,-y+1/2,z","x+1/2,-y+1/2,-z","-x,y+1/2,-z","-x+1/2,-y+1/2,-z","x,y+1/2,-z","-x+1/2,y+1/2,z","x,-y+1/2,z"]],[67,"C m m b","C m m b","Cmmb","-C 2a 2a",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z","x,-y,z","x+1/2,y+1/2,z","-x,-y+1/2,z","x,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x,y+1/2,-z","-x,y+1/2,z","x+1/2,-y+1/2,z"]],[67,"A b m m","A b m m","Abmm","-A 2b 2b",!1,["x,y,z","-x,-y+1/2,z","x,-y+1/2,-z","-x,y,-z","-x,-y,-z","x,y+1/2,-z","-x,y+1/2,z","x,-y,z","x,y+1/2,z+1/2","-x,-y,z+1/2","x,-y,-z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,y,-z+1/2","-x,y,z+1/2","x,-y+1/2,z+1/2"]],[67,"A c m m","A c m m","Acmm","-A 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z","-x,-y,-z","x,y,-z","-x,y+1/2,z","x,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y,-z+1/2","-x,y,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y,z+1/2","x,-y,z+1/2"]],[67,"B m c m","B m c m","Bmcm","-B 2 2a",!1,["x,y,z","-x,-y,z","x+1/2,-y,-z","-x+1/2,y,-z","-x,-y,-z","x,y,-z","-x+1/2,y,z","x+1/2,-y,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x,-y,-z+1/2","-x,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x,y,z+1/2","x,-y,z+1/2"]],[67,"B m a m","B m a m","Bmam","-B 2a 2",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z","-x,y,z","x+1/2,-y,z","x+1/2,y,z+1/2","-x,-y,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z+1/2","-x+1/2,-y,-z+1/2","x,y,-z+1/2","-x+1/2,y,z+1/2","x,-y,z+1/2"]],[68,"C c c a","C c c a:1","Ccca","C 2 2 -1ac",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[68,"C c c a","C c c a:2","Ccca","-C 2a 2ac",!0,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z+1/2","x,-y,z+1/2","x+1/2,y+1/2,z","-x,-y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x,y+1/2,-z","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[68,"C c c b","C c c b:1","Cccb","C 2 2 -1ac",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[68,"C c c b","C c c b:2","Cccb","-C 2a 2c",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y,-z","x+1/2,y,-z","-x,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z","x,y+1/2,-z","-x+1/2,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[68,"A b a a","A b a a:1","Abaa","A 2 2 -1ab",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[68,"A b a a","A b a a:2","Abaa","-A 2a 2b",!1,["x,y,z","-x+1/2,-y,z","x,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y,-z","-x,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x,y,z+1/2","x+1/2,-y,z+1/2"]],[68,"A c a a","A c a a:1","Acaa","A 2 2 -1ab",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[68,"A c a a","A c a a:2","Acaa","-A 2ab 2b",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x,y+1/2,z","x+1/2,-y,z","x,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x,-y,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x,y,z+1/2","x+1/2,-y+1/2,z+1/2"]],[68,"B b c b","B b c b:1","Bbcb","B 2 2 -1ab",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[68,"B b c b","B b c b:2","Bbcb","-B 2ab 2b",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y+1/2,-z","-x,y+1/2,z","x+1/2,-y,z","x+1/2,y,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y,-z+1/2","-x+1/2,-y,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x,-y,z+1/2"]],[68,"B b a b","B b a b:1","Bbab","B 2 2 -1ab",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[68,"B b a b","B b a b:2","Bbab","-B 2b 2ab",!1,["x,y,z","-x,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y,-z","-x,-y,-z","x,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y,z","x+1/2,y,z+1/2","-x+1/2,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y,z+1/2"]],[69,"F m m m","F m m m","Fmmm","-F 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[70,"F d d d","F d d d:1","Fddd","F 2 2 -1d",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x+1/4,-y+1/4,-z+1/4","x+1/4,y+1/4,-z+1/4","-x+1/4,y+1/4,z+1/4","x+1/4,-y+1/4,z+1/4","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/4,-y+3/4,-z+3/4","x+1/4,y+3/4,-z+3/4","-x+1/4,y+3/4,z+3/4","x+1/4,-y+3/4,z+3/4","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x+3/4,-y+1/4,-z+3/4","x+3/4,y+1/4,-z+3/4","-x+3/4,y+1/4,z+3/4","x+3/4,-y+1/4,z+3/4","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+3/4,-y+3/4,-z+1/4","x+3/4,y+3/4,-z+1/4","-x+3/4,y+3/4,z+1/4","x+3/4,-y+3/4,z+1/4"]],[70,"F d d d","F d d d:2","Fddd","-F 2uv 2vw",!0,["x,y,z","-x+1/4,-y+1/4,z","x,-y+1/4,-z+1/4","-x+1/4,y,-z+1/4","-x,-y,-z","x+3/4,y+3/4,-z","-x,y+3/4,z+3/4","x+3/4,-y,z+3/4","x,y+1/2,z+1/2","-x+1/4,-y+3/4,z+1/2","x,-y+3/4,-z+3/4","-x+1/4,y+1/2,-z+3/4","-x,-y+1/2,-z+1/2","x+3/4,y+1/4,-z+1/2","-x,y+1/4,z+1/4","x+3/4,-y+1/2,z+1/4","x+1/2,y,z+1/2","-x+3/4,-y+1/4,z+1/2","x+1/2,-y+1/4,-z+3/4","-x+3/4,y,-z+3/4","-x+1/2,-y,-z+1/2","x+1/4,y+3/4,-z+1/2","-x+1/2,y+3/4,z+1/4","x+1/4,-y,z+1/4","x+1/2,y+1/2,z","-x+3/4,-y+3/4,z","x+1/2,-y+3/4,-z+1/4","-x+3/4,y+1/2,-z+1/4","-x+1/2,-y+1/2,-z","x+1/4,y+1/4,-z","-x+1/2,y+1/4,z+3/4","x+1/4,-y+1/2,z+3/4"]],[71,"I m m m","I m m m","Immm","-I 2 2",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[72,"I b a m","I b a m","Ibam","-I 2 2c",!0,["x,y,z","-x,-y,z","x,-y,-z+1/2","-x,y,-z+1/2","-x,-y,-z","x,y,-z","-x,y,z+1/2","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[72,"I m c b","I m c b","Imcb","-I 2a 2",!1,["x,y,z","-x+1/2,-y,z","x,-y,-z","-x+1/2,y,-z","-x,-y,-z","x+1/2,y,-z","-x,y,z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[72,"I c m a","I c m a","Icma","-I 2b 2b",!1,["x,y,z","-x,-y+1/2,z","x,-y+1/2,-z","-x,y,-z","-x,-y,-z","x,y+1/2,-z","-x,y+1/2,z","x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y+1/2,z+1/2"]],[73,"I b c a","I b c a","Ibca","-I 2b 2c",!0,["x,y,z","-x,-y+1/2,z","x,-y,-z+1/2","-x,y+1/2,-z+1/2","-x,-y,-z","x,y+1/2,-z","-x,y,z+1/2","x,-y+1/2,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y,-z","-x+1/2,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y,z"]],[73,"I c a b","I c a b","Icab","-I 2a 2b",!1,["x,y,z","-x+1/2,-y,z","x,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x+1/2,y,-z","-x,y+1/2,z","x+1/2,-y+1/2,z","x+1/2,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x,y,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x,-y,z+1/2"]],[74,"I m m a","I m m a","Imma","-I 2b 2",!0,["x,y,z","-x,-y+1/2,z","x,-y,-z","-x,y+1/2,-z","-x,-y,-z","x,y+1/2,-z","-x,y,z","x,-y+1/2,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y,z+1/2"]],[74,"I m m b","I m m b","Immb","-I 2a 2a",!1,["x,y,z","-x+1/2,-y,z","x+1/2,-y,-z","-x,y,-z","-x,-y,-z","x+1/2,y,-z","-x+1/2,y,z","x,-y,z","x+1/2,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2"]],[74,"I b m m","I b m m","Ibmm","-I 2c 2c",!1,["x,y,z","-x,-y,z+1/2","x,-y,-z+1/2","-x,y,-z","-x,-y,-z","x,y,-z+1/2","-x,y,z+1/2","x,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z+1/2"]],[74,"I c m m","I c m m","Icmm","-I 2 2b",!1,["x,y,z","-x,-y,z","x,-y+1/2,-z","-x,y+1/2,-z","-x,-y,-z","x,y,-z","-x,y+1/2,z","x,-y+1/2,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[74,"I m c m","I m c m","Imcm","-I 2 2a",!1,["x,y,z","-x,-y,z","x+1/2,-y,-z","-x+1/2,y,-z","-x,-y,-z","x,y,-z","-x+1/2,y,z","x+1/2,-y,z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2"]],[74,"I m a m","I m a m","Imam","-I 2c 2",!1,["x,y,z","-x,-y,z+1/2","x,-y,-z","-x,y,-z+1/2","-x,-y,-z","x,y,-z+1/2","-x,y,z","x,-y,z+1/2","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z"]],[75,"P 4","P 4","P4","P 4",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z"]],[76,"P 41","P 41","P41","P 4w",!0,["x,y,z","-y,x,z+1/4","-x,-y,z+1/2","y,-x,z+3/4"]],[77,"P 42","P 42","P42","P 4c",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2"]],[78,"P 43","P 43","P43","P 4cw",!0,["x,y,z","-y,x,z+3/4","-x,-y,z+1/2","y,-x,z+1/4"]],[79,"I 4","I 4","I4","I 4",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2"]],[80,"I 41","I 41","I41","I 4bw",!0,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4"]],[81,"P -4","P -4","P-4","P -4",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z"]],[82,"I -4","I -4","I-4","I -4",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2"]],[83,"P 4/m","P 4/m","P4/m","-P 4",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z"]],[84,"P 42/m","P 42/m","P42/m","-P 4c",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","-x,-y,-z","y,-x,-z+1/2","x,y,-z","-y,x,-z+1/2"]],[85,"P 4/n","P 4/n:1","P4/n","P 4ab -1ab",!1,["x,y,z","-y+1/2,x+1/2,z","-x,-y,z","y+1/2,-x+1/2,z","-x+1/2,-y+1/2,-z","y,-x,-z","x+1/2,y+1/2,-z","-y,x,-z"]],[85,"P 4/n","P 4/n:2","P4/n","-P 4a",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z"]],[86,"P 42/n","P 42/n:1","P42/n","P 4n -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z"]],[86,"P 42/n","P 42/n:2","P42/n","-P 4bc",!0,["x,y,z","-y,x+1/2,z+1/2","-x+1/2,-y+1/2,z","y+1/2,-x,z+1/2","-x,-y,-z","y,-x+1/2,-z+1/2","x+1/2,y+1/2,-z","-y+1/2,x,-z+1/2"]],[87,"I 4/m","I 4/m","I4/m","-I 4",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2"]],[88,"I 41/a","I 41/a:1","I41/a","I 4bw -1bw",!1,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","-x,-y+1/2,-z+1/4","y,-x,-z","x+1/2,y,-z+3/4","-y+1/2,x+1/2,-z+1/2","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","-x+1/2,-y,-z+3/4","y+1/2,-x+1/2,-z+1/2","x,y+1/2,-z+1/4","-y,x,-z"]],[88,"I 41/a","I 41/a:2","I41/a","-I 4ad",!0,["x,y,z","-y+3/4,x+1/4,z+1/4","-x+1/2,-y,z+1/2","y+3/4,-x+3/4,z+3/4","-x,-y,-z","y+1/4,-x+3/4,-z+3/4","x+1/2,y,-z+1/2","-y+1/4,x+1/4,-z+1/4","x+1/2,y+1/2,z+1/2","-y+1/4,x+3/4,z+3/4","-x,-y+1/2,z","y+1/4,-x+1/4,z+1/4","-x+1/2,-y+1/2,-z+1/2","y+3/4,-x+1/4,-z+1/4","x,y+1/2,-z","-y+3/4,x+3/4,-z+3/4"]],[89,"P 4 2 2","P 4 2 2","P422","P 4 2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z"]],[90,"P 4 21 2","P 4 21 2","P4212","P 4ab 2ab",!0,["x,y,z","-y+1/2,x+1/2,z","-x,-y,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y,-x,-z","-x+1/2,y+1/2,-z","y,x,-z"]],[91,"P 41 2 2","P 41 2 2","P4122","P 4w 2c",!0,["x,y,z","-y,x,z+1/4","-x,-y,z+1/2","y,-x,z+3/4","x,-y,-z+1/2","-y,-x,-z+1/4","-x,y,-z","y,x,-z+3/4"]],[92,"P 41 21 2","P 41 21 2","P41212","P 4abw 2nw",!0,["x,y,z","-y+1/2,x+1/2,z+1/4","-x,-y,z+1/2","y+1/2,-x+1/2,z+3/4","x+1/2,-y+1/2,-z+3/4","-y,-x,-z+1/2","-x+1/2,y+1/2,-z+1/4","y,x,-z"]],[93,"P 42 2 2","P 42 2 2","P4222","P 4c 2",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","x,-y,-z","-y,-x,-z+1/2","-x,y,-z","y,x,-z+1/2"]],[94,"P 42 21 2","P 42 21 2","P42212","P 4n 2n",!0,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y,-x,-z","-x+1/2,y+1/2,-z+1/2","y,x,-z"]],[95,"P 43 2 2","P 43 2 2","P4322","P 4cw 2c",!0,["x,y,z","-y,x,z+3/4","-x,-y,z+1/2","y,-x,z+1/4","x,-y,-z+1/2","-y,-x,-z+3/4","-x,y,-z","y,x,-z+1/4"]],[96,"P 43 21 2","P 43 21 2","P43212","P 4nw 2abw",!0,["x,y,z","-y+1/2,x+1/2,z+3/4","-x,-y,z+1/2","y+1/2,-x+1/2,z+1/4","x+1/2,-y+1/2,-z+1/4","-y,-x,-z+1/2","-x+1/2,y+1/2,-z+3/4","y,x,-z"]],[97,"I 4 2 2","I 4 2 2","I422","I 4 2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2"]],[98,"I 41 2 2","I 41 2 2","I4122","I 4bw 2bw",!0,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","x,-y+1/2,-z+1/4","-y,-x,-z","-x+1/2,y,-z+3/4","y+1/2,x+1/2,-z+1/2","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","x+1/2,-y,-z+3/4","-y+1/2,-x+1/2,-z+1/2","-x,y+1/2,-z+1/4","y,x,-z"]],[99,"P 4 m m","P 4 m m","P4mm","P 4 -2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,y,z","y,x,z","x,-y,z","-y,-x,z"]],[100,"P 4 b m","P 4 b m","P4bm","P 4 -2ab",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]],[101,"P 42 c m","P 42 c m","P42cm","P 4c -2c",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","-x,y,z+1/2","y,x,z","x,-y,z+1/2","-y,-x,z"]],[102,"P 42 n m","P 42 n m","P42nm","P 4n -2n",!0,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","-x+1/2,y+1/2,z+1/2","y,x,z","x+1/2,-y+1/2,z+1/2","-y,-x,z"]],[103,"P 4 c c","P 4 c c","P4cc","P 4 -2c",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,y,z+1/2","y,x,z+1/2","x,-y,z+1/2","-y,-x,z+1/2"]],[104,"P 4 n c","P 4 n c","P4nc","P 4 -2n",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[105,"P 42 m c","P 42 m c","P42mc","P 4c -2",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","-x,y,z","y,x,z+1/2","x,-y,z","-y,-x,z+1/2"]],[106,"P 42 b c","P 42 b c","P42bc","P 4c -2ab",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","-x+1/2,y+1/2,z","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z+1/2"]],[107,"I 4 m m","I 4 m m","I4mm","I 4 -2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[108,"I 4 c m","I 4 c m","I4cm","I 4 -2c",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","-x,y,z+1/2","y,x,z+1/2","x,-y,z+1/2","-y,-x,z+1/2","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]],[109,"I 41 m d","I 41 m d","I41md","I 4bw -2",!0,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","-x,y,z","y,x+1/2,z+1/4","x+1/2,-y+1/2,z+1/2","-y+1/2,-x,z+3/4","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","-x+1/2,y+1/2,z+1/2","y+1/2,x,z+3/4","x,-y,z","-y,-x+1/2,z+1/4"]],[110,"I 41 c d","I 41 c d","I41cd","I 4bw -2c",!0,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","-x,y,z+1/2","y,x+1/2,z+3/4","x+1/2,-y+1/2,z","-y+1/2,-x,z+1/4","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","-x+1/2,y+1/2,z","y+1/2,x,z+1/4","x,-y,z+1/2","-y,-x+1/2,z+3/4"]],[111,"P -4 2 m","P -4 2 m","P-42m","P -4 2",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z"]],[112,"P -4 2 c","P -4 2 c","P-42c","P -4 2c",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z+1/2","y,x,z+1/2","-x,y,-z+1/2","-y,-x,z+1/2"]],[113,"P -4 21 m","P -4 21 m","P-421m","P -4 2ab",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x+1/2,-y+1/2,-z","y+1/2,x+1/2,z","-x+1/2,y+1/2,-z","-y+1/2,-x+1/2,z"]],[114,"P -4 21 c","P -4 21 c","P-421c","P -4 2n",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x+1/2,-y+1/2,-z+1/2","y+1/2,x+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2","-y+1/2,-x+1/2,z+1/2"]],[115,"P -4 m 2","P -4 m 2","P-4m2","P -4 -2",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x,y,z","-y,-x,-z","x,-y,z","y,x,-z"]],[116,"P -4 c 2","P -4 c 2","P-4c2","P -4 -2c",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x,y,z+1/2","-y,-x,-z+1/2","x,-y,z+1/2","y,x,-z+1/2"]],[117,"P -4 b 2","P -4 b 2","P-4b2","P -4 -2ab",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x+1/2,y+1/2,z","-y+1/2,-x+1/2,-z","x+1/2,-y+1/2,z","y+1/2,x+1/2,-z"]],[118,"P -4 n 2","P -4 n 2","P-4n2","P -4 -2n",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x+1/2,y+1/2,z+1/2","-y+1/2,-x+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2","y+1/2,x+1/2,-z+1/2"]],[119,"I -4 m 2","I -4 m 2","I-4m2","I -4 -2",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x,y,z","-y,-x,-z","x,-y,z","y,x,-z","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","-y+1/2,-x+1/2,-z+1/2","x+1/2,-y+1/2,z+1/2","y+1/2,x+1/2,-z+1/2"]],[120,"I -4 c 2","I -4 c 2","I-4c2","I -4 -2c",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x,y,z+1/2","-y,-x,-z+1/2","x,-y,z+1/2","y,x,-z+1/2","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z","-y+1/2,-x+1/2,-z","x+1/2,-y+1/2,z","y+1/2,x+1/2,-z"]],[121,"I -4 2 m","I -4 2 m","I-42m","I -4 2",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","y+1/2,x+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2","-y+1/2,-x+1/2,z+1/2"]],[122,"I -4 2 d","I -4 2 d","I-42d","I -4 2bw",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y+1/2,-z+1/4","y,x+1/2,z+1/4","-x,y+1/2,-z+1/4","-y,-x+1/2,z+1/4","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","x+1/2,-y,-z+3/4","y+1/2,x,z+3/4","-x+1/2,y,-z+3/4","-y+1/2,-x,z+3/4"]],[123,"P 4/m m m","P 4/m m m","P4/mmm","-P 4 2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z"]],[124,"P 4/m c c","P 4/m c c","P4/mcc","-P 4 2c",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z+1/2","-y,-x,-z+1/2","-x,y,-z+1/2","y,x,-z+1/2","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z+1/2","y,x,z+1/2","x,-y,z+1/2","-y,-x,z+1/2"]],[125,"P 4/n b m","P 4/n b m:1","P4/nbm","P 4 2 -1ab",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","-x+1/2,-y+1/2,-z","y+1/2,-x+1/2,-z","x+1/2,y+1/2,-z","-y+1/2,x+1/2,-z","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]],[125,"P 4/n b m","P 4/n b m:2","P4/nbm","-P 4a 2b",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y,-z","y,x,-z","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y,z","-y,-x,z"]],[126,"P 4/n n c","P 4/n n c:1","P4/nnc","P 4 2 -1n",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[126,"P 4/n n c","P 4/n n c:2","P4/nnc","-P 4a 2bc",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y,-z+1/2","y,x,-z+1/2","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y,z+1/2","-y,-x,z+1/2"]],[127,"P 4/m b m","P 4/m b m","P4/mbm","-P 4 2ab",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]],[128,"P 4/m n c","P 4/m n c","P4/mnc","-P 4 2n",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x+1/2,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[129,"P 4/n m m","P 4/n m m:1","P4/nmm","P 4ab 2ab -1ab",!1,["x,y,z","-y+1/2,x+1/2,z","-x,-y,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y,-x,-z","-x+1/2,y+1/2,-z","y,x,-z","-x+1/2,-y+1/2,-z","y,-x,-z","x+1/2,y+1/2,-z","-y,x,-z","-x,y,z","y+1/2,x+1/2,z","x,-y,z","-y+1/2,-x+1/2,z"]],[129,"P 4/n m m","P 4/n m m:2","P4/nmm","-P 4a 2a",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x+1/2,-y,-z","-y,-x,-z","-x,y+1/2,-z","y+1/2,x+1/2,-z","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x+1/2,y,z","y,x,z","x,-y+1/2,z","-y+1/2,-x+1/2,z"]],[130,"P 4/n c c","P 4/n c c:1","P4/ncc","P 4ab 2n -1ab",!1,["x,y,z","-y+1/2,x+1/2,z","-x,-y,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z+1/2","-y,-x,-z+1/2","-x+1/2,y+1/2,-z+1/2","y,x,-z+1/2","-x+1/2,-y+1/2,-z","y,-x,-z","x+1/2,y+1/2,-z","-y,x,-z","-x,y,z+1/2","y+1/2,x+1/2,z+1/2","x,-y,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[130,"P 4/n c c","P 4/n c c:2","P4/ncc","-P 4a 2ac",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x+1/2,-y,-z+1/2","-y,-x,-z+1/2","-x,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x+1/2,y,z+1/2","y,x,z+1/2","x,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[131,"P 42/m m c","P 42/m m c","P42/mmc","-P 4c 2",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","x,-y,-z","-y,-x,-z+1/2","-x,y,-z","y,x,-z+1/2","-x,-y,-z","y,-x,-z+1/2","x,y,-z","-y,x,-z+1/2","-x,y,z","y,x,z+1/2","x,-y,z","-y,-x,z+1/2"]],[132,"P 42/m c m","P 42/m c m","P42/mcm","-P 4c 2c",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","x,-y,-z+1/2","-y,-x,-z","-x,y,-z+1/2","y,x,-z","-x,-y,-z","y,-x,-z+1/2","x,y,-z","-y,x,-z+1/2","-x,y,z+1/2","y,x,z","x,-y,z+1/2","-y,-x,z"]],[133,"P 42/n b c","P 42/n b c:1","P42/nbc","P 4n 2c -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x,-y,-z+1/2","-y+1/2,-x+1/2,-z","-x,y,-z+1/2","y+1/2,x+1/2,-z","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z","-x+1/2,y+1/2,z","y,x,z+1/2","x+1/2,-y+1/2,z","-y,-x,z+1/2"]],[133,"P 42/n b c","P 42/n b c:2","P42/nbc","-P 4ac 2b",!0,["x,y,z","-y+1/2,x,z+1/2","-x+1/2,-y+1/2,z","y,-x+1/2,z+1/2","x,-y+1/2,-z","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y,-z","y,x,-z+1/2","-x,-y,-z","y+1/2,-x,-z+1/2","x+1/2,y+1/2,-z","-y,x+1/2,-z+1/2","-x,y+1/2,z","y+1/2,x+1/2,z+1/2","x+1/2,-y,z","-y,-x,z+1/2"]],[134,"P 42/n n m","P 42/n n m:1","P42/nnm","P 4n 2 -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x,-y,-z","-y+1/2,-x+1/2,-z+1/2","-x,y,-z","y+1/2,x+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z","-x+1/2,y+1/2,z+1/2","y,x,z","x+1/2,-y+1/2,z+1/2","-y,-x,z"]],[134,"P 42/n n m","P 42/n n m:2","P42/nnm","-P 4ac 2bc",!0,["x,y,z","-y+1/2,x,z+1/2","-x+1/2,-y+1/2,z","y,-x+1/2,z+1/2","x,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z","-x+1/2,y,-z+1/2","y,x,-z","-x,-y,-z","y+1/2,-x,-z+1/2","x+1/2,y+1/2,-z","-y,x+1/2,-z+1/2","-x,y+1/2,z+1/2","y+1/2,x+1/2,z","x+1/2,-y,z+1/2","-y,-x,z"]],[135,"P 42/m b c","P 42/m b c","P42/mbc","-P 4c 2ab",!0,["x,y,z","-y,x,z+1/2","-x,-y,z","y,-x,z+1/2","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z+1/2","-x,-y,-z","y,-x,-z+1/2","x,y,-z","-y,x,-z+1/2","-x+1/2,y+1/2,z","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z+1/2"]],[136,"P 42/m n m","P 42/m n m","P42/mnm","-P 4n 2n",!0,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y,-x,-z","-x+1/2,y+1/2,-z+1/2","y,x,-z","-x,-y,-z","y+1/2,-x+1/2,-z+1/2","x,y,-z","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","y,x,z","x+1/2,-y+1/2,z+1/2","-y,-x,z"]],[137,"P 42/n m c","P 42/n m c:1","P42/nmc","P 4n 2n -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y,-x,-z","-x+1/2,y+1/2,-z+1/2","y,x,-z","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z","-x,y,z","y+1/2,x+1/2,z+1/2","x,-y,z","-y+1/2,-x+1/2,z+1/2"]],[137,"P 42/n m c","P 42/n m c:2","P42/nmc","-P 4ac 2a",!0,["x,y,z","-y+1/2,x,z+1/2","-x+1/2,-y+1/2,z","y,-x+1/2,z+1/2","x+1/2,-y,-z","-y,-x,-z+1/2","-x,y+1/2,-z","y+1/2,x+1/2,-z+1/2","-x,-y,-z","y+1/2,-x,-z+1/2","x+1/2,y+1/2,-z","-y,x+1/2,-z+1/2","-x+1/2,y,z","y,x,z+1/2","x,-y+1/2,z","-y+1/2,-x+1/2,z+1/2"]],[138,"P 42/n c m","P 42/n c m:1","P42/ncm","P 4n 2ab -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z","-y,-x,-z+1/2","-x+1/2,y+1/2,-z","y,x,-z+1/2","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z","-x,y,z+1/2","y+1/2,x+1/2,z","x,-y,z+1/2","-y+1/2,-x+1/2,z"]],[138,"P 42/n c m","P 42/n c m:2","P42/ncm","-P 4ac 2ac",!0,["x,y,z","-y+1/2,x,z+1/2","-x+1/2,-y+1/2,z","y,-x+1/2,z+1/2","x+1/2,-y,-z+1/2","-y,-x,-z","-x,y+1/2,-z+1/2","y+1/2,x+1/2,-z","-x,-y,-z","y+1/2,-x,-z+1/2","x+1/2,y+1/2,-z","-y,x+1/2,-z+1/2","-x+1/2,y,z+1/2","y,x,z","x,-y+1/2,z+1/2","-y+1/2,-x+1/2,z"]],[139,"I 4/m m m","I 4/m m m","I4/mmm","-I 4 2",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2"]],[140,"I 4/m c m","I 4/m c m","I4/mcm","-I 4 2c",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z+1/2","-y,-x,-z+1/2","-x,y,-z+1/2","y,x,-z+1/2","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z+1/2","y,x,z+1/2","x,-y,z+1/2","-y,-x,z+1/2","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]],[141,"I 41/a m d","I 41/a m d:1","I41/amd","I 4bw 2bw -1bw",!1,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","x,-y+1/2,-z+1/4","-y,-x,-z","-x+1/2,y,-z+3/4","y+1/2,x+1/2,-z+1/2","-x,-y+1/2,-z+1/4","y,-x,-z","x+1/2,y,-z+3/4","-y+1/2,x+1/2,-z+1/2","-x,y,z","y,x+1/2,z+1/4","x+1/2,-y+1/2,z+1/2","-y+1/2,-x,z+3/4","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","x+1/2,-y,-z+3/4","-y+1/2,-x+1/2,-z+1/2","-x,y+1/2,-z+1/4","y,x,-z","-x+1/2,-y,-z+3/4","y+1/2,-x+1/2,-z+1/2","x,y+1/2,-z+1/4","-y,x,-z","-x+1/2,y+1/2,z+1/2","y+1/2,x,z+3/4","x,-y,z","-y,-x+1/2,z+1/4"]],[141,"I 41/a m d","I 41/a m d:2","I41/amd","-I 4bd 2",!0,["x,y,z","-y+1/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+1/4,z+3/4","x,-y,-z","-y+1/4,-x+1/4,-z+3/4","-x+1/2,y,-z+1/2","y+1/4,x+3/4,-z+1/4","-x,-y,-z","y+3/4,-x+1/4,-z+3/4","x+1/2,y,-z+1/2","-y+3/4,x+3/4,-z+1/4","-x,y,z","y+3/4,x+3/4,z+1/4","x+1/2,-y,z+1/2","-y+3/4,-x+1/4,z+3/4","x+1/2,y+1/2,z+1/2","-y+3/4,x+1/4,z+3/4","-x,-y+1/2,z","y+3/4,-x+3/4,z+1/4","x+1/2,-y+1/2,-z+1/2","-y+3/4,-x+3/4,-z+1/4","-x,y+1/2,-z","y+3/4,x+1/4,-z+3/4","-x+1/2,-y+1/2,-z+1/2","y+1/4,-x+3/4,-z+1/4","x,y+1/2,-z","-y+1/4,x+1/4,-z+3/4","-x+1/2,y+1/2,z+1/2","y+1/4,x+1/4,z+3/4","x,-y+1/2,z","-y+1/4,-x+3/4,z+1/4"]],[142,"I 41/a c d","I 41/a c d:1","I41/acd","I 4bw 2aw -1bw",!1,["x,y,z","-y,x+1/2,z+1/4","-x+1/2,-y+1/2,z+1/2","y+1/2,-x,z+3/4","x+1/2,-y,-z+1/4","-y+1/2,-x+1/2,-z","-x,y+1/2,-z+3/4","y,x,-z+1/2","-x,-y+1/2,-z+1/4","y,-x,-z","x+1/2,y,-z+3/4","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z","y+1/2,x,z+1/4","x,-y,z+1/2","-y,-x+1/2,z+3/4","x+1/2,y+1/2,z+1/2","-y+1/2,x,z+3/4","-x,-y,z","y,-x+1/2,z+1/4","x,-y+1/2,-z+3/4","-y,-x,-z+1/2","-x+1/2,y,-z+1/4","y+1/2,x+1/2,-z","-x+1/2,-y,-z+3/4","y+1/2,-x+1/2,-z+1/2","x,y+1/2,-z+1/4","-y,x,-z","-x,y,z+1/2","y,x+1/2,z+3/4","x+1/2,-y+1/2,z","-y+1/2,-x,z+1/4"]],[142,"I 41/a c d","I 41/a c d:2","I41/acd","-I 4bd 2c",!0,["x,y,z","-y+1/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+1/4,z+3/4","x,-y,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x+1/2,y,-z","y+1/4,x+3/4,-z+3/4","-x,-y,-z","y+3/4,-x+1/4,-z+3/4","x+1/2,y,-z+1/2","-y+3/4,x+3/4,-z+1/4","-x,y,z+1/2","y+3/4,x+3/4,z+3/4","x+1/2,-y,z","-y+3/4,-x+1/4,z+1/4","x+1/2,y+1/2,z+1/2","-y+3/4,x+1/4,z+3/4","-x,-y+1/2,z","y+3/4,-x+3/4,z+1/4","x+1/2,-y+1/2,-z","-y+3/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+1/4,-z+1/4","-x+1/2,-y+1/2,-z+1/2","y+1/4,-x+3/4,-z+1/4","x,y+1/2,-z","-y+1/4,x+1/4,-z+3/4","-x+1/2,y+1/2,z","y+1/4,x+1/4,z+1/4","x,-y+1/2,z+1/2","-y+1/4,-x+3/4,z+3/4"]],[143,"P 3","P 3","P3","P 3",!0,["x,y,z","-y,x-y,z","-x+y,-x,z"]],[144,"P 31","P 31","P31","P 31",!0,["x,y,z","-y,x-y,z+1/3","-x+y,-x,z+2/3"]],[145,"P 32","P 32","P32","P 32",!0,["x,y,z","-y,x-y,z+2/3","-x+y,-x,z+1/3"]],[146,"R 3","R 3:H","H3","R 3",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3"]],[146,"R 3","R 3:R","R3","P 3*",!1,["x,y,z","z,x,y","y,z,x"]],[147,"P -3","P -3","P-3","-P 3",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-x,-y,-z","y,-x+y,-z","x-y,x,-z"]],[148,"R -3","R -3:H","H-3","-R 3",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-x,-y,-z","y,-x+y,-z","x-y,x,-z","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","-x+2/3,-y+1/3,-z+1/3","y+2/3,-x+y+1/3,-z+1/3","x-y+2/3,x+1/3,-z+1/3","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","-x+1/3,-y+2/3,-z+2/3","y+1/3,-x+y+2/3,-z+2/3","x-y+1/3,x+2/3,-z+2/3"]],[148,"R -3","R -3:R","R-3","-P 3*",!1,["x,y,z","z,x,y","y,z,x","-x,-y,-z","-z,-x,-y","-y,-z,-x"]],[149,"P 3 1 2","P 3 1 2","P312","P 3 2",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,-z","-x+y,y,-z","x,x-y,-z"]],[150,"P 3 2 1","P 3 2 1","P321",'P 3 2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z","x-y,-y,-z","-x,-x+y,-z"]],[151,"P 31 1 2","P 31 1 2","P3112","P 31 2 (0 0 4)",!0,["x,y,z","-y,x-y,z+1/3","-x+y,-x,z+2/3","-y,-x,-z+2/3","-x+y,y,-z+1/3","x,x-y,-z"]],[152,"P 31 2 1","P 31 2 1","P3121",'P 31 2"',!0,["x,y,z","-y,x-y,z+1/3","-x+y,-x,z+2/3","y,x,-z","x-y,-y,-z+2/3","-x,-x+y,-z+1/3"]],[153,"P 32 1 2","P 32 1 2","P3212","P 32 2 (0 0 2)",!0,["x,y,z","-y,x-y,z+2/3","-x+y,-x,z+1/3","-y,-x,-z+1/3","-x+y,y,-z+2/3","x,x-y,-z"]],[154,"P 32 2 1","P 32 2 1","P3221",'P 32 2"',!0,["x,y,z","-y,x-y,z+2/3","-x+y,-x,z+1/3","y,x,-z","x-y,-y,-z+1/3","-x,-x+y,-z+2/3"]],[155,"R 3 2","R 3 2:H","H32",'R 3 2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z","x-y,-y,-z","-x,-x+y,-z","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","y+2/3,x+1/3,-z+1/3","x-y+2/3,-y+1/3,-z+1/3","-x+2/3,-x+y+1/3,-z+1/3","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","y+1/3,x+2/3,-z+2/3","x-y+1/3,-y+2/3,-z+2/3","-x+1/3,-x+y+2/3,-z+2/3"]],[155,"R 3 2","R 3 2:R","R32","P 3* 2",!1,["x,y,z","z,x,y","y,z,x","-y,-x,-z","-x,-z,-y","-z,-y,-x"]],[156,"P 3 m 1","P 3 m 1","P3m1",'P 3 -2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,z","-x+y,y,z","x,x-y,z"]],[157,"P 3 1 m","P 3 1 m","P31m","P 3 -2",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,z","x-y,-y,z","-x,-x+y,z"]],[158,"P 3 c 1","P 3 c 1","P3c1",'P 3 -2"c',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,z+1/2","-x+y,y,z+1/2","x,x-y,z+1/2"]],[159,"P 3 1 c","P 3 1 c","P31c","P 3 -2c",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,z+1/2","x-y,-y,z+1/2","-x,-x+y,z+1/2"]],[160,"R 3 m","R 3 m:H","H3m",'R 3 -2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,z","-x+y,y,z","x,x-y,z","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","-y+2/3,-x+1/3,z+1/3","-x+y+2/3,y+1/3,z+1/3","x+2/3,x-y+1/3,z+1/3","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","-y+1/3,-x+2/3,z+2/3","-x+y+1/3,y+2/3,z+2/3","x+1/3,x-y+2/3,z+2/3"]],[160,"R 3 m","R 3 m:R","R3m","P 3* -2",!1,["x,y,z","z,x,y","y,z,x","y,x,z","x,z,y","z,y,x"]],[161,"R 3 c","R 3 c:H","H3c",'R 3 -2"c',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,z+1/2","-x+y,y,z+1/2","x,x-y,z+1/2","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","-y+2/3,-x+1/3,z+5/6","-x+y+2/3,y+1/3,z+5/6","x+2/3,x-y+1/3,z+5/6","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","-y+1/3,-x+2/3,z+1/6","-x+y+1/3,y+2/3,z+1/6","x+1/3,x-y+2/3,z+1/6"]],[161,"R 3 c","R 3 c:R","R3c","P 3* -2n",!1,["x,y,z","z,x,y","y,z,x","y+1/2,x+1/2,z+1/2","x+1/2,z+1/2,y+1/2","z+1/2,y+1/2,x+1/2"]],[162,"P -3 1 m","P -3 1 m","P-31m","-P 3 2",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,-z","-x+y,y,-z","x,x-y,-z","-x,-y,-z","y,-x+y,-z","x-y,x,-z","y,x,z","x-y,-y,z","-x,-x+y,z"]],[163,"P -3 1 c","P -3 1 c","P-31c","-P 3 2c",!0,["x,y,z","-y,x-y,z","-x+y,-x,z","-y,-x,-z+1/2","-x+y,y,-z+1/2","x,x-y,-z+1/2","-x,-y,-z","y,-x+y,-z","x-y,x,-z","y,x,z+1/2","x-y,-y,z+1/2","-x,-x+y,z+1/2"]],[164,"P -3 m 1","P -3 m 1","P-3m1",'-P 3 2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z","x-y,-y,-z","-x,-x+y,-z","-x,-y,-z","y,-x+y,-z","x-y,x,-z","-y,-x,z","-x+y,y,z","x,x-y,z"]],[165,"P -3 c 1","P -3 c 1","P-3c1",'-P 3 2"c',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z+1/2","x-y,-y,-z+1/2","-x,-x+y,-z+1/2","-x,-y,-z","y,-x+y,-z","x-y,x,-z","-y,-x,z+1/2","-x+y,y,z+1/2","x,x-y,z+1/2"]],[166,"R -3 m","R -3 m:H","H-3m",'-R 3 2"',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z","x-y,-y,-z","-x,-x+y,-z","-x,-y,-z","y,-x+y,-z","x-y,x,-z","-y,-x,z","-x+y,y,z","x,x-y,z","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","y+2/3,x+1/3,-z+1/3","x-y+2/3,-y+1/3,-z+1/3","-x+2/3,-x+y+1/3,-z+1/3","-x+2/3,-y+1/3,-z+1/3","y+2/3,-x+y+1/3,-z+1/3","x-y+2/3,x+1/3,-z+1/3","-y+2/3,-x+1/3,z+1/3","-x+y+2/3,y+1/3,z+1/3","x+2/3,x-y+1/3,z+1/3","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","y+1/3,x+2/3,-z+2/3","x-y+1/3,-y+2/3,-z+2/3","-x+1/3,-x+y+2/3,-z+2/3","-x+1/3,-y+2/3,-z+2/3","y+1/3,-x+y+2/3,-z+2/3","x-y+1/3,x+2/3,-z+2/3","-y+1/3,-x+2/3,z+2/3","-x+y+1/3,y+2/3,z+2/3","x+1/3,x-y+2/3,z+2/3"]],[166,"R -3 m","R -3 m:R","R-3m","-P 3* 2",!1,["x,y,z","z,x,y","y,z,x","-y,-x,-z","-x,-z,-y","-z,-y,-x","-x,-y,-z","-z,-x,-y","-y,-z,-x","y,x,z","x,z,y","z,y,x"]],[167,"R -3 c","R -3 c:H","H-3c",'-R 3 2"c',!0,["x,y,z","-y,x-y,z","-x+y,-x,z","y,x,-z+1/2","x-y,-y,-z+1/2","-x,-x+y,-z+1/2","-x,-y,-z","y,-x+y,-z","x-y,x,-z","-y,-x,z+1/2","-x+y,y,z+1/2","x,x-y,z+1/2","x+2/3,y+1/3,z+1/3","-y+2/3,x-y+1/3,z+1/3","-x+y+2/3,-x+1/3,z+1/3","y+2/3,x+1/3,-z+5/6","x-y+2/3,-y+1/3,-z+5/6","-x+2/3,-x+y+1/3,-z+5/6","-x+2/3,-y+1/3,-z+1/3","y+2/3,-x+y+1/3,-z+1/3","x-y+2/3,x+1/3,-z+1/3","-y+2/3,-x+1/3,z+5/6","-x+y+2/3,y+1/3,z+5/6","x+2/3,x-y+1/3,z+5/6","x+1/3,y+2/3,z+2/3","-y+1/3,x-y+2/3,z+2/3","-x+y+1/3,-x+2/3,z+2/3","y+1/3,x+2/3,-z+1/6","x-y+1/3,-y+2/3,-z+1/6","-x+1/3,-x+y+2/3,-z+1/6","-x+1/3,-y+2/3,-z+2/3","y+1/3,-x+y+2/3,-z+2/3","x-y+1/3,x+2/3,-z+2/3","-y+1/3,-x+2/3,z+1/6","-x+y+1/3,y+2/3,z+1/6","x+1/3,x-y+2/3,z+1/6"]],[167,"R -3 c","R -3 c:R","R-3c","-P 3* 2n",!1,["x,y,z","z,x,y","y,z,x","-y+1/2,-x+1/2,-z+1/2","-x+1/2,-z+1/2,-y+1/2","-z+1/2,-y+1/2,-x+1/2","-x,-y,-z","-z,-x,-y","-y,-z,-x","y+1/2,x+1/2,z+1/2","x+1/2,z+1/2,y+1/2","z+1/2,y+1/2,x+1/2"]],[168,"P 6","P 6","P6","P 6",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z"]],[169,"P 61","P 61","P61","P 61",!0,["x,y,z","x-y,x,z+1/6","-y,x-y,z+1/3","-x,-y,z+1/2","-x+y,-x,z+2/3","y,-x+y,z+5/6"]],[170,"P 65","P 65","P65","P 65",!0,["x,y,z","x-y,x,z+5/6","-y,x-y,z+2/3","-x,-y,z+1/2","-x+y,-x,z+1/3","y,-x+y,z+1/6"]],[171,"P 62","P 62","P62","P 62",!0,["x,y,z","x-y,x,z+1/3","-y,x-y,z+2/3","-x,-y,z","-x+y,-x,z+1/3","y,-x+y,z+2/3"]],[172,"P 64","P 64","P64","P 64",!0,["x,y,z","x-y,x,z+2/3","-y,x-y,z+1/3","-x,-y,z","-x+y,-x,z+2/3","y,-x+y,z+1/3"]],[173,"P 63","P 63","P63","P 6c",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2"]],[174,"P -6","P -6","P-6","P -6",!0,["x,y,z","-x+y,-x,-z","-y,x-y,z","x,y,-z","-x+y,-x,z","-y,x-y,-z"]],[175,"P 6/m","P 6/m","P6/m","-P 6",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","-x,-y,-z","-x+y,-x,-z","y,-x+y,-z","x,y,-z","x-y,x,-z","-y,x-y,-z"]],[176,"P 63/m","P 63/m","P63/m","-P 6c",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","-x,-y,-z","-x+y,-x,-z+1/2","y,-x+y,-z","x,y,-z+1/2","x-y,x,-z","-y,x-y,-z+1/2"]],[177,"P 6 2 2","P 6 2 2","P622","P 6 2",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","-y,-x,-z","-x,-x+y,-z","-x+y,y,-z","y,x,-z","x,x-y,-z","x-y,-y,-z"]],[178,"P 61 2 2","P 61 2 2","P6122","P 61 2 (0 0 5)",!0,["x,y,z","x-y,x,z+1/6","-y,x-y,z+1/3","-x,-y,z+1/2","-x+y,-x,z+2/3","y,-x+y,z+5/6","-y,-x,-z+5/6","-x,-x+y,-z+2/3","-x+y,y,-z+1/2","y,x,-z+1/3","x,x-y,-z+1/6","x-y,-y,-z"]],[179,"P 65 2 2","P 65 2 2","P6522","P 65 2 (0 0 1)",!0,["x,y,z","x-y,x,z+5/6","-y,x-y,z+2/3","-x,-y,z+1/2","-x+y,-x,z+1/3","y,-x+y,z+1/6","-y,-x,-z+1/6","-x,-x+y,-z+1/3","-x+y,y,-z+1/2","y,x,-z+2/3","x,x-y,-z+5/6","x-y,-y,-z"]],[180,"P 62 2 2","P 62 2 2","P6222","P 62 2 (0 0 4)",!0,["x,y,z","x-y,x,z+1/3","-y,x-y,z+2/3","-x,-y,z","-x+y,-x,z+1/3","y,-x+y,z+2/3","-y,-x,-z+2/3","-x,-x+y,-z+1/3","-x+y,y,-z","y,x,-z+2/3","x,x-y,-z+1/3","x-y,-y,-z"]],[181,"P 64 2 2","P 64 2 2","P6422","P 64 2 (0 0 2)",!0,["x,y,z","x-y,x,z+2/3","-y,x-y,z+1/3","-x,-y,z","-x+y,-x,z+2/3","y,-x+y,z+1/3","-y,-x,-z+1/3","-x,-x+y,-z+2/3","-x+y,y,-z","y,x,-z+1/3","x,x-y,-z+2/3","x-y,-y,-z"]],[182,"P 63 2 2","P 63 2 2","P6322","P 6c 2c",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","-y,-x,-z+1/2","-x,-x+y,-z","-x+y,y,-z+1/2","y,x,-z","x,x-y,-z+1/2","x-y,-y,-z"]],[183,"P 6 m m","P 6 m m","P6mm","P 6 -2",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","y,x,z","x,x-y,z","x-y,-y,z","-y,-x,z","-x,-x+y,z","-x+y,y,z"]],[184,"P 6 c c","P 6 c c","P6cc","P 6 -2c",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","y,x,z+1/2","x,x-y,z+1/2","x-y,-y,z+1/2","-y,-x,z+1/2","-x,-x+y,z+1/2","-x+y,y,z+1/2"]],[185,"P 63 c m","P 63 c m","P63cm","P 6c -2",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","y,x,z","x,x-y,z+1/2","x-y,-y,z","-y,-x,z+1/2","-x,-x+y,z","-x+y,y,z+1/2"]],[186,"P 63 m c","P 63 m c","P63mc","P 6c -2c",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","y,x,z+1/2","x,x-y,z","x-y,-y,z+1/2","-y,-x,z","-x,-x+y,z+1/2","-x+y,y,z"]],[187,"P -6 m 2","P -6 m 2","P-6m2","P -6 2",!0,["x,y,z","-x+y,-x,-z","-y,x-y,z","x,y,-z","-x+y,-x,z","-y,x-y,-z","-y,-x,-z","x,x-y,z","-x+y,y,-z","-y,-x,z","x,x-y,-z","-x+y,y,z"]],[188,"P -6 c 2","P -6 c 2","P-6c2","P -6c 2",!0,["x,y,z","-x+y,-x,-z+1/2","-y,x-y,z","x,y,-z+1/2","-x+y,-x,z","-y,x-y,-z+1/2","-y,-x,-z","x,x-y,z+1/2","-x+y,y,-z","-y,-x,z+1/2","x,x-y,-z","-x+y,y,z+1/2"]],[189,"P -6 2 m","P -6 2 m","P-62m","P -6 -2",!0,["x,y,z","-x+y,-x,-z","-y,x-y,z","x,y,-z","-x+y,-x,z","-y,x-y,-z","y,x,z","-x,-x+y,-z","x-y,-y,z","y,x,-z","-x,-x+y,z","x-y,-y,-z"]],[190,"P -6 2 c","P -6 2 c","P-62c","P -6c -2c",!0,["x,y,z","-x+y,-x,-z+1/2","-y,x-y,z","x,y,-z+1/2","-x+y,-x,z","-y,x-y,-z+1/2","y,x,z+1/2","-x,-x+y,-z","x-y,-y,z+1/2","y,x,-z","-x,-x+y,z+1/2","x-y,-y,-z"]],[191,"P 6/m m m","P 6/m m m","P6/mmm","-P 6 2",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","-y,-x,-z","-x,-x+y,-z","-x+y,y,-z","y,x,-z","x,x-y,-z","x-y,-y,-z","-x,-y,-z","-x+y,-x,-z","y,-x+y,-z","x,y,-z","x-y,x,-z","-y,x-y,-z","y,x,z","x,x-y,z","x-y,-y,z","-y,-x,z","-x,-x+y,z","-x+y,y,z"]],[192,"P 6/m c c","P 6/m c c","P6/mcc","-P 6 2c",!0,["x,y,z","x-y,x,z","-y,x-y,z","-x,-y,z","-x+y,-x,z","y,-x+y,z","-y,-x,-z+1/2","-x,-x+y,-z+1/2","-x+y,y,-z+1/2","y,x,-z+1/2","x,x-y,-z+1/2","x-y,-y,-z+1/2","-x,-y,-z","-x+y,-x,-z","y,-x+y,-z","x,y,-z","x-y,x,-z","-y,x-y,-z","y,x,z+1/2","x,x-y,z+1/2","x-y,-y,z+1/2","-y,-x,z+1/2","-x,-x+y,z+1/2","-x+y,y,z+1/2"]],[193,"P 63/m c m","P 63/m c m","P63/mcm","-P 6c 2",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","-y,-x,-z","-x,-x+y,-z+1/2","-x+y,y,-z","y,x,-z+1/2","x,x-y,-z","x-y,-y,-z+1/2","-x,-y,-z","-x+y,-x,-z+1/2","y,-x+y,-z","x,y,-z+1/2","x-y,x,-z","-y,x-y,-z+1/2","y,x,z","x,x-y,z+1/2","x-y,-y,z","-y,-x,z+1/2","-x,-x+y,z","-x+y,y,z+1/2"]],[194,"P 63/m m c","P 63/m m c","P63/mmc","-P 6c 2c",!0,["x,y,z","x-y,x,z+1/2","-y,x-y,z","-x,-y,z+1/2","-x+y,-x,z","y,-x+y,z+1/2","-y,-x,-z+1/2","-x,-x+y,-z","-x+y,y,-z+1/2","y,x,-z","x,x-y,-z+1/2","x-y,-y,-z","-x,-y,-z","-x+y,-x,-z+1/2","y,-x+y,-z","x,y,-z+1/2","x-y,x,-z","-y,x-y,-z+1/2","y,x,z+1/2","x,x-y,z","x-y,-y,z+1/2","-y,-x,z","-x,-x+y,z+1/2","-x+y,y,z"]],[195,"P 2 3","P 2 3","P23","P 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x"]],[196,"F 2 3","F 2 3","F23","F 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","z,x+1/2,y+1/2","z,-x+1/2,-y+1/2","-z,x+1/2,-y+1/2","-z,-x+1/2,y+1/2","y,z+1/2,x+1/2","-y,z+1/2,-x+1/2","-y,-z+1/2,x+1/2","y,-z+1/2,-x+1/2","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","z+1/2,x,y+1/2","z+1/2,-x,-y+1/2","-z+1/2,x,-y+1/2","-z+1/2,-x,y+1/2","y+1/2,z,x+1/2","-y+1/2,z,-x+1/2","-y+1/2,-z,x+1/2","y+1/2,-z,-x+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","z+1/2,x+1/2,y","z+1/2,-x+1/2,-y","-z+1/2,x+1/2,-y","-z+1/2,-x+1/2,y","y+1/2,z+1/2,x","-y+1/2,z+1/2,-x","-y+1/2,-z+1/2,x","y+1/2,-z+1/2,-x"]],[197,"I 2 3","I 2 3","I23","I 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,-y+1/2","-z+1/2,x+1/2,-y+1/2","-z+1/2,-x+1/2,y+1/2","y+1/2,z+1/2,x+1/2","-y+1/2,z+1/2,-x+1/2","-y+1/2,-z+1/2,x+1/2","y+1/2,-z+1/2,-x+1/2"]],[198,"P 21 3","P 21 3","P213","P 2ac 2ab 3",!0,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2","z,x,y","z+1/2,-x+1/2,-y","-z,x+1/2,-y+1/2","-z+1/2,-x,y+1/2","y,z,x","-y,z+1/2,-x+1/2","-y+1/2,-z,x+1/2","y+1/2,-z+1/2,-x"]],[199,"I 21 3","I 21 3","I213","I 2b 2c 3",!0,["x,y,z","-x,-y+1/2,z","x,-y,-z+1/2","-x,y+1/2,-z+1/2","z,x,y","z,-x,-y+1/2","-z+1/2,x,-y","-z+1/2,-x,y+1/2","y,z,x","-y+1/2,z,-x","-y,-z+1/2,x","y+1/2,-z+1/2,-x","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y,-z","z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,-y","-z,x+1/2,-y+1/2","-z,-x+1/2,y","y+1/2,z+1/2,x+1/2","-y,z+1/2,-x+1/2","-y+1/2,-z,x+1/2","y,-z,-x+1/2"]],[200,"P m -3","P m -3","Pm-3","-P 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","-z,-x,-y","-z,x,y","z,-x,y","z,x,-y","-y,-z,-x","y,-z,x","y,z,-x","-y,z,x"]],[201,"P n -3","P n -3:1","Pn-3","P 2 2 3 -1n",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-z+1/2,-x+1/2,-y+1/2","-z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,y+1/2","z+1/2,x+1/2,-y+1/2","-y+1/2,-z+1/2,-x+1/2","y+1/2,-z+1/2,x+1/2","y+1/2,z+1/2,-x+1/2","-y+1/2,z+1/2,x+1/2"]],[201,"P n -3","P n -3:2","Pn-3","-P 2ab 2bc 3",!0,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","z,x,y","z,-x+1/2,-y+1/2","-z+1/2,x,-y+1/2","-z+1/2,-x+1/2,y","y,z,x","-y+1/2,z,-x+1/2","-y+1/2,-z+1/2,x","y,-z+1/2,-x+1/2","-x,-y,-z","x+1/2,y+1/2,-z","-x,y+1/2,z+1/2","x+1/2,-y,z+1/2","-z,-x,-y","-z,x+1/2,y+1/2","z+1/2,-x,y+1/2","z+1/2,x+1/2,-y","-y,-z,-x","y+1/2,-z,x+1/2","y+1/2,z+1/2,-x","-y,z+1/2,x+1/2"]],[202,"F m -3","F m -3","Fm-3","-F 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","-z,-x,-y","-z,x,y","z,-x,y","z,x,-y","-y,-z,-x","y,-z,x","y,z,-x","-y,z,x","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","z,x+1/2,y+1/2","z,-x+1/2,-y+1/2","-z,x+1/2,-y+1/2","-z,-x+1/2,y+1/2","y,z+1/2,x+1/2","-y,z+1/2,-x+1/2","-y,-z+1/2,x+1/2","y,-z+1/2,-x+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x,y+1/2,z+1/2","x,-y+1/2,z+1/2","-z,-x+1/2,-y+1/2","-z,x+1/2,y+1/2","z,-x+1/2,y+1/2","z,x+1/2,-y+1/2","-y,-z+1/2,-x+1/2","y,-z+1/2,x+1/2","y,z+1/2,-x+1/2","-y,z+1/2,x+1/2","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","z+1/2,x,y+1/2","z+1/2,-x,-y+1/2","-z+1/2,x,-y+1/2","-z+1/2,-x,y+1/2","y+1/2,z,x+1/2","-y+1/2,z,-x+1/2","-y+1/2,-z,x+1/2","y+1/2,-z,-x+1/2","-x+1/2,-y,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2","-z+1/2,-x,-y+1/2","-z+1/2,x,y+1/2","z+1/2,-x,y+1/2","z+1/2,x,-y+1/2","-y+1/2,-z,-x+1/2","y+1/2,-z,x+1/2","y+1/2,z,-x+1/2","-y+1/2,z,x+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","z+1/2,x+1/2,y","z+1/2,-x+1/2,-y","-z+1/2,x+1/2,-y","-z+1/2,-x+1/2,y","y+1/2,z+1/2,x","-y+1/2,z+1/2,-x","-y+1/2,-z+1/2,x","y+1/2,-z+1/2,-x","-x+1/2,-y+1/2,-z","x+1/2,y+1/2,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","-z+1/2,-x+1/2,-y","-z+1/2,x+1/2,y","z+1/2,-x+1/2,y","z+1/2,x+1/2,-y","-y+1/2,-z+1/2,-x","y+1/2,-z+1/2,x","y+1/2,z+1/2,-x","-y+1/2,z+1/2,x"]],[203,"F d -3","F d -3:1","Fd-3","F 2 2 3 -1d",!1,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","-x+1/4,-y+1/4,-z+1/4","x+1/4,y+1/4,-z+1/4","-x+1/4,y+1/4,z+1/4","x+1/4,-y+1/4,z+1/4","-z+1/4,-x+1/4,-y+1/4","-z+1/4,x+1/4,y+1/4","z+1/4,-x+1/4,y+1/4","z+1/4,x+1/4,-y+1/4","-y+1/4,-z+1/4,-x+1/4","y+1/4,-z+1/4,x+1/4","y+1/4,z+1/4,-x+1/4","-y+1/4,z+1/4,x+1/4","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z+1/2","-x,y+1/2,-z+1/2","z,x+1/2,y+1/2","z,-x+1/2,-y+1/2","-z,x+1/2,-y+1/2","-z,-x+1/2,y+1/2","y,z+1/2,x+1/2","-y,z+1/2,-x+1/2","-y,-z+1/2,x+1/2","y,-z+1/2,-x+1/2","-x+1/4,-y+3/4,-z+3/4","x+1/4,y+3/4,-z+3/4","-x+1/4,y+3/4,z+3/4","x+1/4,-y+3/4,z+3/4","-z+1/4,-x+3/4,-y+3/4","-z+1/4,x+3/4,y+3/4","z+1/4,-x+3/4,y+3/4","z+1/4,x+3/4,-y+3/4","-y+1/4,-z+3/4,-x+3/4","y+1/4,-z+3/4,x+3/4","y+1/4,z+3/4,-x+3/4","-y+1/4,z+3/4,x+3/4","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","z+1/2,x,y+1/2","z+1/2,-x,-y+1/2","-z+1/2,x,-y+1/2","-z+1/2,-x,y+1/2","y+1/2,z,x+1/2","-y+1/2,z,-x+1/2","-y+1/2,-z,x+1/2","y+1/2,-z,-x+1/2","-x+3/4,-y+1/4,-z+3/4","x+3/4,y+1/4,-z+3/4","-x+3/4,y+1/4,z+3/4","x+3/4,-y+1/4,z+3/4","-z+3/4,-x+1/4,-y+3/4","-z+3/4,x+1/4,y+3/4","z+3/4,-x+1/4,y+3/4","z+3/4,x+1/4,-y+3/4","-y+3/4,-z+1/4,-x+3/4","y+3/4,-z+1/4,x+3/4","y+3/4,z+1/4,-x+3/4","-y+3/4,z+1/4,x+3/4","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","z+1/2,x+1/2,y","z+1/2,-x+1/2,-y","-z+1/2,x+1/2,-y","-z+1/2,-x+1/2,y","y+1/2,z+1/2,x","-y+1/2,z+1/2,-x","-y+1/2,-z+1/2,x","y+1/2,-z+1/2,-x","-x+3/4,-y+3/4,-z+1/4","x+3/4,y+3/4,-z+1/4","-x+3/4,y+3/4,z+1/4","x+3/4,-y+3/4,z+1/4","-z+3/4,-x+3/4,-y+1/4","-z+3/4,x+3/4,y+1/4","z+3/4,-x+3/4,y+1/4","z+3/4,x+3/4,-y+1/4","-y+3/4,-z+3/4,-x+1/4","y+3/4,-z+3/4,x+1/4","y+3/4,z+3/4,-x+1/4","-y+3/4,z+3/4,x+1/4"]],[203,"F d -3","F d -3:2","Fd-3","-F 2uv 2vw 3",!0,["x,y,z","-x+1/4,-y+1/4,z","x,-y+1/4,-z+1/4","-x+1/4,y,-z+1/4","z,x,y","z,-x+1/4,-y+1/4","-z+1/4,x,-y+1/4","-z+1/4,-x+1/4,y","y,z,x","-y+1/4,z,-x+1/4","-y+1/4,-z+1/4,x","y,-z+1/4,-x+1/4","-x,-y,-z","x+3/4,y+3/4,-z","-x,y+3/4,z+3/4","x+3/4,-y,z+3/4","-z,-x,-y","-z,x+3/4,y+3/4","z+3/4,-x,y+3/4","z+3/4,x+3/4,-y","-y,-z,-x","y+3/4,-z,x+3/4","y+3/4,z+3/4,-x","-y,z+3/4,x+3/4","x,y+1/2,z+1/2","-x+1/4,-y+3/4,z+1/2","x,-y+3/4,-z+3/4","-x+1/4,y+1/2,-z+3/4","z,x+1/2,y+1/2","z,-x+3/4,-y+3/4","-z+1/4,x+1/2,-y+3/4","-z+1/4,-x+3/4,y+1/2","y,z+1/2,x+1/2","-y+1/4,z+1/2,-x+3/4","-y+1/4,-z+3/4,x+1/2","y,-z+3/4,-x+3/4","-x,-y+1/2,-z+1/2","x+3/4,y+1/4,-z+1/2","-x,y+1/4,z+1/4","x+3/4,-y+1/2,z+1/4","-z,-x+1/2,-y+1/2","-z,x+1/4,y+1/4","z+3/4,-x+1/2,y+1/4","z+3/4,x+1/4,-y+1/2","-y,-z+1/2,-x+1/2","y+3/4,-z+1/2,x+1/4","y+3/4,z+1/4,-x+1/2","-y,z+1/4,x+1/4","x+1/2,y,z+1/2","-x+3/4,-y+1/4,z+1/2","x+1/2,-y+1/4,-z+3/4","-x+3/4,y,-z+3/4","z+1/2,x,y+1/2","z+1/2,-x+1/4,-y+3/4","-z+3/4,x,-y+3/4","-z+3/4,-x+1/4,y+1/2","y+1/2,z,x+1/2","-y+3/4,z,-x+3/4","-y+3/4,-z+1/4,x+1/2","y+1/2,-z+1/4,-x+3/4","-x+1/2,-y,-z+1/2","x+1/4,y+3/4,-z+1/2","-x+1/2,y+3/4,z+1/4","x+1/4,-y,z+1/4","-z+1/2,-x,-y+1/2","-z+1/2,x+3/4,y+1/4","z+1/4,-x,y+1/4","z+1/4,x+3/4,-y+1/2","-y+1/2,-z,-x+1/2","y+1/4,-z,x+1/4","y+1/4,z+3/4,-x+1/2","-y+1/2,z+3/4,x+1/4","x+1/2,y+1/2,z","-x+3/4,-y+3/4,z","x+1/2,-y+3/4,-z+1/4","-x+3/4,y+1/2,-z+1/4","z+1/2,x+1/2,y","z+1/2,-x+3/4,-y+1/4","-z+3/4,x+1/2,-y+1/4","-z+3/4,-x+3/4,y","y+1/2,z+1/2,x","-y+3/4,z+1/2,-x+1/4","-y+3/4,-z+3/4,x","y+1/2,-z+3/4,-x+1/4","-x+1/2,-y+1/2,-z","x+1/4,y+1/4,-z","-x+1/2,y+1/4,z+3/4","x+1/4,-y+1/2,z+3/4","-z+1/2,-x+1/2,-y","-z+1/2,x+1/4,y+3/4","z+1/4,-x+1/2,y+3/4","z+1/4,x+1/4,-y","-y+1/2,-z+1/2,-x","y+1/4,-z+1/2,x+3/4","y+1/4,z+1/4,-x","-y+1/2,z+1/4,x+3/4"]],[204,"I m -3","I m -3","Im-3","-I 2 2 3",!0,["x,y,z","-x,-y,z","x,-y,-z","-x,y,-z","z,x,y","z,-x,-y","-z,x,-y","-z,-x,y","y,z,x","-y,z,-x","-y,-z,x","y,-z,-x","-x,-y,-z","x,y,-z","-x,y,z","x,-y,z","-z,-x,-y","-z,x,y","z,-x,y","z,x,-y","-y,-z,-x","y,-z,x","y,z,-x","-y,z,x","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,-y+1/2","-z+1/2,x+1/2,-y+1/2","-z+1/2,-x+1/2,y+1/2","y+1/2,z+1/2,x+1/2","-y+1/2,z+1/2,-x+1/2","-y+1/2,-z+1/2,x+1/2","y+1/2,-z+1/2,-x+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-z+1/2,-x+1/2,-y+1/2","-z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,y+1/2","z+1/2,x+1/2,-y+1/2","-y+1/2,-z+1/2,-x+1/2","y+1/2,-z+1/2,x+1/2","y+1/2,z+1/2,-x+1/2","-y+1/2,z+1/2,x+1/2"]],[205,"P a -3","P a -3","Pa-3","-P 2ac 2ab 3",!0,["x,y,z","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2","z,x,y","z+1/2,-x+1/2,-y","-z,x+1/2,-y+1/2","-z+1/2,-x,y+1/2","y,z,x","-y,z+1/2,-x+1/2","-y+1/2,-z,x+1/2","y+1/2,-z+1/2,-x","-x,-y,-z","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z","x,-y+1/2,z+1/2","-z,-x,-y","-z+1/2,x+1/2,y","z,-x+1/2,y+1/2","z+1/2,x,-y+1/2","-y,-z,-x","y,-z+1/2,x+1/2","y+1/2,z,-x+1/2","-y+1/2,z+1/2,x"]],[206,"I a -3","I a -3","Ia-3","-I 2b 2c 3",!0,["x,y,z","-x,-y+1/2,z","x,-y,-z+1/2","-x,y+1/2,-z+1/2","z,x,y","z,-x,-y+1/2","-z+1/2,x,-y","-z+1/2,-x,y+1/2","y,z,x","-y+1/2,z,-x","-y,-z+1/2,x","y+1/2,-z+1/2,-x","-x,-y,-z","x,y+1/2,-z","-x,y,z+1/2","x,-y+1/2,z+1/2","-z,-x,-y","-z,x,y+1/2","z+1/2,-x,y","z+1/2,x,-y+1/2","-y,-z,-x","y+1/2,-z,x","y,z+1/2,-x","-y+1/2,z+1/2,x","x+1/2,y+1/2,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y+1/2,-z","-x+1/2,y,-z","z+1/2,x+1/2,y+1/2","z+1/2,-x+1/2,-y","-z,x+1/2,-y+1/2","-z,-x+1/2,y","y+1/2,z+1/2,x+1/2","-y,z+1/2,-x+1/2","-y+1/2,-z,x+1/2","y,-z,-x+1/2","-x+1/2,-y+1/2,-z+1/2","x+1/2,y,-z+1/2","-x+1/2,y+1/2,z","x+1/2,-y,z","-z+1/2,-x+1/2,-y+1/2","-z+1/2,x+1/2,y","z,-x+1/2,y+1/2","z,x+1/2,-y","-y+1/2,-z+1/2,-x+1/2","y,-z+1/2,x+1/2","y+1/2,z,-x+1/2","-y,z,x+1/2"]],[207,"P 4 3 2","P 4 3 2","P432","P 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x"]],[208,"P 42 3 2","P 42 3 2","P4232","P 4n 2 3",!0,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x,-y,-z","-y+1/2,-x+1/2,-z+1/2","-x,y,-z","y+1/2,x+1/2,-z+1/2","z,x,y","z+1/2,-y+1/2,x+1/2","z,-x,-y","z+1/2,y+1/2,-x+1/2","-z,x,-y","-z+1/2,-y+1/2,-x+1/2","-z,-x,y","-z+1/2,y+1/2,x+1/2","-x+1/2,z+1/2,y+1/2","y,z,x","x+1/2,z+1/2,-y+1/2","-y,z,-x","-x+1/2,-z+1/2,-y+1/2","y,-z,-x","x+1/2,-z+1/2,y+1/2","-y,-z,x"]],[209,"F 4 3 2","F 4 3 2","F432","F 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","x,y+1/2,z+1/2","-y,x+1/2,z+1/2","-x,-y+1/2,z+1/2","y,-x+1/2,z+1/2","x,-y+1/2,-z+1/2","-y,-x+1/2,-z+1/2","-x,y+1/2,-z+1/2","y,x+1/2,-z+1/2","z,x+1/2,y+1/2","z,-y+1/2,x+1/2","z,-x+1/2,-y+1/2","z,y+1/2,-x+1/2","-z,x+1/2,-y+1/2","-z,-y+1/2,-x+1/2","-z,-x+1/2,y+1/2","-z,y+1/2,x+1/2","-x,z+1/2,y+1/2","y,z+1/2,x+1/2","x,z+1/2,-y+1/2","-y,z+1/2,-x+1/2","-x,-z+1/2,-y+1/2","y,-z+1/2,-x+1/2","x,-z+1/2,y+1/2","-y,-z+1/2,x+1/2","x+1/2,y,z+1/2","-y+1/2,x,z+1/2","-x+1/2,-y,z+1/2","y+1/2,-x,z+1/2","x+1/2,-y,-z+1/2","-y+1/2,-x,-z+1/2","-x+1/2,y,-z+1/2","y+1/2,x,-z+1/2","z+1/2,x,y+1/2","z+1/2,-y,x+1/2","z+1/2,-x,-y+1/2","z+1/2,y,-x+1/2","-z+1/2,x,-y+1/2","-z+1/2,-y,-x+1/2","-z+1/2,-x,y+1/2","-z+1/2,y,x+1/2","-x+1/2,z,y+1/2","y+1/2,z,x+1/2","x+1/2,z,-y+1/2","-y+1/2,z,-x+1/2","-x+1/2,-z,-y+1/2","y+1/2,-z,-x+1/2","x+1/2,-z,y+1/2","-y+1/2,-z,x+1/2","x+1/2,y+1/2,z","-y+1/2,x+1/2,z","-x+1/2,-y+1/2,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z","z+1/2,x+1/2,y","z+1/2,-y+1/2,x","z+1/2,-x+1/2,-y","z+1/2,y+1/2,-x","-z+1/2,x+1/2,-y","-z+1/2,-y+1/2,-x","-z+1/2,-x+1/2,y","-z+1/2,y+1/2,x","-x+1/2,z+1/2,y","y+1/2,z+1/2,x","x+1/2,z+1/2,-y","-y+1/2,z+1/2,-x","-x+1/2,-z+1/2,-y","y+1/2,-z+1/2,-x","x+1/2,-z+1/2,y","-y+1/2,-z+1/2,x"]],[210,"F 41 3 2","F 41 3 2","F4132","F 4d 2 3",!0,["x,y,z","-y+1/4,x+1/4,z+1/4","-x,-y+1/2,z+1/2","y+3/4,-x+1/4,z+3/4","x,-y,-z","-y+1/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+3/4,-z+1/4","z,x,y","z+1/4,-y+1/4,x+1/4","z+1/2,-x,-y+1/2","z+3/4,y+3/4,-x+1/4","-z,x,-y","-z+3/4,-y+1/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+3/4","-x+1/4,z+1/4,y+1/4","y,z+1/2,x+1/2","x+1/4,z+3/4,-y+3/4","-y+1/2,z,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y,-z,-x","x+1/4,-z+3/4,y+3/4","-y+1/2,-z+1/2,x","x,y+1/2,z+1/2","-y+1/4,x+3/4,z+3/4","-x,-y,z","y+3/4,-x+3/4,z+1/4","x,-y+1/2,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x,y,-z","y+3/4,x+1/4,-z+3/4","z,x+1/2,y+1/2","z+1/4,-y+3/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+3/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+1/4","-z+1/2,-x+1/2,y","-z+1/4,y+1/4,x+1/4","-x+1/4,z+3/4,y+3/4","y,z,x","x+1/4,z+1/4,-y+1/4","-y+1/2,z+1/2,-x","-x+1/4,-z+3/4,-y+3/4","y,-z+1/2,-x+1/2","x+1/4,-z+1/4,y+1/4","-y+1/2,-z,x+1/2","x+1/2,y,z+1/2","-y+3/4,x+1/4,z+3/4","-x+1/2,-y+1/2,z","y+1/4,-x+1/4,z+1/4","x+1/2,-y,-z+1/2","-y+3/4,-x+3/4,-z+1/4","-x+1/2,y+1/2,-z","y+1/4,x+3/4,-z+3/4","z+1/2,x,y+1/2","z+3/4,-y+1/4,x+3/4","z,-x,-y","z+1/4,y+3/4,-x+3/4","-z+1/2,x,-y+1/2","-z+1/4,-y+1/4,-x+1/4","-z,-x,y","-z+3/4,y+3/4,x+1/4","-x+3/4,z+1/4,y+3/4","y+1/2,z+1/2,x","x+3/4,z+3/4,-y+1/4","-y,z,-x","-x+3/4,-z+1/4,-y+3/4","y+1/2,-z,-x+1/2","x+3/4,-z+3/4,y+1/4","-y,-z+1/2,x+1/2","x+1/2,y+1/2,z","-y+3/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+3/4,z+3/4","x+1/2,-y+1/2,-z","-y+3/4,-x+1/4,-z+3/4","-x+1/2,y,-z+1/2","y+1/4,x+1/4,-z+1/4","z+1/2,x+1/2,y","z+3/4,-y+3/4,x+1/4","z,-x+1/2,-y+1/2","z+1/4,y+1/4,-x+1/4","-z+1/2,x+1/2,-y","-z+1/4,-y+3/4,-x+3/4","-z,-x+1/2,y+1/2","-z+3/4,y+1/4,x+3/4","-x+3/4,z+3/4,y+1/4","y+1/2,z,x+1/2","x+3/4,z+1/4,-y+3/4","-y,z+1/2,-x+1/2","-x+3/4,-z+3/4,-y+1/4","y+1/2,-z+1/2,-x","x+3/4,-z+1/4,y+3/4","-y,-z,x"]],[211,"I 4 3 2","I 4 3 2","I432","I 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","z+1/2,x+1/2,y+1/2","z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,-y+1/2","z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,-y+1/2","-z+1/2,-y+1/2,-x+1/2","-z+1/2,-x+1/2,y+1/2","-z+1/2,y+1/2,x+1/2","-x+1/2,z+1/2,y+1/2","y+1/2,z+1/2,x+1/2","x+1/2,z+1/2,-y+1/2","-y+1/2,z+1/2,-x+1/2","-x+1/2,-z+1/2,-y+1/2","y+1/2,-z+1/2,-x+1/2","x+1/2,-z+1/2,y+1/2","-y+1/2,-z+1/2,x+1/2"]],[212,"P 43 3 2","P 43 3 2","P4332","P 4acd 2ab 3",!0,["x,y,z","-y+3/4,x+1/4,z+3/4","-x+1/2,-y,z+1/2","y+3/4,-x+3/4,z+1/4","x+1/2,-y+1/2,-z","-y+1/4,-x+1/4,-z+1/4","-x,y+1/2,-z+1/2","y+1/4,x+3/4,-z+3/4","z,x,y","z+3/4,-y+3/4,x+1/4","z+1/2,-x+1/2,-y","z+1/4,y+3/4,-x+3/4","-z,x+1/2,-y+1/2","-z+1/4,-y+1/4,-x+1/4","-z+1/2,-x,y+1/2","-z+3/4,y+1/4,x+3/4","-x+3/4,z+1/4,y+3/4","y,z,x","x+1/4,z+3/4,-y+3/4","-y,z+1/2,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y+1/2,-z+1/2,-x","x+3/4,-z+3/4,y+1/4","-y+1/2,-z,x+1/2"]],[213,"P 41 3 2","P 41 3 2","P4132","P 4bd 2ab 3",!0,["x,y,z","-y+1/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+1/4,z+3/4","x+1/2,-y+1/2,-z","-y+3/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+1/4,-z+1/4","z,x,y","z+1/4,-y+1/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+1/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+1/4","-x+1/4,z+3/4,y+1/4","y,z,x","x+3/4,z+1/4,-y+1/4","-y,z+1/2,-x+1/2","-x+3/4,-z+3/4,-y+3/4","y+1/2,-z+1/2,-x","x+1/4,-z+1/4,y+3/4","-y+1/2,-z,x+1/2"]],[214,"I 41 3 2","I 41 3 2","I4132","I 4bd 2c 3",!0,["x,y,z","-y+1/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+1/4,z+3/4","x,-y,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x+1/2,y,-z","y+1/4,x+3/4,-z+3/4","z,x,y","z+1/4,-y+1/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+1/4","-z+1/2,x,-y","-z+1/4,-y+1/4,-x+1/4","-z,-x+1/2,y","-z+3/4,y+1/4,x+3/4","-x+1/4,z+3/4,y+1/4","y,z,x","x+3/4,z+1/4,-y+1/4","-y,z+1/2,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y,-z,-x+1/2","x+3/4,-z+3/4,y+1/4","-y,-z+1/2,x","x+1/2,y+1/2,z+1/2","-y+3/4,x+1/4,z+3/4","-x,-y+1/2,z","y+3/4,-x+3/4,z+1/4","x+1/2,-y+1/2,-z","-y+3/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+1/4,-z+1/4","z+1/2,x+1/2,y+1/2","z+3/4,-y+3/4,x+1/4","z,-x,-y+1/2","z+1/4,y+3/4,-x+3/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+1/4","-x+3/4,z+1/4,y+3/4","y+1/2,z+1/2,x+1/2","x+1/4,z+3/4,-y+3/4","-y+1/2,z,-x","-x+3/4,-z+3/4,-y+3/4","y+1/2,-z+1/2,-x","x+1/4,-z+1/4,y+3/4","-y+1/2,-z,x+1/2"]],[215,"P -4 3 m","P -4 3 m","P-43m","P -4 2 3",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z","z,x,y","-z,y,-x","z,-x,-y","-z,-y,x","-z,x,-y","z,y,x","-z,-x,y","z,-y,-x","x,-z,-y","y,z,x","-x,-z,y","-y,z,-x","x,z,y","y,-z,-x","-x,z,-y","-y,-z,x"]],[216,"F -4 3 m","F -4 3 m","F-43m","F -4 2 3",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z","z,x,y","-z,y,-x","z,-x,-y","-z,-y,x","-z,x,-y","z,y,x","-z,-x,y","z,-y,-x","x,-z,-y","y,z,x","-x,-z,y","-y,z,-x","x,z,y","y,-z,-x","-x,z,-y","-y,-z,x","x,y+1/2,z+1/2","y,-x+1/2,-z+1/2","-x,-y+1/2,z+1/2","-y,x+1/2,-z+1/2","x,-y+1/2,-z+1/2","y,x+1/2,z+1/2","-x,y+1/2,-z+1/2","-y,-x+1/2,z+1/2","z,x+1/2,y+1/2","-z,y+1/2,-x+1/2","z,-x+1/2,-y+1/2","-z,-y+1/2,x+1/2","-z,x+1/2,-y+1/2","z,y+1/2,x+1/2","-z,-x+1/2,y+1/2","z,-y+1/2,-x+1/2","x,-z+1/2,-y+1/2","y,z+1/2,x+1/2","-x,-z+1/2,y+1/2","-y,z+1/2,-x+1/2","x,z+1/2,y+1/2","y,-z+1/2,-x+1/2","-x,z+1/2,-y+1/2","-y,-z+1/2,x+1/2","x+1/2,y,z+1/2","y+1/2,-x,-z+1/2","-x+1/2,-y,z+1/2","-y+1/2,x,-z+1/2","x+1/2,-y,-z+1/2","y+1/2,x,z+1/2","-x+1/2,y,-z+1/2","-y+1/2,-x,z+1/2","z+1/2,x,y+1/2","-z+1/2,y,-x+1/2","z+1/2,-x,-y+1/2","-z+1/2,-y,x+1/2","-z+1/2,x,-y+1/2","z+1/2,y,x+1/2","-z+1/2,-x,y+1/2","z+1/2,-y,-x+1/2","x+1/2,-z,-y+1/2","y+1/2,z,x+1/2","-x+1/2,-z,y+1/2","-y+1/2,z,-x+1/2","x+1/2,z,y+1/2","y+1/2,-z,-x+1/2","-x+1/2,z,-y+1/2","-y+1/2,-z,x+1/2","x+1/2,y+1/2,z","y+1/2,-x+1/2,-z","-x+1/2,-y+1/2,z","-y+1/2,x+1/2,-z","x+1/2,-y+1/2,-z","y+1/2,x+1/2,z","-x+1/2,y+1/2,-z","-y+1/2,-x+1/2,z","z+1/2,x+1/2,y","-z+1/2,y+1/2,-x","z+1/2,-x+1/2,-y","-z+1/2,-y+1/2,x","-z+1/2,x+1/2,-y","z+1/2,y+1/2,x","-z+1/2,-x+1/2,y","z+1/2,-y+1/2,-x","x+1/2,-z+1/2,-y","y+1/2,z+1/2,x","-x+1/2,-z+1/2,y","-y+1/2,z+1/2,-x","x+1/2,z+1/2,y","y+1/2,-z+1/2,-x","-x+1/2,z+1/2,-y","-y+1/2,-z+1/2,x"]],[217,"I -4 3 m","I -4 3 m","I-43m","I -4 2 3",!0,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z","z,x,y","-z,y,-x","z,-x,-y","-z,-y,x","-z,x,-y","z,y,x","-z,-x,y","z,-y,-x","x,-z,-y","y,z,x","-x,-z,y","-y,z,-x","x,z,y","y,-z,-x","-x,z,-y","-y,-z,x","x+1/2,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","x+1/2,-y+1/2,-z+1/2","y+1/2,x+1/2,z+1/2","-x+1/2,y+1/2,-z+1/2","-y+1/2,-x+1/2,z+1/2","z+1/2,x+1/2,y+1/2","-z+1/2,y+1/2,-x+1/2","z+1/2,-x+1/2,-y+1/2","-z+1/2,-y+1/2,x+1/2","-z+1/2,x+1/2,-y+1/2","z+1/2,y+1/2,x+1/2","-z+1/2,-x+1/2,y+1/2","z+1/2,-y+1/2,-x+1/2","x+1/2,-z+1/2,-y+1/2","y+1/2,z+1/2,x+1/2","-x+1/2,-z+1/2,y+1/2","-y+1/2,z+1/2,-x+1/2","x+1/2,z+1/2,y+1/2","y+1/2,-z+1/2,-x+1/2","-x+1/2,z+1/2,-y+1/2","-y+1/2,-z+1/2,x+1/2"]],[218,"P -4 3 n","P -4 3 n","P-43n","P -4n 2 3",!0,["x,y,z","y+1/2,-x+1/2,-z+1/2","-x,-y,z","-y+1/2,x+1/2,-z+1/2","x,-y,-z","y+1/2,x+1/2,z+1/2","-x,y,-z","-y+1/2,-x+1/2,z+1/2","z,x,y","-z+1/2,y+1/2,-x+1/2","z,-x,-y","-z+1/2,-y+1/2,x+1/2","-z,x,-y","z+1/2,y+1/2,x+1/2","-z,-x,y","z+1/2,-y+1/2,-x+1/2","x+1/2,-z+1/2,-y+1/2","y,z,x","-x+1/2,-z+1/2,y+1/2","-y,z,-x","x+1/2,z+1/2,y+1/2","y,-z,-x","-x+1/2,z+1/2,-y+1/2","-y,-z,x"]],[219,"F -4 3 c","F -4 3 c","F-43c","F -4a 2 3",!0,["x,y,z","y+1/2,-x,-z","-x+1/2,-y+1/2,z","-y,x+1/2,-z","x,-y,-z","y+1/2,x,z","-x+1/2,y+1/2,-z","-y,-x+1/2,z","z,x,y","-z,y+1/2,-x","z,-x+1/2,-y+1/2","-z,-y,x+1/2","-z,x,-y","z,y+1/2,x","-z,-x+1/2,y+1/2","z,-y,-x+1/2","x+1/2,-z,-y","y,z,x","-x,-z,y+1/2","-y+1/2,z,-x+1/2","x+1/2,z,y","y,-z,-x","-x,z,-y+1/2","-y+1/2,-z,x+1/2","x,y+1/2,z+1/2","y+1/2,-x+1/2,-z+1/2","-x+1/2,-y,z+1/2","-y,x,-z+1/2","x,-y+1/2,-z+1/2","y+1/2,x+1/2,z+1/2","-x+1/2,y,-z+1/2","-y,-x,z+1/2","z,x+1/2,y+1/2","-z,y,-x+1/2","z,-x,-y","-z,-y+1/2,x","-z,x+1/2,-y+1/2","z,y,x+1/2","-z,-x,y","z,-y+1/2,-x","x+1/2,-z+1/2,-y+1/2","y,z+1/2,x+1/2","-x,-z+1/2,y","-y+1/2,z+1/2,-x","x+1/2,z+1/2,y+1/2","y,-z+1/2,-x+1/2","-x,z+1/2,-y","-y+1/2,-z+1/2,x","x+1/2,y,z+1/2","y,-x,-z+1/2","-x,-y+1/2,z+1/2","-y+1/2,x+1/2,-z+1/2","x+1/2,-y,-z+1/2","y,x,z+1/2","-x,y+1/2,-z+1/2","-y+1/2,-x+1/2,z+1/2","z+1/2,x,y+1/2","-z+1/2,y+1/2,-x+1/2","z+1/2,-x+1/2,-y","-z+1/2,-y,x","-z+1/2,x,-y+1/2","z+1/2,y+1/2,x+1/2","-z+1/2,-x+1/2,y","z+1/2,-y,-x","x,-z,-y+1/2","y+1/2,z,x+1/2","-x+1/2,-z,y","-y,z,-x","x,z,y+1/2","y+1/2,-z,-x+1/2","-x+1/2,z,-y","-y,-z,x","x+1/2,y+1/2,z","y,-x+1/2,-z","-x,-y,z","-y+1/2,x,-z","x+1/2,-y+1/2,-z","y,x+1/2,z","-x,y,-z","-y+1/2,-x,z","z+1/2,x+1/2,y","-z+1/2,y,-x","z+1/2,-x,-y+1/2","-z+1/2,-y+1/2,x+1/2","-z+1/2,x+1/2,-y","z+1/2,y,x","-z+1/2,-x,y+1/2","z+1/2,-y+1/2,-x+1/2","x,-z+1/2,-y","y+1/2,z+1/2,x","-x+1/2,-z+1/2,y+1/2","-y,z+1/2,-x+1/2","x,z+1/2,y","y+1/2,-z+1/2,-x","-x+1/2,z+1/2,-y+1/2","-y,-z+1/2,x+1/2"]],[220,"I -4 3 d","I -4 3 d","I-43d","I -4bd 2c 3",!0,["x,y,z","y+1/4,-x+3/4,-z+1/4","-x,-y+1/2,z","-y+3/4,x+3/4,-z+1/4","x,-y,-z+1/2","y+1/4,x+1/4,z+1/4","-x,y+1/2,-z+1/2","-y+3/4,-x+1/4,z+1/4","z,x,y","-z+1/4,y+1/4,-x+3/4","z,-x,-y+1/2","-z+1/4,-y+3/4,x+3/4","-z+1/2,x,-y","z+1/4,y+1/4,x+1/4","-z+1/2,-x,y+1/2","z+1/4,-y+3/4,-x+1/4","x+1/4,-z+3/4,-y+1/4","y+1/2,z+1/2,x+1/2","-x+1/4,-z+3/4,y+3/4","-y,z+1/2,-x+1/2","x+1/4,z+1/4,y+1/4","y+1/2,-z+1/2,-x","-x+1/4,z+1/4,-y+3/4","-y,-z+1/2,x","x+1/2,y+1/2,z+1/2","y+3/4,-x+1/4,-z+3/4","-x+1/2,-y,z+1/2","-y+1/4,x+1/4,-z+3/4","x+1/2,-y+1/2,-z","y+3/4,x+3/4,z+3/4","-x+1/2,y,-z","-y+1/4,-x+3/4,z+3/4","z+1/2,x+1/2,y+1/2","-z+3/4,y+3/4,-x+1/4","z+1/2,-x+1/2,-y","-z+3/4,-y+1/4,x+1/4","-z,x+1/2,-y+1/2","z+3/4,y+3/4,x+3/4","-z,-x+1/2,y","z+3/4,-y+1/4,-x+3/4","x+3/4,-z+1/4,-y+3/4","y,z,x","-x+3/4,-z+1/4,y+1/4","-y+1/2,z,-x","x+3/4,z+3/4,y+3/4","y,-z,-x+1/2","-x+3/4,z+3/4,-y+1/4","-y+1/2,-z,x+1/2"]],[221,"P m -3 m","P m -3 m","Pm-3m","-P 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","-z,-x,-y","-z,y,-x","-z,x,y","-z,-y,x","z,-x,y","z,y,x","z,x,-y","z,-y,-x","x,-z,-y","-y,-z,-x","-x,-z,y","y,-z,x","x,z,y","-y,z,x","-x,z,-y","y,z,-x"]],[222,"P n -3 n","P n -3 n:1","Pn-3n","P 4 2 3 -1n",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2","-z+1/2,-x+1/2,-y+1/2","-z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,y+1/2","-z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,y+1/2","z+1/2,y+1/2,x+1/2","z+1/2,x+1/2,-y+1/2","z+1/2,-y+1/2,-x+1/2","x+1/2,-z+1/2,-y+1/2","-y+1/2,-z+1/2,-x+1/2","-x+1/2,-z+1/2,y+1/2","y+1/2,-z+1/2,x+1/2","x+1/2,z+1/2,y+1/2","-y+1/2,z+1/2,x+1/2","-x+1/2,z+1/2,-y+1/2","y+1/2,z+1/2,-x+1/2"]],[222,"P n -3 n","P n -3 n:2","Pn-3n","-P 4a 2bc 3",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y,-z+1/2","y,x,-z+1/2","z,x,y","z,-y+1/2,x","z,-x+1/2,-y+1/2","z,y,-x+1/2","-z+1/2,x,-y+1/2","-z+1/2,-y+1/2,-x+1/2","-z+1/2,-x+1/2,y","-z+1/2,y,x","-x+1/2,z,y","y,z,x","x,z,-y+1/2","-y+1/2,z,-x+1/2","-x+1/2,-z+1/2,-y+1/2","y,-z+1/2,-x+1/2","x,-z+1/2,y","-y+1/2,-z+1/2,x","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y,z+1/2","-y,-x,z+1/2","-z,-x,-y","-z,y+1/2,-x","-z,x+1/2,y+1/2","-z,-y,x+1/2","z+1/2,-x,y+1/2","z+1/2,y+1/2,x+1/2","z+1/2,x+1/2,-y","z+1/2,-y,-x","x+1/2,-z,-y","-y,-z,-x","-x,-z,y+1/2","y+1/2,-z,x+1/2","x+1/2,z+1/2,y+1/2","-y,z+1/2,x+1/2","-x,z+1/2,-y","y+1/2,z+1/2,-x"]],[223,"P m -3 n","P m -3 n","Pm-3n","-P 4n 2 3",!0,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x,-y,-z","-y+1/2,-x+1/2,-z+1/2","-x,y,-z","y+1/2,x+1/2,-z+1/2","z,x,y","z+1/2,-y+1/2,x+1/2","z,-x,-y","z+1/2,y+1/2,-x+1/2","-z,x,-y","-z+1/2,-y+1/2,-x+1/2","-z,-x,y","-z+1/2,y+1/2,x+1/2","-x+1/2,z+1/2,y+1/2","y,z,x","x+1/2,z+1/2,-y+1/2","-y,z,-x","-x+1/2,-z+1/2,-y+1/2","y,-z,-x","x+1/2,-z+1/2,y+1/2","-y,-z,x","-x,-y,-z","y+1/2,-x+1/2,-z+1/2","x,y,-z","-y+1/2,x+1/2,-z+1/2","-x,y,z","y+1/2,x+1/2,z+1/2","x,-y,z","-y+1/2,-x+1/2,z+1/2","-z,-x,-y","-z+1/2,y+1/2,-x+1/2","-z,x,y","-z+1/2,-y+1/2,x+1/2","z,-x,y","z+1/2,y+1/2,x+1/2","z,x,-y","z+1/2,-y+1/2,-x+1/2","x+1/2,-z+1/2,-y+1/2","-y,-z,-x","-x+1/2,-z+1/2,y+1/2","y,-z,x","x+1/2,z+1/2,y+1/2","-y,z,x","-x+1/2,z+1/2,-y+1/2","y,z,-x"]],[224,"P n -3 m","P n -3 m:1","Pn-3m","P 4n 2 3 -1n",!1,["x,y,z","-y+1/2,x+1/2,z+1/2","-x,-y,z","y+1/2,-x+1/2,z+1/2","x,-y,-z","-y+1/2,-x+1/2,-z+1/2","-x,y,-z","y+1/2,x+1/2,-z+1/2","z,x,y","z+1/2,-y+1/2,x+1/2","z,-x,-y","z+1/2,y+1/2,-x+1/2","-z,x,-y","-z+1/2,-y+1/2,-x+1/2","-z,-x,y","-z+1/2,y+1/2,x+1/2","-x+1/2,z+1/2,y+1/2","y,z,x","x+1/2,z+1/2,-y+1/2","-y,z,-x","-x+1/2,-z+1/2,-y+1/2","y,-z,-x","x+1/2,-z+1/2,y+1/2","-y,-z,x","-x+1/2,-y+1/2,-z+1/2","y,-x,-z","x+1/2,y+1/2,-z+1/2","-y,x,-z","-x+1/2,y+1/2,z+1/2","y,x,z","x+1/2,-y+1/2,z+1/2","-y,-x,z","-z+1/2,-x+1/2,-y+1/2","-z,y,-x","-z+1/2,x+1/2,y+1/2","-z,-y,x","z+1/2,-x+1/2,y+1/2","z,y,x","z+1/2,x+1/2,-y+1/2","z,-y,-x","x,-z,-y","-y+1/2,-z+1/2,-x+1/2","-x,-z,y","y+1/2,-z+1/2,x+1/2","x,z,y","-y+1/2,z+1/2,x+1/2","-x,z,-y","y+1/2,z+1/2,-x+1/2"]],[224,"P n -3 m","P n -3 m:2","Pn-3m","-P 4bc 2bc 3",!0,["x,y,z","-y,x+1/2,z+1/2","-x+1/2,-y+1/2,z","y+1/2,-x,z+1/2","x,-y+1/2,-z+1/2","-y,-x,-z","-x+1/2,y,-z+1/2","y+1/2,x+1/2,-z","z,x,y","z+1/2,-y,x+1/2","z,-x+1/2,-y+1/2","z+1/2,y+1/2,-x","-z+1/2,x,-y+1/2","-z,-y,-x","-z+1/2,-x+1/2,y","-z,y+1/2,x+1/2","-x,z+1/2,y+1/2","y,z,x","x+1/2,z+1/2,-y","-y+1/2,z,-x+1/2","-x,-z,-y","y,-z+1/2,-x+1/2","x+1/2,-z,y+1/2","-y+1/2,-z+1/2,x","-x,-y,-z","y,-x+1/2,-z+1/2","x+1/2,y+1/2,-z","-y+1/2,x,-z+1/2","-x,y+1/2,z+1/2","y,x,z","x+1/2,-y,z+1/2","-y+1/2,-x+1/2,z","-z,-x,-y","-z+1/2,y,-x+1/2","-z,x+1/2,y+1/2","-z+1/2,-y+1/2,x","z+1/2,-x,y+1/2","z,y,x","z+1/2,x+1/2,-y","z,-y+1/2,-x+1/2","x,-z+1/2,-y+1/2","-y,-z,-x","-x+1/2,-z+1/2,y","y+1/2,-z,x+1/2","x,z,y","-y,z+1/2,x+1/2","-x+1/2,z,-y+1/2","y+1/2,z+1/2,-x"]],[225,"F m -3 m","F m -3 m","Fm-3m","-F 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","-z,-x,-y","-z,y,-x","-z,x,y","-z,-y,x","z,-x,y","z,y,x","z,x,-y","z,-y,-x","x,-z,-y","-y,-z,-x","-x,-z,y","y,-z,x","x,z,y","-y,z,x","-x,z,-y","y,z,-x","x,y+1/2,z+1/2","-y,x+1/2,z+1/2","-x,-y+1/2,z+1/2","y,-x+1/2,z+1/2","x,-y+1/2,-z+1/2","-y,-x+1/2,-z+1/2","-x,y+1/2,-z+1/2","y,x+1/2,-z+1/2","z,x+1/2,y+1/2","z,-y+1/2,x+1/2","z,-x+1/2,-y+1/2","z,y+1/2,-x+1/2","-z,x+1/2,-y+1/2","-z,-y+1/2,-x+1/2","-z,-x+1/2,y+1/2","-z,y+1/2,x+1/2","-x,z+1/2,y+1/2","y,z+1/2,x+1/2","x,z+1/2,-y+1/2","-y,z+1/2,-x+1/2","-x,-z+1/2,-y+1/2","y,-z+1/2,-x+1/2","x,-z+1/2,y+1/2","-y,-z+1/2,x+1/2","-x,-y+1/2,-z+1/2","y,-x+1/2,-z+1/2","x,y+1/2,-z+1/2","-y,x+1/2,-z+1/2","-x,y+1/2,z+1/2","y,x+1/2,z+1/2","x,-y+1/2,z+1/2","-y,-x+1/2,z+1/2","-z,-x+1/2,-y+1/2","-z,y+1/2,-x+1/2","-z,x+1/2,y+1/2","-z,-y+1/2,x+1/2","z,-x+1/2,y+1/2","z,y+1/2,x+1/2","z,x+1/2,-y+1/2","z,-y+1/2,-x+1/2","x,-z+1/2,-y+1/2","-y,-z+1/2,-x+1/2","-x,-z+1/2,y+1/2","y,-z+1/2,x+1/2","x,z+1/2,y+1/2","-y,z+1/2,x+1/2","-x,z+1/2,-y+1/2","y,z+1/2,-x+1/2","x+1/2,y,z+1/2","-y+1/2,x,z+1/2","-x+1/2,-y,z+1/2","y+1/2,-x,z+1/2","x+1/2,-y,-z+1/2","-y+1/2,-x,-z+1/2","-x+1/2,y,-z+1/2","y+1/2,x,-z+1/2","z+1/2,x,y+1/2","z+1/2,-y,x+1/2","z+1/2,-x,-y+1/2","z+1/2,y,-x+1/2","-z+1/2,x,-y+1/2","-z+1/2,-y,-x+1/2","-z+1/2,-x,y+1/2","-z+1/2,y,x+1/2","-x+1/2,z,y+1/2","y+1/2,z,x+1/2","x+1/2,z,-y+1/2","-y+1/2,z,-x+1/2","-x+1/2,-z,-y+1/2","y+1/2,-z,-x+1/2","x+1/2,-z,y+1/2","-y+1/2,-z,x+1/2","-x+1/2,-y,-z+1/2","y+1/2,-x,-z+1/2","x+1/2,y,-z+1/2","-y+1/2,x,-z+1/2","-x+1/2,y,z+1/2","y+1/2,x,z+1/2","x+1/2,-y,z+1/2","-y+1/2,-x,z+1/2","-z+1/2,-x,-y+1/2","-z+1/2,y,-x+1/2","-z+1/2,x,y+1/2","-z+1/2,-y,x+1/2","z+1/2,-x,y+1/2","z+1/2,y,x+1/2","z+1/2,x,-y+1/2","z+1/2,-y,-x+1/2","x+1/2,-z,-y+1/2","-y+1/2,-z,-x+1/2","-x+1/2,-z,y+1/2","y+1/2,-z,x+1/2","x+1/2,z,y+1/2","-y+1/2,z,x+1/2","-x+1/2,z,-y+1/2","y+1/2,z,-x+1/2","x+1/2,y+1/2,z","-y+1/2,x+1/2,z","-x+1/2,-y+1/2,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z","z+1/2,x+1/2,y","z+1/2,-y+1/2,x","z+1/2,-x+1/2,-y","z+1/2,y+1/2,-x","-z+1/2,x+1/2,-y","-z+1/2,-y+1/2,-x","-z+1/2,-x+1/2,y","-z+1/2,y+1/2,x","-x+1/2,z+1/2,y","y+1/2,z+1/2,x","x+1/2,z+1/2,-y","-y+1/2,z+1/2,-x","-x+1/2,-z+1/2,-y","y+1/2,-z+1/2,-x","x+1/2,-z+1/2,y","-y+1/2,-z+1/2,x","-x+1/2,-y+1/2,-z","y+1/2,-x+1/2,-z","x+1/2,y+1/2,-z","-y+1/2,x+1/2,-z","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z","-z+1/2,-x+1/2,-y","-z+1/2,y+1/2,-x","-z+1/2,x+1/2,y","-z+1/2,-y+1/2,x","z+1/2,-x+1/2,y","z+1/2,y+1/2,x","z+1/2,x+1/2,-y","z+1/2,-y+1/2,-x","x+1/2,-z+1/2,-y","-y+1/2,-z+1/2,-x","-x+1/2,-z+1/2,y","y+1/2,-z+1/2,x","x+1/2,z+1/2,y","-y+1/2,z+1/2,x","-x+1/2,z+1/2,-y","y+1/2,z+1/2,-x"]],[226,"F m -3 c","F m -3 c","Fm-3c","-F 4a 2 3",!0,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x,-y,-z","-y+1/2,-x,-z","-x+1/2,y+1/2,-z","y,x+1/2,-z","z,x,y","z,-y+1/2,x","z,-x+1/2,-y+1/2","z,y,-x+1/2","-z,x,-y","-z,-y+1/2,-x","-z,-x+1/2,y+1/2","-z,y,x+1/2","-x+1/2,z,y","y,z,x","x,z,-y+1/2","-y+1/2,z,-x+1/2","-x+1/2,-z,-y","y,-z,-x","x,-z,y+1/2","-y+1/2,-z,x+1/2","-x,-y,-z","y+1/2,-x,-z","x+1/2,y+1/2,-z","-y,x+1/2,-z","-x,y,z","y+1/2,x,z","x+1/2,-y+1/2,z","-y,-x+1/2,z","-z,-x,-y","-z,y+1/2,-x","-z,x+1/2,y+1/2","-z,-y,x+1/2","z,-x,y","z,y+1/2,x","z,x+1/2,-y+1/2","z,-y,-x+1/2","x+1/2,-z,-y","-y,-z,-x","-x,-z,y+1/2","y+1/2,-z,x+1/2","x+1/2,z,y","-y,z,x","-x,z,-y+1/2","y+1/2,z,-x+1/2","x,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y,z+1/2","y,-x,z+1/2","x,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y,-z+1/2","y,x,-z+1/2","z,x+1/2,y+1/2","z,-y,x+1/2","z,-x,-y","z,y+1/2,-x","-z,x+1/2,-y+1/2","-z,-y,-x+1/2","-z,-x,y","-z,y+1/2,x","-x+1/2,z+1/2,y+1/2","y,z+1/2,x+1/2","x,z+1/2,-y","-y+1/2,z+1/2,-x","-x+1/2,-z+1/2,-y+1/2","y,-z+1/2,-x+1/2","x,-z+1/2,y","-y+1/2,-z+1/2,x","-x,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y,-z+1/2","-y,x,-z+1/2","-x,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y,z+1/2","-y,-x,z+1/2","-z,-x+1/2,-y+1/2","-z,y,-x+1/2","-z,x,y","-z,-y+1/2,x","z,-x+1/2,y+1/2","z,y,x+1/2","z,x,-y","z,-y+1/2,-x","x+1/2,-z+1/2,-y+1/2","-y,-z+1/2,-x+1/2","-x,-z+1/2,y","y+1/2,-z+1/2,x","x+1/2,z+1/2,y+1/2","-y,z+1/2,x+1/2","-x,z+1/2,-y","y+1/2,z+1/2,-x","x+1/2,y,z+1/2","-y,x,z+1/2","-x,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y,-z+1/2","-y,-x,-z+1/2","-x,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","z+1/2,x,y+1/2","z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,-y","z+1/2,y,-x","-z+1/2,x,-y+1/2","-z+1/2,-y+1/2,-x+1/2","-z+1/2,-x+1/2,y","-z+1/2,y,x","-x,z,y+1/2","y+1/2,z,x+1/2","x+1/2,z,-y","-y,z,-x","-x,-z,-y+1/2","y+1/2,-z,-x+1/2","x+1/2,-z,y","-y,-z,x","-x+1/2,-y,-z+1/2","y,-x,-z+1/2","x,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y,z+1/2","y,x,z+1/2","x,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2","-z+1/2,-x,-y+1/2","-z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,y","-z+1/2,-y,x","z+1/2,-x,y+1/2","z+1/2,y+1/2,x+1/2","z+1/2,x+1/2,-y","z+1/2,-y,-x","x,-z,-y+1/2","-y+1/2,-z,-x+1/2","-x+1/2,-z,y","y,-z,x","x,z,y+1/2","-y+1/2,z,x+1/2","-x+1/2,z,-y","y,z,-x","x+1/2,y+1/2,z","-y,x+1/2,z","-x,-y,z","y+1/2,-x,z","x+1/2,-y+1/2,-z","-y,-x+1/2,-z","-x,y,-z","y+1/2,x,-z","z+1/2,x+1/2,y","z+1/2,-y,x","z+1/2,-x,-y+1/2","z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,-y","-z+1/2,-y,-x","-z+1/2,-x,y+1/2","-z+1/2,y+1/2,x+1/2","-x,z+1/2,y","y+1/2,z+1/2,x","x+1/2,z+1/2,-y+1/2","-y,z+1/2,-x+1/2","-x,-z+1/2,-y","y+1/2,-z+1/2,-x","x+1/2,-z+1/2,y+1/2","-y,-z+1/2,x+1/2","-x+1/2,-y+1/2,-z","y,-x+1/2,-z","x,y,-z","-y+1/2,x,-z","-x+1/2,y+1/2,z","y,x+1/2,z","x,-y,z","-y+1/2,-x,z","-z+1/2,-x+1/2,-y","-z+1/2,y,-x","-z+1/2,x,y+1/2","-z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,y","z+1/2,y,x","z+1/2,x,-y+1/2","z+1/2,-y+1/2,-x+1/2","x,-z+1/2,-y","-y+1/2,-z+1/2,-x","-x+1/2,-z+1/2,y+1/2","y,-z+1/2,x+1/2","x,z+1/2,y","-y+1/2,z+1/2,x","-x+1/2,z+1/2,-y+1/2","y,z+1/2,-x+1/2"]],[227,"F d -3 m","F d -3 m:1","Fd-3m","F 4d 2 3 -1d",!1,["x,y,z","-y+1/4,x+1/4,z+1/4","-x,-y+1/2,z+1/2","y+3/4,-x+1/4,z+3/4","x,-y,-z","-y+1/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+3/4,-z+1/4","z,x,y","z+1/4,-y+1/4,x+1/4","z+1/2,-x,-y+1/2","z+3/4,y+3/4,-x+1/4","-z,x,-y","-z+3/4,-y+1/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+3/4","-x+1/4,z+1/4,y+1/4","y,z+1/2,x+1/2","x+1/4,z+3/4,-y+3/4","-y+1/2,z,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y,-z,-x","x+1/4,-z+3/4,y+3/4","-y+1/2,-z+1/2,x","-x+1/4,-y+1/4,-z+1/4","y,-x,-z","x+1/4,y+3/4,-z+3/4","-y+1/2,x,-z+1/2","-x+1/4,y+1/4,z+1/4","y,x+1/2,z+1/2","x+1/4,-y+3/4,z+3/4","-y+1/2,-x+1/2,z","-z+1/4,-x+1/4,-y+1/4","-z,y,-x","-z+3/4,x+1/4,y+3/4","-z+1/2,-y+1/2,x","z+1/4,-x+1/4,y+1/4","z+1/2,y,x+1/2","z+3/4,x+1/4,-y+3/4","z,-y+1/2,-x+1/2","x,-z,-y","-y+1/4,-z+3/4,-x+3/4","-x,-z+1/2,y+1/2","y+3/4,-z+1/4,x+3/4","x,z,y","-y+1/4,z+1/4,x+1/4","-x,z+1/2,-y+1/2","y+3/4,z+3/4,-x+1/4","x,y+1/2,z+1/2","-y+1/4,x+3/4,z+3/4","-x,-y,z","y+3/4,-x+3/4,z+1/4","x,-y+1/2,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x,y,-z","y+3/4,x+1/4,-z+3/4","z,x+1/2,y+1/2","z+1/4,-y+3/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+3/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+1/4","-z+1/2,-x+1/2,y","-z+1/4,y+1/4,x+1/4","-x+1/4,z+3/4,y+3/4","y,z,x","x+1/4,z+1/4,-y+1/4","-y+1/2,z+1/2,-x","-x+1/4,-z+3/4,-y+3/4","y,-z+1/2,-x+1/2","x+1/4,-z+1/4,y+1/4","-y+1/2,-z,x+1/2","-x+1/4,-y+3/4,-z+3/4","y,-x+1/2,-z+1/2","x+1/4,y+1/4,-z+1/4","-y+1/2,x+1/2,-z","-x+1/4,y+3/4,z+3/4","y,x,z","x+1/4,-y+1/4,z+1/4","-y+1/2,-x,z+1/2","-z+1/4,-x+3/4,-y+3/4","-z,y+1/2,-x+1/2","-z+3/4,x+3/4,y+1/4","-z+1/2,-y,x+1/2","z+1/4,-x+3/4,y+3/4","z+1/2,y+1/2,x","z+3/4,x+3/4,-y+1/4","z,-y,-x","x,-z+1/2,-y+1/2","-y+1/4,-z+1/4,-x+1/4","-x,-z,y","y+3/4,-z+3/4,x+1/4","x,z+1/2,y+1/2","-y+1/4,z+3/4,x+3/4","-x,z,-y","y+3/4,z+1/4,-x+3/4","x+1/2,y,z+1/2","-y+3/4,x+1/4,z+3/4","-x+1/2,-y+1/2,z","y+1/4,-x+1/4,z+1/4","x+1/2,-y,-z+1/2","-y+3/4,-x+3/4,-z+1/4","-x+1/2,y+1/2,-z","y+1/4,x+3/4,-z+3/4","z+1/2,x,y+1/2","z+3/4,-y+1/4,x+3/4","z,-x,-y","z+1/4,y+3/4,-x+3/4","-z+1/2,x,-y+1/2","-z+1/4,-y+1/4,-x+1/4","-z,-x,y","-z+3/4,y+3/4,x+1/4","-x+3/4,z+1/4,y+3/4","y+1/2,z+1/2,x","x+3/4,z+3/4,-y+1/4","-y,z,-x","-x+3/4,-z+1/4,-y+3/4","y+1/2,-z,-x+1/2","x+3/4,-z+3/4,y+1/4","-y,-z+1/2,x+1/2","-x+3/4,-y+1/4,-z+3/4","y+1/2,-x,-z+1/2","x+3/4,y+3/4,-z+1/4","-y,x,-z","-x+3/4,y+1/4,z+3/4","y+1/2,x+1/2,z","x+3/4,-y+3/4,z+1/4","-y,-x+1/2,z+1/2","-z+3/4,-x+1/4,-y+3/4","-z+1/2,y,-x+1/2","-z+1/4,x+1/4,y+1/4","-z,-y+1/2,x+1/2","z+3/4,-x+1/4,y+3/4","z,y,x","z+1/4,x+1/4,-y+1/4","z+1/2,-y+1/2,-x","x+1/2,-z,-y+1/2","-y+3/4,-z+3/4,-x+1/4","-x+1/2,-z+1/2,y","y+1/4,-z+1/4,x+1/4","x+1/2,z,y+1/2","-y+3/4,z+1/4,x+3/4","-x+1/2,z+1/2,-y","y+1/4,z+3/4,-x+3/4","x+1/2,y+1/2,z","-y+3/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+3/4,z+3/4","x+1/2,-y+1/2,-z","-y+3/4,-x+1/4,-z+3/4","-x+1/2,y,-z+1/2","y+1/4,x+1/4,-z+1/4","z+1/2,x+1/2,y","z+3/4,-y+3/4,x+1/4","z,-x+1/2,-y+1/2","z+1/4,y+1/4,-x+1/4","-z+1/2,x+1/2,-y","-z+1/4,-y+3/4,-x+3/4","-z,-x+1/2,y+1/2","-z+3/4,y+1/4,x+3/4","-x+3/4,z+3/4,y+1/4","y+1/2,z,x+1/2","x+3/4,z+1/4,-y+3/4","-y,z+1/2,-x+1/2","-x+3/4,-z+3/4,-y+1/4","y+1/2,-z+1/2,-x","x+3/4,-z+1/4,y+3/4","-y,-z,x","-x+3/4,-y+3/4,-z+1/4","y+1/2,-x+1/2,-z","x+3/4,y+1/4,-z+3/4","-y,x+1/2,-z+1/2","-x+3/4,y+3/4,z+1/4","y+1/2,x,z+1/2","x+3/4,-y+1/4,z+3/4","-y,-x,z","-z+3/4,-x+3/4,-y+1/4","-z+1/2,y+1/2,-x","-z+1/4,x+3/4,y+3/4","-z,-y,x","z+3/4,-x+3/4,y+1/4","z,y+1/2,x+1/2","z+1/4,x+3/4,-y+3/4","z+1/2,-y,-x+1/2","x+1/2,-z+1/2,-y","-y+3/4,-z+1/4,-x+3/4","-x+1/2,-z,y+1/2","y+1/4,-z+3/4,x+3/4","x+1/2,z+1/2,y","-y+3/4,z+3/4,x+1/4","-x+1/2,z,-y+1/2","y+1/4,z+1/4,-x+1/4"]],[227,"F d -3 m","F d -3 m:2","Fd-3m","-F 4vw 2vw 3",!0,["x,y,z","-y,x+1/4,z+1/4","-x+3/4,-y+1/4,z+1/2","y+3/4,-x,z+3/4","x,-y+1/4,-z+1/4","-y,-x,-z","-x+3/4,y,-z+3/4","y+3/4,x+1/4,-z+1/2","z,x,y","z+1/4,-y,x+1/4","z+1/2,-x+3/4,-y+1/4","z+3/4,y+3/4,-x","-z+1/4,x,-y+1/4","-z,-y,-x","-z+3/4,-x+3/4,y","-z+1/2,y+3/4,x+1/4","-x,z+1/4,y+1/4","y,z+1/2,x+1/2","x+1/4,z+3/4,-y+1/2","-y+1/4,z,-x+1/4","-x,-z+1/2,-y+1/2","y,-z+1/4,-x+1/4","x+1/4,-z,y+1/4","-y+1/4,-z+3/4,x+1/2","-x,-y,-z","y,-x+3/4,-z+3/4","x+1/4,y+3/4,-z+1/2","-y+1/4,x,-z+1/4","-x,y+3/4,z+3/4","y,x,z","x+1/4,-y,z+1/4","-y+1/4,-x+3/4,z+1/2","-z,-x,-y","-z+3/4,y,-x+3/4","-z+1/2,x+1/4,y+3/4","-z+1/4,-y+1/4,x","z+3/4,-x,y+3/4","z,y,x","z+1/4,x+1/4,-y","z+1/2,-y+1/4,-x+3/4","x,-z+3/4,-y+3/4","-y,-z+1/2,-x+1/2","-x+3/4,-z+1/4,y+1/2","y+3/4,-z,x+3/4","x,z+1/2,y+1/2","-y,z+3/4,x+3/4","-x+3/4,z,-y+3/4","y+3/4,z+1/4,-x+1/2","x,y+1/2,z+1/2","-y,x+3/4,z+3/4","-x+3/4,-y+3/4,z","y+3/4,-x+1/2,z+1/4","x,-y+3/4,-z+3/4","-y,-x+1/2,-z+1/2","-x+3/4,y+1/2,-z+1/4","y+3/4,x+3/4,-z","z,x+1/2,y+1/2","z+1/4,-y+1/2,x+3/4","z+1/2,-x+1/4,-y+3/4","z+3/4,y+1/4,-x+1/2","-z+1/4,x+1/2,-y+3/4","-z,-y+1/2,-x+1/2","-z+3/4,-x+1/4,y+1/2","-z+1/2,y+1/4,x+3/4","-x,z+3/4,y+3/4","y,z,x","x+1/4,z+1/4,-y","-y+1/4,z+1/2,-x+3/4","-x,-z,-y","y,-z+3/4,-x+3/4","x+1/4,-z+1/2,y+3/4","-y+1/4,-z+1/4,x","-x,-y+1/2,-z+1/2","y,-x+1/4,-z+1/4","x+1/4,y+1/4,-z","-y+1/4,x+1/2,-z+3/4","-x,y+1/4,z+1/4","y,x+1/2,z+1/2","x+1/4,-y+1/2,z+3/4","-y+1/4,-x+1/4,z","-z,-x+1/2,-y+1/2","-z+3/4,y+1/2,-x+1/4","-z+1/2,x+3/4,y+1/4","-z+1/4,-y+3/4,x+1/2","z+3/4,-x+1/2,y+1/4","z,y+1/2,x+1/2","z+1/4,x+3/4,-y+1/2","z+1/2,-y+3/4,-x+1/4","x,-z+1/4,-y+1/4","-y,-z,-x","-x+3/4,-z+3/4,y","y+3/4,-z+1/2,x+1/4","x,z,y","-y,z+1/4,x+1/4","-x+3/4,z+1/2,-y+1/4","y+3/4,z+3/4,-x","x+1/2,y,z+1/2","-y+1/2,x+1/4,z+3/4","-x+1/4,-y+1/4,z","y+1/4,-x,z+1/4","x+1/2,-y+1/4,-z+3/4","-y+1/2,-x,-z+1/2","-x+1/4,y,-z+1/4","y+1/4,x+1/4,-z","z+1/2,x,y+1/2","z+3/4,-y,x+3/4","z,-x+3/4,-y+3/4","z+1/4,y+3/4,-x+1/2","-z+3/4,x,-y+3/4","-z+1/2,-y,-x+1/2","-z+1/4,-x+3/4,y+1/2","-z,y+3/4,x+3/4","-x+1/2,z+1/4,y+3/4","y+1/2,z+1/2,x","x+3/4,z+3/4,-y","-y+3/4,z,-x+3/4","-x+1/2,-z+1/2,-y","y+1/2,-z+1/4,-x+3/4","x+3/4,-z,y+3/4","-y+3/4,-z+3/4,x","-x+1/2,-y,-z+1/2","y+1/2,-x+3/4,-z+1/4","x+3/4,y+3/4,-z","-y+3/4,x,-z+3/4","-x+1/2,y+3/4,z+1/4","y+1/2,x,z+1/2","x+3/4,-y,z+3/4","-y+3/4,-x+3/4,z","-z+1/2,-x,-y+1/2","-z+1/4,y,-x+1/4","-z,x+1/4,y+1/4","-z+3/4,-y+1/4,x+1/2","z+1/4,-x,y+1/4","z+1/2,y,x+1/2","z+3/4,x+1/4,-y+1/2","z,-y+1/4,-x+1/4","x+1/2,-z+3/4,-y+1/4","-y+1/2,-z+1/2,-x","-x+1/4,-z+1/4,y","y+1/4,-z,x+1/4","x+1/2,z+1/2,y","-y+1/2,z+3/4,x+1/4","-x+1/4,z,-y+1/4","y+1/4,z+1/4,-x","x+1/2,y+1/2,z","-y+1/2,x+3/4,z+1/4","-x+1/4,-y+3/4,z+1/2","y+1/4,-x+1/2,z+3/4","x+1/2,-y+3/4,-z+1/4","-y+1/2,-x+1/2,-z","-x+1/4,y+1/2,-z+3/4","y+1/4,x+3/4,-z+1/2","z+1/2,x+1/2,y","z+3/4,-y+1/2,x+1/4","z,-x+1/4,-y+1/4","z+1/4,y+1/4,-x","-z+3/4,x+1/2,-y+1/4","-z+1/2,-y+1/2,-x","-z+1/4,-x+1/4,y","-z,y+1/4,x+1/4","-x+1/2,z+3/4,y+1/4","y+1/2,z,x+1/2","x+3/4,z+1/4,-y+1/2","-y+3/4,z+1/2,-x+1/4","-x+1/2,-z,-y+1/2","y+1/2,-z+3/4,-x+1/4","x+3/4,-z+1/2,y+1/4","-y+3/4,-z+1/4,x+1/2","-x+1/2,-y+1/2,-z","y+1/2,-x+1/4,-z+3/4","x+3/4,y+1/4,-z+1/2","-y+3/4,x+1/2,-z+1/4","-x+1/2,y+1/4,z+3/4","y+1/2,x+1/2,z","x+3/4,-y+1/2,z+1/4","-y+3/4,-x+1/4,z+1/2","-z+1/2,-x+1/2,-y","-z+1/4,y+1/2,-x+3/4","-z,x+3/4,y+3/4","-z+3/4,-y+3/4,x","z+1/4,-x+1/2,y+3/4","z+1/2,y+1/2,x","z+3/4,x+3/4,-y","z,-y+3/4,-x+3/4","x+1/2,-z+1/4,-y+3/4","-y+1/2,-z,-x+1/2","-x+1/4,-z+3/4,y+1/2","y+1/4,-z+1/2,x+3/4","x+1/2,z,y+1/2","-y+1/2,z+1/4,x+3/4","-x+1/4,z+1/2,-y+3/4","y+1/4,z+3/4,-x+1/2"]],[228,"F d -3 c","F d -3 c:1","Fd-3c","F 4d 2 3 -1ad",!1,["x,y,z","-y+1/4,x+1/4,z+1/4","-x,-y+1/2,z+1/2","y+3/4,-x+1/4,z+3/4","x,-y,-z","-y+1/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+3/4,-z+1/4","z,x,y","z+1/4,-y+1/4,x+1/4","z+1/2,-x,-y+1/2","z+3/4,y+3/4,-x+1/4","-z,x,-y","-z+3/4,-y+1/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+3/4","-x+1/4,z+1/4,y+1/4","y,z+1/2,x+1/2","x+1/4,z+3/4,-y+3/4","-y+1/2,z,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y,-z,-x","x+1/4,-z+3/4,y+3/4","-y+1/2,-z+1/2,x","-x+3/4,-y+1/4,-z+1/4","y+1/2,-x,-z","x+3/4,y+3/4,-z+3/4","-y,x,-z+1/2","-x+3/4,y+1/4,z+1/4","y+1/2,x+1/2,z+1/2","x+3/4,-y+3/4,z+3/4","-y,-x+1/2,z","-z+3/4,-x+1/4,-y+1/4","-z+1/2,y,-x","-z+1/4,x+1/4,y+3/4","-z,-y+1/2,x","z+3/4,-x+1/4,y+1/4","z,y,x+1/2","z+1/4,x+1/4,-y+3/4","z+1/2,-y+1/2,-x+1/2","x+1/2,-z,-y","-y+3/4,-z+3/4,-x+3/4","-x+1/2,-z+1/2,y+1/2","y+1/4,-z+1/4,x+3/4","x+1/2,z,y","-y+3/4,z+1/4,x+1/4","-x+1/2,z+1/2,-y+1/2","y+1/4,z+3/4,-x+1/4","x,y+1/2,z+1/2","-y+1/4,x+3/4,z+3/4","-x,-y,z","y+3/4,-x+3/4,z+1/4","x,-y+1/2,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x,y,-z","y+3/4,x+1/4,-z+3/4","z,x+1/2,y+1/2","z+1/4,-y+3/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+3/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+1/4","-z+1/2,-x+1/2,y","-z+1/4,y+1/4,x+1/4","-x+1/4,z+3/4,y+3/4","y,z,x","x+1/4,z+1/4,-y+1/4","-y+1/2,z+1/2,-x","-x+1/4,-z+3/4,-y+3/4","y,-z+1/2,-x+1/2","x+1/4,-z+1/4,y+1/4","-y+1/2,-z,x+1/2","-x+3/4,-y+3/4,-z+3/4","y+1/2,-x+1/2,-z+1/2","x+3/4,y+1/4,-z+1/4","-y,x+1/2,-z","-x+3/4,y+3/4,z+3/4","y+1/2,x,z","x+3/4,-y+1/4,z+1/4","-y,-x,z+1/2","-z+3/4,-x+3/4,-y+3/4","-z+1/2,y+1/2,-x+1/2","-z+1/4,x+3/4,y+1/4","-z,-y,x+1/2","z+3/4,-x+3/4,y+3/4","z,y+1/2,x","z+1/4,x+3/4,-y+1/4","z+1/2,-y,-x","x+1/2,-z+1/2,-y+1/2","-y+3/4,-z+1/4,-x+1/4","-x+1/2,-z,y","y+1/4,-z+3/4,x+1/4","x+1/2,z+1/2,y+1/2","-y+3/4,z+3/4,x+3/4","-x+1/2,z,-y","y+1/4,z+1/4,-x+3/4","x+1/2,y,z+1/2","-y+3/4,x+1/4,z+3/4","-x+1/2,-y+1/2,z","y+1/4,-x+1/4,z+1/4","x+1/2,-y,-z+1/2","-y+3/4,-x+3/4,-z+1/4","-x+1/2,y+1/2,-z","y+1/4,x+3/4,-z+3/4","z+1/2,x,y+1/2","z+3/4,-y+1/4,x+3/4","z,-x,-y","z+1/4,y+3/4,-x+3/4","-z+1/2,x,-y+1/2","-z+1/4,-y+1/4,-x+1/4","-z,-x,y","-z+3/4,y+3/4,x+1/4","-x+3/4,z+1/4,y+3/4","y+1/2,z+1/2,x","x+3/4,z+3/4,-y+1/4","-y,z,-x","-x+3/4,-z+1/4,-y+3/4","y+1/2,-z,-x+1/2","x+3/4,-z+3/4,y+1/4","-y,-z+1/2,x+1/2","-x+1/4,-y+1/4,-z+3/4","y,-x,-z+1/2","x+1/4,y+3/4,-z+1/4","-y+1/2,x,-z","-x+1/4,y+1/4,z+3/4","y,x+1/2,z","x+1/4,-y+3/4,z+1/4","-y+1/2,-x+1/2,z+1/2","-z+1/4,-x+1/4,-y+3/4","-z,y,-x+1/2","-z+3/4,x+1/4,y+1/4","-z+1/2,-y+1/2,x+1/2","z+1/4,-x+1/4,y+3/4","z+1/2,y,x","z+3/4,x+1/4,-y+1/4","z,-y+1/2,-x","x,-z,-y+1/2","-y+1/4,-z+3/4,-x+1/4","-x,-z+1/2,y","y+3/4,-z+1/4,x+1/4","x,z,y+1/2","-y+1/4,z+1/4,x+3/4","-x,z+1/2,-y","y+3/4,z+3/4,-x+3/4","x+1/2,y+1/2,z","-y+3/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+3/4,z+3/4","x+1/2,-y+1/2,-z","-y+3/4,-x+1/4,-z+3/4","-x+1/2,y,-z+1/2","y+1/4,x+1/4,-z+1/4","z+1/2,x+1/2,y","z+3/4,-y+3/4,x+1/4","z,-x+1/2,-y+1/2","z+1/4,y+1/4,-x+1/4","-z+1/2,x+1/2,-y","-z+1/4,-y+3/4,-x+3/4","-z,-x+1/2,y+1/2","-z+3/4,y+1/4,x+3/4","-x+3/4,z+3/4,y+1/4","y+1/2,z,x+1/2","x+3/4,z+1/4,-y+3/4","-y,z+1/2,-x+1/2","-x+3/4,-z+3/4,-y+1/4","y+1/2,-z+1/2,-x","x+3/4,-z+1/4,y+3/4","-y,-z,x","-x+1/4,-y+3/4,-z+1/4","y,-x+1/2,-z","x+1/4,y+1/4,-z+3/4","-y+1/2,x+1/2,-z+1/2","-x+1/4,y+3/4,z+1/4","y,x,z+1/2","x+1/4,-y+1/4,z+3/4","-y+1/2,-x,z","-z+1/4,-x+3/4,-y+1/4","-z,y+1/2,-x","-z+3/4,x+3/4,y+3/4","-z+1/2,-y,x","z+1/4,-x+3/4,y+1/4","z+1/2,y+1/2,x+1/2","z+3/4,x+3/4,-y+3/4","z,-y,-x+1/2","x,-z+1/2,-y","-y+1/4,-z+1/4,-x+3/4","-x,-z,y+1/2","y+3/4,-z+3/4,x+3/4","x,z+1/2,y","-y+1/4,z+3/4,x+1/4","-x,z,-y+1/2","y+3/4,z+1/4,-x+1/4"]],[228,"F d -3 c","F d -3 c:2","Fd-3c","-F 4ud 2vw 3",!0,["x,y,z","-y+1/2,x+1/4,z+1/4","-x+1/4,-y+3/4,z+1/2","y+3/4,-x+1/2,z+3/4","x,-y+1/4,-z+1/4","-y+1/2,-x,-z","-x+1/4,y+1/2,-z+3/4","y+3/4,x+3/4,-z+1/2","z,x,y","z+1/4,-y+1/2,x+1/4","z+1/2,-x+1/4,-y+3/4","z+3/4,y+3/4,-x+1/2","-z+1/4,x,-y+1/4","-z,-y+1/2,-x","-z+3/4,-x+1/4,y+1/2","-z+1/2,y+3/4,x+3/4","-x+1/2,z+1/4,y+1/4","y,z+1/2,x+1/2","x+1/4,z+3/4,-y","-y+3/4,z,-x+3/4","-x+1/2,-z+1/2,-y+1/2","y,-z+1/4,-x+1/4","x+1/4,-z,y+3/4","-y+3/4,-z+3/4,x","-x,-y,-z","y+1/2,-x+3/4,-z+3/4","x+3/4,y+1/4,-z+1/2","-y+1/4,x+1/2,-z+1/4","-x,y+3/4,z+3/4","y+1/2,x,z","x+3/4,-y+1/2,z+1/4","-y+1/4,-x+1/4,z+1/2","-z,-x,-y","-z+3/4,y+1/2,-x+3/4","-z+1/2,x+3/4,y+1/4","-z+1/4,-y+1/4,x+1/2","z+3/4,-x,y+3/4","z,y+1/2,x","z+1/4,x+3/4,-y+1/2","z+1/2,-y+1/4,-x+1/4","x+1/2,-z+3/4,-y+3/4","-y,-z+1/2,-x+1/2","-x+3/4,-z+1/4,y","y+1/4,-z,x+1/4","x+1/2,z+1/2,y+1/2","-y,z+3/4,x+3/4","-x+3/4,z,-y+1/4","y+1/4,z+1/4,-x","x,y+1/2,z+1/2","-y+1/2,x+3/4,z+3/4","-x+1/4,-y+1/4,z","y+3/4,-x,z+1/4","x,-y+3/4,-z+3/4","-y+1/2,-x+1/2,-z+1/2","-x+1/4,y,-z+1/4","y+3/4,x+1/4,-z","z,x+1/2,y+1/2","z+1/4,-y,x+3/4","z+1/2,-x+3/4,-y+1/4","z+3/4,y+1/4,-x","-z+1/4,x+1/2,-y+3/4","-z,-y,-x+1/2","-z+3/4,-x+3/4,y","-z+1/2,y+1/4,x+1/4","-x+1/2,z+3/4,y+3/4","y,z,x","x+1/4,z+1/4,-y+1/2","-y+3/4,z+1/2,-x+1/4","-x+1/2,-z,-y","y,-z+3/4,-x+3/4","x+1/4,-z+1/2,y+1/4","-y+3/4,-z+1/4,x+1/2","-x,-y+1/2,-z+1/2","y+1/2,-x+1/4,-z+1/4","x+3/4,y+3/4,-z","-y+1/4,x,-z+3/4","-x,y+1/4,z+1/4","y+1/2,x+1/2,z+1/2","x+3/4,-y,z+3/4","-y+1/4,-x+3/4,z","-z,-x+1/2,-y+1/2","-z+3/4,y,-x+1/4","-z+1/2,x+1/4,y+3/4","-z+1/4,-y+3/4,x","z+3/4,-x+1/2,y+1/4","z,y,x+1/2","z+1/4,x+1/4,-y","z+1/2,-y+3/4,-x+3/4","x+1/2,-z+1/4,-y+1/4","-y,-z,-x","-x+3/4,-z+3/4,y+1/2","y+1/4,-z+1/2,x+3/4","x+1/2,z,y","-y,z+1/4,x+1/4","-x+3/4,z+1/2,-y+3/4","y+1/4,z+3/4,-x+1/2","x+1/2,y,z+1/2","-y,x+1/4,z+3/4","-x+3/4,-y+3/4,z","y+1/4,-x+1/2,z+1/4","x+1/2,-y+1/4,-z+3/4","-y,-x,-z+1/2","-x+3/4,y+1/2,-z+1/4","y+1/4,x+3/4,-z","z+1/2,x,y+1/2","z+3/4,-y+1/2,x+3/4","z,-x+1/4,-y+1/4","z+1/4,y+3/4,-x","-z+3/4,x,-y+3/4","-z+1/2,-y+1/2,-x+1/2","-z+1/4,-x+1/4,y","-z,y+3/4,x+1/4","-x,z+1/4,y+3/4","y+1/2,z+1/2,x","x+3/4,z+3/4,-y+1/2","-y+1/4,z,-x+1/4","-x,-z+1/2,-y","y+1/2,-z+1/4,-x+3/4","x+3/4,-z,y+1/4","-y+1/4,-z+3/4,x+1/2","-x+1/2,-y,-z+1/2","y,-x+3/4,-z+1/4","x+1/4,y+1/4,-z","-y+3/4,x+1/2,-z+3/4","-x+1/2,y+3/4,z+1/4","y,x,z+1/2","x+1/4,-y+1/2,z+3/4","-y+3/4,-x+1/4,z","-z+1/2,-x,-y+1/2","-z+1/4,y+1/2,-x+1/4","-z,x+3/4,y+3/4","-z+3/4,-y+1/4,x","z+1/4,-x,y+1/4","z+1/2,y+1/2,x+1/2","z+3/4,x+3/4,-y","z,-y+1/4,-x+3/4","x,-z+3/4,-y+1/4","-y+1/2,-z+1/2,-x","-x+1/4,-z+1/4,y+1/2","y+3/4,-z,x+3/4","x,z+1/2,y","-y+1/2,z+3/4,x+1/4","-x+1/4,z,-y+3/4","y+3/4,z+1/4,-x+1/2","x+1/2,y+1/2,z","-y,x+3/4,z+1/4","-x+3/4,-y+1/4,z+1/2","y+1/4,-x,z+3/4","x+1/2,-y+3/4,-z+1/4","-y,-x+1/2,-z","-x+3/4,y,-z+3/4","y+1/4,x+1/4,-z+1/2","z+1/2,x+1/2,y","z+3/4,-y,x+1/4","z,-x+3/4,-y+3/4","z+1/4,y+1/4,-x+1/2","-z+3/4,x+1/2,-y+1/4","-z+1/2,-y,-x","-z+1/4,-x+3/4,y+1/2","-z,y+1/4,x+3/4","-x,z+3/4,y+1/4","y+1/2,z,x+1/2","x+3/4,z+1/4,-y","-y+1/4,z+1/2,-x+3/4","-x,-z,-y+1/2","y+1/2,-z+3/4,-x+1/4","x+3/4,-z+1/2,y+3/4","-y+1/4,-z+1/4,x","-x+1/2,-y+1/2,-z","y,-x+1/4,-z+3/4","x+1/4,y+3/4,-z+1/2","-y+3/4,x,-z+1/4","-x+1/2,y+1/4,z+3/4","y,x+1/2,z","x+1/4,-y,z+1/4","-y+3/4,-x+3/4,z+1/2","-z+1/2,-x+1/2,-y","-z+1/4,y,-x+3/4","-z,x+1/4,y+1/4","-z+3/4,-y+3/4,x+1/2","z+1/4,-x+1/2,y+3/4","z+1/2,y,x","z+3/4,x+1/4,-y+1/2","z,-y+3/4,-x+1/4","x,-z+1/4,-y+3/4","-y+1/2,-z,-x+1/2","-x+1/4,-z+3/4,y","y+3/4,-z+1/2,x+1/4","x,z,y+1/2","-y+1/2,z+1/4,x+3/4","-x+1/4,z+1/2,-y+1/4","y+3/4,z+3/4,-x"]],[229,"I m -3 m","I m -3 m","Im-3m","-I 4 2 3",!0,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","z,x,y","z,-y,x","z,-x,-y","z,y,-x","-z,x,-y","-z,-y,-x","-z,-x,y","-z,y,x","-x,z,y","y,z,x","x,z,-y","-y,z,-x","-x,-z,-y","y,-z,-x","x,-z,y","-y,-z,x","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","-z,-x,-y","-z,y,-x","-z,x,y","-z,-y,x","z,-x,y","z,y,x","z,x,-y","z,-y,-x","x,-z,-y","-y,-z,-x","-x,-z,y","y,-z,x","x,z,y","-y,z,x","-x,z,-y","y,z,-x","x+1/2,y+1/2,z+1/2","-y+1/2,x+1/2,z+1/2","-x+1/2,-y+1/2,z+1/2","y+1/2,-x+1/2,z+1/2","x+1/2,-y+1/2,-z+1/2","-y+1/2,-x+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2","y+1/2,x+1/2,-z+1/2","z+1/2,x+1/2,y+1/2","z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,-y+1/2","z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,-y+1/2","-z+1/2,-y+1/2,-x+1/2","-z+1/2,-x+1/2,y+1/2","-z+1/2,y+1/2,x+1/2","-x+1/2,z+1/2,y+1/2","y+1/2,z+1/2,x+1/2","x+1/2,z+1/2,-y+1/2","-y+1/2,z+1/2,-x+1/2","-x+1/2,-z+1/2,-y+1/2","y+1/2,-z+1/2,-x+1/2","x+1/2,-z+1/2,y+1/2","-y+1/2,-z+1/2,x+1/2","-x+1/2,-y+1/2,-z+1/2","y+1/2,-x+1/2,-z+1/2","x+1/2,y+1/2,-z+1/2","-y+1/2,x+1/2,-z+1/2","-x+1/2,y+1/2,z+1/2","y+1/2,x+1/2,z+1/2","x+1/2,-y+1/2,z+1/2","-y+1/2,-x+1/2,z+1/2","-z+1/2,-x+1/2,-y+1/2","-z+1/2,y+1/2,-x+1/2","-z+1/2,x+1/2,y+1/2","-z+1/2,-y+1/2,x+1/2","z+1/2,-x+1/2,y+1/2","z+1/2,y+1/2,x+1/2","z+1/2,x+1/2,-y+1/2","z+1/2,-y+1/2,-x+1/2","x+1/2,-z+1/2,-y+1/2","-y+1/2,-z+1/2,-x+1/2","-x+1/2,-z+1/2,y+1/2","y+1/2,-z+1/2,x+1/2","x+1/2,z+1/2,y+1/2","-y+1/2,z+1/2,x+1/2","-x+1/2,z+1/2,-y+1/2","y+1/2,z+1/2,-x+1/2"]],[230,"I a -3 d","I a -3 d","Ia-3d","-I 4bd 2c 3",!0,["x,y,z","-y+1/4,x+3/4,z+1/4","-x+1/2,-y,z+1/2","y+1/4,-x+1/4,z+3/4","x,-y,-z+1/2","-y+1/4,-x+1/4,-z+1/4","-x+1/2,y,-z","y+1/4,x+3/4,-z+3/4","z,x,y","z+1/4,-y+1/4,x+3/4","z+1/2,-x+1/2,-y","z+3/4,y+1/4,-x+1/4","-z+1/2,x,-y","-z+1/4,-y+1/4,-x+1/4","-z,-x+1/2,y","-z+3/4,y+1/4,x+3/4","-x+1/4,z+3/4,y+1/4","y,z,x","x+3/4,z+1/4,-y+1/4","-y,z+1/2,-x+1/2","-x+1/4,-z+1/4,-y+1/4","y,-z,-x+1/2","x+3/4,-z+3/4,y+1/4","-y,-z+1/2,x","-x,-y,-z","y+3/4,-x+1/4,-z+3/4","x+1/2,y,-z+1/2","-y+3/4,x+3/4,-z+1/4","-x,y,z+1/2","y+3/4,x+3/4,z+3/4","x+1/2,-y,z","-y+3/4,-x+1/4,z+1/4","-z,-x,-y","-z+3/4,y+3/4,-x+1/4","-z+1/2,x+1/2,y","-z+1/4,-y+3/4,x+3/4","z+1/2,-x,y","z+3/4,y+3/4,x+3/4","z,x+1/2,-y","z+1/4,-y+3/4,-x+1/4","x+3/4,-z+1/4,-y+3/4","-y,-z,-x","-x+1/4,-z+3/4,y+3/4","y,-z+1/2,x+1/2","x+3/4,z+3/4,y+3/4","-y,z,x+1/2","-x+1/4,z+1/4,-y+3/4","y,z+1/2,-x","x+1/2,y+1/2,z+1/2","-y+3/4,x+1/4,z+3/4","-x,-y+1/2,z","y+3/4,-x+3/4,z+1/4","x+1/2,-y+1/2,-z","-y+3/4,-x+3/4,-z+3/4","-x,y+1/2,-z+1/2","y+3/4,x+1/4,-z+1/4","z+1/2,x+1/2,y+1/2","z+3/4,-y+3/4,x+1/4","z,-x,-y+1/2","z+1/4,y+3/4,-x+3/4","-z,x+1/2,-y+1/2","-z+3/4,-y+3/4,-x+3/4","-z+1/2,-x,y+1/2","-z+1/4,y+3/4,x+1/4","-x+3/4,z+1/4,y+3/4","y+1/2,z+1/2,x+1/2","x+1/4,z+3/4,-y+3/4","-y+1/2,z,-x","-x+3/4,-z+3/4,-y+3/4","y+1/2,-z+1/2,-x","x+1/4,-z+1/4,y+3/4","-y+1/2,-z,x+1/2","-x+1/2,-y+1/2,-z+1/2","y+1/4,-x+3/4,-z+1/4","x,y+1/2,-z","-y+1/4,x+1/4,-z+3/4","-x+1/2,y+1/2,z","y+1/4,x+1/4,z+1/4","x,-y+1/2,z+1/2","-y+1/4,-x+3/4,z+3/4","-z+1/2,-x+1/2,-y+1/2","-z+1/4,y+1/4,-x+3/4","-z,x,y+1/2","-z+3/4,-y+1/4,x+1/4","z,-x+1/2,y+1/2","z+1/4,y+1/4,x+1/4","z+1/2,x,-y+1/2","z+3/4,-y+1/4,-x+3/4","x+1/4,-z+3/4,-y+1/4","-y+1/2,-z+1/2,-x+1/2","-x+3/4,-z+1/4,y+1/4","y+1/2,-z,x","x+1/4,z+1/4,y+1/4","-y+1/2,z+1/2,x","-x+3/4,z+3/4,-y+1/4","y+1/2,z,-x+1/2"]],[5,"I 1 21 1","I 1 21 1","I21","I 2yb",!1,["x,y,z","-x,y+1/2,-z","x+1/2,y+1/2,z+1/2","-x+1/2,y,-z+1/2"]],[5,"C 1 21 1","C 1 21 1","C21","C 2yb",!1,["x,y,z","-x,y+1/2,-z","x+1/2,y+1/2,z","-x+1/2,y,-z"]],[18,"P 21212(a)","P 21212(a)","P21212(a)","P 2ab 2a",!1,["x,y,z","-x+1/2,-y+1/2,z","x+1/2,-y,-z","-x,y+1/2,-z"]],[20,"C 2 2 21a)","C 2 2 21a)","C2221a)","C 2ac 2",!1,["x,y,z","-x+1/2,-y,z+1/2","x,-y,-z","-x+1/2,y,-z+1/2","x+1/2,y+1/2,z","-x,-y+1/2,z+1/2","x+1/2,-y+1/2,-z","-x,y+1/2,-z+1/2"]],[21,"C 2 2 2a","C 2 2 2a","C222a","C 2ab 2b",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z","-x+1/2,y,-z","x+1/2,y+1/2,z","-x,-y,z","x+1/2,-y,-z","-x,y+1/2,-z"]],[22,"F 2 2 2a","F 2 2 2a","F222a","F 2 2c",!1,["x,y,z","-x,-y,z","x,-y,-z+1/2","-x,y,-z+1/2","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x,-y+1/2,-z","-x,y+1/2,-z","x+1/2,y,z+1/2","-x+1/2,-y,z+1/2","x+1/2,-y,-z","-x+1/2,y,-z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z","x+1/2,-y+1/2,-z+1/2","-x+1/2,y+1/2,-z+1/2"]],[23,"I 2 2 2a","I 2 2 2a","I222a","I 2ab 2bc",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","x+1/2,y+1/2,z+1/2","-x,-y,z+1/2","x+1/2,-y,-z","-x,y+1/2,-z"]],[94,"P 42 21 2a","P 42 21 2a","P42212a","P 4bc 2a",!1,["x,y,z","-y,x+1/2,z+1/2","-x+1/2,-y+1/2,z","y+1/2,-x,z+1/2","x+1/2,-y,-z","-y+1/2,-x+1/2,-z+1/2","-x,y+1/2,-z","y,x,-z+1/2"]],[197,"I 2 3a","I 2 3a","I23a","I 2ab 2bc 3",!1,["x,y,z","-x+1/2,-y+1/2,z","x,-y+1/2,-z+1/2","-x+1/2,y,-z+1/2","z,x,y","z,-x+1/2,-y+1/2","-z+1/2,x,-y+1/2","-z+1/2,-x+1/2,y","y,z,x","-y+1/2,z,-x+1/2","-y+1/2,-z+1/2,x","y,-z+1/2,-x+1/2","x+1/2,y+1/2,z+1/2","-x,-y,z+1/2","x+1/2,-y,-z","-x,y+1/2,-z","z+1/2,x+1/2,y+1/2","z+1/2,-x,-y","-z,x+1/2,-y","-z,-x,y+1/2","y+1/2,z+1/2,x+1/2","-y,z+1/2,-x","-y,-z,x+1/2","y+1/2,-z,-x"]],[1,"A 1","A 1","A1","A 1",!1,["x,y,z","x,y+1/2,z+1/2"]],[1,"B 1","B 1","B1","B 1",!1,["x,y,z","x+1/2,y,z+1/2"]],[1,"C 1","C 1","C1","C 1",!1,["x,y,z","x+1/2,y+1/2,z"]],[1,"F 1","F 1","F1","F 1",!1,["x,y,z","x,y+1/2,z+1/2","x+1/2,y,z+1/2","x+1/2,y+1/2,z"]],[1,"I 1","I 1","I1","I 1",!1,["x,y,z","x+1/2,y+1/2,z+1/2"]],[2,"A -1","A -1","A-1","-A 1",!1,["x,y,z","-x,-y,-z","x,y+1/2,z+1/2","-x,-y+1/2,-z+1/2"]],[2,"B -1","B -1","B-1","-B 1",!1,["x,y,z","-x,-y,-z","x+1/2,y,z+1/2","-x+1/2,-y,-z+1/2"]],[2,"C -1","C -1","C-1","-C 1",!1,["x,y,z","-x,-y,-z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,-z"]],[2,"F -1","F -1","F-1","-F 1",!1,["x,y,z","-x,-y,-z","x,y+1/2,z+1/2","-x,-y+1/2,-z+1/2","x+1/2,y,z+1/2","-x+1/2,-y,-z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,-z"]],[2,"I -1","I -1","I-1","-I 1",!1,["x,y,z","-x,-y,-z","x+1/2,y+1/2,z+1/2","-x+1/2,-y+1/2,-z+1/2"]],[3,"B 1 2 1","B 1 2 1","B2","B 2y",!1,["x,y,z","-x,y,-z","x+1/2,y,z+1/2","-x+1/2,y,-z+1/2"]],[3,"C 1 1 2","C 1 1 2","C112","C 2",!1,["x,y,z","-x,-y,z","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z"]],[4,"B 1 21 1","B 1 21 1","B21","B 2yb",!1,["x,y,z","-x,y+1/2,-z","x+1/2,y,z+1/2","-x+1/2,y+1/2,-z+1/2"]],[4,"C 1 1 21","C 1 1 21","C1121","C 2c",!1,["x,y,z","-x,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,-y+1/2,z+1/2"]],[5,"F 1 2 1","F 1 2 1","F2","F 2y",!1,["x,y,z","-x,y,-z","x,y+1/2,z+1/2","-x,y+1/2,-z+1/2","x+1/2,y,z+1/2","-x+1/2,y,-z+1/2","x+1/2,y+1/2,z","-x+1/2,y+1/2,-z"]],[8,"F 1 m 1","F 1 m 1","Fm","F -2y",!1,["x,y,z","x,-y,z","x,y+1/2,z+1/2","x,-y+1/2,z+1/2","x+1/2,y,z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","x+1/2,-y+1/2,z"]],[9,"F 1 d 1","F 1 d 1","Fd","F -2yuw",!1,["x,y,z","x+1/4,-y,z+1/4","x,y+1/2,z+1/2","x+1/4,-y+1/2,z+3/4","x+1/2,y,z+1/2","x+3/4,-y,z+3/4","x+1/2,y+1/2,z","x+3/4,-y+1/2,z+1/4"]],[12,"F 1 2/m 1","F 1 2/m 1","F2/m","-F 2y",!1,["x,y,z","-x,y,-z","-x,-y,-z","x,-y,z","x,y+1/2,z+1/2","-x,y+1/2,-z+1/2","-x,-y+1/2,-z+1/2","x,-y+1/2,z+1/2","x+1/2,y,z+1/2","-x+1/2,y,-z+1/2","-x+1/2,-y,-z+1/2","x+1/2,-y,z+1/2","x+1/2,y+1/2,z","-x+1/2,y+1/2,-z","-x+1/2,-y+1/2,-z","x+1/2,-y+1/2,z"]],[64,"A b a m","A b a m","Abam","-A 2 2ab",!1,["x,y,z","-x,-y,z","x+1/2,-y+1/2,-z","-x+1/2,y+1/2,-z","-x,-y,-z","x,y,-z","-x+1/2,y+1/2,z","x+1/2,-y+1/2,z","x,y+1/2,z+1/2","-x,-y+1/2,z+1/2","x+1/2,-y,-z+1/2","-x+1/2,y,-z+1/2","-x,-y+1/2,-z+1/2","x,y+1/2,-z+1/2","-x+1/2,y,z+1/2","x+1/2,-y,z+1/2"]],[89,"C 4 2 2","C 4 2 2","C422","C 4 2",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","x+1/2,y+1/2,z","-y+1/2,x+1/2,z","-x+1/2,-y+1/2,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z"]],[90,"C 4 2 21","C 4 2 21","C4221","C 4a 2",!1,["x,y,z","-y+1/2,x,z","-x+1/2,-y+1/2,z","y,-x+1/2,z","x,-y,-z","-y+1/2,-x,-z","-x+1/2,y+1/2,-z","y,x+1/2,-z","x+1/2,y+1/2,z","-y,x+1/2,z","-x,-y,z","y+1/2,-x,z","x+1/2,-y+1/2,-z","-y,-x+1/2,-z","-x,y,-z","y+1/2,x,-z"]],[97,"F 4 2 2","F 4 2 2","F422","F 4 2",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","x,y+1/2,z+1/2","-y,x+1/2,z+1/2","-x,-y+1/2,z+1/2","y,-x+1/2,z+1/2","x,-y+1/2,-z+1/2","-y,-x+1/2,-z+1/2","-x,y+1/2,-z+1/2","y,x+1/2,-z+1/2","x+1/2,y,z+1/2","-y+1/2,x,z+1/2","-x+1/2,-y,z+1/2","y+1/2,-x,z+1/2","x+1/2,-y,-z+1/2","-y+1/2,-x,-z+1/2","-x+1/2,y,-z+1/2","y+1/2,x,-z+1/2","x+1/2,y+1/2,z","-y+1/2,x+1/2,z","-x+1/2,-y+1/2,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z"]],[115,"C -4 2 m","C -4 2 m","C-42m","C -4 2",!1,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","x,-y,-z","y,x,z","-x,y,-z","-y,-x,z","x+1/2,y+1/2,z","y+1/2,-x+1/2,-z","-x+1/2,-y+1/2,z","-y+1/2,x+1/2,-z","x+1/2,-y+1/2,-z","y+1/2,x+1/2,z","-x+1/2,y+1/2,-z","-y+1/2,-x+1/2,z"]],[117,"C -4 2 b","C -4 2 b","C-42b","C -4 2ya",!1,["x,y,z","y,-x,-z","-x,-y,z","-y,x,-z","-x+1/2,y,-z","-y+1/2,-x,z","x+1/2,-y,-z","y+1/2,x,z","x+1/2,y+1/2,z","y+1/2,-x+1/2,-z","-x+1/2,-y+1/2,z","-y+1/2,x+1/2,-z","-x,y+1/2,-z","-y,-x+1/2,z","x,-y+1/2,-z","y,x+1/2,z"]],[139,"F 4/m m m","F 4/m m m","F4/mmm","-F 4 2",!1,["x,y,z","-y,x,z","-x,-y,z","y,-x,z","x,-y,-z","-y,-x,-z","-x,y,-z","y,x,-z","-x,-y,-z","y,-x,-z","x,y,-z","-y,x,-z","-x,y,z","y,x,z","x,-y,z","-y,-x,z","x,y+1/2,z+1/2","-y,x+1/2,z+1/2","-x,-y+1/2,z+1/2","y,-x+1/2,z+1/2","x,-y+1/2,-z+1/2","-y,-x+1/2,-z+1/2","-x,y+1/2,-z+1/2","y,x+1/2,-z+1/2","-x,-y+1/2,-z+1/2","y,-x+1/2,-z+1/2","x,y+1/2,-z+1/2","-y,x+1/2,-z+1/2","-x,y+1/2,z+1/2","y,x+1/2,z+1/2","x,-y+1/2,z+1/2","-y,-x+1/2,z+1/2","x+1/2,y,z+1/2","-y+1/2,x,z+1/2","-x+1/2,-y,z+1/2","y+1/2,-x,z+1/2","x+1/2,-y,-z+1/2","-y+1/2,-x,-z+1/2","-x+1/2,y,-z+1/2","y+1/2,x,-z+1/2","-x+1/2,-y,-z+1/2","y+1/2,-x,-z+1/2","x+1/2,y,-z+1/2","-y+1/2,x,-z+1/2","-x+1/2,y,z+1/2","y+1/2,x,z+1/2","x+1/2,-y,z+1/2","-y+1/2,-x,z+1/2","x+1/2,y+1/2,z","-y+1/2,x+1/2,z","-x+1/2,-y+1/2,z","y+1/2,-x+1/2,z","x+1/2,-y+1/2,-z","-y+1/2,-x+1/2,-z","-x+1/2,y+1/2,-z","y+1/2,x+1/2,-z","-x+1/2,-y+1/2,-z","y+1/2,-x+1/2,-z","x+1/2,y+1/2,-z","-y+1/2,x+1/2,-z","-x+1/2,y+1/2,z","y+1/2,x+1/2,z","x+1/2,-y+1/2,z","-y+1/2,-x+1/2,z"]]],mass:{H:1.00794,He:4.0026,Li:6.941,Be:9.012182,B:10.811,C:12.0107,N:14.0067,O:15.9994,F:18.998403,Ne:20.1797,Na:22.98977,Mg:24.305,Al:26.981539,Si:28.0855,P:30.973761,S:32.065,Cl:35.453,Ar:39.948,K:39.0983,Ca:40.078,Sc:44.95591,Ti:47.867,V:50.9415,Cr:51.9961,Mn:54.93805,Fe:55.845,Co:58.9332,Ni:58.6934,Cu:63.546,Zn:65.38,Ga:69.723,Ge:72.64,As:74.9216,Se:78.96,Br:79.904,Kr:83.798,Rb:85.4678,Sr:87.62,Y:88.90585,Zr:91.224,Nb:92.9064,Mo:95.95,Tc:98,Ru:101.07,Rh:102.9055,Pd:106.42,Ag:107.8682,Cd:112.411,In:114.818,Sn:118.71,Sb:121.76,Te:127.6,I:126.90447,Xe:131.293,Cs:132.905,Ba:137.327,La:138.905,Ce:140.116,Pr:140.908,Nd:144.24,Pm:145,Sm:150.36,Eu:151.964,Gd:157.25,Tb:158.925,Dy:162.5,Ho:164.93,Er:167.259,Tm:168.934,Yb:173.05,Lu:174.967,Hf:178.49,Ta:180.948,W:183.84,Re:186.207,Os:190.23,Ir:192.217,Pt:195.084,Au:196.967,Hg:200.59,Tl:204.383,Pb:207.2,Bi:208.98,Po:209,At:210,Rn:222,Fr:223,Ra:226,Ac:227,Th:232.038,Pa:231.036,U:238.029,Np:237,Pu:244,Am:243,Cm:247,Bk:247,Cf:251,Es:252,Fm:257,Md:258,No:259,Lr:262,Rf:267,Db:268,Sg:271,Bh:272,Hs:270,Mt:276,Ds:281,Rg:280,Cn:285,Nh:284,Fl:289,Mc:288,Lv:293,Ts:294,Og:294},elements:{H:.31,He:.28,Li:1.28,Be:.96,B:.84,C:.73,N:.71,O:.66,F:.57,Ne:.58,Na:1.66,Mg:1.41,Al:1.21,Si:1.11,P:1.07,S:1.05,Cl:1.02,Ar:1.06,K:2.03,Ca:1.76,Sc:1.7,Ti:1.6,V:1.53,Cr:1.39,Mn:1.39,Fe:1.32,Co:1.26,Ni:1.24,Cu:1.32,Zn:1.22,Ga:1.22,Ge:1.2,As:1.19,Se:1.2,Br:1.2,Kr:1.16,Rb:2.2,Sr:1.95,Y:1.9,Zr:1.75,Nb:1.64,Mo:1.54,Tc:1.47,Ru:1.46,Rh:1.42,Pd:1.39,Ag:1.45,Cd:1.44,In:1.42,Sn:1.39,Sb:1.39,Te:1.38,I:1.39,Xe:1.4,Cs:2.44,Ba:2.15,La:2.07,Ce:2.04,Pr:2.03,Nd:2.01,Pm:1.99,Sm:1.98,Eu:1.98,Gd:1.96,Tb:1.94,Dy:1.92,Ho:1.92,Er:1.89,Tm:1.9,Yb:1.87,Lu:1.75,Hf:1.87,Ta:1.7,W:1.62,Re:1.51,Os:1.44,Ir:1.41,Pt:1.36,Au:1.36,Hg:1.32,Tl:1.45,Pb:1.46,Bi:1.48,Po:1.4,At:1.5,Rn:1.5,Fr:2.6,Ra:2.21,Ac:2.15,Th:2.06,Pa:2,U:1.96,Np:1.9,Pu:1.87,Am:1.8,Cm:1.69,Bk:1.68,Cf:1.68,Es:1.65,Fm:1.67,Md:1.73,No:1.76,Lr:1.61,Rf:1.57,Db:1.49,Sg:1.43,Bh:1.41,Hs:1.34,Mt:1.29,Ds:1.28,Rg:1.21,Cn:1.22,Nh:1.5,Fl:1.5,Mc:1.5,Lv:1.5,Ts:1.5,Og:1.5}};var hi=i=>String(i??"").toLowerCase().replace(/[\s_]/g,"").replaceAll("\u2212","-"),vr=(i,e="")=>i===void 0||i==="."||i==="?"?e:i,wl=["_space_group_symop_operation_xyz","_symmetry_equiv_pos_as_xyz"];function Vp(i){let e=0,t=[];for(;e<i.length;){let n=i[e];if(/\s/.test(n)){e++;continue}if(n==="#"){for(;e<i.length&&i[e]!==`
`;)e++;continue}if(n===";"&&(e===0||i[e-1]===`
`)){let r=++e;for(;e<i.length&&!(i[e]===";"&&i[e-1]===`
`);)e++;if(e===i.length)throw Error("Unclosed semicolon-delimited CIF value.");t.push({str:i.slice(r,e).trim(),literal:!0}),e++;continue}if(n==="'"||n==='"'){let r=++e;for(;e<i.length&&!(i[e]===n&&(e+1===i.length||/\s/.test(i[e+1])));)e++;if(e===i.length)throw Error("Unclosed quoted CIF value.");t.push({str:i.slice(r,e++),literal:!0});continue}
// CIF 2.0 vectors such as [1/2 0 1/2] occupy a single loop field.
if(n==="["){
  const end=i.indexOf("]",e+1);
  if(end<0) throw Error("Unclosed CIF vector.");
  t.push({str:i.slice(e,end+1),literal:true});
  e=end+1;
  continue;
}
let s=e++;for(;e<i.length&&!/\s/.test(i[e]);)e++;t.push({str:i.slice(s,e),literal:!1})}return t}function Wo(i){if(!i||i.literal)return"";let e=i.str.toLowerCase();return e.startsWith("_")?e.replaceAll(".","_"):e}function Qu(i){let e=Wo(i);return!i||/^_|^data_|^save_|^loop_$|^stop_$|^global_$/.test(e)}function e1(i){let e=Vp(i.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`)),t=[],n={name:"Structure",vals:Object.create(null),loops:[]};t.push(n);for(let s=0;s<e.length;){let r=Wo(e[s]);if(r.startsWith("data_"))n={name:e[s++].str.slice(5)||"Structure",vals:Object.create(null),loops:[]},t.push(n);else if(r==="loop_"){s++;let a=[];for(;Wo(e[s]).startsWith("_");)a.push(Wo(e[s++]));if(!a.length)throw Error("A CIF loop has no column labels.");let o=[];for(;!Qu(e[s]);)o.push(e[s++].str);if(o.length%a.length)throw Error("A CIF loop has an incomplete row.");if(a.some(l=>l.startsWith("_atom_site_")||wl.includes(l)||
  l.startsWith("_space_group_symop_magn_")||l.startsWith("_cell_wave_vector_")||
  l.startsWith("_parent_propagation_vector_"))){let l=[];for(let c=0;c<o.length;c+=a.length)l.push(o.slice(c,c+a.length));n.loops.push({keys:a,rows:l})}}else if(r.startsWith("_")){if(Qu(e[s+1]))throw Error("Missing CIF value for "+r+".");n.vals[r]=e[s+1].str,s+=2}else s++}return t.filter(s=>s.loops.some(r=>r.keys.includes("_atom_site_fract_x")||r.keys.includes("_atom_site_cartn_x")))}function En(i){let e=vr(i).replace(/\(\d+\)/g,"").trim();if(!e)return NaN;let t=e.match(/^([+-]?[\d.]+)\/([\d.]+)$/);return t?Number(t[1])/Number(t[2]):Number(e)}function Mr(i){let[e,t,n,s,r,a]=i;if(!i.every(Number.isFinite)||Math.min(e,t,n)<=0||[s,r,a].some(h=>h<=0||h>=180))throw Error("The CIF needs valid unit-cell lengths and angles.");let[o,l,c]=[s,r,a].map(h=>h*Math.PI/180),u=(Math.cos(o)-Math.cos(l)*Math.cos(c))/Math.sin(c),d=1-Math.cos(l)**2-u*u;if(d<=1e-12)throw Error("The unit-cell angles are inconsistent.");return[[e,0,0],[t*Math.cos(c),t*Math.sin(c),0],[n*Math.cos(l),n*u,n*Math.sqrt(d)]]}
// Fractional affine rows, with the translation in the last column. Superspace
// uses x1, x2, ... in place of the usual x, y, z.
function parseViewerSymmetry(expression, variables) {
  const fields = expression.toLowerCase().replaceAll("\u2212","-").replace(/\s/g,"").split(",");
  const invalid = () => new Error("Invalid symmetry operation " + expression + ".");
  if (fields.length !== variables.length) throw invalid();
  return fields.map(field => {
    const terms = field.match(/[+-]?[^+-]+/g);
    if (!terms || terms.join("") !== field) throw invalid();
    const row = Array(variables.length + 1).fill(0);
    for (const term of terms) {
      const value = term.replace(/^[+-]/,"");
      const variable = value.match(/([xyz]\d*)$/)?.[1];
      const index = variable ? variables.indexOf(variable) : variables.length;
      const factor = variable ? value.slice(0,-variable.length).replace(/\*$/,"") : value;
      const number = variable && !factor ? 1 : En(factor);
      if (index < 0 || !Number.isFinite(number)) throw invalid();
      row[index] += term.startsWith("-") ? -number : number;
    }
    return row;
  });
}
function Gp(expression) {
  return parseViewerSymmetry(expression, ["x","y","z"]);
}
function t1(i){let{vals:e,loops:t}=i,n=(...J)=>J.map(se=>vr(e[se])).find(Boolean)||"",r=["length_a","length_b","length_c","angle_alpha","angle_beta","angle_gamma"].map(J=>En(e["_cell_"+J])),a=Mr(r),o=n("_space_group_name_h-m_alt","_symmetry_space_group_name_h-m","_space_group_name_h-m_full"),l=n("_space_group_name_hall","_symmetry_space_group_name_hall"),c=En(n("_space_group_it_number","_symmetry_int_tables_number")),u=hi(n("_space_group_it_coordinate_system_code")),d=Ho.groups,h=J=>J.find(se=>se[5])||J[0],x=J=>u&&J.find(se=>hi(se[2].split(":")[1])===u)||h(J),p=o?d.filter(J=>hi(J[2])===hi(o)):[],g=o?d.filter(J=>[J[1],J[3]].some(se=>hi(se)===hi(o))):[],y=l&&d.find(J=>hi(J[4])===hi(l))||p.length&&x(p)||g.length&&x(g)||x(d.filter(J=>J[0]===c)),f=[];for(let J of t){let se=J.keys.findIndex(le=>wl.includes(le));se>=0&&f.push(...J.rows.map(le=>le[se]))}f.length||(f=wl.map(J=>vr(e[J])).filter(Boolean));let v=f.length?"Using symmetry operations listed in the CIF.":y?"No symmetry operations listed. Using the CIF space group to look them up.":"No symmetry operations or recognized space group. Using identity only.",S=[...new Set(f.length?f:y?.[6]||["x,y,z"])].map(Gp),b=t.find(J=>J.keys.includes("_atom_site_fract_x")||J.keys.includes("_atom_site_cartn_x")),E=b.keys.includes("_atom_site_fract_x"),P="xyz".split("").map(J=>b.keys.indexOf("_atom_site_"+(E?"fract_":"cartn_")+J)),w=b.keys.indexOf("_atom_site_label"),z=b.keys.indexOf("_atom_site_type_symbol"),M=b.keys.indexOf("_atom_site_occupancy"),[W,T,I]=a,N=b.keys.indexOf("_atom_site_u_iso_or_equiv"),B=b.keys.indexOf("_atom_site_b_iso_or_equiv"),O=["11","22","33","12","13","23"],U=t.find(J=>J.keys.includes("_atom_site_aniso_label")),k=new Map;if(U){let J=U.keys.indexOf("_atom_site_aniso_label"),se=O.map(Se=>U.keys.indexOf("_atom_site_aniso_u_"+Se)),le=O.map(Se=>U.keys.indexOf("_atom_site_aniso_b_"+Se));for(let Se of U.rows){let Xe=se.map((Ye,X)=>{let ee=En(Se[Ye]);return Number.isFinite(ee)?ee:En(Se[le[X]])/(8*Math.PI**2)});Xe.every(Number.isFinite)&&k.set(Se[J],Xe)}}let j=[],K=0;for(let J=0;J<b.rows.length;J++){let se=b.rows[J],le=P.map(we=>En(se[we]));if(!le.every(Number.isFinite)){K++;continue}let Se=vr(se[w],"Site "+(J+1)),Xe=vr(se[z],Se).match(/^[A-Z][a-z]?|^[a-z][a-z]?/)?.[0]||"X",Ye=Xe[0].toUpperCase()+Xe.slice(1).toLowerCase(),X=En(se[M]);if(Number.isFinite(X)&&X<0){K++;continue}let[ee,ie,Re]=le;E||(Re/=I[2],ie=(ie-I[1]*Re)/T[1],ee=(ee-T[0]*ie-I[0]*Re)/W[0]);let ve=En(se[N]);Number.isFinite(ve)||(ve=En(se[B])/(8*Math.PI**2)),j.push({name:Se,el:Ye,occupancy:Number.isFinite(X)?X:1,pos:[ee,ie,Re],uiso:Number.isFinite(ve)?ve:null,uani:k.get(Se)||null})}if(!j.length)throw Error("No valid atomic coordinates were found.");if(j.length*S.length>25e5)throw Error("The asymmetric unit is too large to expand with these symmetry operations.");return{cell:r,basis:a,hm:o||y?.[2]||l||"Unspecified",symmetrySource:v,ops:S,atoms:j,skipped:K,hall:l,groupNo:y?.[0]||null,operations:f.length?[...new Set(f)]:y?.[6]||["x,y,z"],formula:n("_chemical_formula_sum","_chemical_formula_structural")}}var br=1e5,n1=i=>i-Math.floor(i),Hp=i=>i.map(e=>Math.round(n1(e)*br)%br).join(",");
function Sr(structure, expand, withOperations = false) {
  const sites = new Map();
  const operations = expand ? structure.ops : [Gp("x,y,z")];
  for (const atom of structure.atoms) {
    if (atom.occupancy <= 0) continue;
    const orbit = new Map();
    for (const op of operations) {
      const position = op.map(row => {
        const x = n1(row[0]*atom.pos[0] + row[1]*atom.pos[1] + row[2]*atom.pos[2] + row[3]);
        return Math.round(x*br) % br === 0 ? 0 : x;
      });
      const key = Hp(position);
      if (orbit.has(key)) continue;
      // Magnetic supercells often list rounded special positions. Compare
      // periodic distances within this orbit only, never across distinct labels.
      if (structure.magnetic && [...orbit.values()].some(other => position.every((x,i) => {
        const delta = x - other[i];
        return Math.abs(delta - Math.round(delta)) < 2e-5;
      }))) continue;
      orbit.set(key, position);
      if (!sites.has(key)) sites.set(key, {position, mix:[], operations:[]});
      const site = sites.get(key);
      site.mix.push(atom);
      if (withOperations) site.operations.push(op);
    }
  }
  return [...sites.values()];
}
var Xo=i=>Ho.elements[i]||1.1,i1=i=>i==="D"?2.014101778:i==="T"?3.01604928:Ho.mass[i];var Il=[[0,0],[1,1],[2,2],[0,1],[0,2],[1,2]],Ms=(i,e)=>i.reduce((t,n,s)=>t+n*e[s],0),qo=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],Ar=[[1,0,0],[0,1,0],[0,0,1]],Wp=i=>i*180/Math.PI,Xp=i=>i*Math.PI/180,s1=i=>Math.sqrt(Ms(i,i));var r1=i=>[[i[0],i[3],i[4]],[i[3],i[1],i[5]],[i[4],i[5],i[2]]],Yo=i=>Math.abs(Ms(i[0],qo(i[1],i[2])));function a1(i,e){let t=i.map(r=>r.slice()),n=[];for(let r=e-1;r>=0;r--){let a=n.length,o=a;for(let c=a;c<t.length;c++)Math.abs(t[c][r])>Math.abs(t[o][r])&&(o=c);if(o>=t.length||Math.abs(t[o][r])<1e-8)continue;[t[a],t[o]]=[t[o],t[a]];let l=t[a][r];t[a]=t[a].map(c=>c/l);for(let c=0;c<t.length;c++)if(c!==a){let u=t[c][r];t[c]=t[c].map((d,h)=>d-u*t[a][h])}n.push(r)}let s=Array.from({length:e},(r,a)=>a).filter(r=>!n.includes(r));return{free:s,apply(r){let a=r.slice();for(let[o,l]of n.entries())a[l]=t[o][e]-s.reduce((c,u)=>c+t[o][u]*r[u],0);return a}}}function o1(i,e){let t=Il,n=[];for(let s of i){let r=(a,o)=>e?s[o][a]:s[a][o];for(let[a,[o,l]]of t.entries())n.push([...t.map(([c,u],d)=>r(o,c)*r(l,u)+(c===u?0:r(o,u)*r(l,c))-(a===d?1:0)),0])}return a1(n,6)}function Rl(i){let e=o1(i.ops,!0),t=[0,1,2],n=[[1,2],[0,2],[0,1]];return{free:e.free,apply(s){let r=s.slice(),a=e.apply([...t.map(u=>r[u]**2),0,0,0]),o=t.map(u=>Math.sqrt(a[u]));for(let u of t)if(e.free.includes(u)&&!(r[u]>0))throw Error("Cell lengths must be positive.");let l=e.apply([...t.map(u=>r[u]**2),...n.map(([u,d],h)=>{if(e.free.includes(h+3)&&(!(r[h+3]>0)||!(r[h+3]<180)))throw Error("Cell angles must be between 0\xB0 and 180\xB0.");return o[u]*o[d]*Math.cos(Xp(r[h+3]))})]),c=[...o,...n.map(([u,d],h)=>Wp(Math.acos(Math.max(-1,Math.min(1,l[h+3]/(o[u]*o[d]))))))];return Mr(c),c}}}function Cl(i,e){return i.ops.filter(t=>t.every((n,s)=>{let r=Ms(n.slice(0,3),e)+n[3]-e[s];return Math.abs(r-Math.round(r))<2e-5}))}function Dl(i,e){let t=Cl(i,e.pos),n=a1(t.flatMap(s=>s.map((r,a)=>{let o=r.slice(0,3).map((l,c)=>l-(a===c?1:0));return[...o,Math.round(Ms(o,e.pos)+r[3])-r[3]]})),3);return{free:n.free,apply(s){let r=n.apply(s);if(Cl(i,r).length!==t.length)throw Error("These coordinates change the site multiplicity. Choose coordinates within the original Wyckoff orbit.");return r}}}function c1(i){let e=Yo(i);return[qo(i[1],i[2]),qo(i[2],i[0]),qo(i[0],i[1])].map(t=>t.map(n=>n/e))}function l1(i,e,t){if(!e.uani)return e.uiso>0&&Number.isFinite(e.uiso)?Ar.map(a=>a.map(o=>o*e.uiso)):null;let s=c1(i).map(s1).map((a,o)=>i[0].map((l,c)=>a*i.reduce((u,d,h)=>u+d[c]*t[h][o],0))),r=r1(e.uani);return Ar.map((a,o)=>a.map((l,c)=>s.reduce((u,d,h)=>u+s.reduce((x,p,g)=>x+d[o]*r[h][g]*p[c],0),0)))}function Ll(i){if(!i||!i.every(r=>r.every(Number.isFinite)))return null;let e=i.map(r=>r.slice()),t=Ar.map(r=>r.slice()),n=1e-13*Math.max(...i.flat().map(Math.abs));for(let r=0;r<32;r++){let a=0,o=1;for(let[h,x]of Il.slice(3))Math.abs(e[h][x])>Math.abs(e[a][o])&&(a=h,o=x);let l=e[a][o];if(Math.abs(l)<=n)break;let c=.5*Math.atan2(2*l,e[o][o]-e[a][a]),u=Math.cos(c),d=Math.sin(c);for(let h=0;h<3;h++){let x=t[h][a],p=t[h][o];if(t[h][a]=u*x-d*p,t[h][o]=d*x+u*p,h===a||h===o)continue;let g=e[h][a],y=e[h][o];e[h][a]=e[a][h]=u*g-d*y,e[h][o]=e[o][h]=d*g+u*y}e[a][a]-=l*Math.tan(c),e[o][o]+=l*Math.tan(c),e[a][o]=e[o][a]=0}let s=e.map((r,a)=>r[a]);return s.some(r=>!Number.isFinite(r)||r<=n)?null:{variances:s,axes:Ar.map((r,a)=>t.map(o=>o[a]))}}function h1(i){let e=0,t=5;for(let n=0;n<36;n++){let s=(e+t)/2,r=s**2/2,a=1,o=1;for(let c=1;a>1e-14*o;c++)a*=r/(1.5+c),o+=a;o*r**1.5*Math.exp(-r)/(3*Math.sqrt(Math.PI)/4)<i?e=s:t=s}return(e+t)/2}function Fl(i,e){let t=c1(i.basis),n=t.map(s1),r=Cl(i,e.pos).map(l=>Ar.map((c,u)=>c.map((d,h)=>l[u][h]*n[h]/n[u]))),a=o1(r,!1),o=e.uani||Il.map(([l,c])=>(e.uiso??.01)*Ms(t[l],t[c])/(n[l]*n[c]));return{free:a.free,initial:o,apply(l){let c=a.apply(l),[u,d,h,x,p,g]=c,y=u*d*h+2*x*p*g-u*g*g-d*p*p-h*x*x;if(!c.every(Number.isFinite)||Math.min(u,d,h)<-1e-9||Math.min(u*d-x*x,u*h-p*p,d*h-g*g)<-1e-9||y<-1e-10)throw Error("The displacement tensor must be positive semidefinite.");let v=r1(c).map((S,b)=>S.map((E,P)=>E*n[b]*n[P])).reduce((S,b,E)=>S+b.reduce((P,w,z)=>P+w*Ms(i.basis[E],i.basis[z]),0),0);return{uani:c,uiso:v/3}}}}
// Export the average crystal, as for a regular CIF. Restore exact special
// positions using the site editor's constraints so that rounded magnetic
// coordinates don't split into extra sites in a non-magnetic CIF reader.
function u1(i){
  if (i.magnetic) {
    const atoms = i.atoms.map(atom => ({...atom, pos:Dl(i,atom).apply(atom.pos)}));
    i = {...i,atoms};
  }
  let e=o=>o===null||!Number.isFinite(o)?".":Number(o.toFixed(10)).toString(),t=o=>{let l=String(o??"");return!/[\s'"#;]/.test(l)&&!/^_|^loop_$|^data_|^save_|^stop_$|^global_$|^[?.]$/i.test(l)&&l?l:!l.includes("'")&&!l.includes(`
`)?"'"+l+"'":!l.includes('"')&&!l.includes(`
`)?'"'+l+'"':`
;`+l.replace(/\n;/g,`
 ;`)+`
;
`},n=["data_crystal_viewer","# Average structure edited in CIF Crystal Viewer"];i.hm!=="Unspecified"&&n.push("_space_group_name_H-M_alt "+t(i.hm)),i.hall&&n.push("_space_group_name_Hall "+t(i.hall)),i.groupNo&&n.push("_space_group_IT_number "+i.groupNo);let s=["length_a","length_b","length_c","angle_alpha","angle_beta","angle_gamma"];n.push(...s.map((o,l)=>"_cell_"+o+" "+e(i.cell[l]))),n.push("_cell_volume "+e(Yo(i.basis)),"","loop_","_space_group_symop_id","_space_group_symop_operation_xyz",...i.operations.map((o,l)=>l+1+" "+t(o)),"","loop_",...["label","type_symbol","fract_x","fract_y","fract_z","occupancy","adp_type","U_iso_or_equiv"].map(o=>"_atom_site_"+o));let r=new Set,a=i.atoms.map((o,l)=>{let c=o.name||o.el+(l+1);for(;r.has(c);)c+="_";return r.add(c),c});return i.atoms.forEach((o,l)=>n.push([t(a[l]),o.el,...o.pos.map(e),e(o.occupancy),o.uani?"Uani":o.uiso===null?".":"Uiso",e(o.uiso)].join(" "))),i.atoms.some(o=>o.uani)&&(n.push("","loop_","_atom_site_aniso_label",...["11","22","33","12","13","23"].map(o=>"_atom_site_aniso_U_"+o)),i.atoms.forEach((o,l)=>{o.uani&&n.push([t(a[l]),...o.uani.map(e)].join(" "))})),n.join(`
`)+`
`}function qp({sites:i,basis:e,maxDistance:t,binCount:n,sigma:s}){let[r,a,o]=e,l=(T,I)=>[T[1]*I[2]-T[2]*I[1],T[2]*I[0]-T[0]*I[2],T[0]*I[1]-T[1]*I[0]],c=[l(a,o),l(o,r),l(r,a)],u=Math.abs(c[0].reduce((T,I,N)=>T+I*r[N],0));if(!Number.isFinite(u)||u<=0)throw Error("The unit cell has no finite volume.");let d=c.map(T=>t*Math.hypot(...T)/u+1e-9),h=new Float64Array(n),x=t/n,p=t**2,g=i.filter(T=>T.center>0),y=i.filter(T=>T.neighbor>0),f=g.reduce((T,I)=>T+I.center,0),v=y.reduce((T,I)=>T+I.neighbor,0)/u,S="This range requires too many periodic pairs. Reduce the maximum distance or narrow the element selection.",b=g.length*y.length;if(b>35e6)throw Error("This structure has too many site pairs. Narrow the element selection.");for(let T of g)for(let I of y){let N=I.position[0]-T.position[0],B=I.position[1]-T.position[1],O=I.position[2]-T.position[2],U=Math.ceil(-d[0]-N),k=Math.floor(d[0]-N),j=Math.ceil(-d[1]-B),K=Math.floor(d[1]-B),J=Math.ceil(-d[2]-O),se=Math.floor(d[2]-O);if(k<U||K<j||se<J)continue;if(b+=(k-U+1)*(K-j+1)*(se-J+1),b>35e6)throw Error(S);let le=T.center*I.neighbor/f;for(let Se=U;Se<=k;Se++)for(let Xe=j;Xe<=K;Xe++){let Ye=Se+N,X=Xe+B,ee=r[0]*Ye+a[0]*X,ie=r[1]*Ye+a[1]*X,Re=r[2]*Ye+a[2]*X;for(let ve=J;ve<=se;ve++){if(T===I&&Se===0&&Xe===0&&ve===0)continue;let we=ve+O,dt=ee+o[0]*we,We=ie+o[1]*we,Ze=Re+o[2]*we,$e=dt*dt+We*We+Ze*Ze;if($e<=p+1e-10){let Ue=Math.min(n-1,Math.floor(Math.sqrt($e)/x));h[Ue]+=le}}}}let E=s/x,P=Math.ceil(4*E),w=Array.from({length:2*P+1},(T,I)=>Math.exp(-.5*((I-P)/E)**2)),z=0,M=h.map((T,I)=>{z+=T;let N=I*x,B=(I+1)*x,O=4*Math.PI/3*(B**3-N**3);return T/(O*v)});return{curve:M.map((T,I)=>{let N=0,B=0;for(let O=Math.max(-P,-I);O<=Math.min(P,n-1-I);O++){let U=w[O+P];N+=M[I+O]*U,B+=U}return N/B}),total:z,maxDistance:t}}function d1(i){let e=p=>document.getElementById(p),t=e("pair-dialog"),n=e("pair-form"),s=e("pair-chart"),r=e("pair-status"),a=e("pair-center"),o=e("pair-neighbor"),l=window.Plotly,c=null;function u({curve:p,maxDistance:g}){let y=g/p.length,f={type:"scatter",mode:"lines",name:"g(r)",x:Array.from(p,(E,P)=>(P+.5)*y),y:p,line:{color:"#0085a1",width:2},hovertemplate:"r = %{x:.3f} \xC5<br>g(r) = %{y:.4g}<extra></extra>"},v={showline:!0,mirror:!0,linecolor:"#777",ticks:"outside",gridcolor:"#e5e5e5",zeroline:!1},S={font:{family:"Open Sans, Arial, sans-serif",size:13,color:"#404040"},margin:{l:58,r:24,t:39,b:54},hovermode:"closest",dragmode:"zoom",xaxis:{...v,title:{text:"Pair distance r (\xC5)"},range:[0,g]},yaxis:{...v,title:{text:"g(r)"},range:[0,Math.max(1.1,...p)*1.05],rangemode:"tozero"},shapes:[{type:"line",xref:"paper",x0:0,x1:1,y0:1,y1:1,layer:"below",line:{color:"#777",dash:"dash",width:1}}]},b={responsive:!0,displaylogo:!1,displayModeBar:!0,doubleClick:"reset",modeBarButtons:[["toImage","zoom2d","pan2d","zoomIn2d","zoomOut2d","autoScale2d","resetScale2d"]],toImageButtonOptions:{filename:"radial-distribution",scale:2}};l.newPlot(s,[f],S,b).catch(()=>{h("The radial distribution was calculated, but the plot could not be displayed.",!0)})}function d(){c?.terminate(),c=null}function h(p,g=!1){r.textContent=p,r.classList.toggle("error",g)}function x(){let p=i();if(!p||!n.reportValidity())return;d(),l.purge(s);let g=e("pair-max").valueAsNumber,y=e("pair-width").valueAsNumber,f=(P,w)=>P.reduce((z,M)=>z+(!w||M.el===w?M.occupancy:0),0),v=Sr(p,!0).map(({position:P,mix:w})=>({position:P,center:f(w,a.value),neighbor:f(w,o.value)}));if(!v.some(P=>P.center>0)||!v.some(P=>P.neighbor>0)){h("The selected elements have no occupied sites.",!0);return}h("Calculating pair distances\u2026");let S="self.onmessage=event=>{try{const result=("+qp.toString()+")(event.data);self.postMessage({result},[result.curve.buffer]);}catch(error){self.postMessage({error:error.message});}}",b=URL.createObjectURL(new Blob([S],{type:"text/javascript"})),E;try{E=new Worker(b)}catch{h("This browser could not start the local calculation worker.",!0);return}finally{URL.revokeObjectURL(b)}c=E,E.onmessage=P=>{if(c!==E)return;if(d(),P.data.error){h(P.data.error,!0);return}let{result:w}=P.data;h(w.total>0?w.total.toLocaleString(void 0,{maximumFractionDigits:3})+" neighbors per center within "+g+" \xC5.":"No pairs found in this distance range."),u(w)},E.onerror=()=>{c===E&&(d(),h("The pair-distance calculation could not run in this browser.",!0))},E.postMessage({sites:v,basis:p.basis,maxDistance:g,binCount:Math.ceil(g/.02),sigma:y})}e("pair-open").onclick=()=>{let p=i();if(!p)return;let g=[...new Set(p.atoms.filter(y=>y.occupancy>0).map(y=>y.el))].sort();for(let y of[a,o]){let f=y.value;y.replaceChildren(new Option("All elements",""),...g.map(v=>new Option(v,v))),y.value=g.includes(f)?f:""}t.showModal(),x()},n.onsubmit=p=>{p.preventDefault(),x()},n.oninput=()=>{d(),l.purge(s),h("Select Calculate to update the distribution.")},e("pair-close").onclick=()=>t.close(),t.addEventListener("close",d)}var ne=i=>document.getElementById(i);for(let i of[ne("editor"),ne("pair-dialog")]){let t=function(n){if(n.target!==i)return!1;let{left:s,right:r,top:a,bottom:o}=i.getBoundingClientRect();return n.clientX<s||n.clientX>=r||n.clientY<a||n.clientY>=o},e=!1;i.addEventListener("pointerdown",n=>{e=n.isPrimary&&n.button===0&&t(n)},!0),i.addEventListener("pointercancel",()=>{e=!1},!0),i.addEventListener("click",n=>{e&&t(n)&&i.close(),e=!1},!0)}var Ts=i=>new D(...i),Yp={H:"#dedfe3",C:"#617180",N:"#4d83f4",O:"#eb6661",F:"#6bcd4c",Na:"#a27beb",Mg:"#6cce97",Al:"#abb4c5",Si:"#e6bc82",Cl:"#8bce51",P:"#f7a94a",S:"#f4d653",Ti:"#8fa6c2",Cr:"#6b84dd",Mn:"#b18cdc",Fe:"#ed9b57",Co:"#5c9bd1",Ni:"#52c4a4",Cu:"#c88060",Zn:"#a8aed7",Pd:"#72b9bc",Ag:"#bbc9d1",Au:"#efc44b",Li:"#d88ab5",Ca:"#94d15d",K:"#955ed0",Cs:"#7850c5",Ba:"#82aa64",Pb:"#929fae"};

// Element colors are shared by the gallery and the standalone viewer.
const viewerColorKey = "cif-viewer.color.";
const viewerColors = new Map();
const viewerMaterials = new Map();

function defaultElementColor(el) {
  if (Yp[el]) return Yp[el];
  // Keep the generated palette for elements without a predefined color.
  const hue = [...el].reduce((value, letter) => value * 49 + letter.charCodeAt(0), 0) % 360;
  return "#" + new Ge("hsl(" + hue + ", 58%, 66%)").getHexString();
}

function viewerElementColor(el) {
  if (!viewerColors.has(el)) {
    let saved;
    try { saved = localStorage.getItem(viewerColorKey + el); } catch {}
    viewerColors.set(el, /^#[0-9a-f]{6}$/i.test(saved) ? saved : defaultElementColor(el));
  }
  return viewerColors.get(el);
}

// Each material is shared by many sites. Keep just the current scene's color
// references so palette edits preserve the camera, selection and measurements.
function viewerElementMaterial(el, material, shade = 1) {
  if (!viewerMaterials.has(el)) viewerMaterials.set(el, []);
  viewerMaterials.get(el).push({color: material.color, shade});
  material.color.set(viewerElementColor(el)).multiplyScalar(shade);
  return material;
}

function refreshViewerColors() {
  for (const [el, materials] of viewerMaterials) {
    for (const {color, shade} of materials) color.set(viewerElementColor(el)).multiplyScalar(shade);
  }
  for (const button of ne("polyhedra-centers").children) {
    button.querySelector(".swatch").style.background = viewerElementColor(button.dataset.center);
  }
  let custom = false;
  for (const input of ne("elements").querySelectorAll("input[type=color]")) {
    const el = input.dataset.element;
    const color = viewerElementColor(el);
    if (input.value !== color) input.value = color;
    if (color !== defaultElementColor(el)) custom = true;
  }
  ne("reset-element-colors").disabled = !custom;
  Cn();
}

function saveViewerColor(el, color) {
  viewerColors.set(el, color);
  try {
    if (color === defaultElementColor(el)) localStorage.removeItem(viewerColorKey + el);
    else localStorage.setItem(viewerColorKey + el, color);
  } catch {
    // The in-memory palette still works when browser storage is disabled.
  }
}

window.addEventListener("storage", event => {
  if (event.key === null) viewerColors.clear();
  else if (event.key.startsWith(viewerColorKey)) viewerColors.delete(event.key.slice(viewerColorKey.length));
  else return;
  refreshViewerColors();
});

var Ni=ne("viewport"),ct;try{ct=new Oo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{throw ne("message").textContent="WebGL 2 is unavailable. Open this file in a browser with hardware acceleration enabled.",Error("WebGL 2 unavailable")}ct.setPixelRatio(Math.min(window.devicePixelRatio,2));ct.setClearColor("#ffffff");ct.domElement.setAttribute("aria-label","Interactive crystal structure");Ni.prepend(ct.domElement);var ec=new ls;ec.add(new xs("#ffffff","#8c9eaf",2));var y1=new ys("#ffffff",2.65);y1.position.set(-4,7,8);ec.add(y1);var tc=new Lt(38,1,.01,2e3),Ps=new Gn(-1,1,1,-1,.01,2e3),Qo=Math.tan(wi.degToRad(tc.fov/2)),Gt=tc,Er=1,Fi=1;Gt.position.set(9,7,12);var Vt=new Go(Gt,ct.domElement);Vt.screenSpacePanning=!0;Vt.mouseButtons.MIDDLE=bn.PAN;Vt.minZoom=.12;Vt.maxZoom=15;
// Free rotation: turn the camera about its own screen axes and carry "up" along.
// OrbitControls alone keeps +y up and stops at the poles (the view down b).
function setViewerUp(up){
  Gt.up.copy(up);
  Vt._quat.setFromUnitVectors(up,new D(0,1,0));
  Vt._quatInverse.copy(Vt._quat).invert();
}
function turnViewer(axis,angle){
  const distance=Gt.position.distanceTo(Vt.target);
  Gt.quaternion.multiply(new Bt().setFromAxisAngle(axis,angle)).normalize();
  Gt.position.set(0,0,distance).applyQuaternion(Gt.quaternion).add(Vt.target);
  setViewerUp(new D(0,1,0).applyQuaternion(Gt.quaternion));
}
Vt._rotateLeft=angle=>turnViewer(new D(0,1,0),-angle);
Vt._rotateUp=angle=>turnViewer(new D(1,0,0),-angle);
var wn=new en;ec.add(wn);var Ir=new ls,Ss=new Gn(-1.45,1.45,1.45,-1.45,.1,8);Ir.add(new xs(16777215,11186362,1.8));var p1=new ys(16777215,2);p1.position.set(2,4,6);Ir.add(p1);var Zp=new D(0,1,0),Pr=new Te,m1=["a","b","c"].map((i,e)=>{let t=["#af3232","#218050","#2955aa"][e],n=new en,s=new ti({color:t,roughness:.65}),r=new gt(new Ai(.038,.038,.76,20),s);r.position.y=.38;let a=new gt(new sr(.105,.24,20),s);a.position.y=.88,n.add(r,a);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d");l.font="bold 98px Arial",l.textAlign="center",l.textBaseline="middle",l.fillStyle=t,l.fillText(i,64,63);let c=new nr(o);c.colorSpace=Ut;let u=new Ks(new hs({map:c,depthTest:!1,depthWrite:!1,toneMapped:!1}));return u.scale.setScalar(.47),Ir.add(n,u),{arrow:n,label:u,direction:new D}}),Jp=new gt(new Pi(.065,16,12),new ti({color:"#626262"}));Ir.add(Jp);var He,Bl=[],nc="",As=new Set,Jo=new D,Es=1,Wl=[],Nl=!1,$o=0,ui=new en,Tt=[],kl=0,wr=null,Xt=ne("hover-tip");wn.add(ui);var z1=ne("selection");function g1(){if(ct.render(ec,Gt),!He)return;ct.getSize(Pr);let i=Math.min(172,Pr.x*.48,Pr.y*.48);Ss.quaternion.copy(Gt.quaternion),Ss.position.set(0,0,4).applyQuaternion(Gt.quaternion),Ss.updateMatrixWorld();let e=[];for(let{direction:s,label:r}of m1){let a=s.clone().applyQuaternion(Ss.quaternion.clone().invert()),o=new Te(a.x,a.y);o.addScaledVector(o.clone().normalize(),.21),e.push({label:r,projected:o})}for(let s=0;s<e.length;s++)for(let r=0;r<s;r++){let a=e[s].projected,o=e[r].projected,l=a.clone().sub(o);l.length()<.29&&(l.lengthSq()<1e-4&&l.set(1,0),a.copy(o).add(l.setLength(.29)))}for(let{label:s,projected:r}of e)s.position.set(r.x,r.y,0).applyQuaternion(Ss.quaternion);let t=5,n=5;ct.setViewport(t,n,i,i),ct.setScissor(t,n,i,i),ct.setScissorTest(!0),ct.autoClear=!1,ct.clearDepth(),ct.render(Ir,Ss),ct.autoClear=!0,ct.setScissorTest(!1),ct.setViewport(0,0,Pr.x,Pr.y)}function Cn(){Nl||(Nl=!0,requestAnimationFrame(()=>{Nl=!1,g1()}))}Vt.addEventListener("change",Cn);new ResizeObserver(()=>{let{width:i,height:e}=Ni.getBoundingClientRect();i<1||e<1||(ct.setSize(i,e,!1),Er=i/e,Xl(),Cn())}).observe(Ni);ct.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),ne("message").textContent="The WebGL context was lost. Reload the viewer to reopen the structure."});function ws(i,e=!1){ne("message").textContent=i,ne("message").classList.toggle("error",e)}function $p(){viewerMaterials.clear();clearViewerSelection();displayedBonds=[];wr=null;wn.traverse(i=>{i.geometry&&i.geometry.dispose(),i.material&&i.material.dispose(),i.isInstancedMesh&&i.dispose()}),wn.clear(),ui=new en,wn.add(ui),Wl=[],Tt=[],Xt.hidden=!0,updateViewerPrompt()}function Vl(i){return new D().addScaledVector(Ts(He.basis[0]),i[0]).addScaledVector(Ts(He.basis[1]),i[1]).addScaledVector(Ts(He.basis[2]),i[2])}var Ko=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1]];
// The frame and lattice plane clipping use the same twelve cell edges.
const viewerCellEdges = [];
for (let i=0; i<Ko.length; i++) {
  for (let j=i+1; j<Ko.length; j++) {
    if (Ko[i].filter((x,k) => x !== Ko[j][k]).length === 1) viewerCellEdges.push([i,j]);
  }
}
function Kp(repeats){
  const corners=Ko.map(corner=>Vl(corner.map((value,axis)=>value*repeats[axis])).sub(Jo));
  const edges=viewerCellEdges.map(([i,j])=>[corners[i],corners[j]]);
  const radius=ne("frame-thickness").valueAsNumber/2;
  addViewerCylinders(edges,radius,new Mi({color:"#577286"}),radius);
}

// Pauling electronegativities, used to tell polyhedron centers from corners.
const viewerElectronegativity=Object.fromEntries((
  "H 2.2 D 2.2 T 2.2 Li .98 Be 1.57 B 2.04 C 2.55 N 3.04 O 3.44 F 3.98 Na .93 Mg 1.31 Al 1.61 Si 1.9 P 2.19 S 2.58 Cl 3.16 "+
  "K .82 Ca 1 Sc 1.36 Ti 1.54 V 1.63 Cr 1.66 Mn 1.55 Fe 1.83 Co 1.88 Ni 1.91 Cu 1.9 Zn 1.65 Ga 1.81 Ge 2.01 As 2.18 Se 2.55 Br 2.96 Kr 3 "+
  "Rb .82 Sr .95 Y 1.22 Zr 1.33 Nb 1.6 Mo 2.16 Tc 1.9 Ru 2.2 Rh 2.28 Pd 2.2 Ag 1.93 Cd 1.69 In 1.78 Sn 1.96 Sb 2.05 Te 2.1 I 2.66 Xe 2.6 "+
  "Cs .79 Ba .89 La 1.1 Ce 1.12 Pr 1.13 Nd 1.14 Pm 1.13 Sm 1.17 Eu 1.2 Gd 1.2 Tb 1.1 Dy 1.22 Ho 1.23 Er 1.24 Tm 1.25 Yb 1.1 Lu 1.27 "+
  "Hf 1.3 Ta 1.5 W 2.36 Re 1.9 Os 2.2 Ir 2.2 Pt 2.28 Au 2.54 Hg 2 Tl 1.62 Pb 2.33 Bi 2.02 Po 2 At 2.2 Ra .9 Ac 1.1 Th 1.3 Pa 1.5 U 1.38 Np 1.36 Pu 1.28 Am 1.3"
).split(" ").reduce((pairs,item,index,all)=>index%2?pairs:[...pairs,[item,Number(all[index+1])]],[]));

// User choices of polyhedron centers (element -> shown); cleared for each structure.
const viewerPolyhedronChoice=new Map();
const viewerVertexChoice=new Map();

// Search periodic images in Cartesian bins. Coordination uses inferred
// distances. Vertex networks instead need same-element pairs, including unbonded ones.
function findViewerNeighbors(sites,vertexElements=null,size=6){
  const volume=Yo(He.basis);
  const pad=[0,1,2].map(axis=>{
    const [u,v]=[0,1,2].filter(other=>other!==axis).map(other=>He.basis[other]);
    return size*s1(qo(u,v))/volume;
  });
  const key=point=>point.toArray().map(value=>Math.floor(value/size));
  const grid=new Map();
  sites.forEach((site,index)=>{
    const ranges=site.position.map((value,axis)=>{
      const range=[];
      for(let n=Math.ceil(-pad[axis]-value);n<=1+pad[axis]-value;n++) range.push(n);
      return range;
    });
    for(const i of ranges[0]) for(const j of ranges[1]) for(const k of ranges[2]){
      const shift=[i,j,k];
      const xyz=Vl(site.position.map((value,axis)=>value+shift[axis]));
      const bin=key(xyz).join(",");
      if(!grid.has(bin)) grid.set(bin,[]);
      grid.get(bin).push({index,shift,xyz});
    }
  });
  return sites.map((site,index)=>{
    const center=Vl(site.position);
    const [x,y,z]=key(center);
    const found=[];
    for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) for(let k=-1;k<=1;k++)
      for(const image of grid.get([x+i,y+j,z+k].join(","))||[]){
        if(vertexElements && vertexElements[image.index]!==vertexElements[index]) continue;
        const distance=center.distanceToSquared(image.xyz);
        const limit=vertexElements ? size : inferredBondLimit(site.mix[0].el,sites[image.index].mix[0].el);
        if(distance>.16&&(vertexElements?distance<=limit*limit:distance<limit*limit))
          found.push({index:image.index,shift:image.shift,offset:image.xyz.clone().sub(center)});
      }
    return found;
  });
}

// Counterclockwise outline of coplanar points, seen from the normal direction.
function outlineViewerFace(points,normal){
  const u=new D(...(Math.abs(normal.x)<.8?[1,0,0]:[0,1,0])).cross(normal).normalize();
  const v=normal.clone().cross(u);
  const flat=points.map(point=>({point,x:point.dot(u),y:point.dot(v)})).sort((a,b)=>a.x-b.x||a.y-b.y);
  const half=list=>{
    const chain=[];
    for(const next of list){
      while(chain.length>1){
        const [a,b]=chain.slice(-2);
        if((b.x-a.x)*(next.y-a.y)-(b.y-a.y)*(next.x-a.x)>1e-6) break;
        chain.pop();
      }
      chain.push(next);
    }
    return chain.slice(0,-1);
  };
  return [...half(flat),...half(flat.reverse())].map(item=>item.point);
}

// Convex hull faces as polygons, so a cube keeps square faces without diagonals.
// Points are relative to the central atom. Returns [] when nothing can be drawn.
function buildViewerHull(points){
  const tolerance=.01;
  const faces=[];
  const used=[];
  for(let i=0;i<points.length;i++) for(let j=i+1;j<points.length;j++) for(let k=j+1;k<points.length;k++){
    if(used.some(set=>set.has(i)&&set.has(j)&&set.has(k))) continue;
    const normal=points[j].clone().sub(points[i]).cross(points[k].clone().sub(points[i]));
    if(normal.length()<1e-3) continue;
    normal.normalize();
    const level=normal.dot(points[i]);
    const plane=[];
    let above=false,below=false;
    for(let n=0;n<points.length&&!(above&&below);n++){
      const height=normal.dot(points[n])-level;
      if(Math.abs(height)<=tolerance) plane.push(n);
      else if(height>0) above=true;
      else below=true;
    }
    if(above&&below) continue;
    // Three corners make a polyhedron face only when the center lies among them.
    if(!above&&!below&&points.length===3&&Math.abs(level)>.2) return [];
    if(above) normal.negate();
    used.push(new Set(plane));
    const outline=outlineViewerFace(plane.map(n=>points[n]),normal);
    if(outline.length>2) faces.push(outline);
  }
  return faces;
}

// Four periodic sites form a tetrahedron when all six edges are short
// enough and the vertices span a volume. The center may be vacant.
function findViewerTetrahedra(sites,element){
  const input=ne("tetrahedron-edge");
  if(!input.validity.valid) return {error:"Use a limit from 0.4 to 10 Å or leave it blank for Auto."};
  const manual=input.valueAsNumber;
  const neighbors=findViewerNeighbors(sites,element,manual||6);
  const limits=new Map();
  for(const [index,list] of neighbors.entries()){
    const el=element[index];
    let limit=limits.get(el)??(manual||6);
    if(!manual) for(const image of list) limit=Math.min(limit,1.1*image.offset.length());
    limits.set(el,limit);
  }

  const found=[];
  const centers=new Map();
  for(const [index,list] of neighbors.entries()){
    const el=element[index];
    const max2=limits.get(el)**2;
    // Enumerate from the lowest (site index, lattice translation) only.
    // This counts each periodic tetrahedron once even for a one-site cell.
    const candidates=list.filter(v=>v.offset.lengthSq()<=max2 &&
      (v.index>index || (v.index===index && v.shift.find(n=>n!==0)>0)));
    if(candidates.length>24) return {error:"Too many neighbors. Reduce the maximum edge length."};
    for(let i=0;i<candidates.length;i++) for(let j=i+1;j<candidates.length;j++){
      const a=candidates[i], b=candidates[j];
      if(a.offset.distanceToSquared(b.offset)>max2) continue;
      const normal=a.offset.clone().cross(b.offset);
      for(let k=j+1;k<candidates.length;k++){
        const c=candidates[k];
        if(a.offset.distanceToSquared(c.offset)>max2 || b.offset.distanceToSquared(c.offset)>max2) continue;
        const scale=Math.max(a.offset.length(),b.offset.length(),c.offset.length());
        if(Math.abs(normal.dot(c.offset))<.01*scale**3) continue;
        if(found.length>=5000) return {error:"Too many tetrahedra. Reduce the maximum edge length."};
        // Wrap the centroid, translating all four corners together so an
        // edge across a cell boundary stays short.
        const vertices=[{index,shift:[0,0,0],offset:new D()},a,b,c];
        const centroid=[0,1,2].map(axis=>vertices.reduce((sum,v)=>
          sum+sites[v.index].position[axis]+v.shift[axis],0)/4);
        const origin=centroid.map(value=>Math.floor(value+1e-7));
        const position=centroid.map((value,axis)=>Math.abs(value-origin[axis])<1e-7?0:value-origin[axis]);
        const centerOffset=a.offset.clone().add(b.offset).add(c.offset).multiplyScalar(.25);
        const corners=vertices.map(v=>({
          index:v.index,
          shift:v.shift.map((value,axis)=>value-origin[axis]),
          offset:v.offset.clone().sub(centerOffset)
        }));
        const faces=buildViewerHull(corners.map(corner=>corner.offset));
        if(faces.length!==4) continue;
        if(!centers.has(el)) centers.set(el,{count:0,limit:limits.get(el)});
        centers.get(el).count++;
        found.push({position,el,corners,faces});
      }
    }
  }
  // Prefer metal networks, keeping every detected species selectable.
  const prefer=el=>viewerElectronegativity[el]<2.5;
  const hasPreferred=[...centers.keys()].some(prefer);
  for(const [el,group] of centers)
    group.shown=viewerVertexChoice.get(el)??(!hasPreferred||prefer(el));
  return {found,centers};
}

function showViewerPolyhedronCenters(centers,vertices=false){
  ne("polyhedra-centers").replaceChildren(...[...centers].map(([el,group])=>{
    const button=document.createElement("button");
    const swatch=document.createElement("span");
    swatch.className="swatch";
    swatch.style.background=viewerElementColor(el);
    button.type="button";
    button.className="element";
    button.dataset.center=el;
    const label=vertices?el:[...group.elements].join("/");
    const detail=vertices?group.count:"CN "+[...group.counts].sort((a,b)=>a-b).join(", ");
    button.title=vertices?"Toggle "+el+" tetrahedra":"Coordination number of "+label;
    button.setAttribute("aria-pressed",String(group.shown));
    button.append(swatch,document.createTextNode(label+" · "+detail));
    button.onclick=()=>{
      (vertices?viewerVertexChoice:viewerPolyhedronChoice).set(el,!group.shown);
      di();
      // The buttons are rebuilt by di(), so put keyboard focus back.
      ne("polyhedra-centers").querySelector(`[data-center="${el}"]`)?.focus();
    };
    return button;
  }));
}

function findViewerCoordination(sites,element,displayed){
  const strength=element.map(el=>viewerElectronegativity[el]??2);
  const neighbors=findViewerNeighbors(sites);
  const rule=ne("polyhedra-corners").value;
  // Automatic corners: sites that are not bonded to anything more electronegative.
  const terminal=neighbors.map((list,index)=>list.every(({index:other})=>strength[other]<=strength[index]));

  const centers=new Map();
  const found=[];
  sites.forEach((site,index)=>{
    if(!displayed[index]) return;
    const corners=neighbors[index].filter(({index:other})=>
      rule==="any"||(rule==="auto"?terminal[other]&&strength[other]>strength[index]:
        element[other]===rule.slice(3)&&element[index]!==rule.slice(3)));
    if(corners.length<3) return;
    const faces=buildViewerHull(corners.map(corner=>corner.offset));
    if(!faces.length) return;
    const el=element[index];
    if(!centers.has(el)) centers.set(el,{counts:new Set(),elements:new Set([el]),shown:false});
    site.mix.forEach(atom=>centers.get(el).elements.add(atom.el));
    centers.get(el).counts.add(corners.length);
    found.push({position:site.position,el,corners,faces});
  });
  // Large cages (such as a perovskite A site) start hidden when smaller ones exist.
  const small=[...centers.values()].some(({counts})=>Math.max(...counts)<=6);
  for(const [el,center] of centers)
    center.shown=viewerPolyhedronChoice.get(el)??(!small||Math.max(...center.counts)<=6);
  return {found,centers};
}

// Both modes use the same rendering, opacity, colors and periodic copies.
function addViewerPolyhedra(shownSites,repeats,boundary,atoms,shapeOf){
  if(!ne("polyhedra").checked) return "";
  const vertices=ne("polyhedra-mode").value==="tetrahedra";
  const status=ne("tetrahedron-status");
  status.hidden=true;
  function warn(message){
    if(vertices){
      status.textContent=message;
      status.hidden=false;
    }
    return message;
  }
  ne("polyhedra-centers").replaceChildren();
  if(atoms.length>5000) return warn("Polyhedra hidden above 5,000 sites");
  // An asymmetric-unit center can still use its complete coordination shell.
  const sites=vertices||ne("expand").checked?shownSites:Sr(He,true,!!He.magnetic || ne("atom-display").value==="ellipsoid");
  if(sites.length>5000) return warn("Polyhedra hidden above 5,000 sites per cell");
  const shownKeys=new Set(shownSites.map(site=>Hp(site.position)));
  const displayed=sites.map(site=>shownKeys.has(Hp(site.position)));
  const copies=(position,includeBoundary)=>repeats.map((count,axis)=>count+(includeBoundary&&position[axis]===0?1:0));
  const extent=sites.map(site=>copies(site.position,boundary));
  const includeCopies=vertices?ne("tetrahedron-boundary").checked:boundary;
  const element=sites.map(site=>site.mix.reduce((best,atom)=>atom.occupancy>best.occupancy?atom:best).el);
  const {found,centers,error}=vertices?findViewerTetrahedra(sites,element):findViewerCoordination(sites,element,displayed);
  if(error) return warn(error);
  showViewerPolyhedronCenters(centers,vertices);
  if(!found.length) return warn(vertices?"No tetrahedra found. Check symmetry expansion or adjust the edge length.":"No polyhedra found for these corners");
  const active=found.filter(shape=>centers.get(shape.el).shown);
  if(!active.length) return vertices?warn("Select a vertex element to show its tetrahedra."):"";
  const onlyVertices=vertices&&ne("tetrahedron-only").checked;
  if(vertices){
    const count=active.reduce((total,shape)=>total+copies(shape.position,includeCopies).reduce((a,b)=>a*b,1),0);
    if(count>5000) return warn("More than 5,000 tetrahedra. Reduce the repeats or the edge length.");
    const limits=[...centers].filter(([,group])=>group.shown).map(([el,group])=>el+" ≤ "+group.limit.toFixed(2)+" Å");
    status.textContent=count+(count===1?" tetrahedron":" tetrahedra")+" shown · "+limits.join(", ");
    status.hidden=false;
    if(onlyVertices) atoms.length=0;
  }

  const opacity=ne("polyhedra-opacity").valueAsNumber/100;
  const materials=new Map();
  const edges=new Map();
  const added=new Set();
  for(const {position,el,corners,faces} of active){
    if(!materials.has(el)){
      materials.set(el,viewerElementMaterial(el,new ti({roughness:.7,metalness:0,side:Mn,
        transparent:opacity<1,opacity,depthWrite:opacity===1})));
      edges.set(el,[]);
    }
    const triangles=[];
    for(const face of faces) for(let n=1;n<face.length-1;n++)
      triangles.push(...face[0].toArray(),...face[n].toArray(),...face[n+1].toArray());
    const geometry=new Pt();
    geometry.setAttribute("position",new Ot(new Float32Array(triangles),3));
    geometry.computeVertexNormals();
    const outline=new Map();
    for(const face of faces) face.forEach((start,n)=>{
      const pair=[start,face[(n+1)%face.length]];
      outline.set(pair.map(point=>corners.findIndex(corner=>corner.offset===point)).sort((a,b)=>a-b).join(),pair);
    });
    const [na,nb,nc]=copies(position,includeCopies);
    for(let i=0;i<na;i++) for(let j=0;j<nb;j++) for(let k=0;k<nc;k++){
      const cell=[i,j,k];
      const mesh=new gt(geometry,materials.get(el));
      mesh.position.copy(Vl(position.map((value,axis)=>value+cell[axis])).sub(Jo));
      wn.add(mesh);
      for(const [start,end] of outline.values())
        edges.get(el).push([start.clone().add(mesh.position),end.clone().add(mesh.position)]);
      for(const corner of corners){
        const shift=corner.shift.map((value,axis)=>value+cell[axis]);
        if(!onlyVertices&&displayed[corner.index]&&shift.every((value,axis)=>value>=0&&value<extent[corner.index][axis])) continue;
        const id=corner.index+":"+shift;
        if(added.has(id)) continue;
        added.add(id);
        const site=sites[corner.index];
        const visible=site.mix.filter(atom=>As.has(atom.el));
        if(!visible.length) continue;
        const f=site.position.map((value,axis)=>value+shift[axis]);
        atoms.push({visible,mix:site.mix,operations:site.operations,f,shape:shapeOf(site,visible),xyz:Vl(f).sub(Jo)});
      }
    }
  }
  for(const [el,list] of edges)
    addViewerCylinders(list,.018,viewerElementMaterial(el,new Mi(),.45));
  // Let "Reset" fit corners that reach outside the cell.
  for(const atom of atoms) Es=Math.max(Es,2*atom.xyz.length());
  return "";
}

function addViewerCylinders(edges,radius,material,extension=0,parent=wn){
  const mesh=new us(new Ai(radius,radius,1,9),material,edges.length);
  const instance=new yt();
  const up=new D(0,1,0);
  const direction=new D();
  edges.forEach(([start,end],index)=>{
    direction.copy(end).sub(start);
    instance.position.copy(start).lerp(end,.5);
    instance.scale.set(1,direction.length()+2*extension,1);
    instance.quaternion.setFromUnitVectors(up,direction.normalize());
    instance.updateMatrix();
    mesh.setMatrixAt(index,instance.matrix);
  });
  parent.add(mesh);
}
function jp(i,e,t){let n=Array.from({length:3},()=>[0,0,0]),s=0,r=!1;if(i.mix.forEach((u,d)=>{if(!e.includes(u))return;let h=l1(He.basis,u,i.operations[d]);if(!Ll(h)){r=!0;return}s+=u.occupancy,h.forEach((x,p)=>x.forEach((g,y)=>{n[p][y]+=g*u.occupancy}))}),!s)return null;let a=Ll(n.map(u=>u.map(d=>d/s)));if(!a)return null;let o=Ts(a.variances.map(u=>t*Math.sqrt(u))),l=new Qe().makeBasis(...a.axes.map(Ts)),c=new Bt().setFromRotationMatrix(l).normalize();return{axes:o,quaternion:c,inverse:c.clone().invert(),incomplete:r}}function Qp(i,e){let t=new Map;for(let s of i){let r=s.visible.reduce((o,l)=>o+l.occupancy,0);s.radius=s.shape?Math.max(...s.shape.axes.toArray()):e*Math.max(.28,Math.min(.75,.35*Xo(s.visible[0].el)+.1));let a=0;for(let o of s.visible){let l=2*Math.PI*o.occupancy/r,c=[o.el,a.toFixed(7),l.toFixed(7)].join("/");t.has(c)||t.set(c,{el:o.el,start:a,span:l,sites:[]}),t.get(c).sites.push(s),a+=l}}let n=new yt;for(let s of t.values()){let r=new Pi(1,Math.max(7,Math.round(26*s.span/(2*Math.PI))),18,s.start,s.span),a=new us(r,viewerElementMaterial(s.el,new ti({roughness:.48,metalness:.04})),s.sites.length);s.sites.forEach((o,l)=>{n.position.copy(o.xyz),o.shape?(n.scale.copy(o.shape.axes),n.quaternion.copy(o.shape.quaternion)):(n.scale.setScalar(o.radius),n.quaternion.identity()),n.updateMatrix(),a.setMatrixAt(l,n.matrix)}),wn.add(a)}}
// Keep the saved cutoffs separate from the pairs that produced visible edges.
// Changing the master switch, element visibility or repeats never edits a cutoff.
const viewerBondRules = new Map();
let visibleBondPairs = new Set();
const bondFirst = ne("bond-first"), bondSecond = ne("bond-second");
const bondMin = ne("bond-min"), bondMax = ne("bond-max");
const bondPairKey = (a, b) => a < b ? a + "-" + b : b + "-" + a;
const inferredBondLimit = (a, b) => 1.18 * (Xo(a) + Xo(b));

// A displayed copy includes the lattice translation. These keys never change
// the asymmetric unit, exported CIF, or coordination and distance calculations.
const hiddenAtoms = new Set();
const hiddenBonds = new Set();
const manualBonds = new Map();
const selectedAtoms = new Set();
const selectedBonds = new Set();
let displayedBonds = [];
const edgeKey = (a, b) => a.key < b.key ? a.key + "|" + b.key : b.key + "|" + a.key;

function resetBondEdits() {
  hiddenBonds.clear();
  manualBonds.clear();
}

function resetDisplayEdits() {
  hiddenAtoms.clear();
  resetBondEdits();
}

function selectBondPair() {
  const a = bondFirst.value, b = bondSecond.value;
  const key = bondPairKey(a, b);
  const rule = viewerBondRules.get(key);
  const shown = visibleBondPairs.has(key);
  bondMin.value = shown ? (rule?.min ?? 0.4) : 0;
  bondMax.value = shown ? (rule?.max ?? Number(inferredBondLimit(a, b).toFixed(4))) : 0;
  bondMax.setCustomValidity("");
}

function showBondStatus(pairs = new Set(), message = "") {
  visibleBondPairs = pairs;
  ne("bond-count").textContent = message;
  bondMin.disabled = bondMax.disabled = ne("bond-save").disabled = !ne("bonds").checked;
  selectBondPair();
}

function resetBondPairs(elements) {
  resetDisplayEdits();
  for (const select of [bondFirst, bondSecond]) {
    select.replaceChildren(...elements.map(el => new Option(el, el)));
  }
  bondSecond.selectedIndex = elements.length > 1 ? 1 : 0;
  viewerBondRules.clear();
}

bondFirst.onchange = bondSecond.onchange = selectBondPair;
bondMin.oninput = bondMax.oninput = () => bondMax.setCustomValidity("");
ne("bond-form").onsubmit = event => {
  event.preventDefault();
  if (!ne("bonds").checked) return;
  const min = bondMin.valueAsNumber, max = bondMax.valueAsNumber;
  if (max < min) {
    bondMax.setCustomValidity("Max must be at least as large as Min.");
    bondMax.reportValidity();
    return;
  }
  const key = bondPairKey(bondFirst.value, bondSecond.value);
  viewerBondRules.set(key, {min, max});
  manualBonds.clear();
  di();
  // Only a range that produces bonds restores temporarily hidden edges.
  if (hiddenBonds.size && visibleBondPairs.has(key)) {
    hiddenBonds.clear();
    di();
  }
};
ne("bond-reset").onclick = () => {
  viewerBondRules.clear();
  resetBondEdits();
  di();
};

function matchesViewerBond(first, second, distanceSq, pairs) {
  // Record every matching component of a mixed site, but draw only one edge.
  let matched = false;
  for (const a of first) for (const b of second) {
    const key = bondPairKey(a.el, b.el);
    const rule = viewerBondRules.get(key);
    if (rule) {
      if (!rule.max || !distanceSq) continue;
      const distance = Math.sqrt(distanceSq);
      if (distance < rule.min - 1e-9 || distance > rule.max + 1e-9) continue;
    } else {
      const limit = inferredBondLimit(a.el, b.el);
      if (distanceSq <= .16 || distanceSq >= limit * limit) continue;
    }
    pairs.add(key);
    matched = true;
  }
  return matched;
}

function drawViewerBonds(atoms) {
  displayedBonds = [];
  if (!ne("bonds").checked || atoms.length > 5000) return showBondStatus();
  const bins = new Map(), pairs = new Set(), edges = [];
  const index = new Map(atoms.map(atom => [atom.key, atom]));
  // Infer before filtering so hiding even the last edge leaves the pair's
  // range intact. Manual edges are independent of the distance search.
  function addEdge(a, b, key) {
    if (!hiddenAtoms.has(a.key) && !hiddenAtoms.has(b.key) && !hiddenBonds.has(key)) {
      edges.push({a, b, key});
    }
  }
  for (const [key, [start, end]] of manualBonds) {
    const a = index.get(start), b = index.get(end);
    if (a && b) addEdge(a, b, key);
  }
  // One adjacent bin in each direction covers even the longest requested pair.
  let size = 6;
  for (const rule of viewerBondRules.values()) size = Math.max(size, rule.max + 1e-9);
  for (const atom of atoms) {
    const [x, y, z] = atom.xyz.toArray().map(v => Math.floor(v / size));
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
      const nearby = bins.get([x + i, y + j, z + k].join(","));
      if (!nearby) continue;
      for (const other of nearby) {
        if (!matchesViewerBond(atom.visible, other.visible, atom.xyz.distanceToSquared(other.xyz), pairs)) continue;
        const key = edgeKey(atom, other);
        if (!manualBonds.has(key)) addEdge(atom, other, key);
        if (edges.length > 100000) return showBondStatus(new Set(), "Too many bonds. Narrow the range.");
      }
    }
    const key = [x, y, z].join(",");
    if (!bins.has(key)) bins.set(key, []);
    bins.get(key).push(atom);
  }
  displayedBonds = edges;
  if (edges.length) addViewerCylinders(edges.map(({a,b}) => [a.xyz,b.xyz]), ne("bond-thickness").valueAsNumber / 2, new ti({color:"#8396a8", roughness:.78}));
  showBondStatus(pairs, edges.length.toLocaleString() + " shown");
}

const momentColors = new Map();
let momentLayer = null;
let fitMomentLength = false;

function setupViewerMoments() {
  const model = He.magnetic;
  const enabled = !!model?.moments.size;
  ne("moment-controls").disabled = !enabled;
  ne("show-moments").defaultChecked = ne("show-moments").checked = enabled;
  ne("moment-length").defaultValue = ne("moment-length").value = 1;
  ne("moment-radius").value = ne("moment-radius").defaultValue;
  ne("export-cif").title = model ? "Export the average crystal structure without magnetic moments" : "";
  ne("moment-status").textContent = model ? "No nonzero magnetic moments." : "Open an mCIF with magnetic moments to enable arrows.";
  ne("moment-waves").replaceChildren();
  const list = ne("moment-colors");
  list.replaceChildren();
  momentColors.clear();
  fitMomentLength = enabled;
  momentLayer = null;
  updateViewerMoments();
  if (!enabled) return;

  const palette = ["#ce174d","#005bd4","#008263","#8c36ba","#eb6400","#007da4","#ae7900","#4f7621"];
  list.textContent = "Moment colors";
  for (const label of model.moments.keys()) {
    const row = document.createElement("label");
    row.className = "color-row";
    row.textContent = label;
    const input = document.createElement("input");
    input.type = "color";
    input.id = "moment-color-" + momentColors.size;
    input.defaultValue = palette[momentColors.size % palette.length];
    input.title = "Moment color for " + label;
    momentColors.set(label, new Ge(input.value));
    input.oninput = () => {
      momentColors.get(label).set(input.value);
      updateViewerMoments();
    };
    row.append(input);
    list.append(row);
    addViewerFieldReset(input, "moment color for " + label);
  }
  const waves = ne("moment-waves");
  const vectors = model.q.length ? model.q.map((q,i) => ["q"+(i+1), "[" + q.join(" ") + "]"]) : model.parentVectors;
  if (vectors.length) {
    waves.textContent = model.q.length ? "Modulation vectors" : "Parent propagation vectors";
    for (const [id,vector] of vectors) {
      const line = document.createElement("div");
      line.textContent = id + "  " + vector;
      waves.append(line);
    }
  }
}

function viewerMomentInfo(site) {
  return (site.moments || []).map(({label,vector,magnitude}) => {
    const components = vector.toArray().map(x => Number(x.toFixed(3)));
    return label + " " + magnitude.toFixed(3) + " μB · Cartesian (" + components.join(", ") + ") μB";
  });
}

function renderViewerMoments() {
  const arrows = [];
  let largest = 0;
  for (const site of Wl) {
    for (const atom of site.visible) {
      const op = site.operations[site.mix.indexOf(atom)];
      const values = He.magnetic.momentAt(atom,op,site.f);
      if (!values) continue;
      const vector = Ts(values);
      const magnitude = vector.length();
      const label = atom.name;
      (site.moments ??= []).push({label,vector,magnitude});
      if (magnitude < 1e-8) continue;
      largest = Math.max(largest,magnitude);
      const direction = vector.clone().normalize();
      // Start at the surface so even small moments remain visible. The full
      // length from surface to tip scales linearly with the moment in μB.
      const offset = site.shape
        ? 1 / direction.clone().applyQuaternion(site.shape.inverse).divide(site.shape.axes).length()
        : site.radius;
      const origin = site.xyz.clone().addScaledVector(direction,offset);
      arrows.push({origin,direction,magnitude,color:momentColors.get(label)});
    }
  }
  if (!arrows.length) {
    ne("moment-status").textContent = "No visible nonzero moments.";
    return;
  }
  if (fitMomentLength) {
    const slider = ne("moment-length");
    slider.value = (1.8 / largest).toFixed(2);
    slider.defaultValue = slider.value;
    fitMomentLength = false;
  }
  const mesh = top => new us(new Ai(top,1,1,16), new ti({roughness:.54}), arrows.length);
  const shafts = mesh(1), heads = mesh(0);
  wn.add(shafts,heads);
  momentLayer = {arrows,shafts,heads,cellSize:Es};
  updateViewerMoments();
}

// Updating only the two instanced meshes keeps the camera, measurements and
// selection intact while dragging a slider or changing a site color.
function updateViewerMoments() {
  const length = ne("moment-length").valueAsNumber;
  const radius = ne("moment-radius").valueAsNumber;
  ne("moment-length-value").value = length.toFixed(2);
  ne("moment-radius-value").value = radius.toFixed(3);
  if (!momentLayer) return;
  const {arrows,shafts,heads,cellSize} = momentLayer;
  const show = ne("show-moments").checked;
  heads.visible = shafts.visible = show;
  ne("moment-status").textContent = arrows.length.toLocaleString() +
    (arrows.length === 1 ? " arrow" : " arrows") + (show ? " shown" : " hidden");
  Es = cellSize;
  const up = new D(0,1,0), instance = new yt();
  if (show) {
    arrows.forEach(({origin,direction,magnitude,color},i) => {
      const size = length*magnitude;
      const head = Math.min(size*.55,5*radius);
      const shaft = size - head;
      instance.quaternion.setFromUnitVectors(up,direction);
      instance.position.copy(origin).addScaledVector(direction,shaft/2);
      instance.scale.set(radius,shaft,radius);
      instance.updateMatrix();
      shafts.setMatrixAt(i,instance.matrix);
      shafts.setColorAt(i,color);
      instance.position.copy(origin).addScaledVector(direction,shaft+head/2);
      instance.scale.set(2.35*radius,head,2.35*radius);
      instance.updateMatrix();
      heads.setMatrixAt(i,instance.matrix);
      heads.setColorAt(i,color);
      Es = Math.max(Es,2*instance.position.addScaledVector(direction,head/2).length());
    });
    for (const mesh of [shafts,heads]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
      mesh.boundingSphere = null;
    }
  }
  Cn();
}

if (ne("moment-controls")) {
  ne("show-moments").onchange = updateViewerMoments;
  for (const id of ["moment-length","moment-radius"]) {
    const slider = ne(id), input = ne(id+"-value");
    slider.oninput = updateViewerMoments;
    input.onchange = () => {
      if (Number.isFinite(input.valueAsNumber)) slider.value = input.value;
      updateViewerMoments();
    };
  }
}

function renderViewerSites(atoms) {
  for (const atom of atoms) atom.key = atom.f.map(value => Math.round(value * 1e8)).join(",");
  drawViewerBonds(atoms);
  Wl = atoms.filter(atom => !hiddenAtoms.has(atom.key));
  Qp(Wl, Number(ne("radius").value));
  ne("count").textContent = Wl.length.toLocaleString();
}
function Xl(){tc.aspect=Er,Ps.left=-Fi*Er,Ps.right=Fi*Er,Ps.top=Fi,Ps.bottom=-Fi,Gt.near=Math.max(.005,Es*.002),Gt.far=Es*30,Gt.updateProjectionMatrix()}function tm(){let i=ne("projection").value==="ortho"?Ps:tc;if(i===Gt)return;let e=Gt.position.clone().sub(Vt.target);i.isOrthographicCamera?(Fi=e.length()*Qo,i.zoom=1):e.setLength(wi.clamp(Fi/Gt.zoom/Qo,Vt.minDistance,Vt.maxDistance)),i.position.copy(Vt.target).add(e),i.up.copy(Gt.up),Gt=i,Vt.object=Gt,Xl(),Vt.update(),Cn()}function ql(i=[1.1,.81,1.28]){Vt.target.set(0,0,0);let e=Es/(2*Qo)*Math.max(1,1/Er)*1.22;Gt.position.copy(Ts(i).normalize().multiplyScalar(e));let t=Ts(i).normalize(),n=Math.abs(t.y)>.999?new D(0,0,-1):new D(0,1,0);setViewerUp(n.addScaledVector(t,-n.dot(t)).normalize()),Vt.minDistance=Es*.08,Vt.maxDistance=Es*10,Fi=e*Qo,Ps.zoom=1,Xl(),Vt.update(),Cn()}
function di(resetCamera = false) {
  if (!He) return;
  $p();
  momentLayer = null;
  m1.forEach(({arrow,direction},i) => {
    direction.fromArray(He.basis[i]).normalize();
    arrow.quaternion.setFromUnitVectors(Zp,direction);
  });
  nm();
  const repeats = ["ra","rb","rc"].map(id => {
    const input = ne(id);
    const count = Math.min(8,Math.max(1,parseInt(input.value,10) || 1));
    input.value = count;
    return count;
  });
  const ellipsoid = ne("atom-display").value === "ellipsoid";
  const probability = ellipsoid ? h1(ne("ellipsoid-probability").valueAsNumber/100) : 0;
  const shapeOf = (site,visible) => ellipsoid ? jp(site,visible,probability) : null;
  const sites = Sr(He,ne("expand").checked,ellipsoid || !!He.magnetic);
  const boundary = ne("boundary").checked;
  const extent = site => repeats.map((n,i) => n + (boundary && site.position[i] === 0 ? 1 : 0));
  const count = sites.reduce((sum,site) => sum + extent(site).reduce((a,b) => a*b,1),0);
  ne("base").textContent = sites.length.toLocaleString();
  if (count > 24000) {
    showBondStatus();
    drawLatticePlanes();
    ne("count").textContent = "\u2014";
    if (He.magnetic) ne("moment-status").textContent = "Reduce the repeats to display arrows.";
    ws("This supercell exceeds 24,000 sites. Reduce the repeats to render it.",true);
    Cn();
    return;
  }
  const corners = Ko.map(d => Vl(d.map((x,i) => x*repeats[i])));
  Jo = new tn().setFromPoints(corners).getCenter(new D());
  Es = 2*Math.max(...corners.map(corner => corner.distanceTo(Jo)));
  const atoms = [];
  for (const site of sites) {
    const {mix,operations} = site;
    const visible = mix.filter(atom => As.has(atom.el));
    if (!visible.length) continue;
    const shape = shapeOf(site,visible);
    const [na,nb,nc] = extent(site);
    for (let a=0; a<na; a++) for (let b=0; b<nb; b++) for (let c=0; c<nc; c++) {
      const f = site.position.map((x,i) => x + [a,b,c][i]);
      atoms.push({visible,mix,operations,f,shape,xyz:Vl(f).sub(Jo)});
    }
  }
  const note = addViewerPolyhedra(sites,repeats,boundary,atoms,shapeOf);
  if (ne("cell").checked) Kp(repeats);
  drawLatticePlanes(repeats);
  renderViewerSites(atoms);
  if (He.magnetic?.moments.size) renderViewerMoments();
  const messages = [He.symmetrySource];
  if (note) messages.push(note);
  if (ellipsoid) {
    const incomplete = atoms.filter(atom => atom.shape?.incomplete).length;
    if (incomplete) messages.push(incomplete + " mixed sites use the available ADPs");
  }
  if (He.skipped) messages.push(He.skipped + " invalid coordinate rows skipped");
  if (ne("bonds").checked && atoms.length > 5000) messages.push("Bonds hidden above 5,000 sites");
  if (!atoms.length) messages.push("No selected elements");
  ws(messages.join(" \u2022 "));
  if (resetCamera) ql();
  else Cn();
}
function nm(){let i=Sr(He,!0),e=Yo(He.basis),t=0,n=0,s=!1;for(let r of i)for(let a of r.mix){t+=a.occupancy;let o=i1(a.el);o?n+=o*a.occupancy:s=!0}ne("volume").textContent=e.toFixed(3)+" \xC5\xB3",ne("number-density").textContent=(t/e).toFixed(5)+" atoms/\xC5\xB3",ne("mass-density").textContent=s?"Unavailable":(n/e*1.6605390666).toFixed(3)+" g/cm\xB3"}function _1(){for(let[i,e]of["a","b","c","alpha","beta","gamma"].entries())ne(e).textContent=Number(He.cell[i].toPrecision(6))+(i<3?" \xC5":"\xB0")}
function im() {
  const elements = [...new Set(He.atoms.map(atom => atom.el))].sort();
  As = new Set(elements);
  resetBondPairs(elements);
  viewerPolyhedronChoice.clear();
  viewerVertexChoice.clear();
  ne("tetrahedron-edge").value = "";
  ne("polyhedra-corners").replaceChildren(
    new Option("Automatic (anions)", "auto"),
    new Option("All bonded neighbors", "any"),
    ...elements.map(el => new Option(el + " only", "el:" + el))
  );

  const list = ne("elements");
  list.replaceChildren();
  for (const el of elements) {
    const control = document.createElement("div");
    control.className = "element-control";

    const input = document.createElement("input");
    input.type = "color";
    input.dataset.element = el;
    input.id = "element-color-" + el;
    input.defaultValue = defaultElementColor(el);
    input.value = viewerElementColor(el);
    input.title = "Change color for " + el;
    input.setAttribute("aria-label", input.title);
    input.oninput = () => {
      viewerColors.set(el, input.value);
      refreshViewerColors();
    };
    input.onchange = () => {
      saveViewerColor(el, input.value);
      refreshViewerColors();
    };

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "element";
    toggle.title = "Show or hide " + el;
    toggle.textContent = el;
    toggle.setAttribute("aria-pressed", "true");
    toggle.onclick = () => {
      if (As.has(el)) As.delete(el);
      else As.add(el);
      toggle.setAttribute("aria-pressed", String(As.has(el)));
      di();
    };
    control.append(input, toggle);
    list.append(control);
    addViewerFieldReset(input, "color for " + el);
  }
  ne("reset-element-colors").onclick = () => {
    for (const el of elements) saveViewerColor(el, defaultElementColor(el));
    refreshViewerColors();
  };
  refreshViewerColors();
}

function v1(index) {
  try {
    const block = Bl[index];
    const structure = t1(block);
    if (ne("moment-controls")) {
      structure.magnetic = readViewerMagnetism(block, structure, En, parseViewerSymmetry);
    }
    He = structure;
    ne("file-name").textContent = nc;
    ne("structure-name").textContent = He.formula || block.name;
    ne("space-group").textContent = He.magnetic?.group || He.hm;
    _1();
    ne("expand").checked = true;
    // Show the changing phase on load along each modulated axis.
    ["ra","rb","rc"].forEach((id,i) => {
      const count = He.magnetic?.q.some(wave => wave[i]) && He.atoms.length*He.ops.length <= 1000 ? 2 : 1;
      ne(id).defaultValue = ne(id).value = count;
    });
    im();
    if (ne("moment-controls")) setupViewerMoments();
    di(true);
  } catch (error) {
    ws(error.message, true);
  }
}
function Yl(i,e){try{let t=e1(i);if(!t.length)throw Error("No CIF block contains an atomic coordinate loop.");Bl=t,nc=e,ne("blocks").replaceChildren(...t.map((s,r)=>{let a=document.createElement("option");return a.value=r,a.textContent=s.name,a})),ne("block-row").hidden=t.length===1,v1(0)}catch(t){ws(t.message,!0)}}async function b1(i){if(!i)return;if(i.size>25*1024*1024){ws("Choose a CIF smaller than 25 MB.",!0);return}let e=++$o;try{let t=await i.text();e===$o&&Yl(t,i.name)}catch{e===$o&&ws("The file could not be read.",!0)}}if(ne("file")){ne("open").onclick=()=>ne("file").click();ne("file").onchange=i=>{b1(i.target.files[0]),i.target.value=""}}ne("blocks").onchange=i=>v1(Number(i.target.value));ne("projection").onchange=tm;d1(()=>He);for(let i of document.querySelectorAll("[data-axis]"))i.onclick=()=>ql(He.basis[Number(i.dataset.axis)]);for(let i of["ra","rb","rc","cell","boundary","expand"])ne(i).onchange=()=>di(["ra","rb","rc"].includes(i));ne("radius").oninput=()=>di();var Ul=0;function M1(i,e){ne(i+"-value").value=e,!Ul&&(Ul=requestAnimationFrame(()=>{Ul=0,di()}))}ne("bond-thickness").oninput=i=>M1("bond-thickness",i.target.valueAsNumber.toFixed(3)+" \xC5");
function syncPolyhedronControls(){
  const vertices=ne("polyhedra-mode").value==="tetrahedra";
  const enabled=ne("polyhedra").checked;
  ne("polyhedra-controls").hidden=!enabled;
  ne("polyhedra-coordination").hidden=vertices;
  ne("polyhedra-vertices").hidden=!vertices;
}
function updatePolyhedronMode(){
  syncPolyhedronControls();
  di();
}
ne("polyhedra").onchange=updatePolyhedronMode;
ne("polyhedra-mode").onchange=updatePolyhedronMode;
ne("tetrahedron-only").onchange=()=>di();
ne("tetrahedron-boundary").onchange=()=>di();
ne("tetrahedron-edge").onchange=()=>di();
ne("tetrahedron-edge").onkeydown=event=>{
  if(event.key==="Enter") event.target.blur();
};
ne("polyhedra-corners").onchange=()=>{viewerPolyhedronChoice.clear(),di()};ne("polyhedra-opacity").oninput=i=>M1("polyhedra-opacity",i.target.value+"%");ne("frame-thickness").oninput=i=>M1("frame-thickness",i.target.valueAsNumber.toFixed(3)+" \xC5");ne("ellipsoid-probability").oninput=i=>M1("ellipsoid-probability",i.target.value+"%");ne("atom-display").onchange=()=>{ne("ellipsoid-controls").hidden=ne("atom-display").value!=="ellipsoid",di()};ne("snapshot").onclick=()=>{g1(),ct.domElement.toBlob(i=>{if(!i)return;let e=document.createElement("a"),t=URL.createObjectURL(i);e.href=t,e.download=(nc.replace(/\.[^.]+$/,"")||"crystal")+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(t),1500)},"image/png")};if(ne("file"))for(let i of["dragenter","dragover","dragleave","drop"])window.addEventListener(i,e=>{e.dataTransfer?.types.includes("Files")&&(e.preventDefault(),(i==="dragenter"||i==="dragover")&&Ni.classList.add("drop"),(i==="dragleave"||i==="drop")&&Ni.classList.remove("drop"),i==="drop"&&b1(e.dataTransfer.files[0]))});var Tr=new lr,f1=new nn,Zo=new D,Ol=new vn,sm=new nn(new D,1);function Gl(){return document.querySelector('input[name="pick-mode"]:checked').value}let pickedAtomDistance = Infinity;
function S1(i,e){let t=ct.domElement.getBoundingClientRect(),n=new Te((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2);Tr.setFromCamera(n,Gt);let s=1/0,r=null;for(let a of Wl){if(f1.set(a.xyz,a.radius),!Tr.ray.intersectSphere(f1,Zo))continue;if(a.shape){let{axes:l,quaternion:c,inverse:u}=a.shape;if(Ol.origin.copy(Tr.ray.origin).sub(a.xyz).applyQuaternion(u).divide(l),Ol.direction.copy(Tr.ray.direction).applyQuaternion(u).divide(l).normalize(),!Ol.intersectSphere(sm,Zo))continue;Zo.multiply(l).applyQuaternion(c).add(a.xyz)}let o=Tr.ray.origin.distanceToSquared(Zo);o<s&&(s=o,r=a)}pickedAtomDistance=Math.sqrt(s);return r}function A1(i){return i.mix.map(e=>e.name).join(" / ")}function P1(i){return i.mix.map(e=>e.el+" "+e.occupancy.toFixed(3)).join(" \xB7 ")}function rm(i){let e=[...new Set(i.visible.map(t=>t.el))];return e.length===1?e[0]:"("+e.join("/")+")"}function T1(i){return i.f.map(e=>e.toFixed(4)).join(", ")}
function am() {
  kl = 0;
  if (!wr) { Xt.hidden = true; return; }
  const {clientX:x, clientY:y} = wr;
  const atom = S1(x,y);
  const plane = (!atom || Gl() === "plane") && pickViewerPlane();
  if (!atom && !plane) { Xt.hidden = true; return; }
  const lines = plane ? planeInfo(plane) : [A1(atom),P1(atom),"Fractional " + T1(atom)];
  if (!plane) lines.push(...viewerMomentInfo(atom));
  if (!plane && atom.shape) {
    const axes = atom.shape.axes.toArray().sort((a,b) => b-a).map(n => n.toFixed(3));
    lines.push(ne("ellipsoid-probability").value + "% semiaxes " + axes.join(", ") + " Å");
  }
  Xt.replaceChildren(...lines.map((text,i) => {
    const line = document.createElement(i ? "div" : "strong");
    line.textContent = text;
    return line;
  }));
  const rect = Ni.getBoundingClientRect();
  Xt.hidden = false;
  Xt.style.left = Math.max(6,Math.min(x-rect.left+15,rect.width-Xt.offsetWidth-8))+"px";
  Xt.style.top = Math.max(6,Math.min(y-rect.top+15,rect.height-Xt.offsetHeight-8))+"px";
}
ct.domElement.addEventListener("pointermove",i=>{if(i.buttons||i.pointerType==="touch"){wr=null,Xt.hidden=!0;return}wr=i,kl||(kl=requestAnimationFrame(am))});ct.domElement.addEventListener("pointerleave",()=>{wr=null,Xt.hidden=!0});function E1(i,e){let t=new gt(new Pi(1,22,14),new Mi({color:e,side:Ct}));return t.position.copy(i.xyz),i.shape?(t.scale.copy(i.shape.axes).multiplyScalar(1.13),t.quaternion.copy(i.shape.quaternion)):t.scale.setScalar(i.radius*1.13),t}
// Measurements and selection use different state. A bond edit can therefore
// never accidentally turn a measurement point into a deletion target.
const canvas = ct.domElement;
canvas.tabIndex = 0;
const selectionBox = ne("selection-box");
const measureResult = ne("measure-result");
const measurementSize = {distance: 2, angle: 3, dihedral: 4, "edit-bonds": 2};
const editingSelection = () => Gl() === "inspect" || Gl() === "select";
const cameraHelp = ne("viewer-gestures").textContent;

// Use one representative of each (h k l) family. Fractional coordinates
// span the displayed repeats, while spacing always refers to the unit cell.
const planeDefinitions = new Map();
const displayedPlanes = [];
const selectedPlanes = new Set();
const planeColors = ["#087da1","#df7226","#8355b8","#25894f","#ca416c","#99721a"];
const planeMode = ne("plane-mode");
const planeFields = ["h","k","l"].map(axis => ne("plane-" + axis));
const planeMessage = ne("plane-message");

function latticePlaneSection(hkl, repeats) {
  const [a,b,c] = He.basis.map(axis => new D().fromArray(axis));
  const bc = b.clone().cross(c);
  const reciprocal = bc.clone().multiplyScalar(hkl[0])
    .addScaledVector(c.clone().cross(a),hkl[1])
    .addScaledVector(a.clone().cross(b),hkl[2])
    .divideScalar(a.dot(bc));
  const spacing = 1 / reciprocal.length();
  const normal = reciprocal.normalize();
  const corners = Ko.map(coords => coords.map((x,i) => x*repeats[i]));
  const values = corners.map(coords => coords.reduce((n,x,i) => n + x*hkl[i],0));
  const low = Math.min(...values), high = Math.max(...values);
  // Prefer hx + ky + lz = 1. Translate to a parallel lattice plane when
  // that level misses the cell or touches only an edge or vertex.
  const level = high > 1 || (high === 1 && low === 0) ? 1 : high === 0 && low < -1 ? -1 : 0;
  const points = [];
  corners.forEach((corner,i) => {
    if (values[i] === level) points.push(Vl(corner).sub(Jo));
  });
  for (const [i,j] of viewerCellEdges) {
    const start = values[i]-level, end = values[j]-level;
    if (start * end >= 0) continue;
    const t = start / (start-end);
    const position = corners[i].map((x,k) => x + t*(corners[j][k]-x));
    points.push(Vl(position).sub(Jo));
  }
  const center = points.reduce((sum,p) => sum.add(p),new D()).divideScalar(points.length);
  const u = points[0].clone().sub(center).normalize(), v = normal.clone().cross(u);
  const angle = p => {
    const offset = p.clone().sub(center);
    return Math.atan2(offset.dot(v),offset.dot(u));
  };
  points.sort((p,q) => angle(p)-angle(q));
  return {points, center, spacing, normal, level};
}

function planeInfo(plane) {
  const {label,hkl,spacing,level,normal} = plane;
  const equation = hkl.map((n,i) => n ? (n < 0 ? "− " : "+ ") +
    (Math.abs(n) === 1 ? "" : Math.abs(n)) + "xyz"[i] : "").filter(Boolean).join(" ").replace(/^\+ /,"");
  const components = normal.toArray().map(n => (Math.abs(n) < .00005 ? 0 : n).toFixed(4));
  return ["Lattice plane " + label, "d-spacing " + spacing.toFixed(4) + " Å",
    "Fractional " + equation + " = " + level, "Unit normal (" + components.join(", ") + ")"];
}

function updatePlaneMode() {
  planeMode.disabled = displayedPlanes.length < 2;
  planeMode.parentElement.title = planeMode.disabled
    ? "Show at least two lattice planes to measure their angle"
    : "Select two planes to measure the smaller angle between them";
  if (planeMode.disabled && planeMode.checked) {
    document.querySelector('input[name="pick-mode"][value="inspect"]').checked = true;
    Ni.dataset.mode = "inspect";
  }
  updateViewerPrompt();
}

function drawLatticePlanes(repeats) {
  const list = ne("plane-list");
  list.replaceChildren();
  displayedPlanes.length = 0;
  if (repeats && ne("lattice-planes").checked) {
    for (const [label,definition] of planeDefinitions) {
      const {hkl,color} = definition;
      const section = latticePlaneSection(hkl,repeats);
      const {points,spacing} = section;
      const triangles = [];
      for (let i=1; i<points.length-1; i++) triangles.push(0,i,i+1);
      const geometry = new Pt().setFromPoints(points);
      geometry.setIndex(triangles);
      const mesh = new gt(geometry,new Mi({color,side:Mn,transparent:true,opacity:.27,depthWrite:false}));
      const outline = new Si(new Pt().setFromPoints([...points,points[0]]),new Qn({color}));
      wn.add(mesh,outline);

      const row = document.createElement("div");
      const button = document.createElement("button"), remove = document.createElement("button");
      button.type = remove.type = "button";
      button.textContent = label + " · " + spacing.toFixed(4) + " Å";
      button.style.borderLeftColor = color;
      button.setAttribute("aria-pressed","false");
      const plane = {label,hkl,mesh,outline,color,button,...section};
      displayedPlanes.push(plane);
      button.title = planeInfo(plane).join("\n");
      button.onclick = event => {
        if (!editingSelection() && Gl() !== "plane") {
          document.querySelector('input[name="pick-mode"][value="inspect"]').click();
        }
        chooseViewerPlane(plane,event);
      };
      remove.textContent = "×";
      remove.setAttribute("aria-label","Remove plane " + label);
      remove.onclick = () => {
        planeDefinitions.delete(label);
        planeMessage.textContent = "";
        di();
      };
      row.append(button,remove);
      list.append(row);
    }
  }
  updatePlaneMode();
}

ne("lattice-planes").onchange = event => {
  ne("plane-controls").hidden = !event.target.checked;
  di();
};
ne("plane-form").oninput = () => { planeMessage.textContent = ""; };
ne("plane-form").onsubmit = event => {
  event.preventDefault();
  const hkl = planeFields.map(input => input.valueAsNumber);
  if (!hkl.every(Number.isSafeInteger) || hkl.every(n => n === 0)) {
    planeMessage.textContent = "Use three integers with at least one nonzero index.";
    return;
  }
  const label = "(" + hkl.join(" ") + ")";
  if (planeDefinitions.has(label)) {
    planeMessage.textContent = label + " is already shown.";
    return;
  }
  const used = new Set([...planeDefinitions.values()].map(def => def.color));
  const color = planeColors.find(c => !used.has(c)) || planeColors[planeDefinitions.size % planeColors.length];
  planeDefinitions.set(label,{hkl,color});
  planeMessage.textContent = "";
  di();
};

function pickViewerPlane() {
  // S1 has set the ray for this pointer. In Plane mode the second pick may
  // pass through the first translucent plane to reach an overlapping one.
  let closest = Infinity, picked = null;
  for (const plane of displayedPlanes) {
    if (Gl() === "plane" && selectedPlanes.size === 1 && selectedPlanes.has(plane)) continue;
    const hit = Tr.intersectObject(plane.mesh,false)[0];
    if (hit && hit.distance < closest) {
      picked = plane;
      closest = hit.distance;
    }
  }
  return picked;
}

function chooseViewerPlane(plane,event) {
  if (Gl() === "plane") {
    if (selectedPlanes.size === 2) selectedPlanes.clear();
    selectedPlanes.add(plane);
    refreshViewerOverlay();
  } else {
    changeSelection([],[],event.ctrlKey || event.metaKey,[plane]);
  }
}

function highlightViewerPlanes() {
  for (const plane of displayedPlanes) {
    const active = selectedPlanes.has(plane);
    plane.mesh.material.opacity = active ? .5 : .27;
    plane.outline.material.color.set(active ? "#192d46" : plane.color);
    plane.button.setAttribute("aria-pressed",String(active));
  }
}

function planeAnglePrompt() {
  const [first,second] = selectedPlanes;
  if (!first) return "Choose the first plane.";
  if (!second) return first.label + " · Choose a second plane.";
  const cosine = Math.min(1,Math.abs(first.normal.dot(second.normal)));
  return first.label + " and " + second.label + " · Plane angle " +
    wi.radToDeg(Math.acos(cosine)).toFixed(2) + "°";
}

function updateViewerPrompt() {
  const mode = Gl();
  const atoms = selectedAtoms.size, bonds = selectedBonds.size, planes = selectedPlanes.size;
  let text;
  if (mode === "plane") {
    text = planeAnglePrompt();
  } else if (editingSelection()) {
    if (atoms || bonds || planes) {
      const items = [];
      if (atoms) items.push(atoms + (atoms === 1 ? " atom" : " atoms"));
      if (bonds) items.push(bonds + (bonds === 1 ? " bond" : " bonds"));
      if (planes) items.push(planes + (planes === 1 ? " plane" : " planes"));
      text = items.join(", ") + " selected";
      if (atoms || bonds) text += planes ? " · Delete hides atoms and bonds" : " · Delete to hide";
    } else {
      if (mode === "select") text = "Drag a box. Ctrl/Cmd toggles items inside.";
      else if (displayedPlanes.length) text = "Click an atom, bond or plane to inspect it.";
      else text = "Click an atom or bond. Ctrl/Cmd toggles selection.";
    }
  } else if (mode === "edit-bonds") {
    text = !ne("bonds").checked ? "Turn on Show bonds to edit bonds." :
      Tt.length ? "Choose a second atom to toggle the bond." : "Choose two atoms to add or remove a bond.";
  } else if (Tt.length < measurementSize[mode]) {
    const step = mode === "angle" && Tt.length === 1 ? "vertex" : ["first","second","third","fourth"][Tt.length];
    text = "Choose the " + step + " atom.";
  } else {
    const [a,b,c,d] = Tt.map(atom => atom.xyz);
    const names = Tt.map(rm).join("–");
    if (mode === "distance") {
      text = names + " Distance: " + a.distanceTo(b).toFixed(4) + " Å";
    } else if (mode === "angle") {
      const angle = a.clone().sub(b).angleTo(c.clone().sub(b));
      text = names + " Angle: " + wi.radToDeg(angle).toFixed(2) + "°";
    } else {
      // Signed torsion about B → C. Project BA and CD onto the plane normal to BC.
      const axis = c.clone().sub(b).normalize();
      const v = a.clone().sub(b).projectOnPlane(axis);
      const w = d.clone().sub(c).projectOnPlane(axis);
      if (!axis.lengthSq() || v.lengthSq() < 1e-16 || w.lengthSq() < 1e-16) {
        text = "Dihedral undefined for collinear or coincident sites.";
      } else {
        const angle = Math.atan2(axis.dot(v.clone().cross(w)), v.dot(w));
        text = names + " Dihedral: " + wi.radToDeg(angle).toFixed(2) + "°";
      }
    }
  }
  measureResult.textContent = text;
}

function clearViewerSelection() {
  selectedAtoms.clear();
  selectedBonds.clear();
  selectedPlanes.clear();
  z1.hidden = true;
}

function highlightViewerSelection() {
  // One instanced outline per kind, including when an entire supercell is selected.
  if (selectedAtoms.size) {
    const mesh = new us(new Pi(1,22,14), new Mi({color:0x0085a1,side:Ct}), selectedAtoms.size);
    const instance = new yt();
    let index = 0;
    for (const atom of selectedAtoms) {
      instance.position.copy(atom.xyz);
      if (atom.shape) {
        instance.scale.copy(atom.shape.axes).multiplyScalar(1.15);
        instance.quaternion.copy(atom.shape.quaternion);
      } else {
        instance.scale.setScalar(atom.radius * 1.15);
        instance.quaternion.identity();
      }
      instance.updateMatrix();
      mesh.setMatrixAt(index++, instance.matrix);
    }
    ui.add(mesh);
  }
  if (selectedBonds.size) {
    const segments = Array.from(selectedBonds, ({a,b}) => [a.xyz,b.xyz]);
    addViewerCylinders(segments,ne("bond-thickness").valueAsNumber / 2 + .045,new Mi({color:0xf08b22}),0,ui);
  }
  const onePlane = selectedPlanes.size === 1;
  const oneAtom = !selectedPlanes.size && selectedAtoms.size === 1 && !selectedBonds.size && Gl() === "inspect";
  z1.hidden = !onePlane && !oneAtom;
  ne("selected-coordinates").hidden = onePlane;
  ne("selected-plane").hidden = !onePlane;
  if (onePlane) {
    const [title,spacing,...details] = planeInfo([...selectedPlanes][0]);
    ne("selected-label").textContent = title;
    ne("selected-mix").textContent = spacing;
    ne("selected-plane").textContent = details.join("\n");
  } else if (oneAtom) {
    const [atom] = selectedAtoms;
    ne("selected-label").textContent = A1(atom);
    ne("selected-mix").textContent = [P1(atom), ...viewerMomentInfo(atom)].join(" · ");
    ne("selected-frac").textContent = T1(atom);
  }
}

function refreshViewerOverlay() {
  for (const mesh of [...ui.children]) {
    mesh.geometry.dispose();
    mesh.material.dispose();
    if (mesh.isInstancedMesh) mesh.dispose();
    ui.remove(mesh);
  }
  highlightViewerPlanes();
  if (editingSelection()) highlightViewerSelection();
  const colors = [0xd49429,0x0085a1,0x9b507f,0x238353];
  Tt.forEach((atom,i) => ui.add(E1(atom,colors[i])));
  const line = points => ui.add(new Si(new Pt().setFromPoints(points),new Qn({color:"#0085a1",depthTest:false})));
  if (Tt.length > 1) line(Tt.map(atom => atom.xyz));
  if (Gl() === "angle" && Tt.length === 3) {
    const [a,b,c] = Tt.map(atom => atom.xyz);
    const u = a.clone().sub(b), v = c.clone().sub(b);
    const radius = Math.min(u.length(),v.length()) * .34;
    const angle = u.angleTo(v), axis = u.clone().cross(v).normalize();
    if (axis.lengthSq() > .1) {
      line(Array.from({length:25}, (_,i) => u.clone().setLength(radius).applyAxisAngle(axis,angle*i/24).add(b)));
    }
  }
  updateViewerPrompt();
  Cn();
}

function changeSelection(atoms, bonds, toggle, planes = []) {
  if (!toggle) clearViewerSelection();
  for (const [items, selection] of [[atoms,selectedAtoms],[bonds,selectedBonds],[planes,selectedPlanes]]) {
    for (const item of items) {
      if (!selection.delete(item)) selection.add(item);
    }
  }
  refreshViewerOverlay();
}

// Shards start in the actual 3D atom or along the broken cylinder. A single
// short-lived instanced mesh keeps a large box deletion bounded.
function shatterViewerItems(atoms, bonds) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shards = [];
  const total = atoms.length * 24 + bonds.length * 12;
  if (!total) return;
  const stride = Math.max(1, Math.ceil(total / 3600));
  let sample = 0;
  function emit(a, b, radius, color, count) {
    for (let i = 0; i < count; i++) {
      if (sample++ % stride) continue;
      const direction = new D().randomDirection();
      const start = a.clone();
      if (b) start.lerp(b, (i + .5) / count);
      start.addScaledVector(direction, radius * Math.cbrt(Math.random()));
      const velocity = direction.multiplyScalar((.3 + Math.random()) * (.65 + radius));
      shards.push({start, velocity, color, size: (b ? Math.max(.062,radius) : radius*.31) * (.6 + Math.random()*.8)});
    }
  }
  for (const atom of atoms) emit(atom.xyz,null,atom.radius,viewerElementColor(atom.visible[0].el),24);
  for (const {a,b} of bonds) emit(a.xyz,b.xyz,ne("bond-thickness").valueAsNumber/2,"#7298b6",12);
  const pieces = new us(new Pi(1,4,3),new ti({flatShading:true,roughness:.7}),shards.length);
  pieces.frustumCulled = false;
  const instance = new yt();
  shards.forEach((shard,i) => pieces.setColorAt(i,new Ge(shard.color)));
  wn.add(pieces);
  const start = performance.now();
  function frame(now) {
    if (!pieces.parent) return; // A full redraw already disposed the effect.
    const t = (now-start)/480;
    if (t >= 1) {
      wn.remove(pieces);
      pieces.geometry.dispose();
      pieces.material.dispose();
      pieces.dispose();
    } else {
      shards.forEach(({start,velocity,size},i) => {
        instance.position.copy(start).addScaledVector(velocity,t);
        instance.position.y -= .7*t*t;
        instance.rotation.set(i+5*t,i*3-7*t,4*t);
        instance.scale.set(1,.62,1.36).multiplyScalar(size*(1-t*t));
        instance.updateMatrix();
        pieces.setMatrixAt(i,instance.matrix);
      });
      pieces.instanceMatrix.needsUpdate = true;
      requestAnimationFrame(frame);
    }
    Cn();
  }
  frame(start);
}

function hideViewerSelection() {
  const atoms = [...selectedAtoms];
  const bonds = displayedBonds.filter(edge => selectedBonds.has(edge) ||
    selectedAtoms.has(edge.a) || selectedAtoms.has(edge.b));
  for (const atom of atoms) hiddenAtoms.add(atom.key);
  for (const edge of selectedBonds) hiddenBonds.add(edge.key);
  di();
  shatterViewerItems(atoms,bonds);
}

function toggleViewerBond(a,b) {
  const key = edgeKey(a,b);
  const existing = displayedBonds.find(edge => edge.key === key);
  if (existing) {
    manualBonds.delete(key);
    hiddenBonds.add(key);
  } else {
    hiddenBonds.delete(key);
    manualBonds.set(key,[a.key,b.key]);
  }
  di();
  if (existing) shatterViewerItems([], [existing]);
}

function viewerClick(event) {
  const mode = Gl();
  const atom = S1(event.clientX,event.clientY);
  if (mode === "plane") {
    const plane = pickViewerPlane();
    if (plane) chooseViewerPlane(plane,event);
    return;
  }
  if (editingSelection()) {
    const bond = pickViewerBond();
    const plane = !atom && !bond && pickViewerPlane();
    if (plane) return chooseViewerPlane(plane,event);
    changeSelection(atom && !bond ? [atom] : [],bond ? [bond] : [],event.ctrlKey || event.metaKey);
    return;
  }
  if (!atom || (mode === "edit-bonds" && !ne("bonds").checked)) return;
  if (Tt.length === measurementSize[mode]) Tt = [];
  if (Tt.includes(atom)) return;
  Tt.push(atom);
  if (mode === "edit-bonds" && Tt.length === 2) toggleViewerBond(...Tt);
  else refreshViewerOverlay();
}

// S1 has already set the camera ray and tested sphere/ellipsoid surfaces.
// A few screen pixels of tolerance keep very thin bonds clickable at low zoom.
function pickViewerBond() {
  const rayPoint = new D(), bondPoint = new D();
  let best = pickedAtomDistance, picked = null;
  const radius = ne("bond-thickness").valueAsNumber / 2;
  const pixel = 2 / (canvas.clientHeight * Gt.projectionMatrix.elements[5]);
  for (const edge of displayedBonds) {
    const gapSq = Tr.ray.distanceSqToSegment(edge.a.xyz,edge.b.xyz,rayPoint,bondPoint);
    const depth = Tr.ray.origin.distanceTo(rayPoint);
    const tolerance = Math.max(radius,3 * pixel * (Gt.isPerspectiveCamera ? depth : 1));
    if (gapSq > tolerance*tolerance) continue;
    const near = depth - Math.sqrt(Math.max(0,radius*radius-gapSq));
    if (near < best) {
      best = near;
      picked = edge;
    }
  }
  return picked;
}

function selectViewerBox(start,event) {
  const rect = canvas.getBoundingClientRect();
  const left = Math.min(start.x,event.clientX), right = Math.max(start.x,event.clientX);
  const top = Math.min(start.y,event.clientY), bottom = Math.max(start.y,event.clientY);
  const projected = new D(), midpoint = new D();
  function inside(point) {
    projected.copy(point).project(Gt);
    const x = rect.left + (projected.x+1)*rect.width/2;
    const y = rect.top + (1-projected.y)*rect.height/2;
    return Math.abs(projected.z) <= 1 && x >= left && x <= right && y >= top && y <= bottom;
  }
  const atoms = Wl.filter(atom => inside(atom.xyz));
  const bonds = displayedBonds.filter(({a,b}) => inside(midpoint.copy(a.xyz).lerp(b.xyz,.5)));
  const planes = displayedPlanes.filter(plane => inside(plane.center));
  changeSelection(atoms,bonds,start.toggle || event.ctrlKey || event.metaKey,planes);
}

let viewerGesture = null;
function cancelViewerGesture() {
  if (viewerGesture?.box && canvas.hasPointerCapture(viewerGesture.id)) {
    canvas.releasePointerCapture(viewerGesture.id);
  }
  viewerGesture = null;
  selectionBox.hidden = true;
}

canvas.addEventListener("pointerdown",event => {
  if (event.button === 1) event.preventDefault();
  if (event.button !== 0 || !event.isPrimary) {
    cancelViewerGesture();
    return;
  }
  canvas.focus({preventScroll:true});
  wr = null;
  Xt.hidden = true;
  const box = Gl() === "select";
  viewerGesture = {id:event.pointerId, x:event.clientX, y:event.clientY, box,
    toggle:event.ctrlKey || event.metaKey, moved:false};
  if (box) {
    // Intercept left drags before OrbitControls starts rotating the camera.
    event.stopImmediatePropagation();
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
  }
},true);
canvas.addEventListener("pointermove",event => {
  const start = viewerGesture;
  if (!start || start.id !== event.pointerId) return;
  if (Math.hypot(event.clientX-start.x,event.clientY-start.y) > 4) start.moved = true;
  if (!start.box || !start.moved) return;
  const rect = canvas.getBoundingClientRect();
  selectionBox.hidden = false;
  Object.assign(selectionBox.style,{
    left: Math.min(start.x,event.clientX) - rect.left + "px",
    top: Math.min(start.y,event.clientY) - rect.top + "px",
    width: Math.abs(event.clientX-start.x) + "px",
    height: Math.abs(event.clientY-start.y) + "px"
  });
},true);
canvas.addEventListener("pointerup",event => {
  const start = viewerGesture;
  if (!start || start.id !== event.pointerId) return;
  cancelViewerGesture();
  if (event.button !== 0) return;
  if (start.moved || Math.hypot(event.clientX-start.x,event.clientY-start.y) > 4) {
    if (start.box) selectViewerBox(start,event);
  } else viewerClick(event);
},true);
canvas.addEventListener("pointercancel",cancelViewerGesture);
canvas.addEventListener("lostpointercapture",cancelViewerGesture);
window.addEventListener("blur",cancelViewerGesture);

document.addEventListener("keydown",event => {
  if (event.defaultPrevented || event.repeat || ne("editor").open || ne("pair-dialog").open ||
      event.target.isContentEditable || event.target.closest?.("input:not([type=radio]),select,textarea")) return;
  if (event.key === "Escape") {
    cancelViewerGesture();
    clearViewerSelection();
    Tt = [];
    refreshViewerOverlay();
  }
  if ((event.key === "Delete" || event.key === "Backspace") && editingSelection() &&
      (selectedAtoms.size || selectedBonds.size)) {
    event.preventDefault();
    hideViewerSelection();
  }
});

document.querySelectorAll('input[name="pick-mode"]').forEach(input => input.onchange = () => {
  cancelViewerGesture();
  Tt = [];
  if (!editingSelection() || Ni.dataset.mode === "plane") clearViewerSelection();
  Ni.dataset.mode = Gl();
  ne("viewer-gestures").textContent = Gl() === "select"
    ? "Drag to select · Scroll to zoom · Middle-drag to pan" : cameraHelp;
  refreshViewerOverlay();
});
ne("clear-measure").onclick = () => {
  resetDisplayEdits();
  di();
};
ne("close-detail").onclick = () => {
  clearViewerSelection();
  refreshViewerOverlay();
};
ne("bonds").onchange = () => {
  resetBondEdits();
  di();
};
function Jl(){let i=ne("transparent").checked;ct.setClearColor(ne("background").value,i?0:1),ne("background").disabled=i,Ni.classList.toggle("transparent",i),Cn()}ne("transparent").onchange=Jl;ne("background").oninput=Jl;Jl();var C1=ne("editor"),Rr=ne("atom-list"),I1=["ex","ey","ez"],R1=["ea","eb","ec","ealpha","ebeta","egamma"],D1=["u11","u22","u33","u12","u13","u23"],$l=i=>Number(i.toFixed(9));function Kl(i,e,t){i.forEach((n,s)=>{ne(n).value=e[s]===null?"":$l(e[s]),ne(n).disabled=!t.includes(s),ne(n).title=ne(n).disabled?"Determined by symmetry":""})}function Hl(i,e,t){return i.map((n,s)=>{if(!t.includes(s))return e[s];let r=ne(n).value.trim(),a=Number(r);if(!r||!Number.isFinite(a))throw Error("Enter a number in each editable field.");return a})}function L1(){let i=Rl(He);Kl(R1,He.cell,i.free)}function F1(){let i=He.atoms[Number(Rr.value)],e=ne("adp-type").value==="Uani";if(ne("iso-panel").hidden=e,ne("aniso-panel").hidden=!e,e){let t=Fl(He,i);Kl(D1,t.initial,t.free)}else ne("ui").value=i.uiso===null?"":$l(i.uiso)}function sc(){let i=He.atoms[Number(Rr.value)];i&&(Kl(I1,i.pos,Dl(He,i).free),ne("site-occ").value=$l(i.occupancy),ne("adp-type").value=i.uani?"Uani":"Uiso",F1())}function Cr(i,e=!1){ne("edit-status").textContent=i,ne("edit-status").classList.toggle("error",e)}ne("edit").onclick=()=>{He&&(Rr.replaceChildren(...He.atoms.map((i,e)=>{let t=document.createElement("option");return t.value=e,t.textContent=i.name+" ("+i.el+")",t})),L1(),sc(),Cr(""),C1.showModal())};ne("exit-edit").onclick=()=>C1.close();Rr.onchange=sc;ne("adp-type").onchange=F1;ne("apply-cell").onclick=()=>{try{let i=Rl(He),e=i.apply(Hl(R1,He.cell,i.free));He.basis=Mr(e),He.cell=e,_1(),di(!0),L1(),sc(),Cr("Lattice parameters applied.")}catch(i){Cr(i.message,!0)}};ne("apply-site").onclick=()=>{try{let i=He.atoms[Number(Rr.value)],e=Dl(He,i),t=e.apply(Hl(I1,i.pos,e.free)),n=Number(ne("site-occ").value);if(!ne("site-occ").value.trim()||!Number.isFinite(n)||n<0||n>1)throw Error("Occupancy must be between 0 and 1.");let s;if(ne("adp-type").value==="Uani"){let r=Fl(He,{...i,pos:t});s=r.apply(Hl(D1,r.initial,r.free))}else{let r=ne("ui").value.trim(),a=r?Number(r):null;if(a!==null&&(!Number.isFinite(a)||a<0))throw Error("Uiso must be nonnegative.");s={uiso:a,uani:null}}Object.assign(i,{...s,pos:t,occupancy:n}),resetDisplayEdits(),di(),sc(),Cr("Atom site applied.")}catch(i){Cr(i.message,!0)}};
ne("export-cif").onclick = () => {
  if (!He) return;
  try {
    const link = document.createElement("a");
    const url = URL.createObjectURL(new Blob([u1(He)],{type:"chemical/x-cif"}));
    link.href = url;
    link.download = (nc.replace(/\.[^.]+$/,"") || "crystal") + "_structure.cif";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url),1500);
  } catch (error) {
    ws(error.message,true);
  }
};
var N1=`data_rocksalt
_chemical_formula_sum 'Na Cl'
_cell_length_a 5.6402
_cell_length_b 5.6402
_cell_length_c 5.6402
_cell_angle_alpha 90
_cell_angle_beta 90
_cell_angle_gamma 90
_space_group_name_H-M_alt 'F m -3 m'
loop_
_atom_site_label
_atom_site_type_symbol
_atom_site_fract_x
_atom_site_fract_y
_atom_site_fract_z
_atom_site_occupancy
Na1 Na 0 0 0 1
Cl1 Cl 0.5 0.5 0.5 1
`;
const viewer = ne("cif-app");

// Keep each reset next to its field, outside the label so it never toggles
// the checkbox or opens the color picker. Use the field's normal change path.
function restoreViewerField(field) {
  if (field.type === "checkbox") field.checked = field.defaultChecked;
  else if (field.tagName === "SELECT") field.selectedIndex = 0;
  else field.value = field.defaultValue;
}

function addViewerFieldReset(field, name) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "field-reset";
  button.title = "Reset " + name;
  button.setAttribute("aria-label", button.title);
  button.setAttribute("aria-controls", field.id);
  button.textContent = "↺";
  button.onclick = () => {
    restoreViewerField(field);
    if (field.id === "lattice-planes") clearViewerPlanes();
    field.dispatchEvent(new Event(field.onchange ? "change" : "input", {bubbles:true}));
  };
  const target = field.closest("label") || field;
  const pair = document.createElement("div");
  pair.className = "reset-pair";
  target.replaceWith(pair);
  pair.append(target,button);
}

const viewerFields = viewer.querySelectorAll(
  "aside .check input, aside .range input, .repeats input, aside .section select:not(#bond-first,#bond-second)," +
  " #tetrahedron-edge, #background, #projection, #show-moments, #moment-controls input[type=range]"
);
for (const field of viewerFields) {
  const name = field.getAttribute("aria-label") || field.labels[0]?.firstChild.textContent.trim() ||
    field.labels[0]?.textContent.trim() || field.id;
  addViewerFieldReset(field, field.closest(".repeats") ? name + " repeats" : name);
}

function clearViewerPlanes() {
  planeDefinitions.clear();
  ne("plane-form").reset();
  planeMessage.textContent = "";
}

// Rebuild the display once, keeping the current data block and edited structure.
ne("reset").onclick = () => {
  if (!He) return;
  cancelViewerGesture();
  cancelAnimationFrame(Ul);
  Ul = 0;
  for (const field of viewerFields) restoreViewerField(field);
  for (const output of viewer.querySelectorAll("aside .range output")) output.value = output.defaultValue;
  for (const el of new Set(He.atoms.map(atom => atom.el))) saveViewerColor(el, defaultElementColor(el));
  ne("bond-pairs").open = false;
  clearViewerPlanes();
  ne("plane-controls").hidden = true;
  syncPolyhedronControls();
  ne("ellipsoid-controls").hidden = true;
  viewer.querySelector('input[name="pick-mode"][value="inspect"]').checked = true;
  Ni.dataset.mode = "inspect";
  ne("viewer-gestures").textContent = cameraHelp;
  im();
  if (ne("moment-controls")) setupViewerMoments();
  Jl();
  tm();
  di(true);
};

// Allow the gallery to use the same block parser and supersede pending file reads.
viewer.loadCif = (text, name) => {
  $o++;
  Yl(text, name);
};
if (!viewer.classList.contains("crystal-gallery")) {
  ne("example").onclick = () => viewer.loadCif(N1, "Rocksalt example.cif");
  ne("example").onclick();
}
})();
