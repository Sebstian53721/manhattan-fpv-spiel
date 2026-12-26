const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lib-DATnf3T8.js","./webxr-layers-polyfill.module-Wi1ic3ZG.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var To=1e3,Sc=1001,vl=1002,yl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,F=35841,I=35842,ne=35843,L=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,ot=2303,R=2400,st=2401,ct=2402,lt=3200,ut=`srgb`,z=`srgb-linear`,dt=`linear`,B=`srgb`,V=7680,ft=35044,pt=35048,mt=2e3;function ht(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var gt={};function _t(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function vt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=vt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function yt(...e){let t=e.join(` `);t in gt||(gt[t]=!0,H(...e))}var bt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},xt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},St=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ct=1234567,wt=Math.PI/180,Tt=180/Math.PI;function Et(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]+`-`+St[t&255]+St[t>>8&255]+`-`+St[t>>16&15|64]+St[t>>24&255]+`-`+St[n&63|128]+St[n>>8&255]+`-`+St[n>>16&255]+St[n>>24&255]+St[r&255]+St[r>>8&255]+St[r>>16&255]+St[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function en(e,t){return(e%t+t)%t}function tn(e,t,n){return(1-n)*e+n*t}function nn(e){return 2**Math.floor(Math.log2(e))}function rn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function an(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function on(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var sn={DEG2RAD:wt,RAD2DEG:Tt,generateUUID:Et,clamp:W,euclideanModulo:en,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tn,damp:function(e,t,n,r){return tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(en(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Ct=e);let t=Ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*wt},radToDeg:function(e){return e*Tt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:nn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:on,denormalize:an},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ln.copy(this).projectOnVector(e),this.sub(ln)}reflect(e){return this.sub(ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ln=new K,un=new cn,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return yt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return yt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return yt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new q,fn=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:dt,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:B,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function mn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gn,_n=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gn===void 0&&(gn=ht(`canvas`)),gn.width=e.width,gn.height=e.height;let t=gn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ht(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mn(t[e]/255)*255):t[e]=mn(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vn=0,yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=Et(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(bn(r[t].image)):e.push(bn(r[t]))}else e=bn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function bn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_n.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var xn=0,Sn=new K,Cn=class e extends xt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Sc,i=Sc,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=Et(),this.name=``,this.source=new yn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sn).x}get height(){return this.source.getSize(Sn).y}get depth(){return this.source.getSize(Sn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x-=Math.floor(e.x);break;case Sc:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y-=Math.floor(e.y);break;case Sc:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null,Cn.DEFAULT_MAPPING=300,Cn.DEFAULT_ANISOTROPY=1;var wn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tn=class extends xt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},En=class extends Tn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=Sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tr=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=Sc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),i=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ar,e,or)}lookAt(e,t,n){let r=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),sr.crossVectors(n,lr),sr.lengthSq()===0&&(Math.abs(n.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),sr.crossVectors(n,lr)),sr.normalize(),cr.crossVectors(lr,sr),r[0]=sr.x,r[4]=cr.x,r[8]=lr.x,r[1]=sr.y,r[5]=cr.y,r[9]=lr.y,r[2]=sr.z,r[6]=cr.z,r[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),s=rr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ir.copy(this);let c=1/a,l=1/o,u=1/s;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=l,ir.elements[5]*=l,ir.elements[6]*=l,ir.elements[8]*=u,ir.elements[9]*=u,ir.elements[10]*=u,t.setFromRotationMatrix(ir),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=mt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new K,ir=new nr,ar=new K(0,0,0),or=new K(1,1,1),sr=new K,cr=new K,lr=new K,ur=new nr,dr=new cn,fr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ur.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ur,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dr.setFromEuler(this),this.setFromQuaternion(dr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER=`XYZ`;var pr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mr=0,hr=new K,gr=new cn,_r=new nr,vr=new K,yr=new K,br=new K,xr=new cn,Sr=new K(1,0,0),Cr=new K(0,1,0),wr=new K(0,0,1),Tr={type:`added`},Er={type:`removed`},ei={type:`childadded`,child:null},ti={type:`childremoved`,child:null},ni=!0,ri=!0,ii=class e extends xt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Et(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new fr,r=new cn,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nr},normalMatrix:{value:new q}}),this.matrix=new nr,this.matrixWorld=new nr,this.matrixAutoUpdate=ni,this.matrixWorldAutoUpdate=ri,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Sr,e)}rotateY(e){return this.rotateOnAxis(Cr,e)}rotateZ(e){return this.rotateOnAxis(wr,e)}translateOnAxis(e,t){return hr.copy(e).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sr,e)}translateY(e){return this.translateOnAxis(Cr,e)}translateZ(e){return this.translateOnAxis(wr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(yr,vr,this.up):_r.lookAt(vr,yr,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(_r),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,br),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,xr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ni=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ri}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ri=e}};ii.DEFAULT_UP=new K(0,1,0);var ai=class extends ii{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oi={type:`move`},si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},li={h:0,s:0,l:0},ui={h:0,s:0,l:0};function di(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=en(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=di(i,r,e+1/3),this.g=di(i,r,e),this.b=di(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=ci[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return J.workingToColorSpace(fi.copy(this),e),Math.round(W(fi.r*255,0,255))*65536+Math.round(W(fi.g*255,0,255))*256+Math.round(W(fi.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(fi.copy(this),t);let n=fi.r,r=fi.g,i=fi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=ut){J.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,r=fi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ui),li.s===0&&(li.h=ui.h),ui.s===0&&(ui.h=li.h);let n=tn(li.h,ui.h,t),r=tn(li.s,ui.s,t),i=tn(li.l,ui.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new Y;Y.NAMES=ci;var pi=class extends ii{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new K,hi=new K,gi=new K,_i=new K,vi=new K,yi=new K,bi=new K,xi=new K,Si=new K,Ci=new K,wi=new wn,Ti=new wn,Ei=new wn,ea=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),!ga(ha,aa,oa,sa,fa)))return!1;ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return ga(t,aa,oa,sa,fa)?(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ga(t,aa,oa,sa,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new K,new K,new K,new K,new K,new K,new K,new K],ra=new K,ia=new ta,aa=new K,oa=new K,sa=new K,ca=new K,la=new K,ua=new K,da=new K,fa=new K,pa=new K,ma=new K,ha=[1,0,0,0,1,0,0,0,1];function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=new K,va=new G,ya=0,X=class extends xt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ya++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ft,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.round(e*t)}},ba=class extends X{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xa=class extends X{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sa=class extends X{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ca=new ta,wa=new K,Ta=new K,Ea=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ta)),this.expandByPoint(wa.copy(e.center).sub(Ta)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eo=0,to=new nr,no=new ii,ro=new K,io=new ta,ao=new ta,oo=new K,so=new K,co=new K,lo=class e extends xt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=Et(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xa:ba)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return to.makeRotationFromQuaternion(e),this.applyMatrix4(to),this}rotateX(e){return to.makeRotationX(e),this.applyMatrix4(to),this}rotateY(e){return to.makeRotationY(e),this.applyMatrix4(to),this}rotateZ(e){return to.makeRotationZ(e),this.applyMatrix4(to),this}translate(e,t,n){return to.makeTranslation(e,t,n),this.applyMatrix4(to),this}scale(e,t,n){return to.makeScale(e,t,n),this.applyMatrix4(to),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,io.min),co.addVectors(this.boundingBox.max,io.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(io.min),this.boundingBox.expandByPoint(io.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(io.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(io.min,ao.min),co.addVectors(io.max,ao.max),io.expandByPoint(so),io.expandByPoint(co)):(io.expandByPoint(ao.min),io.expandByPoint(ao.max))}io.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)oo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(oo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)oo.fromBufferAttribute(a,t),o&&(ro.fromBufferAttribute(e,t),oo.add(ro)),r=Math.max(r,n.distanceToSquared(oo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new X(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new X(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oo.fromBufferAttribute(e,t),oo.normalize(),e.setXYZ(t,oo.x,oo.y,oo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new X(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ft,this.updateRanges=[],this.version=0,this.uuid=Et()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Et()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var po=new K,mo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:rn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix4(e),this.setXYZ(t,po.x,po.y,po.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyNormalMatrix(e),this.setXYZ(t,po.x,po.y,po.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.transformDirection(e),this.setXYZ(t,po.x,po.y,po.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_t(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new X(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_t(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.data.array):Math.round(e*t)}},ho=new K,go=new K,_o=new q,vo=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends xt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=Et(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=V,this.stencilZFail=V,this.stencilZPass=V,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new K,So=new K,Co=new K,wo=new K,e=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,L=k-ee*A,re=j-P*N,ie=M-ee*N,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new nr,ts=new e,ns=new Ea,rs=new K,is=new K,as=new K,os=new K,ss=new K,cs=new K,ls=new K,us=new G,ds=new G,fs=new G,ps=new wn,ms=new wn,hs=new K,gs=new K,_s=class extends ii{constructor(e=new lo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new K;ea.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new G().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new G().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new K().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ea.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=class extends Cn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yl,l=yl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends X{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new Ea,Ss=new G(.5,.5),Cs=new K,ws=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){return xs.center.set(0,0,0),xs.radius=.7071067811865476+Ss.distanceTo(e.center),xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cs.x=r.normal.x>0?e.max.x:e.min.x,Cs.y=r.normal.y>0?e.max.y:e.min.y,Cs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ts=new nr,Es=class e{constructor(){this.coordinateSystem=mt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ts.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ws),n[e].setFromProjectionMatrix(Ts,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ws),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ec=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tc=new nr,nc=new e,rc=new Ea,ic=new K,ac=class extends ii{constructor(e=new lo,t=new ec){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),rc.radius+=i,e.ray.intersectsSphere(rc)===!1)return;tc.copy(r).invert(),nc.copy(e.ray).applyMatrix4(tc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ic.fromBufferAttribute(l,n),oc(ic,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ic.fromBufferAttribute(l,a),oc(ic,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oc(e,t,n,r,i,a,o){let s=nc.distanceSqToPoint(e);if(s<n){let n=new K;nc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sc=class extends Cn{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},cc=class extends sc{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Sc,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lc=class extends sc{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},uc=class extends Cn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends Cn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class extends Cn{constructor(e,t,n=m,r,i,a,o=yl,s=yl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=m,n=301,r,i,a=yl,o=yl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sa(u,3)),this.setAttribute(`normal`,new Sa(d,3)),this.setAttribute(`uv`,new Sa(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=class e extends lo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Sa(i,3)),this.setAttribute(`normal`,new Sa(i.slice(),3)),this.setAttribute(`uv`,new Sa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vc=class e extends _c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yc=class e extends lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bc=class e extends lo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cc(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=xc(e[n]);for(let e in r)t[e]=r[e]}return t}function Cc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var Tc={clone:xc,merge:t},Ec=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,el=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tl=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ec,this.fragmentShader=el,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends tl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rl=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ol(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cl=class extends sl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ll=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ul=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends sl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ml(n,t,g,y,r);i[p]=fl(x,o,_,b,m)}return i}};function fl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ml(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ol(e.settings)&&(n.settings={inTangents:al(e.settings.inTangents,Array),outTangents:al(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ol(this.settings)&&(gl(this.settings.inTangents,e),gl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ol(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ol(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _l(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hl.prototype.ValueTypeName=``,hl.prototype.TimeBufferType=Float32Array,hl.prototype.ValueBufferType=Float32Array,hl.prototype.DefaultInterpolation=it;var n=class extends hl{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=rt,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var bl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName=`number`;var xl=class extends sl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName=`quaternion`,Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends hl{constructor(e,t,n){super(e,t,n)}};Cl.prototype.ValueTypeName=`string`,Cl.prototype.ValueBufferType=Array,Cl.prototype.DefaultInterpolation=rt,Cl.prototype.InterpolantFactoryMethodLinear=void 0,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName=`vector`;var Tl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(El(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!El(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function El(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var eu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},tu=class{constructor(e){this.manager=e===void 0?eu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nu={},ru=class extends Error{constructor(e,t){super(e),this.response=t}},iu=class extends tu{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Tl.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(nu[e]!==void 0){nu[e].push({onLoad:t,onProgress:n,onError:r});return}nu[e]=[],nu[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&H(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=nu[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ru(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Tl.add(`file:${e}`,t);let n=nu[e];delete nu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=nu[e];if(n===void 0)throw this.manager.itemError(e),t;delete nu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},au=new K,ou=new cn,su=new K,cu=class extends ii{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nr,this.projectionMatrix=new nr,this.projectionMatrixInverse=new nr,this.coordinateSystem=mt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(au,ou,su),su.x===1&&su.y===1&&su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,ou,su.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(au,ou,su),su.x===1&&su.y===1&&su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,ou,su.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lu=new K,uu=new G,du=new G,fu=class extends cu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tt*2*Math.atan(Math.tan(wt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lu.x,lu.y).multiplyScalar(-e/lu.z),lu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lu.x,lu.y).multiplyScalar(-e/lu.z)}getViewSize(e,t){return this.getViewBounds(e,uu,du),t.subVectors(du,uu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pu=class extends cu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mu=class extends lo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hu=-90,gu=1,_u=class extends ii{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fu(hu,gu,e,t);r.layers=this.layers,this.add(r);let i=new fu(hu,gu,e,t);i.layers=this.layers,this.add(i);let a=new fu(hu,gu,e,t);a.layers=this.layers,this.add(a);let o=new fu(hu,gu,e,t);o.layers=this.layers,this.add(o);let s=new fu(hu,gu,e,t);s.layers=this.layers,this.add(s);let c=new fu(hu,gu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vu=class extends fu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yu=RegExp(`[\\[\\]\\.:\\/]`,`g`),bu=`[^\\[\\]\\.:\\/]`,xu=`((?:WC+[\\/:])*)`.replace(`WC`,bu),Su=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bu),Cu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bu),wu=RegExp(`^`+xu+`([^\\[\\]:\\/]+)?`+Su+Cu+`$`),Tu=[`material`,`materials`,`bones`,`map`],Eu=[`__proto__`,`constructor`,`prototype`],ed=class{constructor(e,t,n){let r=n||td.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},td=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yu,``)}static parseTrackName(e){let t=wu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Eu.includes(r)||Eu.includes(n.objectIndex)||Eu.includes(i)||Eu.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};td.Composite=ed,td.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},td.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},td.prototype.GetterByBindingType=[td.prototype._getValue_direct,td.prototype._getValue_array,td.prototype._getValue_arrayElement,td.prototype._getValue_toArray],td.prototype.SetterByBindingTypeAndVersioning=[[td.prototype._setValue_direct,td.prototype._setValue_direct_setNeedsUpdate,td.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[td.prototype._setValue_array,td.prototype._setValue_array_setNeedsUpdate,td.prototype._setValue_array_setMatrixWorldNeedsUpdate],[td.prototype._setValue_arrayElement,td.prototype._setValue_arrayElement_setNeedsUpdate,td.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[td.prototype._setValue_fromArray,td.prototype._setValue_fromArray_setNeedsUpdate,td.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var nd=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),rd=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&H(`DataUtils.toHalfFloat(): Value out of range.`),e=W(e,-65504,65504),nd.floatView[0]=e;let t=nd.uint32View[0],n=t>>23&511;return nd.baseTable[n]+((t&8388607)>>nd.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return nd.uint32View[0]=nd.mantissaTable[nd.offsetTable[t]+(e&1023)]+nd.exponentTable[t],nd.floatView[0]}(e)}};function id(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case L:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ad(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function od(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},sd=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new tl({name:`CubemapFromEquirect`,uniforms:xc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new _u(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _u(1,10,null),this._boxMesh=new _s(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ld(e,t,n){return new sd(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function ud(e,t,n){return new tl({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function dd(e){return ud(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fd(e){return ud(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pd=256,md=256,hd=512,gd=class{constructor(e){this._cubeMapGenerator=new cd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),pd),s=Math.min(2*a,md),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ld(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ud(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),md),hd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ld(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},_d={basic:{uniforms:t([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:t([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:t([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:t([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:t([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:t([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:t([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:t([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:t([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:t([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:t([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:t([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:t([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};_d.physical={uniforms:t([_d.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var vd={r:0,b:0,g:0},yd=new nr,bd=new q;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(vd,wc(e)),n.buffers.color.setClear(vd.r,vd.g,vd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new hc(1,1,1),new tl({name:`BackgroundCubeMaterial`,uniforms:xc(_d.backgroundCube.uniforms),vertexShader:_d.backgroundCube.vertexShader,fragmentShader:_d.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=J.getTransfer(i.colorSpace)!==B,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new yc(2,2),new tl({name:`BackgroundMaterial`,uniforms:xc(_d.background.uniforms),vertexShader:_d.background.vertexShader,fragmentShader:_d.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==B,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ed=256,ef=3,tf=20,nf=256,rf=16,af=3,of=new K,sf=new Y,cf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=of}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sf));let h=new _u(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ld(e,!1,!1),n=Math.log2(e)-ef;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ud(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ud(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-af)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ud(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sd(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&yt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function df(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xa:ba)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ff(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function mf(e,t,n){let r=new WeakMap,i=new wn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new er(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _f(e,t,n,r,i,a){let o=new En(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lo;u.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2));let d=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new pu(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new En(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new En(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vf=new Cn,yf=new fc(1,1),bf=new pc(1),xf=new er,Sf=new tr,Cf=new uc,wf=[],Tf=[],Ef=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function np(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wf[i];if(a===void 0&&(a=new Float32Array(i),wf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ip(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ap(e,t){let n=Tf[t];n===void 0&&(n=new Int32Array(t),Tf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function op(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2fv(this.addr,t),ip(n,t)}}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rp(n,t))return;e.uniform3fv(this.addr,t),ip(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4fv(this.addr,t),ip(n,t)}}function up(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;tp.set(r),e.uniformMatrix2fv(this.addr,!1,tp),ip(n,r)}}function dp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;ep.set(r),e.uniformMatrix3fv(this.addr,!1,ep),ip(n,r)}}function fp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;Ef.set(r),e.uniformMatrix4fv(this.addr,!1,Ef),ip(n,r)}}function pp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2iv(this.addr,t),ip(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3iv(this.addr,t),ip(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4iv(this.addr,t),ip(n,t)}}function _p(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2uiv(this.addr,t),ip(n,t)}}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3uiv(this.addr,t),ip(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4uiv(this.addr,t),ip(n,t)}}function xp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf,n.setTexture2D(t||a,i)}function Cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sf,i)}function wp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf,n.setTextureCube(t||a,i)}function Tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xf,i)}function Ep(e,t){e.uniform1fv(this.addr,t)}function em(e,t){let n=np(t,this.size,2);e.uniform2fv(this.addr,n)}function tm(e,t){let n=np(t,this.size,3);e.uniform3fv(this.addr,n)}function nm(e,t){let n=np(t,this.size,4);e.uniform4fv(this.addr,n)}function rm(e,t){let n=np(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function im(e,t){let n=np(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function am(e,t){let n=np(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function om(e,t){e.uniform1iv(this.addr,t)}function sm(e,t){e.uniform2iv(this.addr,t)}function cm(e,t){e.uniform3iv(this.addr,t)}function lm(e,t){e.uniform4iv(this.addr,t)}function um(e,t){e.uniform1uiv(this.addr,t)}function dm(e,t){e.uniform2uiv(this.addr,t)}function fm(e,t){e.uniform3uiv(this.addr,t)}function pm(e,t){e.uniform4uiv(this.addr,t)}function mm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sf,a[e])}function gm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _m(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xf,a[e])}var vm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return op;case 35664:return sp;case 35665:return cp;case 35666:return lp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return hp;case 35669:case 35673:return gp;case 5125:return _p;case 36294:return vp;case 36295:return yp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}(t.type)}},ym=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Ep;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return rm;case 35675:return im;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return sm;case 35668:case 35672:return cm;case 35669:case 35673:return lm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}(t.type)}},bm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xm=/(\w+)(\])?(\[|\.)?/g;function Sm(e,t){e.seq.push(t),e.map[t.id]=t}function Cm(e,t,n){let r=e.name,i=r.length;for(xm.lastIndex=0;;){let a=xm.exec(r),o=xm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sm(n,l===void 0?new vm(s,e,t):new ym(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bm(s),Sm(n,e)),n=e}}}var wm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Em=37297,eh=0,th=new q;function nh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var rh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ih=new K;function ah(e){return e!==``}function oh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ch=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(e){return e.replace(ch,uh)}function uh(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lh(n)}var dh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(e){return e.replace(dh,ph)}function ph(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gh={302:`ENVMAP_MODE_REFRACTION`},_h={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_h[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ah).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ah).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ah).join(`
`)).length>0&&(g+=`
`)):(h=[mh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ah).join(`
`),g=[mh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rh[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){J._getMatrix(th,J.workingColorSpace,e);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case B:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(ih),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ih.x.toFixed(4)}, ${ih.y.toFixed(4)}, ${ih.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ah).join(`
`)),o=lh(o),o=oh(o,n),o=sh(o,n),s=lh(s),s=oh(s,n),s=sh(s,n),o=fh(o),s=fh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tm(i,i.VERTEX_SHADER,v),x=Tm(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nh(i,b,`vertex`),n=nh(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wm(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Em)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yh=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=yh++,this.code=e,this.usedTimes=0}};function Sh(e,t,n,r,i,a){let o=new pr,s=new bh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_d[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?lt.length-1:null,envMapSize:I?lt[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_d[t];n=Tc.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ch(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Th(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eh(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wh),r.length>1&&r.sort(t||Th),i.length>1&&i.sort(t||Th)}}}function eg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Eh,e.set(t,[i])):n>=r.length?(i=new Eh,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var ng=0;function rg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ig(e){let t=new tg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new nr,o=new nr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(rg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ng++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ag(e){let t=new ig(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function og(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ag(e),t.set(n,[a])):r>=i.length?(a=new ag(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],ug=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],dg=new nr,fg=new K,pg=new K;function mg(e,t,n){let r=new ws,i=new G,a=new G,s=new wn,c=new rl,l=new il,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new tl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:sg,fragmentShader:cg}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new lo;v.setAttribute(`position`,new X(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _s(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){H(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new En(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new fc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl}else u.isPointLight?(f.map=new sd(i.x),f.map.depthTexture=new pc(i.x,m)):(f.map=new En(i.x,i.y),f.map.depthTexture=new fc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fg.setFromMatrixPosition(u.matrixWorld),e.position.copy(fg),pg.copy(e.position),pg.add(lg[t]),e.up.copy(ug[t]),e.lookAt(pg),e.updateMatrixWorld(),n.makeTranslation(-fg.x,-fg.y,-fg.z),dg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(dg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new En(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hg(e,t){let n=new function(){let t=!1,n=new wn,r=null,i=new wn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=bt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new wn().fromArray(ee),I=new wn().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gg(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new G,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):ht(`canvas`)}function C(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dt:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){ee(e.target)}function P(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=J.getPrimaries(J.workingColorSpace),r=i.colorSpace===``?null:J.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[To]:e.REPEAT,[Sc]:e.CLAMP_TO_EDGE,[vl]:e.MIRRORED_REPEAT},ie={[yl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&yt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=yl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:yl),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=i.colorSpace===``?null:J.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=_e(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=id(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=id(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(l.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}y.clear(),g.clear()}}function _g(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`,bg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tl({vertexShader:vg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new yc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xg=class extends xt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new bg,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,j=new fu;j.viewport=new wn;let M=new fu;M.viewport=new wn;let N=[j,M],P=new vu,ee=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new En(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new En(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;L(P,i);for(let e=0;e<a.length;e++)L(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Tt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new ad;ie.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new fu,o.layers.enable(n),o.viewport=new wn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Sg=new nr,Cg=new q;Cg.set(-1,0,0,0,1,0,0,0,1);function wg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Tg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e_=null,t_=class{constructor(e={}){let{canvas:t=function(){let e=ht(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=ut;let oe=0,se=0,ce=null,le=-1,ue=null,de=new wn,fe=new wn,pe=null,me=new Y(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new wn(0,0,ge,_e),Se=new wn(0,0,ge,_e),Ce=!1,we=new ws,Te=new Es,Ee=!1,et=!1,tt=new nr,nt=new K,rt=new wn,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,dt,B,V,ft,pt,gt,vt,yt,bt,xt,St,Ct,wt,Tt,Et,W,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,G,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),U(`WebGLRenderer: `+e.message),e}function an(){ct=new uf(R),ct.init(),tn=new _g(R,ct),lt=new wd(R,ct,e,tn),z=new hg(R,ct),lt.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),dt=new pf(R),B=new Ch,V=new gg(R,ct,z,B,lt,tn,dt),ft=new lf(I),pt=new od(R),nn=new Sd(R,pt),gt=new df(R,pt,dt,nn),vt=new hf(R,gt,pt,nn,dt),Et=new mf(R,lt,V),Ct=new Td(B),yt=new Sh(I,ft,ct,lt,nn,Ct),bt=new wg(I,B),xt=new eg,St=new og(ct),Tt=new xd(I,ft,z,vt,S,u),wt=new mg(I,vt,lt),rn=new Tg(R,dt,lt,z),W=new Cd(R,ct,dt),en=new ff(R,ct,dt),dt.programs=yt.programs,I.capabilities=lt,I.extensions=ct,I.properties=B,I.renderLists=xt,I.shadowMap=wt,I.state=z,I.info=dt}C!==1009&&(F=new _f(C,t.width,t.height,s,r,i));let on=new xg(I,R);function sn(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),ne=!0}function G(){_t(`WebGLRenderer: Context Restored.`),ne=!1;let e=dt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;an(),dt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function cn(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function un(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ee===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.xr=on,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){on.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,G,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),F!==null&&F.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),V.dispose(),B.dispose(),ft.dispose(),vt.dispose(),gt.dispose(),nn.dispose(),rn.dispose(),yt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,dn),on.removeEventListener(`sessionend`,fn),pn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),V.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:J.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ft.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=P.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===yn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):bn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,V),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Et.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(e_===null&&(e_=new ys(Eg,16,16,k,g),e_.name=`DFG_LUT`,e_.minFilter=o,e_.magFilter=o,e_.wrapS=Sc,e_.wrapT=Sc,e_.generateMipmaps=!1,e_.needsUpdate=!0),e_)),E){if(O.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&bt.refreshFogUniforms(A,a),bt.refreshMaterialUniforms(A,r,ve,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}wm.upload(R,xn(b),A,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wm.upload(R,xn(b),A,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nn.setup(i,r,c,n,l);let _,v=W;if(l!==null&&(_=pt.get(l),(v=en).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pt.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),P=St.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),L!==null&&L.updateLights(P.state.lightsArray),et=this.localClippingEnabled,(Ee=Ct.init(this.clippingPlanes,et))===!0&&Ct.setGlobalState(this.clippingPlanes,t),L!==null&&wt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),P=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let q=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new ad;function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=vt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,rt.z,s,t)}}else a.visible&&N.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ee===!0&&Ct.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new En(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),at&&Tt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ee===!0&&Ct.setGlobalState(I.clippingPlanes,r),_n(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=it);let r=B.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=yt.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}pn.setAnimationLoop(function(e){q&&q(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){q=e,on.setAnimationLoop(e),e===null?pn.stop():pn.start()},on.addEventListener(`sessionstart`,dn),on.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),P=St.get(e,te.length),P.init(t),P.state.textureUnits=V.getTextureUnits(),te.push(P),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,mt,t.reversedDepth),et=this.localClippingEnabled,Ee=Ct.init(this.clippingPlanes,et),N=xt.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,I.sortObjects)}mn(e,t,0,I.sortObjects),N.finish(),L!==null&&L.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(ye,be),(at=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&Tt.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ct.beginShadows();let i=P.state.shadowsArray;if(wt.render(i,e,t),Ee===!0&&Ct.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(N,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),at&&Tt.render(e),hn(N,e,t)}ce!==null&&se===0&&(V.updateMultisampleRenderTarget(ce),V.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),nn.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(P=te[te.length-1],V.setTextureUnits(P.state.textureUnits),Ee===!0&&Ct.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},n_=7,r_=[[392,494],[415,523],[349,440],[466,587],[370,466],[440,554]],i_=[[155,196],[185,233],[131,165]],a_=(e,t)=>e+Math.random()*(t-e),o_=class{ctx=null;master;motors=[];motorGain;motorFilter;hissGain;hissFilter;roarGain;windGain;windFilter;noise;rpm=0;street;echo;beds=[];voices=[];clock=0;horn=2;siren=14;works=25;brake=0;beepIn=0;heard={horns:0,sirens:0};start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext({latencyHint:`interactive`});this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();this.master.connect(t).connect(e.destination);let n=e.sampleRate*3;this.noise=e.createBuffer(1,n,e.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;this.motorFilter=e.createBiquadFilter(),this.motorFilter.type=`lowpass`,this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motorFilter.connect(this.motorGain).connect(this.master);for(let t of[1,1.013,.988,1.024]){let n=e.createOscillator();n.type=`sawtooth`;let r=e.createOscillator();r.type=`triangle`;let i=e.createGain();i.gain.value=.16;let a=e.createGain();a.gain.value=.2,n.connect(i).connect(this.motorFilter),r.connect(a).connect(this.motorFilter),n.start(),r.start(),this.motors.push({osc:n,sub:r,ratio:t})}[this.hissGain,this.hissFilter]=this.loop(`bandpass`,2600,.8,this.master),[this.roarGain]=this.loop(`lowpass`,210,.5,this.master),[this.windGain,this.windFilter]=this.loop(`bandpass`,400,.5,this.master),this.city(e)}loop(e,t,n,r){let i=this.ctx,a=i.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=i.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let s=i.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(r),a.start(0,Math.random()*2.5),[s,o]}city(e){this.street=e.createGain(),this.street.gain.value=0,this.street.connect(this.master);let t=Math.floor(e.sampleRate*2.1),n=e.createBuffer(2,t,e.sampleRate);for(let r=0;r<2;r++){let i=n.getChannelData(r),a=0;for(let n=0;n<t;n++){let t=n/e.sampleRate;a+=(Math.random()*2-1-a)*(.5*Math.exp(-t*1.6)+.04),i[n]=a*Math.exp(-t*2.9)*(t<.012?0:1)}}let r=e.createConvolver();r.buffer=n,this.echo=e.createGain(),this.echo.gain.value=.9,this.echo.connect(r).connect(this.street);for(let[e,t,n,r]of[[`lowpass`,150,.4,1.15],[`bandpass`,320,.5,.5],[`bandpass`,900,.45,.17],[`bandpass`,1900,.6,.045]]){let[i]=this.loop(e,t,n,this.street);this.beds.push({gain:i,level:r,at:1,phase:Math.random()*9,rate:a_(.09,.3)})}for(let t=0;t<n_;t++){let t=e.createStereoPanner();t.connect(this.street);let[n,r]=this.loop(`bandpass`,700,.7,t),i=e.createOscillator(),a=e.createBiquadFilter(),o=e.createGain();i.type=`sawtooth`,i.frequency.value=50,a.type=`lowpass`,a.frequency.value=260,o.gain.value=0,i.connect(a).connect(o).connect(t),i.start(),this.voices.push({id:-1,tyre:r,tyreGain:n,osc:i,engine:a,engineGain:o,pan:t,v:0})}}suspend(){this.ctx?.suspend()}update(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime,i=t.running?Math.sqrt(Math.max(t.thrust,.12)):0;this.rpm+=(i-this.rpm)*Math.min(1,e*12);let a=this.rpm,[o,s,c,l,u,d,f]=t.craft===`f16`?[700+420*a,2.03,2600,.02*a,.16*a*a,900,.85*a*a]:t.craft===`doppeldecker`?[38+34*a,2.01,260+420*a,.34*a,.02*a,1500,.14*a]:[60+125*a,3.01,500+1500*a,.2*a,.035*a*a,2600,0];for(let e of this.motors)e.osc.frequency.setTargetAtTime(o*e.ratio,r,.02),e.sub.frequency.setTargetAtTime(o*e.ratio*s,r,.02);this.motorFilter.frequency.setTargetAtTime(c,r,.03),this.motorGain.gain.setTargetAtTime(l,r,.03),this.hissGain.gain.setTargetAtTime(u,r,.04),this.hissFilter.frequency.setTargetAtTime(d,r,.05),this.roarGain.gain.setTargetAtTime(f,r,.06);let p=t.running?Math.min(t.speed/35,1.4):0;this.windGain.gain.setTargetAtTime(p*p*.42,r,.1),this.windFilter.frequency.setTargetAtTime(250+900*p,r,.1),this.master.gain.setTargetAtTime(t.volume,r,.1),this.streets(e,r,t)}streets(e,t,n){this.clock+=e,this.street.gain.setTargetAtTime(n.city,t,.2);let r=1/(1+Math.max(n.altitude,0)/70);if(this.beds.forEach((e,n)=>{let i=1+.28*Math.sin(this.clock*e.rate+e.phase)+.14*Math.sin(this.clock*e.rate*2.7+e.phase*2);e.gain.gain.setTargetAtTime(e.level*i*(n<2?.1+.5*r:.65*r),t,.4)}),n.cars&&this.pass(t,n.cars,n.yaw),!n.running||!n.cars)return;let i=n.cars;if(this.clock>this.horn){this.horn=this.clock+a_(1.2,7)+Math.max(0,n.altitude-60)/40;let e=i.filter(e=>e.v<1),r=e.length&&Math.random()<.7?e:i;r.length&&this.honk(r[Math.floor(Math.random()*r.length)],n.yaw,t)}this.clock>this.siren&&(this.siren=this.clock+a_(40,85),this.wail(t,r)),this.clock>this.works&&(this.works=this.clock+a_(50,110),this.hammer(t,r))}place(e,t,n,r,i){let a=Math.hypot(e,t,n),o=(e*Math.cos(r)-n*Math.sin(r))/Math.max(a,1);return{pan:Math.max(-.9,Math.min(.9,o)),gain:1/(1+(a/i)**1.6)}}pass(e,t,n){let r=t.slice(0,n_),i=this.voices.filter(e=>!r.some(t=>t.id===e.id));for(let t of r){let r=this.voices.find(e=>e.id===t.id),a=!r;if(!(r||=i.pop()))continue;a&&(r.id=t.id,r.v=t.v);let{pan:o,gain:s}=this.place(t.x,t.y,t.z,n,t.kind?15:10),c=t.kind?1.5:1,l=Math.min(t.v/12,1.2),u=a?.35:.12;r.pan.pan.setTargetAtTime(o,e,.1),r.tyreGain.gain.setTargetAtTime(s*l*1.1*c,e,u),r.tyre.frequency.setTargetAtTime(420+520*l,e,.15);let d=t.v/5,f=t.v<.5?.25:.4+.6*(d-Math.floor(d));r.osc.frequency.setTargetAtTime((t.kind?26:38)+(t.kind?38:62)*f,e,.12),r.engine.frequency.setTargetAtTime(140+330*f,e,.12),r.engineGain.gain.setTargetAtTime(s*.34*c*(.5+.5*f),e,u),t.kind&&r.v>1.2&&t.v<.6&&e>this.brake&&(this.brake=e+1.5,this.puff(e,o,s)),r.v=t.v}for(let t of i)t.id=-1,t.tyreGain.gain.setTargetAtTime(0,e,.25),t.engineGain.gain.setTargetAtTime(0,e,.25)}spot(e,t){let n=this.ctx.createStereoPanner(),r=this.ctx.createGain();return n.pan.value=e,r.gain.value=t,n.connect(this.street),n.connect(r).connect(this.echo),n}honk(e,t,n){let r=this.ctx,{pan:i,gain:a}=this.place(e.x,e.y,e.z,t,42);if(a<.02)return;this.heard.horns++;let o=e.kind?i_[e.id%i_.length]:r_[e.id%r_.length],s=this.spot(i,.7),c=r.createGain(),l=r.createBiquadFilter();l.type=`lowpass`,l.frequency.value=900+2600*a,c.gain.value=0,l.connect(c).connect(s);let u=Math.random(),d=u<.45?[a_(.12,.3)]:u<.75?[.13,.16]:u<.9?[a_(.7,1.5)]:[.16,.14,.6],f=n+.02,p=.3*a;for(let e of d)c.gain.setValueAtTime(0,f),c.gain.linearRampToValueAtTime(p,f+.012),c.gain.setValueAtTime(p,f+e),c.gain.linearRampToValueAtTime(0,f+e+.05),f+=e+.13;for(let e of o)for(let t of[`sawtooth`,`square`]){let i=r.createOscillator();i.type=t,i.frequency.value=e*(t===`square`?1.004:1),i.connect(l),i.start(n),i.stop(f+.1)}}wail(e,t){let n=this.ctx,r=a_(20,30),i=Math.floor(r*24);this.heard.sirens++;let a=new Float32Array(i),o=new Float32Array(i),s=new Float32Array(i),c=Math.random()<.5?1:-1,l=a_(60,170);for(let e=0;e<i;e++){let n=e/i*r,u=(n-r*.5)*17,d=Math.hypot(u,l),f=n%13>9.5,p=f?n/.32%1:n/4.4%1,m=640*2.25**(f?1-p:p<.45?p/.45:1-(p-.45)/.55);a[e]=m*(343/(343+17*u/d)),o[e]=.3*(.35+.65*t)*Math.min(1,e/40,(i-1-e)/40)/(1+(d/110)**1.7),s[e]=Math.max(-.85,Math.min(.85,c*u/d))}let u=n.createOscillator(),d=n.createBiquadFilter(),f=n.createGain(),p=this.spot(0,.9);u.type=`sawtooth`,d.type=`lowpass`,d.frequency.value=2300,f.gain.value=0,u.connect(d).connect(f).connect(p),u.frequency.setValueCurveAtTime(a,e+.05,r),f.gain.setValueCurveAtTime(o,e+.05,r),p.pan.setValueCurveAtTime(s,e+.05,r),u.start(e),u.stop(e+r+.2)}hammer(e,t){let n=this.ctx,r=n.createBufferSource(),i=n.createBiquadFilter(),a=n.createGain(),o=this.spot(a_(-.7,.7),.8);r.buffer=this.noise,r.loop=!0,i.type=`bandpass`,i.frequency.value=620,i.Q.value=.9,a.gain.value=0,r.connect(i).connect(a).connect(o);let s=e+.05;for(let e=0;e<3;e++){let e=s+a_(1.2,2.8);for(;s<e;s+=1/15)a.gain.setValueAtTime(.2*t,s),a.gain.exponentialRampToValueAtTime(.004,s+.05);s+=a_(.4,1.1)}r.start(e),r.stop(s)}puff(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createBiquadFilter(),o=r.createGain();i.buffer=this.noise,a.type=`highpass`,a.frequency.value=2400,o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.3*n+2e-4,e+.03),o.gain.exponentialRampToValueAtTime(1e-4,e+.7),i.connect(a).connect(o).connect(this.spot(t,.3)),i.start(e,Math.random()*2,.8)}hit(e){let t=this.ctx;if(!t)return;let n=t.createBufferSource();n.buffer=this.noise;let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(3200*e+500,t.currentTime),r.frequency.exponentialRampToValueAtTime(120,t.currentTime+.35);let i=t.createGain();i.gain.setValueAtTime(.9*e,t.currentTime),i.gain.exponentialRampToValueAtTime(.001,t.currentTime+.15+.5*e),n.connect(r).connect(i).connect(this.master),n.start(0,Math.random()*2,.8)}shatter(e,t){let n=this.ctx;if(this.hit(1),!n)return;let r=n.currentTime;if(t){let e=n.createBufferSource(),t=n.createBiquadFilter(),i=n.createGain();e.buffer=this.noise,e.loop=!0,t.type=`lowpass`,t.frequency.setValueAtTime(1400,r),t.frequency.exponentialRampToValueAtTime(70,r+2.6),i.gain.setValueAtTime(1.6,r),i.gain.exponentialRampToValueAtTime(.001,r+3),e.connect(t).connect(i).connect(this.master),e.start(r),e.stop(r+3.1)}for(let t=0;t<(e?5:16);t++){let i=r+(e?.05+t*.09:.02+Math.random()**2*1.5),a=Math.exp(-(i-r)*1.6),o=n.createBufferSource(),s=n.createBiquadFilter(),c=n.createGain();o.buffer=this.noise,s.type=`bandpass`,s.frequency.value=e?a_(300,1100):a_(1400,6500),s.Q.value=e?1:a_(4,16),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime((e?.35:1.1)*a*a_(.4,1)+.001,i+.004),c.gain.exponentialRampToValueAtTime(1e-4,i+(e?.4:a_(.04,.14))),o.connect(s).connect(c).connect(this.master),o.start(i,Math.random()*2,.6)}}shot(e){let t=this.ctx;if(!t)return;let n=t.currentTime,r=e?.13:.07,i=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();i.buffer=this.noise,a.type=`bandpass`,a.frequency.setValueAtTime(e?1100:2400,n),a.frequency.exponentialRampToValueAtTime(e?260:700,n+r),a.Q.value=.7,o.gain.setValueAtTime(e?.75:.45,n),o.gain.exponentialRampToValueAtTime(.001,n+r),i.connect(a).connect(o).connect(this.master),i.start(n,Math.random()*2,r+.02);let s=t.createOscillator(),c=t.createGain();s.type=`triangle`,s.frequency.setValueAtTime(e?170:420,n),s.frequency.exponentialRampToValueAtTime(e?55:130,n+r),c.gain.setValueAtTime(e?.4:.2,n),c.gain.exponentialRampToValueAtTime(.001,n+r),s.connect(c).connect(this.master),s.start(n),s.stop(n+r+.02)}pop(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime+Math.min(e/1500,.2),i=.35+.65/(1+e/70),a=n.createBufferSource(),o=n.createBiquadFilter(),s=n.createGain();a.buffer=this.noise,o.type=`highpass`,o.frequency.value=700,s.gain.setValueAtTime(1.1*i,r),s.gain.exponentialRampToValueAtTime(.001,r+.09),a.connect(o).connect(s).connect(this.master),a.start(r,Math.random()*2,.12);let c=t?[[1318,.07,.3],[1760,.15,.3],[2637,.23,.55]]:[[880,.05,.14]];for(let[e,t,i]of c){let a=n.createOscillator(),o=n.createGain();a.type=`sine`,a.frequency.value=e,o.gain.setValueAtTime(1e-4,r+t),o.gain.exponentialRampToValueAtTime(.16,r+t+.01),o.gain.exponentialRampToValueAtTime(1e-4,r+t+i),a.connect(o).connect(this.master),a.start(r+t),a.stop(r+t+i+.02)}}whoosh(){let e=this.ctx;if(!e)return;let t=e.currentTime,n=e.createBufferSource(),r=e.createBiquadFilter(),i=e.createGain();n.buffer=this.noise,n.loop=!0,r.type=`bandpass`,r.Q.value=.6,r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(1700,t+.4),r.frequency.exponentialRampToValueAtTime(500,t+2.2),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.7,t+.12),i.gain.exponentialRampToValueAtTime(1e-4,t+2.4),n.connect(r).connect(i).connect(this.master),n.start(t),n.stop(t+2.5)}alarm(e,t){let n=this.ctx;if(!n||!t){this.beepIn=0;return}if((this.beepIn-=e)>0)return;this.beepIn=t;let r=n.createOscillator(),i=n.createGain(),a=n.currentTime;r.type=`square`,r.frequency.value=2650,i.gain.setValueAtTime(.05,a),i.gain.setValueAtTime(.05,a+.09),i.gain.linearRampToValueAtTime(0,a+.11),r.connect(i).connect(this.master),r.start(a),r.stop(a+.12)}},s_=class{mesh;mat;value=0;target=0;constructor(){this.mat=new Eo({color:329739,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),this.mesh=new _s(new yc(8,8),this.mat),this.mesh.position.z=-.8,this.mesh.renderOrder=91,this.mesh.frustumCulled=!1}update(e){this.value+=Math.max(-e*3.2,Math.min(e*5,this.target-this.value)),this.mat.opacity=this.value,this.mesh.visible=this.value>.01}},$=class{pos=[];nrm=[];col=[];c=new Y;kind=0;paint(e,t=0){return this.c.setHex(e),this.kind=t,this}vertex(e,t){this.pos.push(...e),this.nrm.push(...t),this.col.push(this.c.r,this.c.g,this.c.b,this.kind)}tri(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=[i*c-a*s,a*o-r*c,r*s-i*o],u=Math.hypot(l[0],l[1],l[2]);if(u<1e-9)return this;let d=[l[0]/u,l[1]/u,l[2]/u];return this.vertex(e,d),this.vertex(t,d),this.vertex(n,d),this}quad(e,t,n,r){return this.tri(e,t,n).tri(e,n,r)}hull(e,t,n,r,i=!0,a=0){let o=(e,t)=>[[a-t[0],e,t[1]],[a+t[0],e,t[1]],[a+t[0],e,t[2]],[a-t[0],e,t[2]]],s=o(e,t),c=o(n,r);for(let e=0;e<4;e++)this.quad(s[(e+1)%4],s[e],c[e],c[(e+1)%4]);return i&&this.quad(c[3],c[2],c[1],c[0]),this}box(e,t,n,r,i,a){let o=[r/2,n-a/2,n+a/2];this.hull(t-i/2,o,t+i/2,o,!0,e);let s=t-i/2;return this.quad([e-o[0],s,o[1]],[e+o[0],s,o[1]],[e+o[0],s,o[2]],[e-o[0],s,o[2]])}tube(e,t=10,n=0){let r=(r,i)=>{let[a,o,s=0,c=1]=e[r],l=i/t*Math.PI*2;return[n+Math.sin(l)*o*c,s+Math.cos(l)*o,a]},i=(n,r)=>{let i=r/t*Math.PI*2,a=e[Math.max(0,n-1)],o=e[Math.min(e.length-1,n+1)],s=new K(Math.sin(i)/(e[n][3]??1),Math.cos(i),-(o[1]-a[1])/Math.max(o[0]-a[0],.01)).normalize();return[s.x,s.y,s.z]},a=(e,t)=>this.vertex(r(e,t),i(e,t));for(let n=0;n+1<e.length;n++)for(let r=0;r<t;r++)e[n][1]>0&&(a(n,r+1),a(n,r),a(n+1,r)),e[n+1][1]>0&&(a(n+1,r+1),a(n,r+1),a(n+1,r));return this}lathe(e,t=10,n=0,r=0){for(let i=0;i+1<e.length;i++){let[a,o]=e[i],[s,c]=e[i+1],l=Math.hypot(s-a,c-o)||1,u=(e,i,u)=>{let d=e/t*Math.PI*2,f=Math.cos(d),p=Math.sin(d);this.vertex([n+f*i,u,r+p*i],[f*(s-a)/l,(o-c)/l,p*(s-a)/l])};for(let e=0;e<t;e++){if(o>0)for(let[t,n,r]of[[e+1,o,a],[e,o,a],[e,c,s]])u(t,n,r);if(c>0)for(let[t,n,r]of[[e+1,o,a],[e,c,s],[e+1,c,s]])u(t,n,r)}}return this}ball(e,t,n,r,i,a,o=10){let s=Math.max(4,o>>1),c=(c,l)=>{let u=c/o*Math.PI*2,d=l/s*Math.PI,f=Math.sin(d)*Math.cos(u),p=-Math.cos(d),m=Math.sin(d)*Math.sin(u),h=Math.hypot(f/r,p/i,m/a);return[[e+f*r,t+p*i,n+m*a],[f/r/h,p/i/h,m/a/h]]};for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=(e,t)=>this.vertex(...c(e,t));e>0&&(n(t+1,e),n(t,e),n(t,e+1)),e<s-1&&(n(t+1,e),n(t,e+1),n(t+1,e+1))}return this}torus(e,t,n,r,i,a=`y`,o=16,s=8){let c=(e,t,n)=>a===`y`?[e,t,n]:a===`x`?[t,n,e]:[n,e,t],l=(a,l)=>{let u=a/o*Math.PI*2,d=l/s*Math.PI*2,f=r+i*Math.cos(d),p=c(f*Math.cos(u),i*Math.sin(d),f*Math.sin(u));this.vertex([e+p[0],t+p[1],n+p[2]],c(Math.cos(d)*Math.cos(u),Math.sin(d),Math.cos(d)*Math.sin(u)))};for(let e=0;e<o;e++)for(let t=0;t<s;t++)for(let[n,r]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])l(e+n,t+r);return this}panel(e,t,n,r,i){let a=(e,t)=>[e[0]+i[0]*t/2,e[1]+i[1]*t/2,e[2]+i[2]*t/2],o=[e,t,n,r].map(e=>a(e,1)),s=[e,t,n,r].map(e=>a(e,-1));this.quad(o[0],o[1],o[2],o[3]).quad(s[3],s[2],s[1],s[0]);for(let e=0;e<4;e++)this.quad(s[e],s[(e+1)%4],o[(e+1)%4],o[e]);return this}wing(e,t,n){for(let r of[1,-1])this.panel([r*e[0],e[1],e[2]],[r*t[0],t[1],t[2]],[r*t[0],t[1],t[2]+t[3]],[r*e[0],e[1],e[2]+e[3]],[0,n,0]);return this}fin(e,t,n,r=0,i=0){return this.panel([r,e[0],e[1]],[r+i,t[0],t[1]],[r+i,t[0],t[1]+t[2]],[r,e[0],e[1]+e[2]],[n,0,0])}rod(e,t,n){let r=new K(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),i=new K(0,1,0);Math.abs(r.y)>.8&&i.set(0,0,1);let a=new K().crossVectors(r,i).normalize().multiplyScalar(n),o=new K().crossVectors(r,a).normalize().multiplyScalar(n),s=(e,t)=>{let n=t%2?o:a,r=t<2?1:-1;return[e[0]+n.x*r,e[1]+n.y*r,e[2]+n.z*r]};for(let n=0;n<4;n++)this.quad(s(e,n),s(e,(n+1)%4),s(t,(n+1)%4),s(t,n));return this}wheel(e,t,n,r,i,a=8){for(let o=0;o<a;o++){let s=o/a*Math.PI*2,c=(o+1)/a*Math.PI*2,l=(a,o)=>[e+a*i/2,t+Math.cos(o)*r,n+Math.sin(o)*r];this.quad(l(-1,s),l(-1,c),l(1,c),l(1,s));let u=Math.sign(e)||1;this.tri([e+u*i/2,t,n],l(u,s),l(u,c))}return this}append(e,t,n=1){for(let r=0;r<e.pos.length;r+=3)this.pos.push((e.pos[r]+t[0])*n,(e.pos[r+1]+t[1])*n,(e.pos[r+2]+t[2])*n);for(let t of e.nrm)this.nrm.push(t);for(let t of e.col)this.col.push(t);return this}smooth(e){let{pos:t,nrm:n}=this,r=t.length/3,i=Math.cos(e*Math.PI/180),a=new Map,o=new Float32Array(r);for(let e=0;e<r;e+=3){let n=e*3,r=t[n+3]-t[n],i=t[n+4]-t[n+1],a=t[n+5]-t[n+2],s=t[n+6]-t[n],c=t[n+7]-t[n+1],l=t[n+8]-t[n+2];o[e]=o[e+1]=o[e+2]=Math.hypot(i*l-a*c,a*s-r*l,r*c-i*s)}for(let e=0;e<r;e++){let n=`${Math.round(t[e*3]*500)}_${Math.round(t[e*3+1]*500)}_${Math.round(t[e*3+2]*500)}`,r=a.get(n);r?r.push(e):a.set(n,[e])}let s=n.slice();for(let e of a.values())for(let t of e){let r=0,a=0,c=0;for(let s of e)n[t*3]*n[s*3]+n[t*3+1]*n[s*3+1]+n[t*3+2]*n[s*3+2]<i||(r+=n[s*3]*o[s],a+=n[s*3+1]*o[s],c+=n[s*3+2]*o[s]);let l=Math.hypot(r,a,c)||1;s[t*3]=r/l,s[t*3+1]=a/l,s[t*3+2]=c/l}return this.nrm=s,this}get triangles(){return this.pos.length/9}into(e){return e.setAttribute(`position`,new Sa(this.pos,3)),e.setAttribute(`normal`,new Sa(this.nrm,3)),e.setAttribute(`aCol`,new Sa(this.col,4)),e}build(){let e=this.into(new lo);return e.computeBoundingSphere(),e}},c_=class{mesh;at;dir;tint;geo=new mu;constructor(e,t,n){e.into(this.geo),this.at=new Float32Array(n*4),this.dir=new Float32Array(n*4),this.tint=new Float32Array(n*4);for(let[e,t]of[[`iPos`,this.at],[`iDir`,this.dir],[`iCol`,this.tint]])this.geo.setAttribute(e,new bs(t,4).setUsage(pt));this.geo.instanceCount=0,this.mesh=new _s(this.geo,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.userData.d=40}set count(e){if(this.geo.instanceCount=e,this.mesh.visible=e>0,e)for(let t of[`iPos`,`iDir`,`iCol`]){let n=this.geo.getAttribute(t);n.clearUpdateRanges(),n.addUpdateRange(0,e*4),n.needsUpdate=!0}}get count(){return this.geo.instanceCount}},l_={drohne:{id:`drohne`,name:`Drohne`,radius:.3,chase:[1.15,.42],eye:[0,0,0],minutes:9,energy:`Akku`,plane:null},f16:{id:`f16`,name:`F-16`,radius:1.9,chase:[17,4.4],eye:[0,.98,-3.75],minutes:8,energy:`Tank`,plane:{min:38,cruise:70,max:120,burner:180,accel:24,turn:.95,bank:1.25,climb:.95,ease:3.4,rates:[1.5,.45,4.2],touch:84,brake:19,stand:1.9,tilt:0}},doppeldecker:{id:`doppeldecker`,name:`Doppeldecker`,radius:1.59,chase:[10.5,2.9],eye:[0,.86,.95],minutes:9,energy:`Tank`,plane:{min:12,cruise:22,max:34,burner:45,accel:7,turn:.85,bank:.85,climb:.7,ease:2.3,rates:[1.2,.6,2.3],touch:27,brake:5.5,stand:1.13,tilt:.24}}},u_=Object.keys(l_),d_=1776928,f_=1.7;function p_(){let e=[],t=(t,n,r,i=!1)=>e.push({kit:t,at:n,r,blade:i});t(new $().paint(d_).box(0,0,0,.075,.006,.2),[0,0,0],.03),t(new $().paint(d_).box(0,0,0,.05,.005,.15).paint(0xff8a1f).box(0,.004,-.03,.03,.004,.05),[0,.035,0],.03),t(new $().paint(0xf2b51c).box(0,0,0,.042,.036,.1).paint(1382170).box(0,.002,.012,.0435,.034,.05).paint(0xc4201c).rod([.01,0,.05],[.02,.012,.1],.003),[0,.06,0],.03),t(new $().paint(2910778).box(0,0,0,.036,.005,.036).paint(0xb8bcc0).box(0,.004,0,.014,.004,.014),[0,.015,.03],.02),t(new $().paint(2500909).box(0,0,0,.026,.026,.02).paint(791584,2).ball(0,0,-.012,.01,.01,.006,8),[0,.02,-.1],.015),t(new $().paint(1118740).rod([0,0,0],[0,.05,.05],.002).ball(0,.05,.05,.007,.007,.007,6).paint(16724e3,3).box(0,-.02,.012,.03,.008,.004),[0,.03,.09],.02);for(let e of[-1,1])for(let n of[-1,1]){let r=e*.085,i=n*.085;t(new $().paint(d_).panel([-e*.045,0,-n*.045+.008],[e*.04,0,n*.04+.008],[e*.04,0,n*.04-.008],[-e*.045,0,-n*.045-.008],[0,.006,0]),[r*.7,0,i*.7],.025),t(new $().paint(e>0?0xc22626:2778824).lathe([[-.008,.014],[.008,.014],[.01,0]],10).paint(0xb9bdc2).lathe([[.01,.003],[.02,.003],[.021,0]],6),[r,.012,i],.014);for(let n=0;n<3;n++){let a=n/3*Math.PI*2+e,o=Math.cos(a),s=Math.sin(a),c=(e,t,n)=>[o*e-s*t,n,s*e+o*t];t(new $().paint(3854442).panel(c(-.026,.004,.002),c(.032,.006,0),c(.032,-.004,0),c(-.026,-.005,-.002),[0,.0025,0]),[r+o*.032,.028,i+s*.032],.012,!0)}}return e}function m_(e,t,n,r,i){for(let a=0;a<16;a++){let o=a/16*Math.PI*2,s=(a+1)/16*Math.PI*2;e.tri([t,n,r],[t+Math.sin(o)*i,n,r+Math.cos(o)*i],[t+Math.sin(s)*i,n,r+Math.cos(s)*i])}}function h_(e,t,n,r,i){let a=e=>{let a=e/10*Math.PI*2,o=e%2?i*.38:i;return[t+Math.sin(a)*o,n,r-Math.cos(a)*o]};for(let i=0;i<10;i++)e.tri([t,n,r],a(i+1),a(i))}var g_={drohne:function(){let e=new $,t=[];for(let e of[-1,1])for(let n of[-1,1]){let r=new $().paint(3854442);for(let e=0;e<3;e++){let t=e/3*Math.PI*2,n=Math.cos(t),i=Math.sin(t),a=f_,o=(e,t,r)=>[(n*e-i*t)*a,r,(i*e+n*t)*a];r.panel(o(.004,.005,.002),o(.063,.006,0),o(.063,-.004,0),o(.004,-.005,-.002),[0,.004,0])}t.push({kit:r,at:[e*.085*f_,.028*f_,n*.085*f_],axis:`y`,rate:(e*n>0?1:-1)*23})}for(let t of p_())t.blade||e.append(t.kit,t.at,f_);return{body:e,hood:null,inside:null,spins:t,jet:null}},f16:function(){let e=7305344,t=new $().paint(6120812).tube([[-8.3,.02,-.16],[-8.25,.05,-.16],[-7.2,.31,-.12],[-6.2,.5,-.06]],18);t.paint(0xb8bcbf).rod([0,-.16,-8.9],[0,-.16,-8.2],.022),t.paint(e).tube([[-6.2,.5,-.06,1.02],[-4.9,.64,0,1.05],[-3.2,.74,.02,1.12],[-1,.8,.04,1.2],[1.6,.8,.04,1.18],[3.8,.74,.03,1.08],[5.4,.64,.02],[6.35,.57,.02]],20),t.tube([[-2.7,.05,.72],[-2.1,.33,.62],[.5,.3,.6],[3.4,.2,.62],[5.2,.05,.55]],12),t.paint(0x9aa2a8).tube([[-3.5,.34,-.98,1.65],[-2.6,.42,-.88,1.6],[-.6,.45,-.66,1.55],[2,.3,-.45,1.5]],18),t.paint(723981).tube([[-3.51,0,-.98],[-3.505,.29,-.98,1.68]],18),t.paint(e).wing([.55,.03,-4.4,4.2],[1.15,.03,-2.1,2.2],.05).wing([.8,.03,-1.9,5],[4.72,.02,1.15,1.5],.13),t.paint(6449778);for(let e of[-1,1])t.box(e*2.2,.1,2.36,2.1,.012,.03).box(e*2.7,.09,.42,3,.01,.02);for(let e of[-1,1])t.paint(0xe9ebec).tube([[-1.35,.02,.02],[-1.2,.06,.02],[1.5,.063,.02],[1.52,0,.02]],10,e*4.86).paint(2829874).tube([[-1.55,0,.02],[-1.34,.05,.02]],8,e*4.86),t.paint(0xe9ebec).fin([-.2,1.1,.34],[.24,1.2,.2],.012,e*4.86).fin([-.14,-.95,.24],[.18,-.85,.12],.012,e*4.86),t.paint(0x9aa2a8).tube([[-2.3,.02,-.72],[-1.4,.26,-.72],[.4,.31,-.72],[2,.18,-.7],[2.7,.02,-.68]],12,e*2.05).fin([-.5,-.4,1.5],[0,-.4,1.7],.07,e*2.05);t.paint(e).wing([.62,-.06,4.35,2.35],[2.85,-.2,6,1.05],.09),t.fin([.55,3.1,3.5],[3.25,5.6,1.35],.13).fin([.45,5.6,1.35],[.85,5.7,1.2],.3),t.paint(0xb3262b).fin([2.9,5.28,1.62],[3.26,5.61,1.36],.14);for(let n of[-1,1])t.paint(e).fin([-.5,3.7,1.3],[-1.15,4.1,.75],.06,n*.45,n*.35);t.paint(3816769).tube([[6.3,.58,.02],[6.8,.55,.02],[7.35,.42,.02]],18).paint(1052947).tube([[6.75,0,.02],[7.3,.4,.02]],18);for(let e of[-1,1])m_(t.paint(2373214),e*3.1,.115,1.2,.42),h_(t.paint(0xe9ebec),e*3.1,.122,1.2,.4);let n=new $().paint(3358794,2).ball(0,.62,-3.9,.5,.63,1.62,18),[,r,i]=l_.f16.eye,a=new $;a.paint(1513756).hull(r-.72,[.4,i-.98,i-.5],r-.27,[.3,i-1.02,i-.72]).box(0,r-.25,i-.86,.5,.05,.3);for(let e of[-1,1])a.paint(2106151).hull(r-.8,[.09,i-.75,i+.7],r-.42,[.07,i-.7,i+.65],!0,e*.42),a.paint(664597,3).box(e*.16,r-.43,i-.615,.15,.13,.004).paint(3530864,3).box(e*.16,r-.43,i-.61,.09,.006,.004).box(e*.16,r-.41,i-.61,.004,.06,.004),a.paint(2369323).rod([e*.115,r-.23,i-.8],[e*.115,r+.08,i-.92],.006),a.paint(4870488).rod([e*.47,r-.34,i-1.35],[e*.5,r-.34,i+1.2],.022);a.paint(2369323).rod([-.115,r+.08,i-.92],[.115,r+.08,i-.92],.006),a.paint(4644976,3).rod([-.045,r-.06,i-.87],[-.012,r-.06,i-.87],.0014).rod([.012,r-.06,i-.87],[.045,r-.06,i-.87],.0014).rod([0,r-.048,i-.87],[0,r-.03,i-.87],.0014);let o=new $().paint(0xd9dcde).rod([0,-1.2,-2.5],[0,-1.62,-2.7],.05).paint(1316119).wheel(0,-1.64,-2.7,.26,.16,14);for(let e of[-1,1])o.paint(0xd9dcde).rod([e*.5,-.6,.9],[e*1.12,-1.5,1.15],.07).rod([e*.45,-.7,1.9],[e*1.1,-1.45,1.2],.04).paint(1316119).wheel(e*1.2,-1.55,1.15,.35,.22,16);return{body:t,hood:n,inside:a,gear:o,spins:[],jet:[0,.02,7.2,.4]}},doppeldecker:function(){let e=1916797,t=0xf0b41c,n=0x9aa0a6,r=0xf2f2ee,i=new $;i.paint(2369323).tube([[-2.98,0,0],[-2.97,.6,0]],20),i.paint(t).tube([[-3.2,.6,0],[-3.14,.68,0],[-2.5,.69,0],[-2.35,.64,0]],20);for(let e=0;e<9;e++){let t=e/9*Math.PI*2,r=Math.sin(t),a=Math.cos(t);i.paint(5001559).rod([r*.2,a*.2,-3.02],[r*.55,a*.55,-3.02],.085).paint(n).rod([r*.24,a*.24,-3.13],[r*.55,a*.55,-3.1],.018)}i.paint(n).tube([[-3.45,.05,0],[-3.3,.17,0],[-3,.23,0]],14),i.paint(e).tube([[-2.4,.61,0],[-1.5,.62,0,.98],[0,.6,.02,.92],[1.5,.5,.06,.88],[3.2,.24,.16,.7],[4.05,.08,.24,.6]],20),i.paint(r);for(let e of[-1,1])i.panel([e*.605,.03,-2.2],[e*.545,.09,1],[e*.545,0,1],[e*.605,-.07,-2.2],[e*.02,0,0]);i.paint(t).wing([0,1.42,-1.95,1.5],[4.6,1.5,-1.7,1.45],.13).wing([4.6,1.5,-1.7,1.45],[4.95,1.52,-1.35,.75],.09),i.wing([.45,-.48,-1.35,1.42],[4.35,-.32,-1.15,1.36],.12).wing([4.35,-.32,-1.15,1.36],[4.65,-.3,-.85,.7],.08);for(let t of[-1,1])i.paint(0xe8e6dc).rod([t*3.35,-.36,-.95],[t*3.5,1.45,-1.5],.035).rod([t*3.35,-.36,-.1],[t*3.5,1.45,-.65],.035).rod([t*3.4,-.34,-.9],[t*3.5,1.42,-.7],.018),i.paint(3356475).rod([t*.5,.45,-1.7],[t*.72,1.4,-1.75],.025).rod([t*.5,.45,-.75],[t*.72,1.4,-.75],.025),i.paint(0xb9bdc0).rod([t*.6,-.4,-1.1],[t*3.48,1.42,-1.45],.008).rod([t*.6,-.4,-.3],[t*3.48,1.42,-.7],.008).rod([t*.75,1.38,-1.7],[t*3.36,-.34,-1],.008).rod([t*.75,1.38,-.8],[t*3.36,-.34,-.2],.008),m_(i.paint(e),t*3.7,1.565,-.95,.48),h_(i.paint(r),t*3.7,1.572,-.95,.46),i.paint(e).rod([t*.45,-.45,-1.7],[t*.95,-1.2,-1.75],.06).rod([t*.42,-.5,-.9],[t*.95,-1.2,-1.7],.035),i.paint(1316119).wheel(t*1.02,-1.25,-1.75,.34,.16,16),i.paint(0xb9bdc0).rod([t*.1,.1,3.2],[t*.9,.28,3.3],.015);i.paint(t).wing([0,.28,2.85,1.05],[1.55,.28,3.1,.8],.07),i.paint(e).fin([.3,2.8,1.35],[1.25,3.3,.95],.07);for(let e=0;e<4;e++)i.paint(e%2?r:0xb3262b).fin([.36+e*.21,3.72-e*.02,.44],[.57+e*.21,3.7-e*.02,.46],.085);i.paint(1316119).wheel(.05,-.12,3.75,.13,.08,10).paint(n).rod([0,.2,3.6],[0,-.1,3.75],.025);for(let e of[-.45,.95]){i.paint(3810324).lathe([[.55,.32],[.63,.35],[.66,.31]],16,0,e),m_(i.paint(855568),0,.6,e,.31),i.paint(3356475);for(let t of[-1,1])i.rod([t*.22,.6,e-.4],[t*.16,.84,e-.3],.01);i.rod([-.16,.84,e-.3],[.16,.84,e-.3],.01)}let a=new $;a.paint(8361894,2).panel([-.22,.6,.55],[.22,.6,.55],[.16,.84,.65],[-.16,.84,.65],[0,0,.008]),a.paint(5911576).box(0,.66,1,.42,.34,.3).ball(0,1,.95,.14,.16,.15,12).paint(0xd9a47c).ball(0,.97,.87,.1,.1,.08,10).paint(1316892,2).ball(-.05,1,.81,.045,.035,.03,8).ball(.05,1,.81,.045,.035,.03,8),a.paint(0xc8202a).box(0,.86,.98,.26,.08,.26).panel([.05,.9,1.1],[.14,.98,1.75],[.08,.88,1.75],[.02,.82,1.1],[.02,0,0]);let[,o,s]=l_.doppeldecker.eye,c=new $;c.paint(4861208).hull(o-.6,[.36,s-.62,s-.52],o-.26,[.3,s-.6,s-.5]);for(let[e,t]of[[-.17,-.36],[0,-.35],[.17,-.36],[-.09,-.49],[.09,-.49]])c.paint(921361).box(e,o+t,s-.51,.115,.115,.014).paint(0xe9e6da).box(e,o+t,s-.501,.07,.006,.004).box(e,o+t,s-.501,.006,.05,.004);let l=new $().paint(9067052);for(let e of[-1,1])l.panel([-.05*e,0,.02],[-.11*e,e,.03],[.09*e,e,-.03],[.06*e,0,-.02],[0,0,.045]).panel([-.11*e,e,.03],[-.03*e,1.27*e,.01],[.05*e,1.27*e,-.01],[.09*e,e,-.03],[0,0,.035]);return l.paint(n).tube([[-.16,0,0],[-.06,.11,0],[.05,.12,0]],12),{body:i,hood:a,inside:c,spins:[{kit:l,at:[0,0,-3.5],axis:`z`,rate:9}],jet:null}}},__=9.81,v_=1500,y_=1/240,b_=new K(0,1,0),x_={speed:13,turbo:30,climb:12,climbTurbo:20,yaw:1.5,accel:9,lift:18},S_={rate:6.2,expo:.55,thrust:3,drag:.0239,dragLinear:.1},C_={speed:250/3.6,climb:32,accel:26,lift:34,thrust:6,drag:.0106,drain:1.3},w_=class{world;bounds;craft=l_.drohne;roof=()=>0;airspeed=0;pos=new K;vel=new K;quat=new cn;heading=0;state=`flying`;battery=1;crashTime=0;crashReason=``;impact={vel:new K,normal:new K(0,1,0)};fallTime=0;calm=!1;thrust=1;flightTime=0;bump=0;outOfRange=!1;grounded=!1;wheels=!1;wind=new K;rate=new K;bank=0;nose=0;room=99;sit=0;touched=0;stalled=!1;idle=!1;probe=0;time=0;safe=[];safeTimer=0;contacts=[];v=new K;f=new K;q=new cn;e=new fr(0,0,0,`YXZ`);targetVel=new K;wasAcro=!1;spin=1;phase=0;constructor(e,t){this.world=e,this.bounds=t}choose(e){this.craft=l_[e]}clear(e,t,n,r){let i=-Math.sin(n),a=-Math.cos(n),o=this.floor(e,t);for(let n=-20;n<r.cruise*7;n+=10)for(let r of[-14,0,14])o=Math.max(o,this.roof(e+i*n-a*r,t+a*n+i*r));return o+25+r.cruise*.4}place(e,t,n,r){let i=this.craft.plane;i&&(t=Math.max(t,this.clear(e,n,r,i))),this.pos.set(e,t,n),this.vel.set(0,0,0),this.airspeed=i?i.cruise:0,i&&this.vel.set(-Math.sin(r),0,-Math.cos(r)).multiplyScalar(i.cruise),this.bank=this.nose=this.sit=0,this.grounded=this.stalled=this.wheels=!1,this.room=99,this.probe=0,this.rate.set(0,0,0),this.targetVel.set(0,0,0),this.heading=r,this.quat.setFromAxisAngle(b_,r),this.state=`flying`,this.battery=1,this.flightTime=0,this.bump=0,this.safe=[{pos:this.pos.clone(),heading:r}],this.safeTimer=0}recover(){let e=this.safe[Math.max(0,this.safe.length-(this.craft.plane?8:3))],{battery:t,flightTime:n}=this;this.place(e.pos.x,e.pos.y,e.pos.z,e.heading),t>.05&&(this.battery=t,this.flightTime=n)}turn(e){this.q.setFromAxisAngle(b_,e),this.wasAcro?this.quat.multiply(this.q):(this.heading+=e,this.quat.premultiply(this.q))}get speed(){return this.vel.length()}get altitude(){return this.pos.y-this.floor(this.pos.x,this.pos.z)}floor(e,t){return this.world.ground(e,t)}update(e,t,n){if(this.bump=Math.max(0,this.bump-e*3),this.state===`crashed`){this.crashTime+=e,this.thrust=0;return}let r=Math.max(1,Math.ceil(e/y_-1e-6));for(let i=0;i<r&&this.flies;i++)this.step(e/r,t,n);this.flightTime+=e,this.safeTimer+=e,this.safeTimer>.5&&this.state===`flying`&&this.bump===0&&(this.safeTimer=0,this.world.sphere(this.pos,1.6,this.contacts),this.contacts.length===0&&this.pos.y-this.floor(this.pos.x,this.pos.z)>2.5&&(this.safe.push({pos:this.pos.clone(),heading:this.heading}),this.safe.length>8&&this.safe.shift()))}get flies(){return this.state!==`crashed`}updateWind(e){let t=this.time,n=[0,1.6,4.5][e.wind]??0,r=sn.clamp(this.pos.y/180,.35,1.5),i=.65+.35*Math.sin(t*.37)*Math.sin(t*.83+1)+.25*Math.sin(t*2.1+.4),a=2.2+.35*Math.sin(t*.11);this.wind.set(Math.cos(a),.06*Math.sin(t*1.3),Math.sin(a)).multiplyScalar(n*r*i)}step(e,t,n){if(this.time+=e,this.updateWind(n),this.state===`falling`){this.stepFall(e),this.edge(e),this.pos.addScaledVector(this.vel,e),this.collide(!0);return}let r=n.mode===`acro`;r!==this.wasAcro&&(this.wasAcro=r,this.targetVel.copy(this.vel),r||this.quat.setFromAxisAngle(b_,this.heading),this.rate.set(0,0,0),this.bank=this.nose=0);let i=this.craft.plane;if(this.idle=!r&&!i&&t.climb<.05&&Math.abs(t.pitch)<.15&&Math.abs(t.roll)<.15,i){let a=this.below(e);this.wheels=this.grounded||a<45&&this.airspeed<i.touch*.95,this.grounded?this.stepRoll(e,t,n,i,r):this.stepPlane(e,t,n,i,r,a)}else r?(this.grounded=!1,this.stepAcro(e,t,n)):this.grounded&&this.idle?this.rest(e):(this.grounded=!1,this.stepEasy(e,t,n));!i&&!this.grounded&&this.edge(e),this.pos.addScaledVector(this.vel,e),this.collide(r),n.battery&&this.grounded&&this.thrust<.4||(n.battery?(this.battery-=e/(this.craft.minutes*60)*(.45+.55*Math.max(this.thrust,.2)**1.4)*(n.power&&!i?C_.drain:1),this.grounded&&(this.battery=Math.max(this.battery,.002)),this.battery<=0&&this.state===`flying`&&this.fail()):this.battery=1)}stepPlane(e,t,n,r,i,a){let o=sn.lerp,s=n.sensitivity,c=this.home(),l=i?t.climb:t.pitch,u=t.turbo>.05?Math.max(l,t.turbo):l,d=Math.max(t.turbo,+!!n.power),f=u>=0?o(r.cruise,o(r.max,r.burner,d),u):o(r.cruise,r.min,-u),p=!i&&t.climb<-.12&&this.airspeed<r.touch;if(p&&a<70&&u<.1&&(f=r.min),this.sit=Math.max(0,this.sit-e*2),i){let n=e=>(e*.55+e*e*e*.45)*s,i=1-Math.exp(-e*r.ease*2);this.rate.x+=(-n(t.pitch)*r.rates[0]-this.rate.x)*i,this.rate.y+=(-n(t.yaw)*r.rates[1]-this.rate.y)*i,this.rate.z+=(-n(t.roll)*r.rates[2]-this.rate.z)*i;let a=this.rate.length();a>1e-5&&this.quat.multiply(this.q.setFromAxisAngle(this.v.copy(this.rate).divideScalar(a),a*e)).normalize(),c&&this.quat.premultiply(this.q.setFromAxisAngle(b_,-c*.8*e)),this.f.set(0,0,-1).applyQuaternion(this.quat),Math.hypot(this.f.x,this.f.z)>.15&&(this.heading=Math.atan2(-this.f.x,-this.f.z)),this.pos.y=Math.min(this.pos.y,1700)}else{let n=1-Math.exp(-e*r.ease),i=c||sn.clamp(t.roll+t.yaw,-1,1);this.bank+=(i*r.bank*(p?Math.min(1,.3+a/25):1)-this.bank)*n,this.rate.set(0,-Math.sin(this.bank)/Math.sin(r.bank)*r.turn*s,0),this.heading+=this.rate.y*e;let o=12+Math.max(0,-this.vel.y)*1.3,l=p?-(1.8+a*.7)/Math.max(this.airspeed,r.min):a<o?.3-(.3+r.climb)*(a/o):-9,u=Math.min(Math.max(t.climb*r.climb,l),(v_-this.pos.y)/250);this.nose+=(u-this.nose)*Math.min(1,n*(a<40?1.6:.8)),this.quat.setFromEuler(this.e.set(this.nose,this.heading,-this.bank)),this.f.set(0,0,-1).applyQuaternion(this.quat)}this.airspeed+=sn.clamp(f-this.airspeed,-r.accel*.8*e,r.accel*e)-__*.3*this.f.y*e,this.airspeed>=r.min*.8?this.stalled=!1:this.stalled||(this.airspeed=r.min*.8),this.v.copy(this.f).multiplyScalar(this.airspeed).addScaledVector(this.wind,.3),this.stalled&&(this.v.y-=20*(1-this.airspeed/(r.min*.8))),this.vel.lerp(this.v,1-Math.exp(-e*5));let m=.55+.75*sn.clamp((f-r.min)/(r.max-r.min),0,1)+(f>r.max?.7*(f-r.max)/(r.burner-r.max):0);this.thrust+=(m-this.thrust)*Math.min(1,e*3)}stepRoll(e,t,n,r,i){let a=sn,o=Math.max(i?t.climb:t.pitch,t.turbo),s=i?-t.pitch:t.climb,c=a.clamp(t.roll+t.yaw,-1,1),l=this.airspeed;this.rate.set(0,this.rate.y+(-c*.8*n.sensitivity*(1-.6*Math.min(1,l/r.cruise))-this.rate.y)*Math.min(1,e*5),0),this.heading+=this.rate.y*e,o>.05?this.airspeed+=l<r.max*o?r.accel*(.4+.6*o)*(t.turbo>.5||n.power?1.35:1)*e:-r.brake*.3*e:this.airspeed=Math.max(0,l-r.brake*e),this.sit+=(1-a.smoothstep(l,r.min*.45,r.min*.9)-this.sit)*Math.min(1,e*3),this.bank=0,this.nose+=(this.sit*r.tilt-this.nose)*Math.min(1,e*5),this.quat.slerp(this.q.setFromEuler(this.e.set(this.nose,this.heading,0)),Math.min(1,e*10)),this.f.set(-Math.sin(this.heading),0,-Math.cos(this.heading)),this.vel.copy(this.f).multiplyScalar(this.airspeed),this.vel.y=-1.5-this.airspeed*.06,this.thrust+=(.22+1.1*Math.max(0,o)-this.thrust)*Math.min(1,e*2),this.airspeed>r.min*1.03&&(s>.12||!i&&o>.3&&this.airspeed>r.cruise)?(this.grounded=!1,this.nose=.14,this.quat.setFromEuler(this.e.set(this.nose,this.heading,0)),this.vel.y=2.5):this.time-this.touched>.12&&(this.grounded=!1,this.vel.y=0,this.stalled=this.airspeed<r.min*.8)}rest(e){this.vel.set(0,0,0),this.targetVel.set(0,0,0),this.rate.set(0,0,0),this.thrust+=(.05-this.thrust)*Math.min(1,e*4),this.quat.slerp(this.q.setFromAxisAngle(b_,this.heading),Math.min(1,e*8))}land(e,t,n,r){return e>9?`Zu hart aufgesetzt`:(this.v.copy(b_).applyQuaternion(this.quat),this.v.x*t.nx+this.v.y*t.ny+this.v.z*t.nz<.82?`Zu schräg aufgesetzt`:this.airspeed>n.touch?r?`Zu schnell aufgesetzt`:``:(this.v.set(0,0,-1).applyQuaternion(this.quat),this.nose=Math.asin(sn.clamp(this.v.y,-1,1)),this.grounded=!0,this.stalled=!1,this.touched=this.time,this.airspeed=Math.hypot(this.vel.x,this.vel.z),this.bump=Math.min(1,.15+e/9),``))}home(){let[e,t,n,r]=this.bounds,{x:i,z:a}=this.pos;if(this.outOfRange=i<e+400||i>t-400||-a<n+400||-a>r-400,!this.outOfRange)return 0;let o=Math.atan2(i-(e+t)/2,a+(n+r)/2),s=Math.atan2(Math.sin(o-this.heading),Math.cos(o-this.heading));return sn.clamp(-s*2,-1,1)}fail(){this.battery=0,this.state=`falling`,this.fallTime=0,this.spin=Math.random()<.5?1:-1,this.phase=Math.random()*Math.PI*2}stepFall(e){let t=this.fallTime+=e,n=this.phase,r=Math.min(1,t/1.6),i=this.calm?.35:1,a=Math.max(0,Math.sin(t*9+n)+.6*Math.sin(t*23+n*2));this.thrust=.92*Math.exp(-t/1.5)*(.35+.65*Math.min(1,a))+(a>1.35&&t<7?.55:0);let o=n+this.spin*(t*2.1+Math.sin(t*1.7)*1.3),s=10*r*i;this.vel.x+=(Math.cos(o)*s+this.wind.x*.2-this.vel.x*.42)*e,this.vel.z+=(Math.sin(o)*s+this.wind.z*.2-this.vel.z*.42)*e,this.vel.y+=(this.thrust*__-__-__*this.vel.y*Math.abs(this.vel.y)/576)*e,this.rate.set(0,this.spin*r*(this.calm?.12:2.4+Math.sin(t*2.3)*1.1),0),this.heading+=this.rate.y*e;let c=r*(.45+.35*Math.min(1,t/5));this.e.set(Math.sin(t*2.7+n)*c-.25*r,this.heading,Math.sin(t*3.4+n*1.7)*c*1.25+this.spin*.2*r),this.quat.slerp(this.q.setFromEuler(this.e),Math.min(1,e*6))}below(e){if(this.room=Math.max(0,this.room+this.vel.y*e),(this.probe-=e)<=0){this.probe=.06;let{x:e,y:t,z:n}=this.pos,r=this.floor(e,n),i=this.vel.x*.25,a=this.vel.z*.25,o=Math.max(this.world.under(e,t,n),this.world.under(e+i,t,n+a));if(this.craft.plane&&(o=Math.max(o,this.world.under(e+i*.5,t,n+a*.5))),this.room=Math.max(0,t-o-this.craft.radius),!this.craft.plane)for(let e of[1,2,3.5,5.5,8,11,15,20,26,33]){if(e-1>=this.room)break;if(this.v.copy(this.pos),this.v.y-=e,this.world.sphere(this.v,.8,this.contacts),!(this.v.y>r&&!this.contacts.length)){this.room=e-1;break}}}return this.room}stepEasy(e,t,n){let r=n.sensitivity,i=n.power?C_.speed:sn.lerp(x_.speed,x_.turbo,t.turbo),a=n.power?C_.climb:sn.lerp(x_.climb,x_.climbTurbo,t.turbo),o=-t.yaw*x_.yaw*r;this.rate.y+=(o-this.rate.y)*Math.min(1,e*7),this.rate.x=this.rate.z=0,this.heading+=this.rate.y*e;let s=Math.sin(this.heading),c=Math.cos(this.heading),l=t.pitch*i,u=t.roll*i*.85;this.v.set(-s*l+c*u,0,-c*l-s*u).clampLength(0,i);let d=t.climb*a;d<-3&&(d=Math.max(d,-3-this.below(e)*.9));let f=(n.power?C_.lift:x_.lift)*e,p=d-this.targetVel.y;this.targetVel.y+=p<0?Math.max(p,-f):Math.min(p,this.targetVel.y<0?f*2.5:f),this.v.y=this.targetVel.y;let m=this.v.sub(this.targetVel),h=(n.power?C_.accel:x_.accel)*(.7+.5*r)*e,g=m.length();g>h&&m.multiplyScalar(h/g),this.targetVel.add(m),this.f.subVectors(this.targetVel,this.vel).multiplyScalar(4.5),this.f.addScaledVector(this.wind,.16),this.vel.addScaledVector(this.f,e);let _=this.f.x+this.vel.x*.28,v=this.f.z+this.vel.z*.28,y=Math.atan2(_*-s+v*-c,__),b=Math.atan2(_*c-v*s,__);this.e.set(-sn.clamp(y,-.6,.6),this.heading,-sn.clamp(b,-.6,.6)),this.quat.slerp(this.q.setFromEuler(this.e),Math.min(1,e*8)),this.thrust=Math.hypot(_,this.f.y+__,v)/__}stepAcro(e,t,n){let r=e=>(e*(1-S_.expo)+e*e*e*S_.expo)*S_.rate*n.sensitivity,i=1-Math.exp(-e/.045);this.rate.x+=(-r(t.pitch)-this.rate.x)*i,this.rate.y+=(-r(t.yaw)*.6-this.rate.y)*i,this.rate.z+=(-r(t.roll)-this.rate.z)*i;let a=this.rate.length();a>1e-5&&(this.q.setFromAxisAngle(this.v.copy(this.rate).divideScalar(a),a*e),this.quat.multiply(this.q).normalize());let o=t.climb,s=o<0?1+o:1+((n.power?C_.thrust:S_.thrust)-1)*o*o*(.6+.4*o);this.thrust+=(s*(n.battery?.85+.15*Math.min(1,this.battery*4):1)-this.thrust)*Math.min(1,e*18),this.f.copy(b_).applyQuaternion(this.quat).multiplyScalar(this.thrust*__),this.f.y-=__;let c=this.pos.y-this.floor(this.pos.x,this.pos.z);c<1.5&&(this.f.y+=this.thrust*1.2*(1-c/1.5)),this.v.subVectors(this.vel,this.wind),this.f.addScaledVector(this.v,-((n.power?C_.drag:S_.drag)*this.v.length()+S_.dragLinear)),this.vel.addScaledVector(this.f,e),this.v.set(0,0,-1).applyQuaternion(this.quat),Math.hypot(this.v.x,this.v.z)>.15&&(this.heading=Math.atan2(-this.v.x,-this.v.z))}edge(e){let[t,n,r,i]=this.bounds,a=Math.max(0,t+250-this.pos.x)-Math.max(0,this.pos.x-(n-250)),o=Math.max(0,-i+250-this.pos.z)-Math.max(0,this.pos.z-(-r-250)),s=-Math.max(0,this.pos.y-900);if(this.outOfRange=a!==0||o!==0||s!==0,!this.outOfRange)return;let c=.25+this.vel.length()*.012;this.vel.x+=a*c*e,this.vel.y+=s*c*e,this.vel.z+=o*c*e}collide(e){let t=e?5.5:9,n=this.craft.plane,r=n!==null,i=n?sn.lerp(this.craft.radius,n.stand,this.sit):this.craft.radius,a=this.floor(this.pos.x,this.pos.z);if(this.world.water(this.pos.x,this.pos.z)&&this.pos.y<a+i)return this.pos.y=a+i,this.crash(this.state===`falling`?`${this.craft.energy} leer, ins Wasser gefallen`:`Ins Wasser gefallen`,0,1,0);this.world.sphere(this.pos,i,this.contacts),this.pos.y<a+i&&this.contacts.push({depth:a+i-this.pos.y,nx:0,ny:1,nz:0});for(let i of this.contacts){let a=this.vel.x*i.nx+this.vel.y*i.ny+this.vel.z*i.nz;this.pos.x+=i.nx*i.depth,this.pos.y+=i.ny*i.depth,this.pos.z+=i.nz*i.depth;let o=i.ny>.7&&!i.thing;if(r&&this.grounded&&o){this.touched=this.time,a<0&&this.vel.addScaledVector(this.v.set(i.nx,i.ny,i.nz),-a);continue}if(a>=0)continue;if(this.state===`falling`)return this.crash(`${this.craft.energy} leer`,i.nx,i.ny,i.nz);if(n&&o&&i.ny>.9){let t=this.land(-a,i,n,e);if(t)return this.crash(t,i.nx,i.ny,i.nz);if(this.grounded){this.vel.addScaledVector(this.v.set(i.nx,i.ny,i.nz),-a);continue}}if(-a>(r?o?11:4:t))return this.crash(`Absturz`,i.nx,i.ny,i.nz);!r&&this.idle&&o&&Math.hypot(this.vel.x,this.vel.z)<1.5&&(this.grounded=!0),r&&!this.grounded&&(this.nose=Math.max(this.nose,i.ny*.12));let s=-a*1.25;this.vel.x+=i.nx*s,this.vel.y+=i.ny*s,this.vel.z+=i.nz*s,this.vel.multiplyScalar(1-.6*y_),this.targetVel.copy(this.vel),r&&this.grounded&&(this.airspeed=Math.max(0,-this.vel.x*Math.sin(this.heading)-this.vel.z*Math.cos(this.heading))*.6),-a>1&&(this.bump=Math.min(1,this.bump+-a/t))}}shotDown(e){this.state!==`crashed`&&(this.v.set(-e.x,0,-e.z),this.v.lengthSq()<.01&&this.v.set(Math.sin(this.heading),0,Math.cos(this.heading)),this.v.normalize(),this.crash(`Von einer Rakete getroffen`,this.v.x,.2,this.v.z))}crash(e,t,n,r){this.state=`crashed`,this.crashReason=e,this.crashTime=0,this.impact.vel.copy(this.vel),this.impact.normal.set(t,n,r),this.vel.set(0,0,0),this.rate.set(0,0,0),this.airspeed=0,this.grounded=!1}},T_=[`roll`,`pitch`,`yaw`,`lever`],E_={roll:.08,pitch:.08,yaw:.16,lever:.12},e1=9,t1=[[`Alles loslassen und den Schubregler ganz zu dir ziehen.`,`Dann die Feuertaste drücken.`],[`Den Knüppel nach rechts drücken und halten.`,`Dabei die Feuertaste drücken.`],[`Den Knüppel nach vorn drücken und halten.`,`Dabei die Feuertaste drücken.`],[`Den Knüppel nach rechts drehen und halten, dabei die Feuertaste drücken.`,`Lässt er sich nicht drehen: nur die Feuertaste drücken.`],[`Den Knüppel loslassen, den Schubregler ganz nach vorn schieben, Feuertaste drücken.`,`Gibt es keinen Schubregler: nur die Feuertaste drücken.`]],n1=e=>Math.max(-1,Math.min(1,e)),r1=class{store;step=-1;note=``;fresh=!1;onChange=()=>{};id=``;free=new Set;last=new Map;seen=[];base=[];found={};constructor(e){this.store=e}find(){let e=navigator.getGamepads?.().find(e=>e&&e.connected&&e.mapping!==`standard`&&e.axes.length>=2&&e.buttons.length>0)??null;return this.fresh=e!==null&&e.id!==this.id,(e?.id??``)!==this.id&&(this.id=e?.id??``,this.free.clear(),this.last.clear(),this.seen=e?[...e.axes]:[],e||this.cancel(),this.onChange()),e}get connected(){return this.id!==``}get saved(){try{return JSON.parse(this.store.joystick||`{}`)}catch{return{}}}get known(){return this.id in this.saved}hold(){this.free.delete(`lever`),this.last.delete(`lever`)}moved(e){return!e.axes.some((e,t)=>Math.abs(e-(this.seen[t]??0))>.12)&&!e.buttons.some(e=>e.pressed)?!1:(this.seen=[...e.axes],!0)}read(e){let t=e.axes,n=this.saved[e.id]??{roll:[0,1],pitch:[1,-1],yaw:[5,1],lever:[t[2]?2:6,-1]},r={roll:0,pitch:0,yaw:0,lever:0};for(let e of T_){let i=n[e];if(!i)continue;let a=(t[i[0]]??0)*i[1],o=Math.abs(a);o>1.01||((o<E_[e]+.06||a*(this.last.get(e)??0)<0)&&this.free.add(e),this.last.set(e,a),this.free.has(e)&&o>E_[e]&&(r[e]=Math.sign(a)*(o-E_[e])/(1-E_[e])))}return r}hat(e){let t=e.axes[e1];if(t===void 0||Math.abs(t)>1.02)return[0,0];let n=(t+1)/2*7,r=Math.round(n);if(Math.abs(n-r)>.12)return[0,0];let i=r*Math.PI/4;return[Math.round(Math.sin(i)),Math.round(Math.cos(i))]}start(){this.connected&&(this.step=0,this.note=``,this.found={},this.onChange())}cancel(){this.step<0||(this.step=-1,this.onChange())}get guide(){return this.step<0?null:[`Schritt ${this.step+1} von ${t1.length}`,...t1[this.step],this.note]}press(e){if(this.note=``,this.step===0)this.base=[...e.axes],this.step=1;else{let t=T_[this.step-1],n=Object.values(this.found).map(e=>e[0]),r=-1,i=.35;if(e.axes.forEach((e,t)=>{let a=Math.abs(e-(this.base[t]??0));t===e1||n.includes(t)||Math.abs(e)>1.01||a<=i||(i=a,r=t)}),r>=0)this.found[t]=[r,Math.sign(e.axes[r]-this.base[r])];else if(t===`roll`||t===`pitch`)return this.note=`Keine Bewegung erkannt. Bitte noch einmal.`,this.onChange();++this.step>=t1.length&&(this.store.joystick=JSON.stringify({...this.saved,[e.id]:this.found}),this.step=-1,this.free.clear(),this.last.clear())}this.onChange()}static mix(e,[t,n]){return{...e,yaw:n1(e.yaw+t),lever:n1(e.lever+n)}}},i1=.09;function a1(e){let t=e??0,n=Math.abs(t);return n<i1?0:Math.sign(t)*(n-i1)/.91}var o1={KeyR:`restart`,KeyM:`mode`,KeyN:`spawn`,Escape:`menu`,Tab:`menu`,KeyC:`recenter`,KeyP:`power`,KeyV:`craft`,KeyK:`look`},s1={ArrowUp:`up`,ArrowDown:`down`,ArrowLeft:`left`,ArrowRight:`right`,KeyW:`up`,KeyS:`down`,KeyA:`left`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`,Tab:`back`},c1=class{trap;stick;sticks={climb:0,yaw:0,pitch:0,roll:0,turbo:0};source=`tastatur`;yoke=!1;fire=!1;menuOpen=!1;alone=0;away=!1;keys=new Set;soft={climb:0,yaw:0,pitch:0,roll:0};queue=[];held=new Map;locked=new Set;present=new Set;repeat=0;armed=!1;constructor(e,t,n){this.trap=t,this.stick=n,e.addEventListener(`keydown`,e=>{if(this.away=!1,e.ctrlKey||e.altKey||e.metaKey||e.target?.closest?.(`button, a`)&&(e.code===`Enter`||e.code===`Space`||e.code===`Tab`))return;(document.body.classList.contains(`flying`)?!/^F\d+$/.test(e.code):/^Key[A-Z]$/.test(e.code))&&e.preventDefault();let t=(this.menuOpen?s1:o1)[e.code];t&&(!e.repeat||this.menuOpen)&&this.queue.push(t),e.code===`Space`&&e.repeat||this.keys.add(e.code),this.source=`tastatur`}),e.addEventListener(`keyup`,e=>this.keys.delete(e.code)),e.addEventListener(`blur`,()=>{this.keys.clear(),this.away=!0}),e.addEventListener(`focus`,()=>this.away=!1),e.addEventListener(`pointerdown`,()=>{document.body.classList.contains(`flying`)&&setTimeout(()=>this.grab())})}grab(){this.away=!1,this.trap.focus({preventScroll:!0})}release(){this.trap.blur()}take(){return this.queue.splice(0)}clear(){this.keys.clear(),this.queue.length=0,this.alone=0;for(let e of[`xl`,`xr`,`pad`,`joy`])this.locked.add(e);this.stick.hold(),this.armed=!1,this.soft={climb:0,yaw:0,pitch:0,roll:0}}rumble(e,t,n){let r=e?Array.from(e.inputSources,e=>e.gamepad):[navigator.getGamepads?.().find(e=>e?.connected)];for(let e of r){let r=e?.hapticActuators?.[0];r?.pulse?r.pulse(t,n):e?.vibrationActuator?.playEffect?.(`dual-rumble`,{duration:n,strongMagnitude:t,weakMagnitude:t}).catch(()=>{})}}edge(e,t,n){t&&!this.held.get(e)&&this.queue.push(n),this.held.set(e,t)}menuStick(e,t,n,r){let i=Math.abs(n)>.6?n>0?`down`:`up`:Math.abs(t)>.6?t>0?`right`:`left`:null;i?this.locked.has(e)||(this.repeat-=r,(!this.held.get(e)||this.repeat<=0)&&(this.repeat=this.held.get(e)?.14:.42,this.queue.push(i),this.held.set(e,!0))):(this.held.set(e,!1),this.locked.delete(e))}update(e,t){let n=this.sticks;n.climb=n.yaw=n.pitch=n.roll=n.turbo=0;let r=(e,t)=>+!!this.keys.has(e)-!!this.keys.has(t),i=this.menuOpen?{climb:0,yaw:0,pitch:0,roll:0}:{climb:r(`KeyW`,`KeyS`),yaw:r(`KeyD`,`KeyA`),pitch:r(`ArrowUp`,`ArrowDown`),roll:r(`ArrowRight`,`ArrowLeft`)};for(let t of[`climb`,`yaw`,`pitch`,`roll`]){let r=(i[t]===0?7:3.5)*e;this.soft[t]+=Math.max(-r,Math.min(r,i[t]-this.soft[t])),n[t]=this.soft[t]}this.fire=!this.menuOpen&&this.keys.has(`Space`),(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`))&&(n.turbo=1),t?this.xr(t,e):(this.present.clear(),this.pad(e),this.joystick(e))}joystick(e){let t=this.stick,n=t.find();if(!n)return;let r=e=>n.buttons[e]?.pressed??!1,i=this.sticks;if(t.fresh&&(n.buttons.forEach((e,t)=>this.held.set(`j${t}`,e.pressed)),this.armed=!1),t.moved(n)&&(this.source=`joystick`),t.step>=0){let e=!1;n.buttons.forEach((t,n)=>{t.pressed&&!this.held.get(`j${n}`)&&(e=!0),this.held.set(`j${n}`,t.pressed)}),e&&t.press(n);return}let a=t.hat(n),o=t.read(n);if(this.menuOpen){this.menuStick(`joy`,o.roll+a[0],-o.pitch-a[1],e),this.edge(`j0`,r(0),`ok`),this.edge(`j1`,r(1),`back`),this.edge(`j3`,r(3),`back`);for(let e of[2,4,5])this.held.set(`j${e}`,r(e));return}let s=r1.mix(o,a),c=this.yoke?-s.pitch:s.lever,l=this.yoke?s.lever:s.pitch;s.roll&&(i.roll=s.roll),s.yaw&&(i.yaw=s.yaw),c&&(i.climb=c),l&&(i.pitch=l),r(0)?this.armed&&(this.fire=!0):this.armed=!0,r(6)&&(i.turbo=1),this.held.set(`j0`,r(0)),this.edge(`j1`,r(1),`power`),this.edge(`j2`,r(2),`restart`),this.edge(`j3`,r(3),`menu`),this.edge(`j4`,r(4),`look`),this.edge(`j5`,r(5),`spawn`)}pad(e){let t=navigator.getGamepads?.().find(e=>e&&e.connected&&e.mapping===`standard`);if(!t)return;let[n,r,i,a]=t.axes.map(a1),o=e=>t.buttons[e]?.pressed??!1;(n||r||i||a||t.buttons.some(e=>e.pressed))&&(this.source=`gamepad`),this.menuOpen?(this.menuStick(`pad`,n+i+ +!!o(15)-+!!o(14),r+a+ +!!o(13)-+!!o(12),e),this.edge(`p0`,o(0),`ok`),this.edge(`p1`,o(1),`back`),this.edge(`p3`,o(3),`back`),this.edge(`p9`,o(9),`back`),this.edge(`p2`,o(2),`ok`)):(this.apply(n,r,i,a,t.buttons[7]?.value??0),(o(5)||o(4))&&(this.fire=!0),this.edge(`p0`,o(0),`restart`),this.edge(`p1`,o(1),`mode`),this.edge(`p2`,o(2),`spawn`),this.edge(`p3`,o(3),`menu`),this.edge(`p9`,o(9),`menu`),this.edge(`p11`,o(11),`recenter`),this.edge(`p6`,o(6),`power`))}xr(e,t){let n=0,r=0,i=0,a=0,o=0,s=new Set;for(let c of e.inputSources){let e=c.gamepad;if(!e||e.axes.length<4||c.profiles.some(e=>e.includes(`hand`))||c.handedness!==`left`&&c.handedness!==`right`)continue;s.add(c.handedness);let l=c.handedness===`right`,u=a1(e.axes[2]),d=a1(e.axes[3]),f=t=>e.buttons[t]?.pressed??!1;if(l?(i=u,a=d,o=e.buttons[0]?.value??0):(n=u,r=d),(u||d||e.buttons.some(e=>e.pressed))&&(this.source=`quest`),!this.present.has(c.handedness))for(let e of[0,3,4,5])this.held.set(`${c.handedness}${e}`,f(e));this.menuOpen?(this.menuStick(l?`xr`:`xl`,u,d,t),this.edge(`${c.handedness}4`,f(4),`ok`),this.edge(`${c.handedness}0`,f(0),`ok`),this.edge(`${c.handedness}5`,f(5),`back`),this.edge(`${c.handedness}3`,f(3),`recenter`)):(f(1)&&(this.fire=!0),this.edge(`${c.handedness}4`,f(4),l?`restart`:`spawn`),this.edge(`${c.handedness}5`,f(5),l?`mode`:`menu`),this.edge(`${c.handedness}3`,f(3),`recenter`),l?this.held.set(`${c.handedness}0`,f(0)):this.edge(`${c.handedness}0`,f(0),`power`))}this.present=s,this.alone=s.size||e.visibilityState!==`visible`?0:this.alone+t,this.menuOpen||this.apply(n,r,i,a,o)}apply(e,t,n,r,i){let a=this.sticks;(e||t||n||r)&&(a.yaw=e,a.climb=-t,a.roll=n,a.pitch=-r),a.turbo=Math.max(a.turbo,i)}},l1=new pu(-1,1,1,-1,0,1),u1=new class extends lo{constructor(){super(),this.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2))}},d1=class{constructor(e){this._mesh=new _s(u1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,l1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},f1={half:70,size:2048},p1={half:330,size:3072},m1=256,h1=class{half;size;sun;target;camera;matrix=new nr;inverse=new nr;c=new K;constructor(e,t,n){this.half=e,this.size=t,this.sun=n;let r=new fc(t,t,m);r.compareFunction=515,r.minFilter=r.magFilter=o,this.target=new En(t,t,{format:D,depthTexture:r,generateMipmaps:!1}),this.camera=new pu(-e,e,e,-e,0,2400),this.camera.up.set(0,1,0),this.camera.position.copy(n),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(!0),this.inverse.copy(this.camera.matrixWorld).setPosition(0,0,0).invert()}aim(e){let t=2*this.half/this.size;this.c.copy(e).applyMatrix4(this.inverse),this.c.x=Math.round(this.c.x/t)*t,this.c.y=Math.round(this.c.y/t)*t,this.c.applyMatrix4(this.camera.matrixWorld.clone().setPosition(0,0,0)),this.camera.position.copy(this.c).addScaledVector(this.sun,1200),this.camera.updateMatrixWorld(!0),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix.multiply(this.camera.projectionMatrix).multiply(this.camera.matrixWorldInverse)}},g1=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,_1=(e,t,n={})=>new tl({vertexShader:g1,fragmentShader:e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1,toneMapped:!1}),v1=class{renderer;scene;shared;near;wide;main;ao;aoSoft;glow=[];cubes;eye=new _u(.5,9e3,new sd(4));face=0;front=0;tick=0;quad=new d1;aoPass;softPass;downPass;upPass;endPass;eyePass;iris;was=0;at=new K;dir=new K;swapped=[];hidden=[];size=new G;level=2;constructor(e,t,n){this.renderer=e,this.scene=t,this.shared=n;let r=n.uSun.value;this.near=new h1(f1.half,f1.size,r),this.wide=new h1(p1.half,p1.size,r),n.uShadowA.value=this.near.target.depthTexture,n.uShadowB.value=this.wide.target.depthTexture,n.uShadowMA.value=this.near.matrix,n.uShadowMB.value=this.wide.matrix;let i=()=>new sd(m1,{type:g,generateMipmaps:!1,minFilter:c,magFilter:o});this.cubes=[i(),i()],this.eye.coordinateSystem=e.coordinateSystem,this.eye.updateCoordinateSystem(),n.uEnv.value=this.cubes[0].texture,this.aoPass=_1(`
      in vec2 vUv;
      uniform sampler2D uDepth;
      uniform mat4 uInv, uProj;
      uniform vec2 uPixel;
      vec3 at(vec2 uv) {
        vec4 p = uInv * vec4(vec3(uv, texture(uDepth, uv).r) * 2.0 - 1.0, 1.0);
        return p.xyz / p.w;
      }
      void main() {
        vec3 p = at(vUv);
        if (-p.z > 700.0) { gl_FragColor = vec4(1.0); return; }
        vec3 r = at(vUv + vec2(uPixel.x, 0.0)), l = at(vUv - vec2(uPixel.x, 0.0)), u = at(vUv + vec2(0.0, uPixel.y)), d = at(vUv - vec2(0.0, uPixel.y));
        vec3 dx = abs(r.z - p.z) < abs(l.z - p.z) ? r - p : p - l;
        vec3 dy = abs(u.z - p.z) < abs(d.z - p.z) ? u - p : p - d;
        vec3 n = normalize(cross(dx, dy));
        float far = 1.0 + max(0.0, -p.z) * 0.02;
        p += n * 0.0015 * -p.z;
        ivec2 q = ivec2(gl_FragCoord.xy) & 3;
        float turn = float((q.x * 5 + q.y * 7 + q.x * q.y * 3) & 15) / 16.0 * 6.2832;
        float sum = 0.0;
        for (int i = 0; i < TAPS; i++) {
          float k = (float(i) + 0.5) / float(TAPS), a = float(i) * 2.399963 + turn;
          float rad = (0.12 + 3.6 * k * k) * far;
          vec2 o = vec2(cos(a), sin(a)) * rad * vec2(uProj[0][0], uProj[1][1]) * 0.5 / -p.z;
          o = clamp(o, vec2(-0.22), vec2(0.22));
          vec2 s = vUv + o;
          if (s.x < 0.0 || s.y < 0.0 || s.x > 1.0 || s.y > 1.0) continue;
          vec3 v = at(s) - p;
          float d2 = dot(v, v);
          float reach = rad * 1.6;
          sum += max(dot(v, n) - 0.02 * rad, 0.0) / sqrt(d2 + 0.0001) * smoothstep(reach * reach, 0.0, d2) ;
        }
        float ao = clamp(1.0 - sum / float(TAPS) * 2.1, 0.0, 1.0);
        gl_FragColor = vec4(mix(ao, 1.0, smoothstep(250.0, 700.0, -p.z)), 0.0, 0.0, 1.0);
      }`,{uDepth:{value:null},uInv:{value:null},uProj:{value:null},uPixel:{value:new G}},{TAPS:16}),this.softPass=_1(`
      in vec2 vUv;
      uniform sampler2D uMap, uDepth;
      uniform vec2 uPixel, uClip;
      float z(vec2 uv) { float d = texture(uDepth, uv).r * 2.0 - 1.0; return 2.0 * uClip.x * uClip.y / (uClip.y + uClip.x - d * (uClip.y - uClip.x)); }
      void main() {
        float c = z(vUv), sum = 0.0, w = 0.0;
        for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
          vec2 s = vUv + (vec2(i, j) - 1.5) * uPixel;
          float k = exp(-abs(z(s) - c) / (0.02 * c + 0.05)) + 0.001;
          sum += texture(uMap, s).r * k;
          w += k;
        }
        gl_FragColor = vec4(sum / w, 0.0, 0.0, 1.0);
      }`,{uMap:{value:null},uDepth:{value:null},uPixel:{value:new G},uClip:{value:new G}}),this.downPass=_1(`
      in vec2 vUv;
      uniform sampler2D uMap;
      uniform vec2 uPixel;
      uniform float uFirst;
      vec3 t(float x, float y) { vec3 c = texture(uMap, vUv + vec2(x, y) * uPixel).rgb; return uFirst > 0.5 ? min(c, vec3(24.0)) / (1.0 + 0.12 * max(c.r, max(c.g, c.b))) : c; }
      void main() {
        vec3 c = t(0.0, 0.0) * 0.125 + (t(-2.0, 2.0) + t(2.0, 2.0) + t(-2.0, -2.0) + t(2.0, -2.0)) * 0.03125
          + (t(0.0, 2.0) + t(-2.0, 0.0) + t(2.0, 0.0) + t(0.0, -2.0)) * 0.0625 + (t(-1.0, 1.0) + t(1.0, 1.0) + t(-1.0, -1.0) + t(1.0, -1.0)) * 0.125;
        gl_FragColor = vec4(c, 1.0);
      }`,{uMap:{value:null},uPixel:{value:new G},uFirst:{value:0}}),this.upPass=_1(`
      in vec2 vUv;
      uniform sampler2D uMap;
      uniform vec2 uPixel;
      vec3 t(float x, float y) { return texture(uMap, vUv + vec2(x, y) * uPixel).rgb; }
      void main() {
        vec3 c = t(0.0, 0.0) * 4.0 + (t(-1.0, 0.0) + t(1.0, 0.0) + t(0.0, 1.0) + t(0.0, -1.0)) * 2.0 + t(-1.0, -1.0) + t(1.0, -1.0) + t(-1.0, 1.0) + t(1.0, 1.0);
        gl_FragColor = vec4(c / 16.0, 0.62);
      }`,{uMap:{value:null},uPixel:{value:new G}}),this.upPass.transparent=!0,this.upPass.blending=5,this.upPass.blendSrc=204,this.upPass.blendDst=205,this.eyePass=_1(`
      uniform sampler2D uMap, uOld;
      uniform float uStep;
      void main() {
        float sum = 0.0, w = 0.0;
        for (int i = 0; i < 12; i++) for (int j = 0; j < 8; j++) {
          vec2 p = (vec2(i, j) + 0.5) / vec2(12.0, 8.0), q = abs(p - 0.5) * 2.0;
          float k = 1.0 - 0.6 * max(q.x, q.y);
          sum += log2(clamp(dot(texture(uMap, p).rgb, vec3(0.3, 0.59, 0.11)), 0.02, 2.5)) * k;
          w += k;
        }
        float goal = clamp(exp2((log2(0.32) - sum / w) * 0.6), 0.80, 1.6);
        gl_FragColor = vec4(mix(texture(uOld, vec2(0.5)).r, goal, uStep), 0.0, 0.0, 1.0);
      }`,{uMap:{value:null},uOld:{value:null},uStep:{value:1}});let a=()=>new En(1,1,{type:g,depthBuffer:!1,generateMipmaps:!1});this.iris=[a(),a()],this.endPass=_1(`
      in vec2 vUv;
      uniform sampler2D uMap, uAo, uGlow, uIris;
      uniform vec2 uPixel;
      void main() {
        vec3 c = texture(uMap, vUv).rgb;
        // leichtes Nachschaerfen, begrenzt auf den Bereich der Nachbarn
        vec3 a = texture(uMap, vUv + vec2(uPixel.x, 0.0)).rgb, b = texture(uMap, vUv - vec2(uPixel.x, 0.0)).rgb;
        vec3 d = texture(uMap, vUv + vec2(0.0, uPixel.y)).rgb, e = texture(uMap, vUv - vec2(0.0, uPixel.y)).rgb;
        vec3 lo = min(c, min(min(a, b), min(d, e))), hi = max(c, max(max(a, b), max(d, e)));
        c = clamp(c + (c * 4.0 - a - b - d - e) * 0.09, lo, hi);
        float ao = texture(uAo, vUv).r;
        float lum = dot(c, vec3(0.3, 0.59, 0.11));
        c *= mix(vec3(1.0), mix(vec3(0.86, 0.93, 1.0), vec3(1.0), ao) * ao, mix(1.0, 0.55, smoothstep(0.25, 1.2, lum)));
        c = mix(c, texture(uGlow, vUv).rgb, 0.055);
        gl_FragColor = vec4(c * texture(uIris, vec2(0.5)).r, 1.0);
        #include <tonemapping_fragment>
        gl_FragColor.rgb = mix(vec3(dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11))), gl_FragColor.rgb, 1.04);
        #include <colorspace_fragment>
        // Rauschen unter einer Helligkeitsstufe: keine Streifen im Himmel
        float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        gl_FragColor.rgb += (n - 0.5) / 255.0;
      }`,{uMap:{value:null},uAo:{value:null},uGlow:{value:null},uIris:{value:null},uPixel:{value:new G}}),this.endPass.toneMapped=!0}fit(){this.renderer.getDrawingBufferSize(this.size);let{x:e,y:t}=this.size;if(this.main&&this.main.width===e&&this.main.height===t&&this.main.samples===(this.level>1?4:2))return;for(let e of[this.main,this.ao,this.aoSoft,...this.glow])e?.depthTexture?.dispose(),e?.dispose();let n=new fc(e,t,m);this.main=new En(e,t,{type:g,samples:this.level>1?4:2,depthTexture:n,generateMipmaps:!1});let r=(n,r,i)=>new En(Math.max(2,Math.round(e/n)),Math.max(2,Math.round(t/n)),{type:r,format:i,depthBuffer:!1,generateMipmaps:!1});this.ao=r(2,l,D),this.aoSoft=r(2,l,D),this.glow=[2,4,8,16,32,64].map(e=>r(e,g,w))}draw(e,t,n=!0){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.autoClear=n,this.quad.render(this.renderer),this.renderer.autoClear=!0}shadows(e){this.scene.traverseVisible(e=>{e.material&&((Array.isArray(e.material)?e.material[0]:e.material).userData.depth?this.swapped.push([e,e.material]):this.hidden.push(e))});for(let[e]of this.swapped)e.material=(Array.isArray(e.material)?e.material[0]:e.material).userData.depth;for(let e of this.hidden)e.visible=!1;for(let t of e)this.renderer.setRenderTarget(t.target),this.renderer.render(this.scene,t.camera);for(let[e,t]of this.swapped)e.material=t;for(let e of this.hidden)e.visible=!0;this.swapped.length=this.hidden.length=0}surround(e,t){let n=t.map(e=>e.visible);t.forEach(e=>e.visible=!1),this.face===0&&this.eye.position.copy(e),this.eye.updateMatrixWorld(!0);let r=this.cubes[1-this.front];this.shared.uPlain.value=1,r.texture.generateMipmaps=this.face===5,this.renderer.setRenderTarget(r,this.face),this.renderer.render(this.scene,this.eye.children[this.face]),this.shared.uPlain.value=0,t.forEach((e,t)=>e.visible=n[t]),++this.face<6||(this.face=0,this.front=1-this.front,this.shared.uEnv.value=r.texture)}warmup(e,t){this.fit(),this.renderer.setRenderTarget(this.main),this.renderer.compile(this.scene,e),this.renderer.setRenderTarget(null),this.at.setFromMatrixPosition(e.matrixWorld);for(let e=0;e<6;e++)this.surround(this.at,t)}render(e,t){let n=this.renderer;this.fit(),this.at.setFromMatrixPosition(e.matrixWorld),this.dir.set(0,0,-1).transformDirection(e.matrixWorld),this.near.aim(this.at.clone().addScaledVector(this.dir,f1.half*.75));let r=[this.near];this.tick%2==0&&(this.wide.aim(this.at.clone().addScaledVector(this.dir,p1.half*.72)),r.push(this.wide)),this.shadows(r),(this.level>1?this.tick%2==1:this.tick%30==1)&&this.surround(this.at,t),this.tick++,n.setRenderTarget(this.main),n.render(this.scene,e);let i={calls:n.info.render.calls,triangles:n.info.render.triangles},{uDepth:a,uInv:o,uProj:s,uPixel:c}=this.aoPass.uniforms;a.value=this.main.depthTexture,o.value=e.projectionMatrixInverse,s.value=e.projectionMatrix,c.value.set(1/this.ao.width,1/this.ao.height),this.draw(this.aoPass,this.ao);let l=this.softPass.uniforms;l.uMap.value=this.ao.texture,l.uDepth.value=this.main.depthTexture,l.uPixel.value.copy(c.value),l.uClip.value.set(e.near,e.far),this.draw(this.softPass,this.aoSoft);let u=this.downPass.uniforms,d=this.upPass.uniforms,f=this.main;for(let e of this.glow)u.uMap.value=f.texture,u.uPixel.value.set(1/f.width,1/f.height),u.uFirst.value=+(f===this.main),this.draw(this.downPass,e),f=e;for(let e=this.glow.length-1;e>0;e--)d.uMap.value=this.glow[e].texture,d.uPixel.value.set(1/this.glow[e].width,1/this.glow[e].height),this.draw(this.upPass,this.glow[e-1],!1);let p=performance.now(),m=this.was?Math.min(.2,(p-this.was)/1e3):9,h=this.eyePass.uniforms;this.was=p,h.uMap.value=this.glow[4].texture,h.uOld.value=this.iris[0].texture,h.uStep.value=1-Math.exp(-m*1.8),this.draw(this.eyePass,this.iris[1]),this.iris.reverse();let g=this.endPass.uniforms;g.uIris.value=this.iris[0].texture,g.uMap.value=this.main.texture,g.uAo.value=this.aoSoft.texture,g.uGlow.value=this.glow[0].texture,g.uPixel.value.set(1/this.main.width,1/this.main.height),this.draw(this.endPass,null),n.info.render.calls=i.calls,n.info.render.triangles=i.triangles}},y1=`manhattan-fpv-flug`,b1=class{text=``;skip=0;time=0;count=0;late=0;longest=0;constructor(){try{this.text=localStorage.getItem(y1)??``}catch{}}begin(){this.time=this.count=this.late=this.longest=0,this.skip=2e3}add(e,t){e<=0||(this.skip>0?this.skip-=e:(this.time+=e,this.count++,e>1500/t&&this.late++,this.longest=Math.max(this.longest,e)))}end(e){if(this.time<5e3)return;let t=Math.round(this.time/1e3),n=e=>e.toFixed(1).replace(`.`,`,`);this.text=`Letzter VR-Flug: ${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)} min, im Schnitt ${n(this.count*1e3/this.time)} Bilder pro Sekunde, ${n(this.late/this.count*100)} % verspätet, längste Lücke ${Math.round(this.longest)} ms, Grafikstufe ${e}.`;try{localStorage.setItem(y1,this.text)}catch{}}},x1={mode:`einsteiger`,craft:`drohne`,chaseDrone:!1,chasePlane:!0,power:!1,sensitivity:1,cameraTilt:20,wind:1,volume:.6,city:.8,battery:!0,hud:!0,snapTurn:!1,showFps:!1,life:!0,finds:``,best:0,graphics:0,autoLevel:2,autoFloor:0,pcLevel:0,joystick:``},S1=`manhattan-fpv`;function C1(e){try{localStorage.setItem(S1,JSON.stringify(e))}catch{}}var w1=1024,T1=`"Bahnschrift", "DIN Alternate", "Roboto Condensed", "Arial Narrow", sans-serif`,E1=`#f4f7f2`,e0=`#ffb52e`,t0=`#ff5a43`;function n0(e,t,n,r,i,a=`left`,o=E1,s=500){e.font=`${s} ${i}px ${T1}`,e.textAlign=a,e.lineJoin=`round`,e.lineWidth=Math.max(4,i*.17),e.strokeStyle=`rgba(8,12,16,0.72)`,e.strokeText(t,n,r),e.fillStyle=o,e.fillText(t,n,r)}var r0=new Intl.NumberFormat(`de-DE`,{maximumFractionDigits:0}),i0=new Intl.NumberFormat(`de-DE`,{minimumFractionDigits:1,maximumFractionDigits:1}),a0=e=>e>=1e3?`${i0.format(e/1e3)} km`:`${r0.format(Math.round(e/10)*10)} m`;function o0(e){return((e+180)%360+360)%360-180}function s0(e,t){let{drone:n,settings:r}=t,i=w1;e.clearRect(0,0,i,640),e.textBaseline=`alphabetic`;let a=n.state===`crashed`;if(r.hud&&!a){let a=-n.heading*180/Math.PI,o=a+t.theta;e.save(),e.beginPath(),e.rect(i/2-230,0,460,120),e.clip();for(let t=Math.ceil((o-50)/15)*15;t<=o+50;t+=15){let n=i/2+(t-o)/100*460,r={0:`N`,45:`NO`,90:`O`,135:`SO`,180:`S`,225:`SW`,270:`W`,315:`NW`}[(t%360+360)%360];r?n0(e,r,n,40,26,`center`,E1,600):(e.fillStyle=`rgba(8,12,16,0.6)`,e.fillRect(n-2.5,22,5,17),e.fillStyle=E1,e.fillRect(n-1,23,2,15))}e.restore(),e.beginPath(),e.moveTo(i/2,52),e.lineTo(i/2-8,64),e.lineTo(520,64),e.closePath(),e.fillStyle=e0,e.fill();let s=null,c=1/0;for(let e of t.places){let t=e.x-n.pos.x,r=e.z-n.pos.z,i=Math.hypot(t,r),o=o0(Math.atan2(t,-r)*180/Math.PI-a);if(i<40||Math.abs(o)>32)continue;let l=i*(1+Math.abs(o)/14);l<c&&(c=l,s={p:e,d:i,a:o})}s&&n0(e,`${s.p.name}  ${a0(s.d)}`,i/2,98,25,`center`),t.craft&&n0(e,t.craft,i/2,136,27,`center`,e0,600),t.score!==null&&(n0(e,`${r0.format(t.score)} Punkte`,70,46,34,`left`,E1,600),t.best&&n0(e,`Rekord ${r0.format(t.best)}`,70,78,23),t.gain&&n0(e,`+${t.gain}`,70,124,40,`left`,e0,700));let l=Math.max(0,n.altitude-n.craft.radius);n0(e,r0.format(n.speed*3.6),150,336,54,`right`,E1,600),n0(e,`km/h`,158,336,24),n0(e,r0.format(l),914,336,54,`right`,E1,600),n0(e,`m`,922,336,24);let u=n.vel.y;if(Math.abs(u)>.5){let t=Math.min(Math.abs(u)*6,70);e.fillStyle=`rgba(8,12,16,0.6)`,e.fillRect(962,316-(u>0?t:0)-2,10,t+4),e.fillStyle=E1,e.fillRect(964,316-(u>0?t:0),6,t)}let d=n.battery,f=d<.12?t0:d<.3?e0:E1;d<.12&&Math.floor(performance.now()/350)%2==0||(e.lineWidth=7,e.strokeStyle=`rgba(8,12,16,0.72)`,e.strokeRect(70,574,62,28),e.lineWidth=3,e.strokeStyle=f,e.strokeRect(70,574,62,28),e.fillStyle=f,e.fillRect(133,582,5,12),e.fillRect(75,579,52*d,18),n0(e,r.battery?`${Math.ceil(d*100)} %`:`unbegrenzt`,150,598,28,`left`,f));let p=Math.floor(n.flightTime);if(n0(e,`${Math.floor(p/60)}:${String(p%60).padStart(2,`0`)}`,954,598,28,`right`),n0(e,r.mode===`acro`?`ACRO`:`EINSTEIGER`,i/2,598,26,`center`,E1,600),r.power&&n0(e,n.craft.plane?`VOLLGAS`:`POWER`,150,374,26,`right`,e0,700),r.mode===`acro`||n.craft.plane){let t=n.quat,r=Math.atan2(2*(t.w*t.z+t.x*t.y),1-2*(t.x*t.x+t.z*t.z)),a=Math.asin(Math.max(-1,Math.min(1,2*(t.w*t.x-t.y*t.z))));e.save(),e.translate(i/2,320),e.rotate(r),e.translate(0,Math.max(-120,Math.min(120,a*200)));for(let[t,n]of[[7,`rgba(8,12,16,0.6)`],[2.5,E1]])e.lineWidth=t,e.strokeStyle=n,e.beginPath(),e.moveTo(-120,0),e.lineTo(-34,0),e.moveTo(34,0),e.lineTo(120,0),e.stroke();e.restore()}n.state===`falling`?Math.floor(performance.now()/250)%2&&n0(e,`${n.craft.energy} leer!`,i/2,432,58,`center`,t0,700):t.danger?Math.floor(performance.now()/200)%2&&n0(e,`Rakete im Anflug!`,i/2,432,52,`center`,t0,700):r.battery&&d<.12?n0(e,`${n.craft.energy} fast leer`,i/2,540,32,`center`,t0,600):n.outOfRange&&n0(e,`Reichweite erreicht, bitte umkehren`,i/2,540,30,`center`,e0,600)}t.fps>0&&n0(e,`${Math.round(t.fps)} B/s${t.stage<0?``:`  Stufe ${t.stage}`}`,954,40,26,`right`,t.fps<68?e0:E1),a?(n0(e,n.crashReason,i/2,120,62,`center`,E1,700),n0(e,`${t.restartKey} drücken, um weiterzufliegen`,i/2,172,32,`center`,e0,500)):t.notice&&n0(e,t.notice,i/2,210,42,`center`,E1,600),t.hint&&!a&&t.hint.split(`
`).forEach((t,n,r)=>n0(e,t,i/2,440+(n-r.length/2)*36,27,`center`))}var c0=1e3,l0=`"Bahnschrift", "DIN Alternate", "Roboto Condensed", "Arial Narrow", sans-serif`,u0=142,d0=40,f0=(e,t,n)=>(e+t+n)%n,p0=(e,t,n,r,i)=>Math.min(i,Math.max(r,Math.round((e+t*n)/n)*n)),m0=class{host;open=!1;dirty=!0;at=0;pick=0;rows;constructor(e){this.host=e;let t=e.settings;this.rows=[{label:`Weiterfliegen`,value:()=>``,press:()=>e.resume()},{label:`Startpunkt`,value:()=>e.spawns[this.pick].name,change:t=>this.pick=f0(this.pick,t,e.spawns.length),press:()=>e.goTo(this.pick)},{label:`Fluggerät`,value:()=>l_[t.craft].name,change:t=>e.craft(t)},{label:`Flugmodus`,value:()=>t.mode===`acro`?`Acro`:`Einsteiger`,change:()=>t.mode=t.mode===`acro`?`einsteiger`:`acro`},{label:`Power-Modus`,value:()=>t.power?t.craft===`drohne`?`an, bis 250 km/h`:`an, Vollgas`:`aus`,change:()=>t.power=!t.power},{label:`Sicht`,value:()=>(t.craft===`drohne`?t.chaseDrone:t.chasePlane)?`von hinten`:t.craft===`drohne`?`Drohnenkamera`:`Cockpit`,change:()=>t.craft===`drohne`?t.chaseDrone=!t.chaseDrone:t.chasePlane=!t.chasePlane},{label:`Drehen in Stufen`,value:()=>t.snapTurn?`an`:`aus`,change:()=>t.snapTurn=!t.snapTurn},{label:`Empfindlichkeit`,value:()=>`${Math.round(t.sensitivity*100)} %`,change:e=>t.sensitivity=p0(t.sensitivity,e,.1,.4,1.6)},{label:`Kamerawinkel (Acro)`,value:()=>`${t.cameraTilt}°`,change:e=>t.cameraTilt=p0(t.cameraTilt,e,5,0,50)},{label:`Wind`,value:()=>[`aus`,`leicht`,`kräftig`][t.wind],change:e=>t.wind=f0(t.wind,e,3)},{label:`Akku`,value:()=>t.battery?`begrenzt`:`unbegrenzt`,change:()=>t.battery=!t.battery},{label:`Fluganzeige`,value:()=>t.hud?`an`:`aus`,change:()=>t.hud=!t.hud},{label:`Verkehr und Flugzeuge`,value:()=>t.life?`an`:`aus`,change:()=>t.life=!t.life},{label:`Grafik`,value:()=>[`automatisch`,`hoch`,`sparsam`][t.graphics],change:e=>{t.graphics=f0(t.graphics,e,3),t.autoFloor=t.pcLevel=0}},{label:`Bildrate anzeigen`,value:()=>t.showFps?`an`:`aus`,change:()=>t.showFps=!t.showFps},{label:`Lautstärke`,value:()=>`${Math.round(t.volume*100)} %`,change:e=>t.volume=p0(t.volume,e,.1,0,1)},{label:`Stadtgeräusche`,value:()=>t.city?`${Math.round(t.city*100)} %`:`aus`,change:e=>t.city=p0(t.city,e,.1,0,1)},{label:`Zum Startbildschirm`,value:()=>``,press:()=>e.leave()}];let n=e.stick;n&&(n.onChange=()=>this.dirty=!0,this.rows.splice(-1,0,{label:`Joystick`,value:()=>n.connected?n.known?`eingerichtet`:`einrichten`:`keiner, Taste daran drücken`,change:()=>n.start()}))}show(){this.open=!0,this.at=0,this.pick=this.host.spawn,this.dirty=!0}hide(){this.host.stick?.cancel(),this.open=!1,this.dirty=!0}handle(e){if(this.host.stick?.guide){e===`back`&&this.host.stick.cancel();return}let t=this.rows[this.at];this.dirty=!0,e===`up`?this.at=f0(this.at,-1,this.rows.length):e===`down`?this.at=f0(this.at,1,this.rows.length):e===`left`||e===`right`?t.change&&(t.change(e===`left`?-1:1),this.host.changed()):e===`ok`?t.press?t.press():(t.change?.(1),this.host.changed()):e===`back`&&this.host.resume()}pointer(e,t,n){if(this.host.stick?.guide)return;let r=Math.floor((t-u0)/d0);if(r<0||r>=this.rows.length||(r!==this.at&&(this.at=r,this.dirty=!0),!n))return;let i=this.rows[r];i.change&&e>450?this.handle(e<522?`left`:e>792?`right`:i.press?`ok`:`right`):this.handle(`ok`)}draw(e){this.dirty=!1;let t=c0;e.clearRect(0,0,900,t),e.fillStyle=`rgba(13,19,25,0.94)`,e.fillRect(0,0,900,t),e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=`#f4f7f2`,e.font=`600 50px ${l0}`;let n=this.host.stick?.guide;e.fillText(n?`Joystick einrichten`:`Pause`,54,92),n?(n.forEach((t,n)=>{e.fillStyle=n===0?`#9aa7ad`:n===3?`#ffb52e`:`#f4f7f2`,e.font=`500 ${n===0?28:34}px ${l0}`,e.fillText(t,54,220+n*74,792)}),e.fillStyle=`#9aa7ad`,e.font=`400 24px ${l0}`,e.fillText(`Esc: abbrechen`,54,938)):(this.rows.forEach((t,n)=>{let r=u0+n*d0,i=n===this.at;i&&(e.fillStyle=`#ffb52e`,e.fillRect(30,r,840,36)),e.fillStyle=i?`#14100a`:`#dfe5e2`,e.font=`${i?600:500} 28px ${l0}`,e.textAlign=`left`,e.fillText(t.label,54,r+29);let a=t.value();a&&(e.textAlign=`center`,e.fillText(a,657,r+29),e.fillStyle=i?`#14100a`:`#7f8c92`,e.fillText(`‹`,468,r+28),e.fillText(`›`,846,r+28))}),e.textAlign=`left`,e.fillStyle=`#9aa7ad`,e.font=`400 24px ${l0}`,(this.host.inVr()?[`Stick hoch/runter: wählen, links/rechts: ändern, A: bestätigen, B: zurück`,`Im Flug: Greiftaste schießen, A Neustart, B Flugmodus, X nächster Ort, Trigger links Power, rechts Turbo`]:[`Pfeiltasten oder Maus: wählen und ändern, Enter: bestätigen, Esc: zurück`,`Im Flug: Leertaste schießen, P Power, V Fluggerät, K Sicht, R Neustart, M Modus, N nächster Ort, Umschalt Turbo`]).forEach((t,n)=>e.fillText(t,54,938+n*32,792)))}},h0=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},g0=0x3b9b9cf1,_0=0x3b9b9cf4,v0=0x3b9b9cf5,y0=0x3b9bcbd4,b0=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var x0=[171,75,84,88,32,50,48,187,13,10,26,10];function S0(e){return new TextDecoder().decode(e)}var C0,w0,T0,E0,ev={env:{emscripten_notify_memory_growth:e=>{T0=new Uint8Array(w0.exports.memory.buffer),E0=new DataView(T0.buffer)}}},tv=class{init(){return C0||=typeof fetch<`u`?fetch(`data:application/wasm;base64,${nv}`).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,ev)).then(this._init):WebAssembly.instantiate(Buffer.from(nv,`base64`),ev).then(this._init)}_init(e){w0=e.instance,ev.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!w0)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=w0.exports.malloc(n);if(T0.set(e,r),t===0&&(t=Number(w0.exports.ZSTD_findDecompressedSize(r,n))),t===-1){w0.exports.free(r);let t=[];for(let n of this.decodeStreaming([e]))t.push(n);if(t.length===1)return t[0];let n=t.reduce((e,t)=>e+t.byteLength,0),i=new Uint8Array(n),a=0;for(let e of t)i.set(e,a),a+=e.byteLength;return i}let i=w0.exports.malloc(t),a=w0.exports.ZSTD_decompress(i,t,r,n),o=T0.slice(i,i+a);return w0.exports.free(r),w0.exports.free(i),o}*decodeStreaming(e){if(!w0)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let t=w0.exports.ZSTD_DStreamInSize(),n=w0.exports.malloc(t),r=w0.exports.ZSTD_DStreamOutSize(),i=w0.exports.malloc(r),a=w0.exports.ZSTD_createDCtx(),o=w0.exports.malloc(12),s=w0.exports.malloc(12),c=0;for(let t of e){let e=w0.exports.malloc(t.byteLength);for(T0.set(t,e),E0.setInt32(o,e,!0),E0.setInt32(o+4,t.byteLength,!0),E0.setInt32(o+4+4,0,!0);E0.getUint32(o+4+4,!0)<E0.getUint32(o+4,!0);){E0.setInt32(s,i,!0),E0.setInt32(s+4,r,!0),E0.setInt32(s+4+4,0,!0),c=w0.exports.ZSTD_decompressStream(a,s,o);let e=E0.getUint32(s+4+4,!0);yield T0.slice(i,i+e)}w0.exports.free(e)}if(w0.exports.ZSTD_freeDCtx(a),w0.exports.free(n),w0.exports.free(i),w0.exports.free(o),w0.exports.free(s),c!==0)throw Error(`Incomplete stream, more data expected.`)}},nv=`AGFzbQEAAAABpgEVYAF/AGADf39/AX9gA39/fwBgAX8Bf2AFf39/f38Bf2ACf38AYAABf2ACf38Bf2AEf39/fwF/YAd/f39/f39/AGAGf39/f39/AX9gB39/f39/f38Bf2AEf39/fwF+YAJ/fwF+YAF/AX5gDn9/f39/f39/f39/f39/AX9gCH9/f39/f39/AX9gCX9/f39/f39/fwF/YAN+f38BfmAFf39/f38AYAAAAicBA2Vudh9lbXNjcmlwdGVuX25vdGlmeV9tZW1vcnlfZ3Jvd3RoAAADPTwDAAMABgQLAQIHBwAICAkMBAQDBAIGAwEDAAgBDQEBAgMKBQAJAQoCDgAJDwICAhAREhMIBAcGBgEEABQEBQFwAQICBQcBAYICgIACBggBfwFBoJ8ECwepAg4GbWVtb3J5AgAPWlNURF9jcmVhdGVEQ3R4ABYNWlNURF9mcmVlREN0eAAZGVpTVERfZmluZERlY29tcHJlc3NlZFNpemUAHQ9aU1REX2RlY29tcHJlc3MANBJaU1REX0RTdHJlYW1JblNpemUANxNaU1REX0RTdHJlYW1PdXRTaXplADgVWlNURF9kZWNvbXByZXNzU3RyZWFtADkGbWFsbG9jAAEEZnJlZQACGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBABlfZW1zY3JpcHRlbl9zdGFja19yZXN0b3JlAAQcZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudAAFIl9fY3hhX2luY3JlbWVudF9leGNlcHRpb25fcmVmY291bnQAOwkHAQBBAQsBPAwBCgrxtwM81ScBC38jAEEQayIKJAACQAJAAkACQAJAAkACQAJAAkACQCAAQfQBTQRAQagbKAIAIgRBECAAQQtqQfgDcSAAQQtJGyIGQQN2IgB2IgFBA3EEQAJAIAFBf3NBAXEgAGoiAkEDdCIBQdAbaiIAIAFB2BtqKAIAIgEoAggiBUYEQEGoGyAEQX4gAndxNgIADAELIAUgADYCDCAAIAU2AggLIAFBCGohACABIAJBA3QiAkEDcjYCBCABIAJqIgEgASgCBEEBcjYCBAwLCyAGQbAbKAIAIghNDQEgAQRAAkBBAiAAdCICQQAgAmtyIAEgAHRxaCIBQQN0IgBB0BtqIgIgAEHYG2ooAgAiACgCCCIFRgRAQagbIARBfiABd3EiBDYCAAwBCyAFIAI2AgwgAiAFNgIICyAAIAZBA3I2AgQgACAGaiIHIAFBA3QiASAGayIFQQFyNgIEIAAgAWogBTYCACAIBEAgCEF4cUHQG2ohAUG8GygCACECAn8gBEEBIAhBA3Z0IgNxRQRAQagbIAMgBHI2AgAgAQwBCyABKAIICyEDIAEgAjYCCCADIAI2AgwgAiABNgIMIAIgAzYCCAsgAEEIaiEAQbwbIAc2AgBBsBsgBTYCAAwLC0GsGygCACILRQ0BIAtoQQJ0QdgdaigCACICKAIEQXhxIAZrIQMgAiEBA0ACQCABKAIQIgBFBEAgASgCFCIARQ0BCyAAKAIEQXhxIAZrIgEgAyABIANJIgEbIQMgACACIAEbIQIgACEBDAELCyACKAIYIQkgAiACKAIMIgBHBEAgAigCCCIBIAA2AgwgACABNgIIDAoLIAIoAhQiAQR/IAJBFGoFIAIoAhAiAUUNAyACQRBqCyEFA0AgBSEHIAEiAEEUaiEFIAAoAhQiAQ0AIABBEGohBSAAKAIQIgENAAsgB0EANgIADAkLQX8hBiAAQb9/Sw0AIABBC2oiAUF4cSEGQawbKAIAIgdFDQBBHyEIQQAgBmshAyAAQfT//wdNBEAgBkEmIAFBCHZnIgBrdkEBcSAAQQF0a0E+aiEICwJAAkACQCAIQQJ0QdgdaigCACIBRQRAQQAhAAwBC0EAIQAgBkEZIAhBAXZrQQAgCEEfRxt0IQIDQAJAIAEoAgRBeHEgBmsiBCADTw0AIAEhBSAEIgMNAEEAIQMgASEADAMLIAAgASgCFCIEIAQgASACQR12QQRxaigCECIBRhsgACAEGyEAIAJBAXQhAiABDQALCyAAIAVyRQRAQQAhBUECIAh0IgBBACAAa3IgB3EiAEUNAyAAaEECdEHYHWooAgAhAAsgAEUNAQsDQCAAKAIEQXhxIAZrIgIgA0khASACIAMgARshAyAAIAUgARshBSAAKAIQIgEEfyABBSAAKAIUCyIADQALCyAFRQ0AIANBsBsoAgAgBmtPDQAgBSgCGCEIIAUgBSgCDCIARwRAIAUoAggiASAANgIMIAAgATYCCAwICyAFKAIUIgEEfyAFQRRqBSAFKAIQIgFFDQMgBUEQagshAgNAIAIhBCABIgBBFGohAiAAKAIUIgENACAAQRBqIQIgACgCECIBDQALIARBADYCAAwHCyAGQbAbKAIAIgVNBEBBvBsoAgAhAAJAIAUgBmsiAUEQTwRAIAAgBmoiAiABQQFyNgIEIAAgBWogATYCACAAIAZBA3I2AgQMAQsgACAFQQNyNgIEIAAgBWoiASABKAIEQQFyNgIEQQAhAkEAIQELQbAbIAE2AgBBvBsgAjYCACAAQQhqIQAMCQsgBkG0GygCACICSQRAQbQbIAIgBmsiATYCAEHAG0HAGygCACIAIAZqIgI2AgAgAiABQQFyNgIEIAAgBkEDcjYCBCAAQQhqIQAMCQtBACEAIAZBL2oiAwJ/QYAfKAIABEBBiB8oAgAMAQtBjB9CfzcCAEGEH0KAoICAgIAENwIAQYAfIApBDGpBcHFB2KrVqgVzNgIAQZQfQQA2AgBB5B5BADYCAEGAIAsiAWoiBEEAIAFrIgdxIgEgBk0NCEHgHigCACIFBEBB2B4oAgAiCCABaiIJIAhNIAUgCUlyDQkLAkBB5B4tAABBBHFFBEACQAJAAkACQEHAGygCACIFBEBB6B4hAANAIAAoAgAiCCAFTQRAIAUgCCAAKAIEakkNAwsgACgCCCIADQALC0EAEAMiAkF/Rg0DIAEhBEGEHygCACIAQQFrIgUgAnEEQCABIAJrIAIgBWpBACAAa3FqIQQLIAQgBk0NA0HgHigCACIABEBB2B4oAgAiBSAEaiIHIAVNIAAgB0lyDQQLIAQQAyIAIAJHDQEMBQsgBCACayAHcSIEEAMiAiAAKAIAIAAoAgRqRg0BIAIhAAsgAEF/Rg0BIAZBMGogBE0EQCAAIQIMBAtBiB8oAgAiAiADIARrakEAIAJrcSICEANBf0YNASACIARqIQQgACECDAMLIAJBf0cNAgtB5B5B5B4oAgBBBHI2AgALIAEQAyICQX9GQQAQAyIAQX9GciAAIAJNcg0FIAAgAmsiBCAGQShqTQ0FC0HYHkHYHigCACAEaiIANgIAQdweKAIAIABJBEBB3B4gADYCAAsCQEHAGygCACIDBEBB6B4hAANAIAIgACgCACIBIAAoAgQiBWpGDQIgACgCCCIADQALDAQLQbgbKAIAIgBBACAAIAJNG0UEQEG4GyACNgIAC0EAIQBB7B4gBDYCAEHoHiACNgIAQcgbQX82AgBBzBtBgB8oAgA2AgBB9B5BADYCAANAIABBA3QiAUHYG2ogAUHQG2oiBTYCACABQdwbaiAFNgIAIABBAWoiAEEgRw0AC0G0GyAEQShrIgBBeCACa0EHcSIBayIFNgIAQcAbIAEgAmoiATYCACABIAVBAXI2AgQgACACakEoNgIEQcQbQZAfKAIANgIADAQLIAIgA00gASADS3INAiAAKAIMQQhxDQIgACAEIAVqNgIEQcAbIANBeCADa0EHcSIAaiIBNgIAQbQbQbQbKAIAIARqIgIgAGsiADYCACABIABBAXI2AgQgAiADakEoNgIEQcQbQZAfKAIANgIADAMLQQAhAAwGC0EAIQAMBAtBuBsoAgAgAksEQEG4GyACNgIACyACIARqIQVB6B4hAAJAA0AgBSAAKAIAIgFHBEAgACgCCCIADQEMAgsLIAAtAAxBCHFFDQMLQegeIQADQAJAIAAoAgAiASADTQRAIAMgASAAKAIEaiIFSQ0BCyAAKAIIIQAMAQsLQbQbIARBKGsiAEF4IAJrQQdxIgFrIgc2AgBBwBsgASACaiIBNgIAIAEgB0EBcjYCBCAAIAJqQSg2AgRBxBtBkB8oAgA2AgAgAyAFQScgBWtBB3FqQS9rIgAgACADQRBqSRsiAUEbNgIEIAFB8B4pAgA3AhAgAUHoHikCADcCCEHwHiABQQhqNgIAQeweIAQ2AgBB6B4gAjYCAEH0HkEANgIAIAFBGGohAANAIABBBzYCBCAAQQhqIQIgAEEEaiEAIAIgBUkNAAsgASADRg0AIAEgASgCBEF+cTYCBCADIAEgA2siAkEBcjYCBCABIAI2AgACfyACQf8BTQRAIAJBeHFB0BtqIQACf0GoGygCACIBQQEgAkEDdnQiAnFFBEBBqBsgASACcjYCACAADAELIAAoAggLIQEgACADNgIIIAEgAzYCDEEMIQJBCAwBC0EfIQAgAkH///8HTQRAIAJBJiACQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgAyAANgIcIANCADcCECAAQQJ0QdgdaiEBAkACQEGsGygCACIFQQEgAHQiBHFFBEBBrBsgBCAFcjYCACABIAM2AgAMAQsgAkEZIABBAXZrQQAgAEEfRxt0IQAgASgCACEFA0AgBSIBKAIEQXhxIAJGDQIgAEEddiEFIABBAXQhACABIAVBBHFqIgQoAhAiBQ0ACyAEIAM2AhALIAMgATYCGEEIIQIgAyIBIQBBDAwBCyABKAIIIgAgAzYCDCABIAM2AgggAyAANgIIQQAhAEEYIQJBDAsgA2ogATYCACACIANqIAA2AgALQbQbKAIAIgAgBk0NAEG0GyAAIAZrIgE2AgBBwBtBwBsoAgAiACAGaiICNgIAIAIgAUEBcjYCBCAAIAZBA3I2AgQgAEEIaiEADAQLQaQbQTA2AgBBACEADAMLIAAgAjYCACAAIAAoAgQgBGo2AgQgAkF4IAJrQQdxaiIIIAZBA3I2AgQgAUF4IAFrQQdxaiIEIAYgCGoiA2shBwJAQcAbKAIAIARGBEBBwBsgAzYCAEG0G0G0GygCACAHaiIANgIAIAMgAEEBcjYCBAwBC0G8GygCACAERgRAQbwbIAM2AgBBsBtBsBsoAgAgB2oiADYCACADIABBAXI2AgQgACADaiAANgIADAELIAQoAgQiAEEDcUEBRgRAIABBeHEhCSAEKAIMIQICQCAAQf8BTQRAIAQoAggiASACRgRAQagbQagbKAIAQX4gAEEDdndxNgIADAILIAEgAjYCDCACIAE2AggMAQsgBCgCGCEGAkAgAiAERwRAIAQoAggiACACNgIMIAIgADYCCAwBCwJAIAQoAhQiAAR/IARBFGoFIAQoAhAiAEUNASAEQRBqCyEBA0AgASEFIAAiAkEUaiEBIAAoAhQiAA0AIAJBEGohASACKAIQIgANAAsgBUEANgIADAELQQAhAgsgBkUNAAJAIAQoAhwiAEECdEHYHWoiASgCACAERgRAIAEgAjYCACACDQFBrBtBrBsoAgBBfiAAd3E2AgAMAgsCQCAEIAYoAhBGBEAgBiACNgIQDAELIAYgAjYCFAsgAkUNAQsgAiAGNgIYIAQoAhAiAARAIAIgADYCECAAIAI2AhgLIAQoAhQiAEUNACACIAA2AhQgACACNgIYCyAHIAlqIQcgBCAJaiIEKAIEIQALIAQgAEF+cTYCBCADIAdBAXI2AgQgAyAHaiAHNgIAIAdB/wFNBEAgB0F4cUHQG2ohAAJ/QagbKAIAIgFBASAHQQN2dCICcUUEQEGoGyABIAJyNgIAIAAMAQsgACgCCAshASAAIAM2AgggASADNgIMIAMgADYCDCADIAE2AggMAQtBHyECIAdB////B00EQCAHQSYgB0EIdmciAGt2QQFxIABBAXRrQT5qIQILIAMgAjYCHCADQgA3AhAgAkECdEHYHWohAAJAAkBBrBsoAgAiAUEBIAJ0IgVxRQRAQawbIAEgBXI2AgAgACADNgIADAELIAdBGSACQQF2a0EAIAJBH0cbdCECIAAoAgAhAQNAIAEiACgCBEF4cSAHRg0CIAJBHXYhASACQQF0IQIgACABQQRxaiIFKAIQIgENAAsgBSADNgIQCyADIAA2AhggAyADNgIMIAMgAzYCCAwBCyAAKAIIIgEgAzYCDCAAIAM2AgggA0EANgIYIAMgADYCDCADIAE2AggLIAhBCGohAAwCCwJAIAhFDQACQCAFKAIcIgFBAnRB2B1qIgIoAgAgBUYEQCACIAA2AgAgAA0BQawbIAdBfiABd3EiBzYCAAwCCwJAIAUgCCgCEEYEQCAIIAA2AhAMAQsgCCAANgIUCyAARQ0BCyAAIAg2AhggBSgCECIBBEAgACABNgIQIAEgADYCGAsgBSgCFCIBRQ0AIAAgATYCFCABIAA2AhgLAkAgA0EPTQRAIAUgAyAGaiIAQQNyNgIEIAAgBWoiACAAKAIEQQFyNgIEDAELIAUgBkEDcjYCBCAFIAZqIgQgA0EBcjYCBCADIARqIAM2AgAgA0H/AU0EQCADQXhxQdAbaiEAAn9BqBsoAgAiAUEBIANBA3Z0IgJxRQRAQagbIAEgAnI2AgAgAAwBCyAAKAIICyEBIAAgBDYCCCABIAQ2AgwgBCAANgIMIAQgATYCCAwBC0EfIQAgA0H///8HTQRAIANBJiADQQh2ZyIAa3ZBAXEgAEEBdGtBPmohAAsgBCAANgIcIARCADcCECAAQQJ0QdgdaiEBAkACQCAHQQEgAHQiAnFFBEBBrBsgAiAHcjYCACABIAQ2AgAgBCABNgIYDAELIANBGSAAQQF2a0EAIABBH0cbdCEAIAEoAgAhAQNAIAEiAigCBEF4cSADRg0CIABBHXYhASAAQQF0IQAgAiABQQRxaiIHKAIQIgENAAsgByAENgIQIAQgAjYCGAsgBCAENgIMIAQgBDYCCAwBCyACKAIIIgAgBDYCDCACIAQ2AgggBEEANgIYIAQgAjYCDCAEIAA2AggLIAVBCGohAAwBCwJAIAlFDQACQCACKAIcIgFBAnRB2B1qIgUoAgAgAkYEQCAFIAA2AgAgAA0BQawbIAtBfiABd3E2AgAMAgsCQCACIAkoAhBGBEAgCSAANgIQDAELIAkgADYCFAsgAEUNAQsgACAJNgIYIAIoAhAiAQRAIAAgATYCECABIAA2AhgLIAIoAhQiAUUNACAAIAE2AhQgASAANgIYCwJAIANBD00EQCACIAMgBmoiAEEDcjYCBCAAIAJqIgAgACgCBEEBcjYCBAwBCyACIAZBA3I2AgQgAiAGaiIFIANBAXI2AgQgAyAFaiADNgIAIAgEQCAIQXhxQdAbaiEAQbwbKAIAIQECf0EBIAhBA3Z0IgcgBHFFBEBBqBsgBCAHcjYCACAADAELIAAoAggLIQQgACABNgIIIAQgATYCDCABIAA2AgwgASAENgIIC0G8GyAFNgIAQbAbIAM2AgALIAJBCGohAAsgCkEQaiQAIAAL3AsBCH8CQCAARQ0AIABBCGsiAyAAQQRrKAIAIgJBeHEiAGohBQJAIAJBAXENACACQQJxRQ0BIAMgAygCACIEayIDQbgbKAIASQ0BIAAgBGohAAJAAkACQEG8GygCACADRwRAIAMoAgwhASAEQf8BTQRAIAEgAygCCCICRw0CQagbQagbKAIAQX4gBEEDdndxNgIADAULIAMoAhghByABIANHBEAgAygCCCICIAE2AgwgASACNgIIDAQLIAMoAhQiAgR/IANBFGoFIAMoAhAiAkUNAyADQRBqCyEEA0AgBCEGIAIiAUEUaiEEIAEoAhQiAg0AIAFBEGohBCABKAIQIgINAAsgBkEANgIADAMLIAUoAgQiAkEDcUEDRw0DQbAbIAA2AgAgBSACQX5xNgIEIAMgAEEBcjYCBCAFIAA2AgAPCyACIAE2AgwgASACNgIIDAILQQAhAQsgB0UNAAJAIAMoAhwiBEECdEHYHWoiAigCACADRgRAIAIgATYCACABDQFBrBtBrBsoAgBBfiAEd3E2AgAMAgsCQCADIAcoAhBGBEAgByABNgIQDAELIAcgATYCFAsgAUUNAQsgASAHNgIYIAMoAhAiAgRAIAEgAjYCECACIAE2AhgLIAMoAhQiAkUNACABIAI2AhQgAiABNgIYCyADIAVPDQAgBSgCBCIEQQFxRQ0AAkACQAJAAkAgBEECcUUEQEHAGygCACAFRgRAQcAbIAM2AgBBtBtBtBsoAgAgAGoiADYCACADIABBAXI2AgQgA0G8GygCAEcNBkGwG0EANgIAQbwbQQA2AgAPC0G8GygCACIHIAVGBEBBvBsgAzYCAEGwG0GwGygCACAAaiIANgIAIAMgAEEBcjYCBCAAIANqIAA2AgAPCyAEQXhxIABqIQAgBSgCDCEBIARB/wFNBEAgBSgCCCICIAFGBEBBqBtBqBsoAgBBfiAEQQN2d3E2AgAMBQsgAiABNgIMIAEgAjYCCAwECyAFKAIYIQggASAFRwRAIAUoAggiAiABNgIMIAEgAjYCCAwDCyAFKAIUIgIEfyAFQRRqBSAFKAIQIgJFDQIgBUEQagshBANAIAQhBiACIgFBFGohBCABKAIUIgINACABQRBqIQQgASgCECICDQALIAZBADYCAAwCCyAFIARBfnE2AgQgAyAAQQFyNgIEIAAgA2ogADYCAAwDC0EAIQELIAhFDQACQCAFKAIcIgRBAnRB2B1qIgIoAgAgBUYEQCACIAE2AgAgAQ0BQawbQawbKAIAQX4gBHdxNgIADAILAkAgBSAIKAIQRgRAIAggATYCEAwBCyAIIAE2AhQLIAFFDQELIAEgCDYCGCAFKAIQIgIEQCABIAI2AhAgAiABNgIYCyAFKAIUIgJFDQAgASACNgIUIAIgATYCGAsgAyAAQQFyNgIEIAAgA2ogADYCACADIAdHDQBBsBsgADYCAA8LIABB/wFNBEAgAEF4cUHQG2ohAgJ/QagbKAIAIgRBASAAQQN2dCIAcUUEQEGoGyAAIARyNgIAIAIMAQsgAigCCAshACACIAM2AgggACADNgIMIAMgAjYCDCADIAA2AggPC0EfIQEgAEH///8HTQRAIABBJiAAQQh2ZyICa3ZBAXEgAkEBdGtBPmohAQsgAyABNgIcIANCADcCECABQQJ0QdgdaiEEAn8CQAJ/QawbKAIAIgZBASABdCICcUUEQEGsGyACIAZyNgIAIAQgAzYCAEEYIQFBCAwBCyAAQRkgAUEBdmtBACABQR9HG3QhASAEKAIAIQQDQCAEIgIoAgRBeHEgAEYNAiABQR12IQQgAUEBdCEBIAIgBEEEcWoiBigCECIEDQALIAYgAzYCEEEYIQEgAiEEQQgLIQAgAyICDAELIAIoAggiBCADNgIMIAIgAzYCCEEYIQBBCCEBQQALIQYgASADaiAENgIAIAMgAjYCDCAAIANqIAY2AgBByBtByBsoAgBBAWsiAEF/IAAbNgIACwtsAQJ/QaAbKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAPwBBEHRrQf//A2pBEHZAAEF/RgR/QQAFQQAQAEEBCw0BC0GkG0EwNgIAQX8PC0GgGyAANgIAIAELBgAgACQACwQAIwALuQUBDH8jAEEQayIMJAACQCAEQQdNBEAgDEIANwMIIAQEQCAMQQhqIAMgBPwKAAALQWwgACABIAIgDEEIakEIEAYiACAAIARLGyAAIABBiX9JGyEFDAELIAEoAgBBAWoiDkEBdCIIBEAgAEEAIAj8CwALIAMoAAAiBUEPcSIHQQpLBEBBVCEFDAELIAIgB0EFajYCACADIARqIgJBBGshCCACQQdrIQ0gB0EGaiEPQQQhBiAFQQR2IQVBICAHdCIJQQFyIQpBACECQQEhByADIQQDQAJAIAdBAXFFBEADQCAFQX9zQYCAgIB4cmgiB0EYSUUEQCACQSRqIQIgBCANTQR/IARBA2oFIAQgDWtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLIAYgB0EecSILakECaiEGIAdBAXZBA2wgAmogBSALdkEDcWoiAiAOTw0BAn8gBCANSyAGQQN2IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAQgCGtBA3QgBmpBH3EhBiAICyIEKAAAIAZ2IQULIAUgCUEBa3EiByAJQQF0QQFrIgsgCmsiEEkEfyAPQQFrBSAFIAtxIgUgEEEAIAUgCU4bayEHIA8LIQUgACACQQF0aiAHQQFrIgs7AQAgAkEBaiECIAUgBmohBiAJQQEgB2sgCyAHQQBKGyAKaiIKSgRAIApBAkgNAUEgIApnIgVrIQ9BASAFQR9zdCEJCyACIA5PDQAgC0EARyEHAn8gBCANSyAGQQN1IARqIgUgCEtxRQRAIAZBB3EhBiAFDAELIAYgBCAIa0EDdGpBH3EhBiAICyIEKAAAIAZ2IQUMAQsLQWwhBSAKQQFHDQAgAiAOSwRAQVAhBQwBCyAGQSBKDQAgASACQQFrNgIAIAQgBkEHakEDdWogA2shBQsgDEEQaiQAIAULrRkCEX8BfiMAQTBrIgckAEG4fyEIAkAgBUUNACAELAAAIglB/wFxIQ0CQAJAIAlBAEgEQCANQf4Aa0EBdiIGIAVPDQMgDUH/AGsiCEH/AUsNAiAEQQFqIQRBACEFA0AgBSAITwRAIAYhDQwDBSAAIAVqIg0gBCAFQQF2aiIJLQAAQQR2OgAAIA0gCS0AAEEPcToAASAFQQJqIQUMAQsACwALIAUgDU0NAiAHQf8BNgIEIAYgB0EEaiAHQQhqIARBAWoiCiANEAYiBEGIf0sEQCAEIQgMAwtBVCEIIAcoAggiC0EGSw0CIAcoAgQiBUEBdCIMQQJqrUIBIAuthiIYQQQgC3QiCUEIaq18fEILfEL8//////////8Ag0LoAlYNAkFSIQggBUH/AUsNAkHoAiAJa60gBUEBaiIQQQF0rSAYfEIIfFQNAiANIARrIRQgBCAKaiEVIAwgBkGABGoiDCAJakEEaiIWakECaiERIAZBhARqIRcgBkGGBGohE0GAgAIgC3RBEHYhCEEAIQVBASEOQQEgC3QiCkEBayISIQQDQCAFIBBGRQRAAkAgBiAFQQF0Ig9qLwEAIglB//8DRgRAIBMgBEECdGogBToAACAEQQFrIQRBASEJDAELIA5BACAIIAnBShshDgsgDyAWaiAJOwEAIAVBAWohBQwBCwsgBiAOOwGCBCAGIAs7AYAEAkAgBCASRgRAQgAhGEEAIQlBACEIA0AgCSAQRgRAIApBA3YgCkEBdmpBA2oiBkEBdCEJQQAhBEEAIQgDQCAIIApPDQQgCCARaiEQQQAhBQNAIAVBAkZFBEAgEyAFIAZsIARqIBJxQQJ0aiAFIBBqLQAAOgAAIAVBAWohBQwBCwsgCEECaiEIIAQgCWogEnEhBAwACwAFIAYgCUEBdGouAQAhBCAIIBFqIg8gGDcAAEEIIQUDQCAEIAVMRQRAIAUgD2ogGDcAACAFQQhqIQUMAQsLIBhCgYKEiJCgwIABfCEYIAlBAWohCSAEIAhqIQgMAQsACwALIApBA3YgCkEBdmpBA2ohEUEAIQhBACEFA0AgCCAQRkUEQEEAIQkgBiAIQQF0ai4BACIPQQAgD0EAShshDwNAIAkgD0ZFBEAgEyAFQQJ0aiAIOgAAA0AgBSARaiAScSIFIARLDQALIAlBAWohCQwBCwsgCEEBaiEIDAELC0F/IQggBQ0DCyALQR9rIQhBACEFA0AgBSAKRkUEQCAWIBcgBUECdGoiBC0AAkEBdGoiBiAGLwEAIgZBAWo7AQAgBCAIIAZnaiIJOgADIAQgBiAJdCAKazsBACAFQQFqIQUMAQsLAkACQCAOQf//A3EEQCAHQRxqIgQgFSAUEAgiCEGIf0sNAiAHQRRqIAQgDBAJIAdBDGogBCAMEAkgBygCICIIQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAhBA3ZrIgU2AiQgCEEHcQwBCyAEIAcoAigiBUYNASAHIAQgBCAFayAIQQN2IgYgBCAGayAFSRsiBGsiBTYCJCAIIARBA3RrCyIINgIgIAcgBSgAADYCHAtBACEFA0ACQAJAIAhBIU8EQCAHQbAaNgIkDAELIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBDYCJEEBIQkgCEEHcQwBCyAEIAcoAigiBkYNASAHIAQgCEEDdiIJIAQgBmsgBCAJayAGTyIJGyIGayIENgIkIAggBkEDdGsLNgIgIAcgBCgAADYCHCAJRSAFQfsBS3INACAAIAVqIgggB0EUaiAHQRxqIgQQCjoAACAIIAdBDGogBBAKOgABAkAgBygCICIGQSFPBEAgB0GwGjYCJAwBCyAHKAIkIgQgBygCLE8EQCAHIAZBB3E2AiAgByAEIAZBA3ZrIgQ2AiQgByAEKAAANgIcDAMLIAQgBygCKCIJRg0AIAcgBiAEIAlrIAZBA3YiBiAEIAZrIgYgCUkbIgpBA3RrNgIgIAcgBCAKayIENgIkIAcgBCgAADYCHCAGIAlPDQILIAVBAnIhBQsgAEEBaiEMAn8CQANAQbp/IQggBUH9AUsNByAAIAVqIgogB0EUaiAHQRxqEAo6AAAgBSAMaiELIAcoAiAiBkEgSw0BAkAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIENgIkIAZBB3EMAQsgBCAHKAIoIglGDQEgByAEIAQgCWsgBkEDdiIOIAQgDmsgCUkbIglrIgQ2AiQgBiAJQQN0aws2AiAgByAEKAAANgIcCyAFQf0BRg0HIAsgB0EMaiAHQRxqEAo6AAAgBUECaiEFIAcoAiAiBkEgTQRAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgBkEDdmsiCDYCJCAGQQdxDAELIAQgBygCKCIIRg0CIAcgBCAEIAhrIAZBA3YiCSAEIAlrIAhJGyIEayIINgIkIAYgBEEDdGsLNgIgIAcgCCgAADYCHAwBCwsgB0GwGjYCJCAAIAVqIAdBFGogB0EcahAKOgAAIApBA2oMAQsgB0GwGjYCJCALIAdBDGogB0EcahAKOgAAIApBAmoLIABrIQgMBAsgCCAHQRRqIAdBHGoiBBAKOgACIAggB0EMaiAEEAo6AAMgBUEEaiEFIAcoAiAhCAwACwALIAdBHGoiBCAVIBQQCCIIQYh/Sw0BIAdBFGogBCAMEAkgB0EMaiAEIAwQCSAHKAIgIghBIEsNAAJAIAcCfyAHKAIkIgQgBygCLE8EQCAHIAQgCEEDdmsiBTYCJCAIQQdxDAELIAQgBygCKCIFRg0BIAcgBCAEIAVrIAhBA3YiBiAEIAZrIAVJGyIEayIFNgIkIAggBEEDdGsLIgg2AiAgByAFKAAANgIcC0EAIQUDQAJAAkAgCEEhTwRAIAdBsBo2AiQMAQsgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAIQQN2ayIENgIkQQEhCSAIQQdxDAELIAQgBygCKCIGRg0BIAcgBCAIQQN2IgkgBCAGayAEIAlrIAZPIgkbIgZrIgQ2AiQgCCAGQQN0aws2AiAgByAEKAAANgIcIAlFIAVB+wFLcg0AIAAgBWoiCCAHQRRqIAdBHGoiBBALOgAAIAggB0EMaiAEEAs6AAECQCAHKAIgIgZBIU8EQCAHQbAaNgIkDAELIAcoAiQiBCAHKAIsTwRAIAcgBkEHcTYCICAHIAQgBkEDdmsiBDYCJCAHIAQoAAA2AhwMAwsgBCAHKAIoIglGDQAgByAGIAQgCWsgBkEDdiIGIAQgBmsiBiAJSRsiCkEDdGs2AiAgByAEIAprIgQ2AiQgByAEKAAANgIcIAYgCU8NAgsgBUECciEFCyAAQQFqIQwCfwJAA0BBun8hCCAFQf0BSw0GIAAgBWoiCiAHQRRqIAdBHGoQCzoAACAFIAxqIQsgBygCICIGQSBLDQECQCAHAn8gBygCJCIEIAcoAixPBEAgByAEIAZBA3ZrIgQ2AiQgBkEHcQwBCyAEIAcoAigiCUYNASAHIAQgBCAJayAGQQN2Ig4gBCAOayAJSRsiCWsiBDYCJCAGIAlBA3RrCzYCICAHIAQoAAA2AhwLIAVB/QFGDQYgCyAHQQxqIAdBHGoQCzoAACAFQQJqIQUgBygCICIGQSBNBEAgBwJ/IAcoAiQiBCAHKAIsTwRAIAcgBCAGQQN2ayIINgIkIAZBB3EMAQsgBCAHKAIoIghGDQIgByAEIAQgCGsgBkEDdiIJIAQgCWsgCEkbIgRrIgg2AiQgBiAEQQN0aws2AiAgByAIKAAANgIcDAELCyAHQbAaNgIkIAAgBWogB0EUaiAHQRxqEAs6AAAgCkEDagwBCyAHQbAaNgIkIAsgB0EMaiAHQRxqEAs6AAAgCkECagsgAGshCAwDCyAIIAdBFGogB0EcaiIEEAs6AAIgCCAHQQxqIAQQCzoAAyAFQQRqIQUgBygCICEIDAALAAtBbCEICyAIQYh/Sw0CC0EAIQUgAUEAQTT8CwAgCCEGQQAhBANAIAUgBkcEQCAAIAVqIggtAAAiCUEMSw0CIAEgCUECdGoiCSAJKAIAQQFqNgIAIAVBAWohBUEBIAgtAAB0QQF1IARqIQQMAQsLQWwhCCAERQ0BIARnIgVBHHNBC0sNASADQSAgBWsiAzYCAEGAgICAeEEBIAN0IARrIgNnIgR2IANHDQEgACAGakEgIARrIgA6AAAgASAAQQJ0aiIAIAAoAgBBAWo2AgAgASgCBCIAQQJJIABBAXFyDQEgAiAGQQFqNgIAIA1BAWohCAwBC0FsIQgLIAdBMGokACAIC/UBAQF/IAJFBEAgAEIANwIAIABBADYCECAAQgA3AghBuH8PCyAAIAE2AgwgACABQQRqNgIQIAJBBE8EQCAAIAEgAmoiAUEEayIDNgIIIAAgAygAADYCACABQQFrLQAAIgEEQCAAQQggAWdBH3NrNgIEIAIPCyAAQQA2AgRBfw8LIAAgATYCCCAAIAEtAAAiAzYCAAJAAkACQCACQQJrDgIBAAILIAAgAS0AAkEQdCADciIDNgIACyAAIAEtAAFBCHQgA2o2AgALIAEgAmpBAWstAAAiAUUEQCAAQQA2AgRBbA8LIAAgAWcgAkEDdGtBCWo2AgQgAguuAQEEfyABIAIvAQAiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQRqNgIEC0wBBH8gACgCBCAAKAIAQQJ0aiICLQACIQMgAi8BACEEIAEgASgCBCIFIAItAAMiAmo2AgQgACAEIAEoAgAgBXRBACACa3ZqNgIAIAMLVgEEfyAAKAIEIAAoAgBBAnRqIgItAAIhAyACLwEAIQQgASACLQADIgIgASgCBGoiBTYCBCAAIAQgAkECdEGwGWooAgAgASgCAEEAIAVrdnFqNgIAIAMLLwEBfyAAIAAoAgQiAUEHcTYCBCAAIAAoAgggAUEDdmsiATYCCCAAIAEoAAA2AgALxQkCDX8CfiMAQRBrIgskACALQQA2AgwgC0EANgIIAn8CQCADQdQJaiIFIAMgC0EIaiALQQxqIAEgAiADQegAahAHIhBBiH9LDQAgCygCCCEIQQogACgCACIJQf8BcSIHIAdBCk8bQQFqIgQgCygCDCIBTwRAAkAgASAETw0AIAQgAWshAkEAIQEDQCABIAhGBEAgBCEBA0AgASACTQRAA0AgAkUNBSADIAJBAnRqQQA2AgAgAkEBayECDAALAAUgAyABQQJ0aiADIAEgAmtBAnRqKAIANgIAIAFBAWshAQwBCwALAAUgASAFaiIKIAJBACAKLQAAIgobIApqOgAAIAFBAWohAQwBCwALAAsgBCEBC0FUIAEgB0EBaksNARogAEEEaiEKIAAgCUH/gYB4cSABQRB0QYCA/AdxcjYCACABQQFqIQ4gA0E0aiEEQQAhAUEAIQIDQCACIA5GRQRAIAMgAkECdCIAaigCACEHIAAgBGogATYCACACQQFqIQIgASAHaiEBDAELCyADQdQHaiEHIAhBA2shAUEAIQADQAJAQQAhAiAAIAFOBEADQCAAIAhODQIgBCAAIAVqLQAAQQJ0aiIBIAEoAgAiAUEBajYCACABIAdqIAA6AAAgAEEBaiEADAALAAUDQCACQQRGRQRAIAQgBSAAIAJyIglqLQAAQQJ0aiIMIAwoAgAiDEEBajYCACAHIAxqIAk6AAAgAkEBaiECDAELCyAAQQRqIQAMAgsACwsgAygCACEIQQAhAEEBIQkDQCAJIA5GDQEgDiAJayEEIAMgCUECdGooAgAhBQJAAkACQAJAAkACQEEBIAl0QQF1IgxBAWsOCAABBAIEBAQDBAtBACECIAVBACAFQQBKGyEGIAAhAQNAIAIgBkYNBSAKIAFBAXRqIg0gByACIAhqai0AADoAASANIAQ6AAAgAkEBaiECIAFBAWohAQwACwALQQAhAiAFQQAgBUEAShshDSAAIQEDQCACIA1GDQQgCiABQQF0aiIGIAcgAiAIamotAAAiDzoAAyAGIAQ6AAIgBiAPOgABIAYgBDoAACACQQFqIQIgAUECaiEBDAALAAtBACECIAVBACAFQQBKGyEGIARB/wFxrSERIAAhAQNAIAIgBkYNAyAKIAFBAXRqIAcgAiAIamoxAABCCIYgEYRCgYCEgJCAwAB+NwAAIAJBAWohAiABQQRqIQEMAAsAC0EAIQIgBUEAIAVBAEobIQYgBEH/AXGtIREgACEBA0AgAiAGRg0CIAogAUEBdGoiBCAHIAIgCGpqMQAAQgiGIBGEQoGAhICQgMAAfiISNwAIIAQgEjcAACACQQFqIQIgAUEIaiEBDAALAAtBACEBIAVBACAFQQBKGyENIARB/wFxrSESIAAhBANAIAEgDUYNASAKIARBAXRqIQ8gByABIAhqajEAAEIIhiAShEKBgISAkIDAAH4hEUEAIQIDQCACIAxORQRAIA8gAkEBdGoiBiARNwAYIAYgETcAECAGIBE3AAggBiARNwAAIAJBEGohAgwBCwsgAUEBaiEBIAQgDGohBAwACwALIAlBAWohCSAFIAhqIQggBSAMbCAAaiEADAALAAsgEAshAiALQRBqJAAgAgu1CAIdfwF+IwBBEGsiDCQAIAAoAgAhBSADQfAEaiIHQQBB8AD8CwBBVCEEAkAgBUH/AXEiDUEMSw0AIANB4AdqIg4gByAMQQhqIAxBDGogASACIANB4AlqEAciFUGIf00EQCAMKAIMIgYgDUsNASADQagFaiEIIANBpAVqIQ8gAEEEaiESIAVBgICAeHEhFiAGQQFqIhAhBCAGIQIDQCAEIgFBAWshBCACIglBAWshAiAHIAlBAnRqKAIARQ0AC0EBIAEgAUEBTRshCkEAIQJBASEEA0AgBCAKRkUEQCAHIARBAnQiAWooAgAhCyABIAhqIAI2AgAgBEEBaiEEIAIgC2ohAgwBCwsgAyACNgKoBSAIIAlBAWoiE0ECdGogAjYCACADQeAFaiELQQAhBCAMKAIIIQEDQCABIARGRQRAIAggBCAOai0AAEECdGoiAiACKAIAIgJBAWo2AgAgAiALaiAEOgAAIARBAWohBAwBCwtBACEBIAhBADYCAEELIA0gBUH/AXFBDEYbIA0gBkEMSRsiCCAGQX9zaiECQQEhBANAIAQgCkZFBEAgByAEQQJ0IgZqKAIAIQUgAyAGaiABNgIAIAUgAiAEanQgAWohASAEQQFqIQQMAQsLIAggECAJayICa0EBaiEGIAIhAQNAIAEgBk9FBEAgAyABQTRsaiEHQQEhBANAIAQgCkZFBEAgByAEQQJ0IgVqIAMgBWooAgAgAXY2AgAgBEEBaiEEDAELCyABQQFqIQEMAQsLIBAgCGshFyAJQQAgCUEAShtBAWohGEEBIQkDQCAJIBhHBEAgECAJayEEIAMgCUECdCIBaigCACEHIAEgD2ooAgAhBiAPIAlBAWoiCUECdGooAgAhDiACIAggBGsiBU0EQCATIAQgF2oiAUEBIAFBAUoiGRsiASABIBNIGyEaIAMgBEE0bGoiGyABQQJ0aiEcIAQgEGohHSAEQRB0QYCAgAhqIR5BASAFdCIfQQJrISADQCAGIA5GDQMgEiAHQQJ0aiEFIAYgC2otAAAhFCABIQQgGQRAIBQgHnKtQoGAgIAQfiEhIBwoAgAhEUEAIQQCQAJAAkACQCAgDgMBAgACCyAFICE3AQgLIAUgITcBAAwBCwNAIAQgEU4NASAFIARBAnRqIgogITcBGCAKICE3ARAgCiAhNwEIIAogITcBACAEQQhqIQQMAAsACyABIQQLA0AgBCAaRkUEQCAdIARrIQogBSAbIARBAnQiEWooAgBBAnRqIAsgDyARaigCAGogCyAPIARBAWoiBEECdGooAgBqIAogCCAUQQIQDwwBCwsgBkEBaiEGIAcgH2ohBwwACwAFIBIgB0ECdGogBiALaiALIA5qIAQgCEEAQQEQDwwCCwALCyAAIAhBEHQgFnIgDXJBgAJyNgIACyAVIQQLIAxBEGokACAEC58DAgF+AX8CQAJAAkACQAJAAkBBASAEIANrdCIIQQFrDggAAQQCBAQEAwQLIAZBGHQgA0EQdGohAwNAIAEgAkYNBSAAIAEtAAAiBCAEQQh0IAVyIAZBAUYbIANyNgEAIAFBAWohASAAQQRqIQAMAAsACyAGQRh0IANBEHRqIQMDQCABIAJGDQQgACABLQAAIgQgBEEIdCAFciAGQQFGGyADciIENgEEIAAgBDYBACABQQFqIQEgAEEIaiEADAALAAsDQCABIAJGDQMgACABLQAAIAMgBSAGEBAiBzcBCCAAIAc3AQAgAUEBaiEBIABBEGohAAwACwALA0AgASACRg0CIAAgAS0AACADIAUgBhAQIgc3ARggACAHNwEQIAAgBzcBCCAAIAc3AQAgAUEBaiEBIABBIGohAAwACwALA0AgASACRg0BIAAgCEECdGohBCABLQAAIAMgBSAGEBAhBwNAIAAgBEZFBEAgACAHNwEYIAAgBzcBECAAIAc3AQggACAHNwEAIABBIGohAAwBCwsgAUEBaiEBIAQhAAwACwALCyYAIANBGHQgAUEQdGogACAAQQh0IAJyIANBAUYbcq1CgYCAgBB+C7sGAQp/IwBBIGsiBSQAIAQvAQIhCyAFQQxqIAIgAxAIIgNBiH9NBEAgBEEEaiEIIAAgAWohCQJAAkACQCABQQRPBEAgCUEDayENQQAgC2tBH3EhDCAFKAIUIQMgBSgCGCEHIAUoAhwhDiAFKAIMIQYgBSgCECEEA0AgBEEgSwRAQbAaIQMMBAsCQCADIA5PBEAgBEEHcSECIARBA3YhBkEBIQQMAQsgAyAHRg0EIAQgBEEDdiICIAMgB2sgAyACayAHTyIEGyIGQQN0ayECCyADIAZrIgMoAAAhBiAERSAAIA1Pcg0CIAggBiACdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAACAIIAYgAiAKaiICdCAMdkEBdGoiBC0AACEKIAAgBC0AAToAASACIApqIQQgAEECaiEADAALAAsgBSgCECIEQSFPBEAgBUGwGjYCFAwDCyAFKAIUIgMgBSgCHE8EQCAFIARBB3EiAjYCECAFIAMgBEEDdmsiAzYCFCAFIAMoAAA2AgwgAiEEDAMLIAMgBSgCGCICRg0CIAUgBCADIAJrIARBA3YiBCADIARrIAJJGyICQQN0ayIENgIQIAUgAyACayICNgIUIAUgAigAADYCDAwCCyACIQQLIAUgBDYCECAFIAM2AhQgBSAGNgIMC0EAIAtrQR9xIQcDQAJAIARBIU8EQCAFQbAaNgIUDAELIAUCfyAFKAIUIgIgBSgCHE8EQCAFIAIgBEEDdmsiAzYCFEEBIQYgBEEHcQwBCyACIAUoAhgiA0YNASAFIAIgBEEDdiIGIAIgA2sgAiAGayADTyIGGyICayIDNgIUIAQgAkEDdGsLIgQ2AhAgBSADKAAAIgI2AgwgBkUgACAJT3INACAIIAIgBHQgB3ZBAXRqIgItAAEhAyAFIAQgAi0AAGo2AhAgACADOgAAIABBAWohACAFKAIQIQQMAQsLA0AgACAJT0UEQCAIIAUoAgwgBSgCECICdCAHdkEBdGoiAy0AASEEIAUgAiADLQAAajYCECAAIAQ6AAAgAEEBaiEADAELC0FsQWwgASAFKAIQQSBHGyAFKAIUIAUoAhhHGyEDCyAFQSBqJAAgAwv9IQEZfyMAQdAAayIFJABBbCEGAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgcgAi8AACIKIAIvAAIiCWpqQQZqIgtJDQAgACABQQNqQQJ2IgxqIgggDGoiDSAMaiIMIAAgAWoiEUsNACAELwECIQ4gBUE8aiACQQZqIgIgChAIIgZBiH9LDQEgBUEoaiACIApqIgIgCRAIIgZBiH9LDQEgBUEUaiACIAlqIgIgBxAIIgZBiH9LDQEgBSACIAdqIAMgC2sQCCIGQYh/Sw0BIARBBGohCiARQQNrIRICQCARIAxrQQRJBEAgDCEDIA0hAiAIIQQMAQtBACAOa0EfcSEGQQAhCSAMIQMgDSECIAghBANAIAlBAXEgAyAST3INASAAIAogBSgCPCIJIAUoAkAiC3QgBnZBAnRqIgcvAQA7AAAgBy0AAiEQIActAAMhDyAEIAogBSgCKCITIAUoAiwiFHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEVIActAAMhFiACIAogBSgCFCIXIAUoAhgiGHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEZIActAAMhGiADIAogBSgCACIbIAUoAgQiHHQgBnZBAnRqIgcvAQA7AAAgBy0AAiEdIActAAMhByAAIA9qIg8gCiAJIAsgEGoiCXQgBnZBAnRqIgAvAQA7AAAgBSAJIAAtAAJqNgJAIAAtAAMhCSAEIBZqIgQgCiATIBQgFWoiC3QgBnZBAnRqIgAvAQA7AAAgBSALIAAtAAJqNgIsIAAtAAMhCyACIBpqIgIgCiAXIBggGWoiEHQgBnZBAnRqIgAvAQA7AAAgBSAQIAAtAAJqNgIYIAAtAAMhECADIAdqIgcgCiAbIBwgHWoiAHQgBnZBAnRqIgMvAQA7AAAgBSAAIAMtAAJqNgIEIAkgD2ohACAEIAtqIQQgAiAQaiECIAcgAy0AA2ohAyAFQTxqEBMgBUEoahATciAFQRRqEBNyIAUQE3JBAEchCQwACwALIAAgCEsgBCANS3INAEFsIQYgAiAMSw0BAkACQCAIIABrIglBBE8EQCAIQQNrIRBBACAOa0EfcSELIAUoAkAhBgNAIAZBIU8EQCAFQbAaNgJEDAMLIAUCfyAFKAJEIgcgBSgCTE8EQCAFIAcgBkEDdmsiCTYCREEBIQcgBkEHcQwBCyAHIAUoAkgiCUYNAyAFIAcgBkEDdiIPIAcgCWsgByAPayAJTyIHGyIPayIJNgJEIAYgD0EDdGsLIgY2AkAgBSAJKAAAIgk2AjwgB0UgACAQT3INAiAAIAogCSAGdCALdkECdGoiBi8BADsAACAFIAUoAkAgBi0AAmoiBzYCQCAAIAYtAANqIgkgCiAFKAI8IAd0IAt2QQJ0aiIALwEAOwAAIAUgBSgCQCAALQACaiIGNgJAIAkgAC0AA2ohAAwACwALIAUoAkAiBkEhTwRAIAVBsBo2AkQMAgsgBSgCRCILIAUoAkxPBEAgBSAGQQdxIgc2AkAgBSALIAZBA3ZrIgY2AkQgBSAGKAAANgI8IAchBgwCCyALIAUoAkgiB0YNASAFIAYgCyAHayAGQQN2IgYgCyAGayAHSRsiB0EDdGsiBjYCQCAFIAsgB2siBzYCRCAFIAcoAAA2AjwMAQsgCCAAayEJCwJAIAlBAkkNACAIQQJrIQtBACAOa0EfcSEQA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIHIAUoAkxPBEAgBSAHIAZBA3ZrIgk2AkRBASEHIAZBB3EMAQsgByAFKAJIIglGDQEgBSAHIAZBA3YiDyAHIAlrIAcgD2sgCU8iBxsiD2siCTYCRCAGIA9BA3RrCyIGNgJAIAUgCSgAACIJNgI8IAdFIAAgC0tyDQAgACAKIAkgBnQgEHZBAnRqIgcvAQA7AAAgBSAFKAJAIActAAJqIgY2AkAgACAHLQADaiEADAELCwNAIAAgC0sNASAAIAogBSgCPCAGdCAQdkECdGoiBy8BADsAACAFIAUoAkAgBy0AAmoiBjYCQCAAIActAANqIQAMAAsACwJAIAAgCE8NACAAIAogBSgCPCAGdEEAIA5rdkECdGoiAC0AADoAACAFAn8gAC0AA0EBRgRAIAUoAkAgAC0AAmoMAQsgBSgCQCIIQR9LDQFBICAIIAAtAAJqIgAgAEEgTxsLNgJACwJAAkAgDSAEayIGQQRPBEAgDUEDayEJQQAgDmtBH3EhByAFKAIsIQADQCAAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIIIAUoAjhPBEAgBSAIIABBA3ZrIgY2AjBBASEIIABBB3EMAQsgCCAFKAI0IgZGDQMgBSAIIABBA3YiCyAIIAZrIAggC2sgBk8iCBsiC2siBjYCMCAAIAtBA3RrCyIANgIsIAUgBigAACIGNgIoIAhFIAQgCU9yDQIgBCAKIAYgAHQgB3ZBAnRqIgAvAQA7AAAgBSAFKAIsIAAtAAJqIgg2AiwgBCAALQADaiIGIAogBSgCKCAIdCAHdkECdGoiBC8BADsAACAFIAUoAiwgBC0AAmoiADYCLCAGIAQtAANqIQQMAAsACyAFKAIsIgBBIU8EQCAFQbAaNgIwDAILIAUoAjAiByAFKAI4TwRAIAUgAEEHcSIINgIsIAUgByAAQQN2ayIANgIwIAUgACgAADYCKCAIIQAMAgsgByAFKAI0IghGDQEgBSAAIAcgCGsgAEEDdiIAIAcgAGsgCEkbIghBA3RrIgA2AiwgBSAHIAhrIgg2AjAgBSAIKAAANgIoDAELIA0gBGshBgsCQCAGQQJJDQAgDUECayEJQQAgDmtBH3EhCwNAAkAgAEEhTwRAIAVBsBo2AjAMAQsgBQJ/IAUoAjAiCCAFKAI4TwRAIAUgCCAAQQN2ayIGNgIwQQEhByAAQQdxDAELIAggBSgCNCIGRg0BIAUgCCAAQQN2IgcgCCAGayAIIAdrIAZPIgcbIghrIgY2AjAgACAIQQN0awsiADYCLCAFIAYoAAAiCDYCKCAHRSAEIAlLcg0AIAQgCiAIIAB0IAt2QQJ0aiIILwEAOwAAIAUgBSgCLCAILQACaiIANgIsIAQgCC0AA2ohBAwBCwsDQCAEIAlLDQEgBCAKIAUoAiggAHQgC3ZBAnRqIggvAQA7AAAgBSAFKAIsIAgtAAJqIgA2AiwgBCAILQADaiEEDAALAAsCQCAEIA1PDQAgBCAKIAUoAiggAHRBACAOa3ZBAnRqIgAtAAA6AAAgBQJ/IAAtAANBAUYEQCAFKAIsIAAtAAJqDAELIAUoAiwiBEEfSw0BQSAgBCAALQACaiIAIABBIE8bCzYCLAsCQAJAIAwgAmsiBkEETwRAIAxBA2shB0EAIA5rQR9xIQggBSgCGCEAA0AgAEEhTwRAIAVBsBo2AhwMAwsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIGNgIcQQEhCSAAQQdxDAELIAQgBSgCICINRg0DIAUgBCAAQQN2IgYgBCANayAEIAZrIA1PIgkbIgRrIgY2AhwgACAEQQN0awsiADYCGCAFIAYoAAAiBDYCFCAJRSACIAdPcg0CIAIgCiAEIAB0IAh2QQJ0aiIALwEAOwAAIAUgBSgCGCAALQACaiIENgIYIAIgAC0AA2oiDSAKIAUoAhQgBHQgCHZBAnRqIgIvAQA7AAAgBSAFKAIYIAItAAJqIgA2AhggDSACLQADaiECDAALAAsgBSgCGCIAQSFPBEAgBUGwGjYCHAwCCyAFKAIcIgggBSgCJE8EQCAFIABBB3EiBDYCGCAFIAggAEEDdmsiADYCHCAFIAAoAAA2AhQgBCEADAILIAggBSgCICIERg0BIAUgACAIIARrIABBA3YiACAIIABrIARJGyIEQQN0ayIANgIYIAUgCCAEayIENgIcIAUgBCgAADYCFAwBCyAMIAJrIQYLAkAgBkECSQ0AIAxBAmshDUEAIA5rQR9xIQcDQAJAIABBIU8EQCAFQbAaNgIcDAELIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBjYCHEEBIQggAEEHcQwBCyAEIAUoAiAiCEYNASAFIAQgAEEDdiIGIAQgCGsgBCAGayAITyIIGyIEayIGNgIcIAAgBEEDdGsLIgA2AhggBSAGKAAAIgQ2AhQgCEUgAiANS3INACACIAogBCAAdCAHdkECdGoiBC8BADsAACAFIAUoAhggBC0AAmoiADYCGCACIAQtAANqIQIMAQsLA0AgAiANSw0BIAIgCiAFKAIUIAB0IAd2QQJ0aiIELwEAOwAAIAUgBSgCGCAELQACaiIANgIYIAIgBC0AA2ohAgwACwALAkAgAiAMTw0AIAIgCiAFKAIUIAB0QQAgDmt2QQJ0aiIALQAAOgAAIAUCfyAALQADQQFGBEAgBSgCGCAALQACagwBCyAFKAIYIgJBH0sNAUEgIAIgAC0AAmoiACAAQSBPGws2AhgLAkAgESADa0EETwRAQQAgDmtBH3EhBCAFKAIEIQADQCAAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASECIABBB3EMAQsgAiAFKAIMIgxGDQMgBSACIABBA3YiCCACIAxrIAIgCGsgDE8iAhsiDGsiBjYCCCAAIAxBA3RrCyIANgIEIAUgBigAACIMNgIAIAJFIAMgEk9yDQIgAyAKIAwgAHQgBHZBAnRqIgAvAQA7AAAgBSAFKAIEIAAtAAJqIgI2AgQgAyAALQADaiIDIAogBSgCACACdCAEdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACyAFKAIEIgBBIU8EQCAFQbAaNgIIDAELIAUoAggiBCAFKAIQTwRAIAUgAEEHcSICNgIEIAUgBCAAQQN2ayIANgIIIAUgACgAADYCACACIQAMAQsgBCAFKAIMIgJGDQAgBSAAIAQgAmsgAEEDdiIAIAQgAGsgAkkbIgJBA3RrIgA2AgQgBSAEIAJrIgI2AgggBSACKAAANgIACwJAIBEgA2tBAkkNACARQQJrIQRBACAOa0EfcSEMA0ACQCAAQSFPBEAgBUGwGjYCCAwBCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgY2AghBASEJIABBB3EMAQsgAiAFKAIMIghGDQEgBSACIABBA3YiDSACIAhrIAIgDWsgCE8iCRsiAmsiBjYCCCAAIAJBA3RrCyIANgIEIAUgBigAACICNgIAIAlFIAMgBEtyDQAgAyAKIAIgAHQgDHZBAnRqIgIvAQA7AAAgBSAFKAIEIAItAAJqIgA2AgQgAyACLQADaiEDDAELCwNAIAMgBEsNASADIAogBSgCACAAdCAMdkECdGoiAi8BADsAACAFIAUoAgQgAi0AAmoiADYCBCADIAItAANqIQMMAAsACwJAIAMgEU8NACADIAogBSgCACAAdEEAIA5rdkECdGoiAi0AADoAACACLQADQQFGBEAgBSgCBCACLQACaiEADAELIAUoAgQiAEEfSw0AQSAgACACLQACaiIAIABBIE8bIQALQWxBbEFsQWxBbEFsQWxBbCABIABBIEcbIAUoAgggBSgCDEcbIAUoAhhBIEcbIAUoAhwgBSgCIEcbIAUoAixBIEcbIAUoAjAgBSgCNEcbIAUoAkBBIEcbIAUoAkQgBSgCSEcbIQYMAQtBbCEGCyAFQdAAaiQAIAYLGQAgACgCCCAAKAIQSQRAQQMPCyAAEAxBAAvzHAEWfyMAQdAAayIFJABBbCEIAkAgAUEGSSADQQpJcg0AAkAgAyACLwAEIgYgAi8AACIKIAIvAAIiCWpqQQZqIhJJDQAgACABQQNqQQJ2IgtqIgcgC2oiDiALaiILIAAgAWoiD0sNACAELwECIQwgBUE8aiACQQZqIgIgChAIIghBiH9LDQEgBUEoaiACIApqIgIgCRAIIghBiH9LDQEgBUEUaiACIAlqIgIgBhAIIghBiH9LDQEgBSACIAZqIAMgEmsQCCIIQYh/Sw0BIARBBGohCiAPQQNrIRICQCAPIAtrQQRJBEAgCyEDIA4hAiAHIQQMAQtBACAMa0EfcSEIQQAhBiALIQMgDiECIAchBANAIAZBAXEgAyAST3INASAKIAUoAjwiBiAFKAJAIgl0IAh2QQF0aiINLQAAIRAgACANLQABOgAAIAogBSgCKCINIAUoAiwiEXQgCHZBAXRqIhMtAAAhFSAEIBMtAAE6AAAgCiAFKAIUIhMgBSgCGCIWdCAIdkEBdGoiFC0AACEXIAIgFC0AAToAACAKIAUoAgAiFCAFKAIEIhh0IAh2QQF0aiIZLQAAIRogAyAZLQABOgAAIAogBiAJIBBqIgZ0IAh2QQF0aiIJLQABIRAgBSAGIAktAABqNgJAIAAgEDoAASAKIA0gESAVaiIGdCAIdkEBdGoiCS0AASENIAUgBiAJLQAAajYCLCAEIA06AAEgCiATIBYgF2oiBnQgCHZBAXRqIgktAAEhDSAFIAYgCS0AAGo2AhggAiANOgABIAogFCAYIBpqIgZ0IAh2QQF0aiIJLQABIQ0gBSAGIAktAABqNgIEIAMgDToAASADQQJqIQMgAkECaiECIARBAmohBCAAQQJqIQAgBUE8ahATIAVBKGoQE3IgBUEUahATciAFEBNyQQBHIQYMAAsACyAAIAdLIAQgDktyDQBBbCEIIAIgC0sNAQJAIAcgAGtBBE4EQCAHQQNrIRBBACAMa0EfcSENA0AgBSgCQCIGQSFPBEAgBUGwGjYCRAwDCyAFAn8gBSgCRCIIIAUoAkxPBEAgBSAIIAZBA3ZrIgg2AkRBASEJIAZBB3EMAQsgCCAFKAJIIglGDQMgBSAIIAZBA3YiESAIIAlrIAggEWsgCU8iCRsiEWsiCDYCRCAGIBFBA3RrCyIGNgJAIAUgCCgAACIINgI8IAlFIAAgEE9yDQIgCiAIIAZ0IA12QQF0aiIILQABIQkgBSAGIAgtAABqNgJAIAAgCToAACAKIAUoAjwgBSgCQCIGdCANdkEBdGoiCC0AASEJIAUgBiAILQAAajYCQCAAIAk6AAEgAEECaiEADAALAAsgBSgCQCIGQSFPBEAgBUGwGjYCRAwBCyAFKAJEIgkgBSgCTE8EQCAFIAZBB3EiCDYCQCAFIAkgBkEDdmsiBjYCRCAFIAYoAAA2AjwgCCEGDAELIAkgBSgCSCIIRg0AIAUgBiAJIAhrIAZBA3YiBiAJIAZrIAhJGyIIQQN0ayIGNgJAIAUgCSAIayIINgJEIAUgCCgAADYCPAtBACAMa0EfcSEIA0ACQCAGQSFPBEAgBUGwGjYCRAwBCyAFAn8gBSgCRCIJIAUoAkxPBEAgBSAJIAZBA3ZrIgw2AkRBASEJIAZBB3EMAQsgCSAFKAJIIgxGDQEgBSAJIAZBA3YiDSAJIAxrIAkgDWsgDE8iCRsiDWsiDDYCRCAGIA1BA3RrCyIGNgJAIAUgDCgAACIMNgI8IAlFIAAgB09yDQAgCiAMIAZ0IAh2QQF0aiIJLQABIQwgBSAGIAktAABqNgJAIAAgDDoAACAAQQFqIQAgBSgCQCEGDAELCwNAIAAgB09FBEAgCiAFKAI8IAUoAkAiBnQgCHZBAXRqIgktAAEhDCAFIAYgCS0AAGo2AkAgACAMOgAAIABBAWohAAwBCwsCQCAOIARrQQROBEAgDkEDayEJA0AgBSgCLCIAQSFPBEAgBUGwGjYCMAwDCyAFAn8gBSgCMCIHIAUoAjhPBEAgBSAHIABBA3ZrIgY2AjBBASEHIABBB3EMAQsgByAFKAI0IgZGDQMgBSAHIABBA3YiDCAHIAZrIAcgDGsgBk8iBxsiDGsiBjYCMCAAIAxBA3RrCyIANgIsIAUgBigAACIGNgIoIAdFIAQgCU9yDQIgCiAGIAB0IAh2QQF0aiIHLQABIQYgBSAAIActAABqNgIsIAQgBjoAACAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAEgBEECaiEEDAALAAsgBSgCLCIAQSFPBEAgBUGwGjYCMAwBCyAFKAIwIgYgBSgCOE8EQCAFIABBB3EiBzYCLCAFIAYgAEEDdmsiADYCMCAFIAAoAAA2AiggByEADAELIAYgBSgCNCIHRg0AIAUgACAGIAdrIABBA3YiACAGIABrIAdJGyIHQQN0ayIANgIsIAUgBiAHayIHNgIwIAUgBygAADYCKAsDQAJAIABBIU8EQCAFQbAaNgIwDAELIAUCfyAFKAIwIgcgBSgCOE8EQCAFIAcgAEEDdmsiBjYCMEEBIQcgAEEHcQwBCyAHIAUoAjQiBkYNASAFIAcgAEEDdiIJIAcgBmsgByAJayAGTyIHGyIJayIGNgIwIAAgCUEDdGsLIgA2AiwgBSAGKAAAIgY2AiggB0UgBCAOT3INACAKIAYgAHQgCHZBAXRqIgctAAEhBiAFIAAgBy0AAGo2AiwgBCAGOgAAIARBAWohBCAFKAIsIQAMAQsLA0AgBCAOT0UEQCAKIAUoAiggBSgCLCIAdCAIdkEBdGoiBy0AASEGIAUgACAHLQAAajYCLCAEIAY6AAAgBEEBaiEEDAELCwJAIAsgAmtBBE4EQCALQQNrIQ4DQCAFKAIYIgBBIU8EQCAFQbAaNgIcDAMLIAUCfyAFKAIcIgQgBSgCJE8EQCAFIAQgAEEDdmsiBDYCHEEBIQYgAEEHcQwBCyAEIAUoAiAiB0YNAyAFIAQgAEEDdiIGIAQgB2sgBCAGayAHTyIGGyIHayIENgIcIAAgB0EDdGsLIgA2AhggBSAEKAAAIgQ2AhQgBkUgAiAOT3INAiAKIAQgAHQgCHZBAXRqIgQtAAEhByAFIAAgBC0AAGo2AhggAiAHOgAAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAASACQQJqIQIMAAsACyAFKAIYIgBBIU8EQCAFQbAaNgIcDAELIAUoAhwiByAFKAIkTwRAIAUgAEEHcSIENgIYIAUgByAAQQN2ayIANgIcIAUgACgAADYCFCAEIQAMAQsgByAFKAIgIgRGDQAgBSAAIAcgBGsgAEEDdiIAIAcgAGsgBEkbIgRBA3RrIgA2AhggBSAHIARrIgQ2AhwgBSAEKAAANgIUCwNAAkAgAEEhTwRAIAVBsBo2AhwMAQsgBQJ/IAUoAhwiBCAFKAIkTwRAIAUgBCAAQQN2ayIENgIcQQEhBiAAQQdxDAELIAQgBSgCICIHRg0BIAUgBCAAQQN2Ig4gBCAHayAEIA5rIAdPIgYbIgdrIgQ2AhwgACAHQQN0awsiADYCGCAFIAQoAAAiBDYCFCAGRSACIAtPcg0AIAogBCAAdCAIdkEBdGoiBC0AASEHIAUgACAELQAAajYCGCACIAc6AAAgAkEBaiECIAUoAhghAAwBCwsDQCACIAtPRQRAIAogBSgCFCAFKAIYIgB0IAh2QQF0aiIELQABIQcgBSAAIAQtAABqNgIYIAIgBzoAACACQQFqIQIMAQsLAkAgDyADa0EETgRAA0AgBSgCBCIAQSFPBEAgBUGwGjYCCAwDCyAFAn8gBSgCCCICIAUoAhBPBEAgBSACIABBA3ZrIgQ2AghBASECIABBB3EMAQsgAiAFKAIMIgRGDQMgBSACIABBA3YiCyACIARrIAIgC2sgBE8iAhsiC2siBDYCCCAAIAtBA3RrCyIANgIEIAUgBCgAACIENgIAIAJFIAMgEk9yDQIgCiAEIAB0IAh2QQF0aiICLQABIQQgBSAAIAItAABqNgIEIAMgBDoAACAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAEgA0ECaiEDDAALAAsgBSgCBCIAQSFPBEAgBUGwGjYCCAwBCyAFKAIIIgQgBSgCEE8EQCAFIABBB3EiAjYCBCAFIAQgAEEDdmsiADYCCCAFIAAoAAA2AgAgAiEADAELIAQgBSgCDCICRg0AIAUgACAEIAJrIABBA3YiACAEIABrIAJJGyICQQN0ayIANgIEIAUgBCACayICNgIIIAUgAigAADYCAAsDQAJAIABBIU8EQCAFQbAaNgIIDAELIAUCfyAFKAIIIgIgBSgCEE8EQCAFIAIgAEEDdmsiBDYCCEEBIQIgAEEHcQwBCyACIAUoAgwiBEYNASAFIAIgAEEDdiILIAIgBGsgAiALayAETyICGyILayIENgIIIAAgC0EDdGsLIgA2AgQgBSAEKAAAIgQ2AgAgAkUgAyAPT3INACAKIAQgAHQgCHZBAXRqIgItAAEhBCAFIAAgAi0AAGo2AgQgAyAEOgAAIANBAWohAyAFKAIEIQAMAQsLA0AgAyAPT0UEQCAKIAUoAgAgBSgCBCIAdCAIdkEBdGoiAi0AASEEIAUgACACLQAAajYCBCADIAQ6AAAgA0EBaiEDDAELC0FsQWxBbEFsQWxBbEFsQWwgASAFKAIEQSBHGyAFKAIIIAUoAgxHGyAFKAIYQSBHGyAFKAIcIAUoAiBHGyAFKAIsQSBHGyAFKAIwIAUoAjRHGyAFKAJAQSBHGyAFKAJEIAUoAkhHGyEIDAELQWwhCAsgBUHQAGokACAICxoAIAAEQCABBEAgAiAAIAERBQAPCyAAEAILCyoBAn8jAEEQayIAJAAgAEEANgIIIABCADcDACAAEBchASAAQRBqJAAgAQvWAQECfwJAIAAoAgAiAUUgACgCBEVzDQBBwOwFIAEgACgCCBAYIgFFDQAgASAAKQIANwL86gEgAUGE6wFqIAAoAgg2AgAgAUEANgKc6wEgAUEANgKQ6wEgAUEANgLU6wEgAUEANgLE6wEgAUIANwKk6wEgAUEANgK46QEgAUEANgK87AUgAUIANwK86wEgAUEANgKs6wEgAUIBNwKU6wEgAUIANwPo6wEgAUGBgIDAADYCzOsBIAFCADcC7OoBIAFBADYCuOsBIAFCADcDsOsBIAEhAgsgAgsVACABBEAgAiAAIAERBwAPCyAAEAELrgEBBH8CQCAARQ0AIAAoApDrAQRAQUAPCyAAKAKE6wEhAiAAKAKA6wEhASAAEBogACgCwOsBIAEgAhAVIABBADYCwOsBIAAoAqzrASIDBEACQAJAAkACQCADKAIAIgQEQCABRQ0CIAIgBCABEQUADAELIAFFDQILIAIgAyABEQUADAILIAQQAgsgAxACCyAAQQA2AqzrAQsgAQRAIAIgACABEQUADAELIAAQAgtBAAtSAQN/AkAgACgCmOsBIgFFDQAgASgCACABKAK01QEiAiABKAK41QEiAxAVIAIEQCADIAEgAhEFAAwBCyABEAILIABBADYCqOsBIABCADcDmOsBC5QFAgR/An4jAEEQayIGJAACQCABIAJFckUEQEF/IQQMAQsCQEEBQQUgAxsiBCACSwRAIAJFIANBAUZyDQIgBkGo6r5pNgIMIAJFIgBFBEAgBkEMaiABIAL8CgAACyAGKAIMQajqvmlGDQIgBkHQ1LTCATYCDCAARQRAIAZBDGogASAC/AoAAAsgBigCDEFwcUHQ1LTCAUYNAgwBCyAAQQBBMPwLAEEBIQUCQCADQQFGDQAgAyEFIAEoAAAiA0Go6r5pRg0AIANBcHFB0NS0wgFHDQFBCCEEIAJBCEkNAiAAQQE2AhQgASgAACECIABBCDYCGCAAIAJB0NS0wgFrNgIcIAAgATUABDcDAEEAIQQMAgsgAiABIAIgBRAcIgJJBEAgAiEEDAILIAAgAjYCGCABIARqIgVBAWstAAAiAkEIcQRAQXIhBAwCCyACQSBxIgNFBEAgBS0AACIFQacBSwRAQXAhBAwDCyAFQQdxrUIBIAVBA3ZBCmqthiIIQgOIfiAIfCEJIARBAWohBAsgAkEGdiEFIAJBAnYhBwJAAkACQAJAIAJBA3EiAkEBaw4DAAECAwsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAdBAXEhBwJ+AkACQAJAAkAgBUEBaw4DAQIDAAtCfyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshCCAAIAc2AiAgACACNgIcIAAgCDcDAEEAIQQgAEEANgIUIAAgCCAJIAMbIgg3AwggAEKAgAggCCAIQoCACFobPgIQDAELQXYhBAsgBkEQaiQAIAQLXwEBf0G4fyEDIAFBAUEFIAIbIgFPBH8gACABakEBay0AACIAQQNxQQJ0QcAaaigCACABaiAAQQR2QQxxQdAaaigCAGogAEEgcSIBRWogAUEFdiAAQcAASXFqBUG4fwsLzQECA38CfiMAQTBrIgMkAAJAA0AgAUEFTwRAAkAgACgAAEFwcUHQ1LTCAUYEQEJ+IQUgAUEISQ0EIAAoAAQiBEF3Sw0EIARBCGoiAiABSw0EIARBgX9JDQEMBAsgAyAAIAFBABAbIQJCfiADKQMAQgAgAygCFEEBRxsgAhsiBUJ9Vg0DIAUgBnwiBiAFVCECQn4hBSACDQMgACABQQAQHiICQYh/Sw0DCyABIAJrIQEgACACaiEADAELC0J+IAYgARshBQsgA0EwaiQAIAUL4gEBAn8jAEFAaiIDJAACQAJAIAFBCEkgAnINACAAKAAAQXBxQdDUtMIBRw0AQXJBuH8gACgABCIAQQhqIgIgASACSRsgAEF3SxshAgwBCyADQRBqIAAgASACEBsiAkGIf0sNAAJAIAINACABIAMoAigiAmshASAAIAJqIQQDQCAEIAEgA0EEahAfIgJBiH9LDQIgASACQQNqIgJJDQEgASACayEBIAIgBGohBCADKAIIRQ0ACyADKAIwBH8gAUEESQ0BIARBBGoFIAQLIABrIQIMAQtBuH8hAgsgA0FAayQAIAILZAEBf0G4fyEDAkAgAUEDSQ0AIAAtAAIhASACIAAvAAAiAEEBcTYCBCACIABBAXZBA3EiAzYCACACIAAgAUEQdHJBA3YiADYCCAJAAkAgA0EBaw4DAgEAAQtBbA8LIAAhAwsgAwtNAQF/AkAgAkUNACABIAAoAqzpASICRg0AIAAgAjYCuOkBIAAgATYCrOkBIAAoArDpASEDIAAgATYCsOkBIAAgASADIAJrajYCtOkBCwsyAAJAAkACQCAAKAKo6wFBAWoOAwIAAQALIAAQGkEADwsgAEEANgKo6wELIAAoApzrAQv4CgIXfwF+IwBBgAFrIgkkAAJ/IAVFBEBBAAwBCyAFKAIIIQ0gBSgCBAsiD0EARyANQQBHcSEXIABBrNABaiEYIABBoDBqIRkgAEG40AFqIRAgAEGYIGohGiANQQhrIRsgAEGo0ABqIRwgD0EIaiERIA0gD2ohDiAAQRBqIRIgAEGQ6gFqIRMgASEMAkACQAJAA0BBAUEFIAAoAuzqASIKGyELAkADQCAEIAtJDQECQCAEQQRJIApyDQAgAygAAEFwcUHQ1LTCAUcNAEG4fyEIIARBCEkNBiADKAAEIgdBd0sEQEFyIQgMBwsgBCAHQQhqIgZJDQYgB0GAf0sEQCAGIQgMBwsgBCAGayEEIAMgBmohAwwBCwsCQCAFBEAgACAFECMMAQsgABAkIBdFDQAgDyEHAkAgDUEISQ0AIAcoAABBt8jC4X5HDQAgACAHKAAENgKg6wFBYiEIIA1BCEYNBiAcIBEgGyASEA4iBkGIf0sNBiAJQR82AnwgCSAJQfwAaiIVIAlB+ABqIhYgBiARaiIGIA4gBmsQBiIHQYh/Sw0GIAkoAnwiCkEfSw0GIAkoAngiC0EJTw0GIBogCSAKQYAKQYALIAsgEBAlIAlBNDYCfCAJIBUgFiAGIAdqIgYgDiAGaxAGIgdBiH9LDQYgCSgCfCIKQTRLDQYgCSgCeCILQQpPDQYgGSAJIApBoAtBgA0gCyAQECUgCUEjNgJ8IAkgFSAWIAYgB2oiBiAOIAZrEAYiB0GIf0sNBiAJKAJ8IgpBI0sNBiAJKAJ4IgtBCk8NBiASIAkgCkHADUHQDiALIBAQJSAGIAdqIgZBDGoiByAOSw0GIA4gB2shCkEAIQcDQCAHQQNHBEAgBigAACILQQFrIApPDQggGCAHQQJ0aiALNgIAIAdBAWohByAGQQRqIQYMAQsLIAYgD2siBkGIf0sNBiAAQoGAgIAQNwOI6gEgBiAPaiEHCyAAIAAoAqzpASIGNgK46QEgACgCsOkBIQggACAHNgKw6QEgACAONgKs6QEgACAHIAggBmtqNgK06QELIAAgDCACECBBuH8hCCAEQQVBCSAAKALs6gEiBhtJDQQgA0EBQQUgBhsgBhAcIgdBiH9LBEAgByEGDAQLIAQgB0EDakkNBCAAIAMgBxAmIgZBiH9LDQMgACgCuOsBIgYEQCAAIAAoAtDpASIIIAYgBiAISxs2AtDpAQsgAiAMaiEKIAQgB2shBCADIAdqIQMgDCEHA0AgAyAEIAkQHyIIQYh/SwRAIAghBgwFCyAIIARBA2siC0sEQEG4fyEGDAULIANBA2oiAyAKIAMgCkkbIAogAyAHTxshBEFsIQYCQAJAAkACQAJAAkACQAJAIAkoAgAOAwECAAwLIAAgByAEIAdrIAMgCEEAECchBgwECyAIIAogB2tLDQkgB0UEQCAIDQIMBQsgCCIGRQ0FIAcgAyAG/AoAAAwFCyAJKAIIIgYgBCAHa0sNCCAHDQEgBkUNAwtBtn8hBgwICyAGRQ0AIAcgAy0AACAG/AsACyAGQYh/Sw0GDAELQQAhBgsgACgC9OoBBEAgEyAHIAYQKAsgCyAIayEEIAMgCGohAyAGIAdqIQcgCSgCBEUNAAsgACkDwOkBIh1Cf1EgHSAHIAxrrFFyRQRAQWwhCAwFCyAAKALg6QEEQEFqIQggBEEESQ0FIAAoAvDqAUUEQCADKAAAIBMQKadHDQYLIARBBGshBCADQQRqIQMLIAcgDGsiBkGJf08NAyACIAZrIQIgBiAMaiEMQQEhFAwBCwsgBARAQbh/IQgMAwsgDCABayEIDAILQbp/IQYLQbh/IAYgBkF2RhsgBiAUGyEICyAJQYABaiQAIAgL4gEBAX8gAQRAIAAgACgCuOkBIAEoAgQgASgCCGpHNgKk6wEgABAkIAAgASgCqNUBNgKg6wEgACABKAIEIgI2ArTpASAAIAI2ArDpASAAIAIgASgCCGoiAjYCrOkBIAAgAjYCuOkBIAEoAqzVAQRAIABCgYCAgBA3A4jqASAAIAFBpNAAajYCDCAAIAFBlCBqNgIIIAAgAUGcMGo2AgQgACABQQxqNgIAIAAgASgCqNABNgKs0AEgACABKAKs0AE2ArDQASAAIAEoArDQATYCtNABDwsgAEIANwOI6gEPCyAAECQLuAEAIABCADcCrOkBIABCADcD8OkBIABBjICA4AA2AqhQIABBADYCoOsBIABCADcDiOoBIABBATYClOsBIABCAzcDgOoBIABBtOkBakIANwIAIABB+OkBakIANwMAIABB9A4pAgA3AqzQASAAQbTQAWpB/A4oAgA2AgAgACAAQRBqNgIAIAAgAEGgMGo2AgQgACAAQZggajYCCCAAIABBqNAAajYCDCAAQQFBBSAAKALs6gEbNgK86QELnAUCCX8BfiAAQQxqIQ8gAkEBaiENQYCAAiAFdEEQdiEMQQAhAkEBIQdBASAFdCIKQQFrIg4hCQNAIAIgDUZFBEACQCABIAJBAXQiC2ovAQAiCEH//wNGBEAgDyAJQQN0aiACNgIAIAlBAWshCUEBIQgMAQsgB0EAIAwgCMFKGyEHCyAGIAtqIAg7AQAgAkEBaiECDAELCyAAIAU2AgQgACAHNgIAAkAgCSAORgRAIAZB6gBqIQxBACEJQQAhBwNAIAkgDUYEQCAKQQN2IApBAXZqQQNqIgFBAXQhCUEAIQhBACEHA0AgByAKTw0EIAcgDGohDUEAIQIDQCACQQJGRQRAIA8gASACbCAIaiAOcUEDdGogAiANai0AADYCACACQQFqIQIMAQsLIAdBAmohByAIIAlqIA5xIQgMAAsABSABIAlBAXRqLgEAIQggByAMaiILIBA3AABBCCECA0AgAiAITkUEQCACIAtqIBA3AAAgAkEIaiECDAELCyAQQoGChIiQoMCAAXwhECAJQQFqIQkgByAIaiEHDAELAAsACyAKQQN2IApBAXZqQQNqIQxBACEHQQAhCANAIAcgDUYNAUEAIQIgASAHQQF0ai4BACILQQAgC0EAShshCwNAIAIgC0ZFBEAgDyAIQQN0aiAHNgIAA0AgCCAMaiAOcSIIIAlLDQALIAJBAWohAgwBCwsgB0EBaiEHDAALAAsgAEEIaiEHIAVBH2shBUEAIQgDQCAIIApGRQRAIAYgByAIQQN0aiIAKAIEIgFBAXRqIgIgAi8BACICQQFqOwEAIAAgBSACZ2oiCToAAyAAIAIgCXQgCms7AQAgACABIARqLQAAOgACIAAgAyABQQJ0aigCADYCBCAIQQFqIQgMAQsLC+sBACAAQcDpAWogASACIAAoAuzqARAbIgFBiH9NBH8gAQRAQbh/DwsCQCAAKAKw6wFBAUcNACAAKAKs6wFFDQAgABAqCwJAIAAoAtzpASIBRQ0AIAAoAqDrASABRg0AQWAPCwJAIAAoAuDpAQRAIAAgACgC8OoBIgFFNgL06gEgAQ0BIABBkOoBakEAQdgA/AsAIABC+erQ0OfJoeThADcDsOoBIABCz9bTvtLHq9lCNwOg6gEgAELW64Lu6v2J9eAANwOY6gEMAQsgAEEANgL06gELIAAgACkD8OkBIAKtfDcD8OkBQQAFIAELC8WoAQIofwF+IwBB0AJrIgYkAAJAAkAgACgClOsBIgcEfyAAKALQ6QEFQYCACAsgBEkNAAJAIARBAkkNACADLQAAIg5BA3EhESAHBH8gACgC0OkBBUGAgAgLIQwCQAJAAkACQAJAAkACQAJAAkACQCARQQFrDgMDAQACCyAAKAKI6gENAEFiIQgMCwsgBEEFSQ0IQQMhByADKAAAIQgCfwJ/AkACQAJAIA5BAnZBA3EiDkECaw4CAQIACyAIQQ52Qf8HcSEKIAhBBHZB/wdxIQkgDkEARwwDCyAIQRJ2IQogCEEEdkH//wBxIQlBBAwBCyADLQAEQQp0IAhBFnZyIQogCEEEdkH//w9xIQlBBQshB0EBCyELQbp/IQggAUEBIAkbRQ0KIAkgDEsNCCAJQQZJIAtxBEBBaCEIDAsLIAcgCmoiDyAESw0IIAwgAiACIAxLGyIOIAlJDQogACABIAIgCSAFIA5BABArAkAgACgCpOsBRSAJQYEGSXINAEEAIQgDQCAIQYOAAUsNASAIQUBrIQgMAAsACyARQQNGBEAgAyAHaiEOIAAoAgwiBS0AAUEIdCEHIAAoAvzrASEIIAtFBEAgBwRAIAZB4AFqIA4gChAIIgxBiH9LDQkgBUEEaiEOIAggCWohDSAFLwECIRIgCUEETwRAIA1BA2shFkEAIBJrQR9xIRMgBigC6AEhBSAGKALsASEHIAYoAvABIRAgBigC4AEhCyAGKALkASEMA0AgDEEgSwRAQbAaIQUMCgsCQCAFIBBPBEAgDEEHcSEKIAxBA3YhC0EBIQwMAQsgBSAHRg0KIAwgDEEDdiIKIAUgB2sgBSAKayAHTyIMGyILQQN0ayEKCyAFIAtrIgUoAAAhCyAMRSAIIBZPcg0IIAggDiALIAp0IBN2QQJ0aiIMLwEAOwAAIAggDC0AA2oiCCAOIAsgCiAMLQACaiIMdCATdkECdGoiCi8BADsAACAIIAotAANqIQggDCAKLQACaiEMDAALAAsgBigC5AEiDEEhTwRAIAZBsBo2AugBDAkLIAYoAugBIgcgBigC8AFPBEAgBiAMQQdxIgU2AuQBIAYgByAMQQN2ayIHNgLoASAGIAcoAAA2AuABIAUhDAwJCyAHIAYoAuwBIgVGDQggBiAMIAcgBWsgDEEDdiIKIAcgCmsgBUkbIgVBA3RrIgw2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABDAgLIAggCSAOIAogBRARIQwMCAsgBwRAIAggCSAOIAogBRASIQwMCAsgCCAJIA4gCiAFEBQhDAwHCyAAQazVAWohDiADIAdqIQUgAEGo0ABqIQggACgC/OsBIQcgC0UEQCAIIAUgCiAOEA0iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBEhDAwHCyAJRQRAQbp/IQwMBwsgCkUEQEFsIQwMBwtBDyELIAlBCHYiDCAJIApLBH8gCkEEdCAJbgVBDwtBBHQiDUGMCGooAgBsIA1BiAhqKAIAaiILQQV2IAtqIA1BgAhqKAIAIA1BhAhqKAIAIAxsakkEQCAIIAUgCiAOEA4iDEGIf0sNByAKIAxNDQMgByAJIAUgDGogCiAMayAIEBIhDAwHCyAIIAUgCiAOEA0iDEGIf0sNBiAKIAxNDQIgByAJIAUgDGogCiAMayAIEBQhDAwGC0ECIQkCfwJAAkACQCAOQQJ2QQNxQQFrDgMBAAIAC0EBIQkgDkEDdgwCCyADLwAAQQR2DAELIARBAkYNCEEDIQkgAy8AACADLQACQRB0ckEEdgshEEG6fyEIIAFBASAQG0UNCSAMIBBJDQcgAiAQSQ0JIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAQgCSAQaiIPQSBqSQRAIAQgD0kNCCADIAlqIQUgACgC/OsBIQgCQCAAKAKE7AFBAkYEQCAQQYCABGsiDgRAIAggBSAO/AoAAAsgAEGI7AFqIAUgDmpBgIAE/AoAAAwBCyAQRQ0AIAggBSAQ/AoAAAsgACAQNgKI6wEgACAAKAL86wE2AvjqAQwHCyAAQQA2AoTsASAAIBA2AojrASAAIAMgCWoiBTYC+OoBIAAgBSAQajYCgOwBDAYLAn8CQAJAAkAgDkECdkEDcUEBaw4DAQACAAsgDkEDdiEQQQEMAgsgBEECRg0IIAMvAABBBHYhEEECDAELIARBBEkNByADLwAAIAMtAAJBEHRyQQR2IRBBAwshCUG6fyEIIAFBASAQG0UNCCAMIBBJDQYgAiAQSQ0IIAAgASACIBAgBSAMIAIgAiAMSxtBARArIAMgCWoiDi0AACEFIAAoAvzrASEIAkAgACgChOwBQQJGBEAgEEGAgARrIgcEQCAIIAUgB/wLAAsgAEGI7AFqIA4tAABBgIAE/AsADAELIBBFDQAgCCAFIBD8CwALIAAgEDYCiOsBIAAgACgC/OsBNgL46gEgCUEBaiEPDAULQbh/IQwMAwsgCiEMCyAGIAw2AuQBIAYgBTYC6AEgBiALNgLgAQsCQCANIAhrQQJJDQAgDUECayEHQQAgEmtBH3EhCgNAAkAgDEEhTwRAIAZBsBo2AugBDAELIAYCfyAGKALoASIFIAYoAvABTwRAIAYgBSAMQQN2ayIFNgLoAUEBIRkgDEEHcQwBCyAFIAYoAuwBIgtGDQEgBiAFIAxBA3YiEyAFIAtrIAUgE2sgC08iGRsiC2siBTYC6AEgDCALQQN0awsiDDYC5AEgBiAFKAAAIgU2AuABIBlFIAcgCElyDQAgCCAOIAUgDHQgCnZBAnRqIgUvAQA7AAAgBiAGKALkASAFLQACaiIMNgLkASAIIAUtAANqIQgMAQsLA0AgByAISQ0BIAggDiAGKALgASAMdCAKdkECdGoiBS8BADsAACAGIAYoAuQBIAUtAAJqIgw2AuQBIAggBS0AA2ohCAwACwALAkAgCCANTw0AIAggDiAGKALgASAMdEEAIBJrdkECdGoiBS0AADoAACAFLQADQQFGBEAgBigC5AEgBS0AAmohDAwBCyAGKALkASIMQR9LDQBBICAMIAUtAAJqIgUgBUEgTxshDAtBbEFsIAkgDEEgRxsgBigC6AEgBigC7AFHGyEMCyAAKAKE7AFBAkYEQCAAQYjsAWogACgCgOwBQYCABGtBgIAE/AoAACAJQYCABGsiBQRAIAAoAvzrASIIQeD/A2ogCCAF/AoAAAsgACAAKAL86wFB4P8DajYC/OsBIAAgACgCgOwBQSBrNgKA7AELIAxBiH9LDQEgACAJNgKI6wEgAEEBNgKI6gEgACAAKAL86wE2AvjqASARQQJGBEAgACAAQajQAGo2AgwLIA8iCEGIf0sNAwsgACgClOsBBH8gACgC0OkBBUGAgAgLIQUgBCAPRg0BIAQgD2shDiAAKAK06QEhCyADIARqIQkgACgCpOsBIQcCfwJAAn8gAyAPaiIELQAAIgzAIgNBAE4EQCAEQQFqDAELIANBf0YEQCAOQQNJDQUgBEEDaiEDIAQvAAFBgP4BaiEMDAILIA5BAUYNBCAELQABIAxBCHRyQYCAAmshDCAEQQJqCyEDIAwNAEFsIQggAyAJRw0EQQAhDCAODAELQbh/IQggA0EBaiIKIAlLDQMgAy0AACIDQQNxDQEgAEEQaiAAIANBBnZBI0EJIAogCSAKa0HADUHQDkGADyAAKAKM6gEgByAMIABBrNUBaiINECwiCEGIf0sNASAAQZggaiAAQQhqIANBBHZBA3FBH0EIIAggCmoiCiAJIAprQYAKQYALQZATIAAoAozqASAAKAKk6wEgDCANECwiEUGIf0sNAUFsIQggAEGgMGogAEEEaiADQQJ2QQNxQTRBCSAKIBFqIgMgCSADa0GgC0GADUGgFSAAKAKM6gEgACgCpOsBIAwgDRAsIglBiH9LDQMgAyAJaiAEawsiCEGIf0sNAgJAIAFBAEcgAkEAR3FFIAxBAEpxDQACQAJAIAEgAiAFIAIgBUkbIgNBACADQQBKG2ogC2siA0H8//8fTQRAIAcgA0GBgIAISXIgDEEJSHINAiAGQeABaiAAKAIIIAwQLQwBCyAGQeABaiAAKAIIIAwQLSAGKALkAUEZSyEbIAcNAQsgBigC4AFBE0shBwsgDiAIayEDIAQgCGohBSAAQQA2AqTrASAAKAKE7AEhBAJAIAcEQAJ/IARBAUYEQCAAKAL86wEMAQsgASACQQAgAkEAShtqCyEVIAYgACgC+OoBIgg2AswCIAAoAoDsASESIAxFBEAgASECDAILIAAoArjpASEUIAAoArTpASEXIAAoArDpASEOIABBATYCjOoBIABBrNABaiEkIAZB1AFqIRxBACEEA0AgBEEDRkUEQCAcIARBAnQiAmogAiAkaigCADYCACAEQQFqIQQMAQsLQWwhCCAGQagBaiICIAUgAxAIQYh/Sw0FIAZBvAFqIAIgACgCABAuIAZBxAFqIAIgACgCCBAuIAZBzAFqIAIgACgCBBAuQQggDCAMQQhOGyIlQQAgJUEAShshGSAMQQFrISYgASAOayEdIAYoArABIQQgBigC2AEhByAGKALUASEPIAYoAqwBIQMgBigCtAEhCyAGKAK4ASEYIAYoAsgBIScgBigC0AEhKCAGKALAASEpIAYoAqgBIQIgBigCxAEhEyAGKALMASEWIAYoArwBIR8gG0UhKkEAIRADQCAPIREgECAZRgRAIAYgFjYCzAEgBiAfNgK8ASAGIAQ2ArABIAYgEzYCxAEgBiACNgKoASAAQZjsAWohEyAAQYjsBWohFiAAQYjsAWohGCAVQSBrIRogG0UhHyABIQIDQCAMIBlHBEAgBigCwAEgBigCvAFBA3RqIgMtAAIhCiAGKALQASAGKALMAUEDdGoiBC0AAiERIAYoAsgBIAYoAsQBQQN0aiIFLQADIQ8gBC0AAyEbIAMtAAMhHiAFLwEAISEgBC8BACEiIAMvAQAhIyAFKAIEIQ0gAygCBCEQIAQoAgQhCQJAIAUtAAIiA0ECTwRAAkAgHyADQRlJckUEQCANIAYoAqgBIg0gBigCrAEiBHRBBSADa3ZBBXRqIQsCQCADIARqQQVrIgRBIU8EQCAGQbAaNgKwAQwBCyAGKAKwASIFIAYoArgBTwRAIAYgBEEHcSIDNgKsASAGIAUgBEEDdmsiBDYCsAEgBiAEKAAAIg02AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAAiDTYCqAELIAYgBEEFaiIHNgKsASALIA0gBHRBG3ZqIQsMAQsgBiAGKAKsASIEIANqIgc2AqwBIAYoAqgBIAR0QQAgA2t2IA1qIQsgB0EhTwRAIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiAHQQdxIgM2AqwBIAYgBCAHQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBwwBCyAEIAYoArQBIgNGDQAgBiAHIAQgA2sgB0EDdiIFIAQgBWsgA0kbIgNBA3RrIgc2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCyAGKQLUASEuIAYgCzYC1AEgBiAuNwLYAQwBCyAQRSEEIANFBEAgHCAQQQBHQQJ0aigCACEDIAYgHCAEQQJ0aigCACILNgLUASAGIAM2AtgBIAYoAqwBIQcMAQsgBiAGKAKsASIDQQFqIgc2AqwBAkACQCAEIA1qIAYoAqgBIAN0QR92aiIDQQNGBEAgBigC1AFBAWsiA0F/IAMbIQsMAQsgHCADQQJ0aigCACIEQX8gBBshCyADQQFGDQELIAYgBigC2AE2AtwBCyAGIAYoAtQBNgLYASAGIAs2AtQBCyAKIBFqIQMCQCARRQRAIAchBAwBCyAGIAcgEWoiBDYCrAEgBigCqAEgB3RBACARa3YgCWohCQsCQCADQRRJDQAgBEEhTwRAIAZBsBo2ArABDAELIAYoArABIgUgBigCuAFPBEAgBiAEQQdxIgM2AqwBIAYgBSAEQQN2ayIENgKwASAGIAQoAAA2AqgBIAMhBAwBCyAFIAYoArQBIgNGDQAgBiAEIAUgA2sgBEEDdiIEIAUgBGsgA0kbIgNBA3RrIgQ2AqwBIAYgBSADayIDNgKwASAGIAMoAAA2AqgBCwJAIApFBEAgBCEDDAELIAYgBCAKaiIDNgKsASAGKAKoASAEdEEAIAprdiAQaiEQCwJAIANBIU8EQEGwGiEEIAZBsBo2ArABDAELIAYoArABIgQgBigCuAFPBEAgBiADQQdxIgU2AqwBIAYgBCADQQN2ayIENgKwASAGIAQoAAA2AqgBIAUhAwwBCyAEIAYoArQBIgVGDQAgBiAEIAQgBWsgA0EDdiIHIAQgB2sgBUkbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAA2AqgBCwJAIBkgJkYNACAGIB5BAnRBsBlqKAIAIAYoAqgBIgVBACADIB5qIgNrdnEgI2o2ArwBIAYgG0ECdEGwGWooAgAgBUEAIAMgG2oiA2t2cSAiajYCzAECQCADQSFPBEBBsBohBCAGQbAaNgKwAQwBCyAGKAK4ASAETQRAIAYgA0EHcSIHNgKsASAGIAQgA0EDdmsiBDYCsAEgBiAEKAAAIgU2AqgBIAchAwwBCyAEIAYoArQBIgdGDQAgBiAEIAQgB2sgA0EDdiIFIAQgBWsgB0kbIgVrIgQ2ArABIAYgAyAFQQN0ayIDNgKsASAGIAQoAAAiBTYCqAELIAYgAyAPaiIDNgKsASAGIA9BAnRBsBlqKAIAIAVBACADa3ZxICFqNgLEASADQSFPBEAgBkGwGjYCsAEMAQsgBigCuAEgBE0EQCAGIANBB3E2AqwBIAYgBCADQQN2ayIDNgKwASAGIAMoAAA2AqgBDAELIAQgBigCtAEiBUYNACAGIAMgBCAFayADQQN2IgMgBCADayAFSRsiA0EDdGs2AqwBIAYgBCADayIDNgKwASAGIAMoAAA2AqgBCwJAAkAgACgChOwBQQJGBEAgBigCzAIiBSAGQeABaiAZQQdxQQxsaiIKKAIAIgRqIg0gACgCgOwBIgNLBEAgAyAFRwRAIAMgBWsiAyAVIAJrSw0LIAIgBSADEC8gCiAEIANrIgQ2AgAgAiADaiECCyAGIBg2AswCIABBADYChOwBAkACQAJAIARBgIAESg0AIAIgCigCBCIPIARqIgdqIBpLDQAgB0EgaiAVIAJrTQ0BCyAGIAooAgg2AoABIAYgCikCADcDeCACIBUgBkH4AGogBkHMAmogFiAOIBcgFBAwIQcMAQsgBCAYaiERIAIgBGohAyAKKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCAEQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgBEEQa0ERSA0AIAJBIGohBCATIQ0DQCANKQAQIS4gBCANKQAYNwAIIAQgLjcAACANKQAgIS4gBCANKQAoNwAYIAQgLjcAECANQSBqIQ0gBEEgaiIEIANJDQALCyADIAVrIQQgBiARNgLMAiADIA5rIAVJBEAgBSADIBdrSw0PIBQgFCAEIA5rIgRqIg0gD2pPBEAgD0UNAiADIA0gD/wKAAAMAgtBACAEayIRBEAgAyANIBH8CgAACyAEIA9qIQ8gAyAEayEDIA4hBAsgBUEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BEUgNASADIA9qIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIAVBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIA9BCUkNACADIA9qIQ0gA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIA1JDQAMAgsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACAPQRlIDQAgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyANSQ0ACwsgB0GIf0sEQCAHIQgMDgsgCiALNgIIIAogCTYCBCAKIBA2AgAgECAdaiEEIBYhEgwDCyANQSBrIQMCQAJAIA0gEksNACACIAooAgQiESAEaiIHaiADSw0AIAdBIGogFSACa00NAQsgBiAKKAIINgKQASAGIAopAgA3A4gBIAIgFSADIAZBiAFqIAZBzAJqIBIgDiAXIBQQMSEHDAILIAIgBGohAyAKKAIIIQogBSkAACEuIAIgBSkACDcACCACIC43AAACQCAEQRFJDQAgBSkAECEuIAIgBSkAGDcAGCACIC43ABAgBEEQa0ERSA0AIAVBEGohBCACQSBqIQUDQCAEKQAQIS4gBSAEKQAYNwAIIAUgLjcAACAEKQAgIS4gBSAEKQAoNwAYIAUgLjcAECAEQSBqIQQgBUEgaiIFIANJDQALCyADIAprIQQgBiANNgLMAiADIA5rIApJBEAgCiADIBdrSw0NIBQgFCAEIA5rIgRqIgUgEWpPBEAgEUUNAyADIAUgEfwKAAAMAwtBACAEayINBEAgAyAFIA38CgAACyAEIBFqIREgAyAEayEDIA4hBAsgCkEQTwRAIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIBFBEUgNAiADIBFqIQUgA0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwCCwJAIApBB00EQCADIAQtAAA6AAAgAyAELQABOgABIAMgBC0AAjoAAiADIAQtAAM6AAMgAyAEIApBAnQiBUHgGmooAgBqIgQoAAA2AAQgBCAFQYAbaigCAGshBAwBCyADIAQpAAA3AAALIBFBCUkNASADIBFqIQogA0EIaiIFIARBCGoiBGtBD0wEQANAIAUgBCkAADcAACAEQQhqIQQgBUEIaiIFIApJDQAMAwsACyAEKQAAIS4gBSAEKQAINwAIIAUgLjcAACARQRlIDQEgA0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAKSQ0ACwwBCwJAAkAgBigCzAIiBCAGQeABaiAZQQdxQQxsaiIFKAIAIg1qIhEgEksNACACIAUoAgQiCiANaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAFKAIINgKgASAGIAUpAgA3A5gBIAIgFSAGQZgBaiAGQcwCaiASIA4gFyAUEDAhBwwBCyACIA1qIQMgBSgCCCEFIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAAkAgDUERSQ0AIAQpABAhLiACIAQpABg3ABggAiAuNwAQIA1BEGtBEUgNACAEQRBqIQQgAkEgaiEPA0AgBCkAECEuIA8gBCkAGDcACCAPIC43AAAgBCkAICEuIA8gBCkAKDcAGCAPIC43ABAgBEEgaiEEIA9BIGoiDyADSQ0ACwsgAyAFayEEIAYgETYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiINIApqTwRAIApFDQIgAyANIAr8CgAADAILQQAgBGsiEQRAIAMgDSAR/AoAAAsgBCAKaiEKIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAKQRFIDQEgAyAKaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyAKQQlJDQAgAyAKaiENIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSANSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgCkEZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgDUkNAAsLIAdBiH9LBEAgByEIDAsLIAZB4AFqIBlBB3FBDGxqIgMgCzYCCCADIAk2AgQgAyAQNgIAIBAgHWohBAsgAiAHaiECIBlBAWohGSAEIAlqIR0MAQsLIAYoArABIAYoArQBRw0HIAYoAqwBQSBHDQcgDCAlayEQA0ACQCAMIBBMBEBBACEEA0AgBEEDRg0CICQgBEECdCIDaiADIBxqKAIANgIAIARBAWohBAwACwALIAZB4AFqIBBBB3FBDGxqIQQCfwJAIAAoAoTsAUECRgRAIAYoAswCIgUgBCgCACIDaiINIAAoAoDsASIHSwRAIAUgB0cEQCAHIAVrIgcgFSACa0sNCyACIAUgBxAvIAQgAyAHayIDNgIAIAIgB2ohAgsgBiAYNgLMAiAAQQA2AoTsAQJAAkACQCADQYCABEoNACACIAQoAgQiCyADaiIHaiAaSw0AIAdBIGogFSACa00NAQsgBiAEKAIINgJQIAYgBCkCADcDSCACIBUgBkHIAGogBkHMAmogFiAOIBcgFBAwIQcMAQsgAyAYaiEKIAIgA2ohCSAEKAIIIQUgGCkAACEuIAIgGCkACDcACCACIC43AAACQCADQRFJDQAgEykAACEuIAIgEykACDcAGCACIC43ABAgA0EQa0ERSA0AIAJBIGohBCATIQMDQCADKQAQIS4gBCADKQAYNwAIIAQgLjcAACADKQAgIS4gBCADKQAoNwAYIAQgLjcAECADQSBqIQMgBEEgaiIEIAlJDQALCyAJIAVrIQQgBiAKNgLMAiAJIA5rIAVJBEAgBSAJIBdrSw0PIBQgFCAEIA5rIgNqIgQgC2pPBEAgC0UNAiAJIAQgC/wKAAAMAgtBACADayIKBEAgCSAEIAr8CgAACyADIAtqIQsgCSADayEJIA4hBAsgBUEQTwRAIAQpAAAhLiAJIAQpAAg3AAggCSAuNwAAIAtBEUgNASAJIAtqIQUgCUEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwwBCwJAIAVBB00EQCAJIAQtAAA6AAAgCSAELQABOgABIAkgBC0AAjoAAiAJIAQtAAM6AAMgCSAEIAVBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAJIAQpAAA3AAALIAtBCUkNACAJIAtqIQUgCUEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAVJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRlIDQAgCUEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAFSQ0ACwsgB0GJf08EQCAHIQgMDgsgFiESIAIgB2oMAwsgDUEgayEHAkACQCANIBJLDQAgAiAEKAIEIg8gA2oiCWogB0sNACAJQSBqIBUgAmtNDQELIAYgBCgCCDYCYCAGIAQpAgA3A1ggAiAVIAcgBkHYAGogBkHMAmogEiAOIBcgFBAxIQkMAgsgAiADaiEHIAQoAgghCiAFKQAAIS4gAiAFKQAINwAIIAIgLjcAAAJAIANBEUkNACAFKQAQIS4gAiAFKQAYNwAYIAIgLjcAECADQRBrQRFIDQAgBUEQaiEEIAJBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgCmshBCAGIA02AswCIAcgDmsgCkkEQCAKIAcgF2tLDQ0gFCAUIAQgDmsiA2oiBCAPak8EQCAPRQ0DIAcgBCAP/AoAAAwDC0EAIANrIgUEQCAHIAQgBfwKAAALIAMgD2ohDyAHIANrIQcgDiEECyAKQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgD0ERSA0CIAcgD2ohBSAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAILAkAgCkEHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgCkECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgD0EJSQ0BIAcgD2ohBSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgBUkNAAwDCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIA9BGUgNASAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAVJDQALDAELAkACQCAGKALMAiIHIAQoAgAiCmoiDSASSw0AIAIgBCgCBCILIApqIglqIBpLDQAgCUEgaiAVIAJrTQ0BCyAGIAQoAgg2AnAgBiAEKQIANwNoIAIgFSAGQegAaiAGQcwCaiASIA4gFyAUEDAhCQwBCyACIApqIQMgBCgCCCEFIAcpAAAhLiACIAcpAAg3AAggAiAuNwAAAkAgCkERSQ0AIAcpABAhLiACIAcpABg3ABggAiAuNwAQIApBEGtBEUgNACAHQRBqIQQgAkEgaiEHA0AgBCkAECEuIAcgBCkAGDcACCAHIC43AAAgBCkAICEuIAcgBCkAKDcAGCAHIC43ABAgBEEgaiEEIAdBIGoiByADSQ0ACwsgAyAFayEEIAYgDTYCzAIgAyAOayAFSQRAIAUgAyAXa0sNDCAUIBQgBCAOayIEaiIHIAtqTwRAIAtFDQIgAyAHIAv8CgAADAILQQAgBGsiCgRAIAMgByAK/AoAAAsgBCALaiELIAMgBGshAyAOIQQLIAVBEE8EQCAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACALQRFIDQEgAyALaiEFIANBEGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgBUkNAAsMAQsCQCAFQQdNBEAgAyAELQAAOgAAIAMgBC0AAToAASADIAQtAAI6AAIgAyAELQADOgADIAMgBCAFQQJ0IgVB4BpqKAIAaiIEKAAANgAEIAQgBUGAG2ooAgBrIQQMAQsgAyAEKQAANwAACyALQQlJDQAgAyALaiEHIANBCGoiBSAEQQhqIgRrQQ9MBEADQCAFIAQpAAA3AAAgBEEIaiEEIAVBCGoiBSAHSQ0ADAILAAsgBCkAACEuIAUgBCkACDcACCAFIC43AAAgC0EZSA0AIANBGGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAlBiH9LBEAgCSEIDAsLIAIgCWoLIQIgEEEBaiEQDAELCyAAKAKE7AEhBCAGKALMAiEIDAMFICkgH0EDdGoiBS0AAiEaICggFkEDdGoiCS0AAiEeICcgE0EDdGoiDS0AAyEhIAktAAMhIiAFLQADISMgDS8BACErIAkvAQAhLCAFLwEAIS0gDSgCBCEPIAUoAgQhBSAJKAIEIQoCQAJAIA0tAAIiCUECTwRAIAIgA3QhICAqIAlBGUlyRQRAICBBBSAJa3ZBBXQgD2ohDwJAIAMgCWpBBWsiA0EgSwRAQbAaIQQMAQsgBCAYTwRAIAYgA0EHcSIJNgKsASAEIANBA3ZrIgQoAAAhAiAJIQMMAQsgBCALRg0AIAYgAyAEIAtrIANBA3YiAiAEIAJrIAtJGyICQQN0ayIDNgKsASAEIAJrIgQoAAAhAgsgBiADQQVqIg02AqwBIA8gAiADdEEbdmohDwwCCyAGIAMgCWoiDTYCrAEgIEEAIAlrdiAPaiEPIA1BIEsEQEGwGiEEDAILIAQgGE8EQCAGIA1BB3EiAzYCrAEgBCANQQN2ayIEKAAAIQIgAyENDAILIAQgC0YNASAGIA0gBCALayANQQN2IgIgBCACayALSRsiAkEDdGsiDTYCrAEgBCACayIEKAAAIQIMAQsgBUUhICAJRQRAIBwgIEECdGooAgAhDyAcIAVBAEdBAnRqKAIAIREgAyENDAILIAYgA0EBaiINNgKsASAPIAIgA3RBH3ZqICBqIgNBA0YEQCARQQFrIgNBfyADGyEPDAELIBwgA0ECdGooAgAiCUF/IAkbIQ8gA0EBRg0BCyAGIAc2AtwBCyAaIB5qIQMgBiAPNgLUASAGIBE2AtgBAkAgHkUEQCANIQkMAQsgBiANIB5qIgk2AqwBIAIgDXRBACAea3YgCmohCgsCQCADQRRJDQAgCUEgSwRAQbAaIQQMAQsgBCAYTwRAIAYgCUEHcSIDNgKsASAEIAlBA3ZrIgQoAAAhAiADIQkMAQsgBCALRg0AIAYgCSAEIAtrIAlBA3YiAiAEIAJrIAtJGyICQQN0ayIJNgKsASAEIAJrIgQoAAAhAgsCQCAaRQRAIAkhAwwBCyAGIAkgGmoiAzYCrAEgAiAJdEEAIBprdiAFaiEFCwJAIANBIEsEQEGwGiEEDAELIAQgGE8EQCAGIANBB3EiBzYCrAEgBCADQQN2ayIEKAAAIQIgByEDDAELIAQgC0YNACAGIAMgBCALayADQQN2IgIgBCACayALSRsiAkEDdGsiAzYCrAEgBCACayIEKAAAIQILAkAgECAmRg0AICNBAnRBsBlqKAIAIAJBACADICNqIgNrdnEhByAiQQJ0QbAZaigCACACQQAgAyAiaiIDa3ZxIQ0CQAJ/AkACQCADQSBLBEBBsBohBAwBCyAEIBhPBEAgBiADQQdxIgk2AqwBIAQgA0EDdmsMAwsgBCALRw0BCyADIQkMAgsgBiADIAQgC2sgA0EDdiICIAQgAmsgC0kbIgJBA3RrIgk2AqwBIAQgAmsLIgQoAAAhAgsgByAtaiEfIA0gLGohFiAGIAkgIWoiBzYCrAEgIUECdEGwGWooAgAgAkEAIAdrdnEgK2ohEwJ/AkACQCAHQSBLBEBBsBohBAwBCyAEIBhPBEAgBiAHQQdxIgM2AqwBIAQgB0EDdmsMAwsgBCALRw0BCyAHIQMMAgsgBiAHIAQgC2sgB0EDdiICIAQgAmsgC0kbIgJBA3RrIgM2AqwBIAQgAmsLIgQoAAAhAgsgBkHgAWogEEEMbGoiByAPNgIIIAcgCjYCBCAHIAU2AgAgEEEBaiEQIAUgHWogCmohHSARIQcMAQsACwALAn8CQAJAAkAgBA4DAQIAAgsgBiAAKAL46gEiCDYCzAJBACEEIAEgAkEAIAJBAEobaiENIAAoAoDsASERAn8CQCAMRQRAIAEhBQwBCyAAKAK46QEhDyAAKAK06QEhECAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiESA0AgBEEDRkUEQCASIARBAnQiAmogAiAVaigCADYCACAEQQFqIQQMAQsLIAZB4AFqIgIgBSADEAhBiH9LDQcgBkH0AWogAiAAKAIAEC4gBkH8AWogAiAAKAIIEC4gBkGEAmogAiAAKAIEEC4gG0UhHCABIQUCQANAIAxFDQEgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiEWIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRggBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhAgJAIAgtAAIiBEECTwRAAkAgHCAEQRlJckUEQCAGKALgASITIAYoAuQBIgh0QQUgBGt2QQV0IAdqIQsCQCAEIAhqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgBEEHcSIINgLkASAGIAcgBEEDdmsiBDYC6AEgBiAEKAAAIhM2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAAiEzYC4AELIAYgBEEFaiIKNgLkASALIBMgBHRBG3ZqIQsMAQsgBiAGKALkASIIIARqIgo2AuQBIAYoAuABIAh0QQAgBGt2IAdqIQsgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAKQQdxIgQ2AuQBIAYgCCAKQQN2ayIINgLoASAGIAgoAAA2AuABIAQhCgwBCyAIIAYoAuwBIgRGDQAgBiAKIAggBGsgCkEDdiIHIAggB2sgBEkbIgRBA3RrIgo2AuQBIAYgCCAEayIENgLoASAGIAQoAAA2AuABCyAGKQKMAiEuIAYgCzYCjAIgBiAuNwKQAgwBCyADRSEIIARFBEAgEiADQQBHQQJ0aigCACEEIAYgEiAIQQJ0aigCACILNgKMAiAGIAQ2ApACIAYoAuQBIQoMAQsgBiAGKALkASIEQQFqIgo2AuQBAkACQCAHIAhqIAYoAuABIAR0QR92aiIEQQNGBEAgBigCjAJBAWsiBEF/IAQbIQsMAQsgEiAEQQJ0aigCACIIQX8gCBshCyAEQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAs2AowCCyAJIBZqIQgCQCAWRQRAIAohBAwBCyAGIAogFmoiBDYC5AEgBigC4AEgCnRBACAWa3YgAmohAgsCQCAIQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAEQQdxIgg2AuQBIAYgByAEQQN2ayIENgLoASAGIAQoAAA2AuABIAghBAwBCyAHIAYoAuwBIghGDQAgBiAEIAcgCGsgBEEDdiIEIAcgBGsgCEkbIghBA3RrIgQ2AuQBIAYgByAIayIINgLoASAGIAgoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgc2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAchCAwBCyAEIAYoAuwBIgdGDQAgBiAEIAQgB2sgCEEDdiIJIAQgCWsgB0kbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgdBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgB0EAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgc2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiIHIAQgB2sgCUkbIgdrIgQ2AugBIAYgCCAHQQN0ayIINgLkASAGIAQoAAAiBzYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAdBACAIa3ZxIBhqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABDAELIAQgBigC7AEiB0YNACAGIAggBCAHayAIQQN2IgggBCAIayAHSRsiCEEDdGs2AuQBIAYgBCAIayIENgLoASAGIAQoAAA2AuABCyAGKALMAiIEIANqIgkgACgCgOwBIgdNBEAgCUEgayEHIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIAkgEUsNACAFIAIgA2oiCGogB0sNACAIQSBqIA0gBWtNDQELIAZBQGsgBigCsAE2AgAgBiAGKQOoATcDOCAFIA0gByAGQThqIAZBzAJqIBEgDiAQIA8QMSEIDAELIAMgBWohByAEKQAAIS4gBSAEKQAINwAIIAUgLjcAAAJAIANBEUkNACAEKQAQIS4gBSAEKQAYNwAYIAUgLjcAECADQRBrQRFIDQAgBEEQaiEEIAVBIGohAwNAIAQpABAhLiADIAQpABg3AAggAyAuNwAAIAQpACAhLiADIAQpACg3ABggAyAuNwAQIARBIGohBCADQSBqIgMgB0kNAAsLIAcgC2shBCAGIAk2AswCIAcgDmsgC0kEQCALIAcgEGtLDQwgDyAPIAQgDmsiA2oiBCACak8EQCACRQ0CIAcgBCAC/AoAAAwCC0EAIANrIgkEQCAHIAQgCfwKAAALIAYgAiADaiICNgKsASAHIANrIQcgDiEECyALQRBPBEAgBCkAACEuIAcgBCkACDcACCAHIC43AAAgAkERSA0BIAIgB2ohAiAHQRBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALDAELAkAgC0EHTQRAIAcgBC0AADoAACAHIAQtAAE6AAEgByAELQACOgACIAcgBC0AAzoAAyAHIAQgC0ECdCIDQeAaaigCAGoiBCgAADYABCAEIANBgBtqKAIAayEEDAELIAcgBCkAADcAAAsgAkEJSQ0AIAIgB2ohCSAHQQhqIgMgBEEIaiIEa0EPTARAA0AgAyAEKQAANwAAIARBCGohBCADQQhqIgMgCUkNAAwCCwALIAQpAAAhLiADIAQpAAg3AAggAyAuNwAAIAJBGUgNACAHQRhqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAlJDQALCyAIQYh/Sw0MIAxBAWshDCAFIAhqIQUMAQsLIAxBAEwNCCAEIAdHBEBBun8hCCAHIARrIgcgDSAFa0sNCyAFIAQgBxAvIAUgB2ohBSADIAdrIQMLIAYgAEGI7AFqIgQ2AswCIABBADYChOwBIABBiOwFaiERIAYgAzYCqAEgBiACNgKsASAGIAs2ArABAkACQAJAIANBgIAESg0AIAUgAiADaiIIaiANQSBrSw0AIAhBIGogDSAFa00NAQsgBiAGKAKwATYCMCAGIAYpA6gBNwMoIAUgDSAGQShqIAZBzAJqIBEgDiAQIA8QMCEIDAELIAMgBGohCSADIAVqIQcgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgACkAmOwBIS4gBSAAQaDsAWopAAA3ABggBSAuNwAQIANBEGtBEUgNACAAQZjsAWohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAdJDQALCyAHIAtrIQQgBiAJNgLMAiAHIA5rIAtJBEAgCyAHIBBrSw0KIA8gDyAEIA5rIgNqIgQgAmpPBEAgAkUNAiAHIAQgAvwKAAAMAgtBACADayIJBEAgByAEIAn8CgAACyAGIAIgA2oiAjYCrAEgByADayEHIA4hBAsgC0EQTwRAIAQpAAAhLiAHIAQpAAg3AAggByAuNwAAIAJBEUgNASACIAdqIQIgB0EQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyACSQ0ACwwBCwJAIAtBB00EQCAHIAQtAAA6AAAgByAELQABOgABIAcgBC0AAjoAAiAHIAQtAAM6AAMgByAEIAtBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyAHIAQpAAA3AAALIAJBCUkNACACIAdqIQkgB0EIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAlJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACACQRlIDQAgB0EYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAJSQ0ACwsgCEGIf0sNCiAFIAhqIQUgDEEBayIKRQ0AIA1BIGshHCAbRSEYA0AgBigC+AEgBigC9AFBA3RqIgItAAIhCSAGKAKIAiAGKAKEAkEDdGoiBC0AAiETIAYoAoACIAYoAvwBQQN0aiIILQADIRQgBC0AAyEXIAItAAMhGSAILwEAIRsgBC8BACEdIAIvAQAhGiAIKAIEIQcgAigCBCEDIAQoAgQhDAJAIAgtAAIiAkECTwRAAkAgGCACQRlJckUEQCAGKALgASIWIAYoAuQBIgR0QQUgAmt2QQV0IAdqIQcCQCACIARqQQVrIgRBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIIIAYoAvABTwRAIAYgBEEHcSICNgLkASAGIAggBEEDdmsiBDYC6AEgBiAEKAAAIhY2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAAiFjYC4AELIAYgBEEFaiILNgLkASAHIBYgBHRBG3ZqIQcMAQsgBiAGKALkASIEIAJqIgs2AuQBIAYoAuABIAR0QQAgAmt2IAdqIQcgC0EhTwRAIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiALQQdxIgI2AuQBIAYgBCALQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCwwBCyAEIAYoAuwBIgJGDQAgBiALIAQgAmsgC0EDdiIIIAQgCGsgAkkbIgJBA3RrIgs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGKQKMAiEuIAYgBzYCjAIgBiAuNwKQAgwBCyADRSEEIAJFBEAgEiADQQBHQQJ0aigCACECIAYgEiAEQQJ0aigCACIHNgKMAiAGIAI2ApACIAYoAuQBIQsMAQsgBiAGKALkASICQQFqIgs2AuQBAkACQCAEIAdqIAYoAuABIAJ0QR92aiICQQNGBEAgBigCjAJBAWsiAkF/IAIbIQcMAQsgEiACQQJ0aigCACIEQX8gBBshByACQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIAc2AowCCyAJIBNqIQICQCATRQRAIAshBAwBCyAGIAsgE2oiBDYC5AEgBigC4AEgC3RBACATa3YgDGohDAsCQCACQRRJDQAgBEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgggBigC8AFPBEAgBiAEQQdxIgI2AuQBIAYgCCAEQQN2ayIENgLoASAGIAQoAAA2AuABIAIhBAwBCyAIIAYoAuwBIgJGDQAgBiAEIAggAmsgBEEDdiIEIAggBGsgAkkbIgJBA3RrIgQ2AuQBIAYgCCACayICNgLoASAGIAIoAAA2AuABCwJAIAlFBEAgBCEIDAELIAYgBCAJaiIINgLkASAGKALgASAEdEEAIAlrdiADaiEDCwJAIAhBIU8EQEGwGiEEIAZBsBo2AugBDAELIAYoAugBIgQgBigC8AFPBEAgBiAIQQdxIgI2AuQBIAYgBCAIQQN2ayIENgLoASAGIAQoAAA2AuABIAIhCAwBCyAEIAYoAuwBIgJGDQAgBiAEIAQgAmsgCEEDdiIJIAQgCWsgAkkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAA2AuABCwJAIApBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgJBACAIIBlqIghrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgAkEAIAggF2oiCGt2cSAdajYChAICQCAIQSFPBEBBsBohBCAGQbAaNgLoAQwBCyAGKALwASAETQRAIAYgCEEHcSIJNgLkASAGIAQgCEEDdmsiBDYC6AEgBiAEKAAAIgI2AuABIAkhCAwBCyAEIAYoAuwBIglGDQAgBiAEIAQgCWsgCEEDdiICIAQgAmsgCUkbIgJrIgQ2AugBIAYgCCACQQN0ayIINgLkASAGIAQoAAAiAjYC4AELIAYgCCAUaiIINgLkASAGIBRBAnRBsBlqKAIAIAJBACAIa3ZxIBtqNgL8ASAIQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgBE0EQCAGIAhBB3E2AuQBIAYgBCAIQQN2ayICNgLoASAGIAIoAAA2AuABDAELIAQgBigC7AEiAkYNACAGIAggBCACayAIQQN2IgggBCAIayACSRsiAkEDdGs2AuQBIAYgBCACayICNgLoASAGIAIoAAA2AuABCyAGIAM2AqgBIAYgDDYCrAEgBiAHNgKwAQJAAkACQCAGKALMAiIEIANqIgkgEUsNACAFIAMgDGoiCGogHEsNACAIQSBqIA0gBWtNDQELIAYgBigCsAE2AiAgBiAGKQOoATcDGCAFIA0gBkEYaiAGQcwCaiARIA4gECAPEDAhCAwBCyADIAVqIQIgBCkAACEuIAUgBCkACDcACCAFIC43AAACQCADQRFJDQAgBCkAECEuIAUgBCkAGDcAGCAFIC43ABAgA0EQa0ERSA0AIARBEGohBCAFQSBqIQMDQCAEKQAQIS4gAyAEKQAYNwAIIAMgLjcAACAEKQAgIS4gAyAEKQAoNwAYIAMgLjcAECAEQSBqIQQgA0EgaiIDIAJJDQALCyACIAdrIQQgBiAJNgLMAiACIA5rIAdJBEAgByACIBBrSw0LIA8gDyAEIA5rIgNqIgQgDGpPBEAgDEUNAiACIAQgDPwKAAAMAgtBACADayIJBEAgAiAEIAn8CgAACyAGIAMgDGoiDDYCrAEgDiEEIAIgA2shAgsgB0EQTwRAIAQpAAAhLiACIAQpAAg3AAggAiAuNwAAIAxBEUgNASACIAxqIQcgAkEQaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwwBCwJAIAdBB00EQCACIAQtAAA6AAAgAiAELQABOgABIAIgBC0AAjoAAiACIAQtAAM6AAMgAiAEIAdBAnQiA0HgGmooAgBqIgQoAAA2AAQgBCADQYAbaigCAGshBAwBCyACIAQpAAA3AAALIAxBCUkNACACIAxqIQcgAkEIaiIDIARBCGoiBGtBD0wEQANAIAMgBCkAADcAACAEQQhqIQQgA0EIaiIDIAdJDQAMAgsACyAEKQAAIS4gAyAEKQAINwAIIAMgLjcAACAMQRlIDQAgAkEYaiEDA0AgBCkAECEuIAMgBCkAGDcACCADIC43AAAgBCkAICEuIAMgBCkAKDcAGCADIC43ABAgBEEgaiEEIANBIGoiAyAHSQ0ACwsgCEGIf0sNCyAFIAhqIQUgCkEBayIKDQALCyAGKALoASAGKALsAUcNB0FsIQggBigC5AFBIEcNCUEAIQQDQCAEQQNGRQRAIBUgBEECdCICaiACIBJqKAIANgIAIARBAWohBAwBCwsgBigCzAIiCCAAKAKE7AFBAkcNARoLIBEgCGsiAiANIAVrSw0FQQAhAyAFBEAgAgRAIAUgCCAC/AoAAAsgAiAFaiEDCyAAQQA2AoTsASAAQYjsBWohESADIQUgAEGI7AFqCyEIIBEgCGsiACANIAVrSw0EIAUEfyAABEAgBSAIIAD8CgAACyAAIAVqBUEACyABayEIDAcLIAEgAkEAIAJBAEobagwBCyAAKAL86wELIQkgBiAAKAL46gEiBDYCzAIgBCAAKAKI6wFqIQ8CQCAMRQRAIAEhAgwBCyAAKAK46QEhEiAAKAK06QEhFiAAKAKw6QEhDiAAQQE2AozqASAAQazQAWohFSAGQYwCaiENQQAhBANAIARBA0ZFBEAgDSAEQQJ0IgJqIAIgFWooAgA2AgAgBEEBaiEEDAELC0FsIQggBkHgAWoiAiAFIAMQCEGIf0sNBSAGQfQBaiACIAAoAgAQLiAGQfwBaiACIAAoAggQLiAGQYQCaiACIAAoAgQQLiAJQSBrIRwgG0UhGCABIQIDQCAMBEAgBigC+AEgBigC9AFBA3RqIgAtAAIhCyAGKAKIAiAGKAKEAkEDdGoiAy0AAiERIAYoAoACIAYoAvwBQQN0aiIFLQADIRQgAy0AAyEXIAAtAAMhGSAFLwEAIRsgAy8BACEdIAAvAQAhGiAFKAIEIQcgACgCBCEEIAMoAgQhAwJAIAUtAAIiAEECTwRAAkAgGCAAQRlJckUEQCAGKALgASITIAYoAuQBIgV0QQUgAGt2QQV0IAdqIRACQCAAIAVqQQVrIgBBIU8EQCAGQbAaNgLoAQwBCyAGKALoASIHIAYoAvABTwRAIAYgAEEHcSIFNgLkASAGIAcgAEEDdmsiADYC6AEgBiAAKAAAIhM2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAAiEzYC4AELIAYgAEEFaiIKNgLkASAQIBMgAHRBG3ZqIRAMAQsgBiAGKALkASIFIABqIgo2AuQBIAYoAuABIAV0QQAgAGt2IAdqIRAgCkEhTwRAIAZBsBo2AugBDAELIAYoAugBIgUgBigC8AFPBEAgBiAKQQdxIgA2AuQBIAYgBSAKQQN2ayIFNgLoASAGIAUoAAA2AuABIAAhCgwBCyAFIAYoAuwBIgBGDQAgBiAKIAUgAGsgCkEDdiIHIAUgB2sgAEkbIgBBA3RrIgo2AuQBIAYgBSAAayIANgLoASAGIAAoAAA2AuABCyAGKQKMAiEuIAYgEDYCjAIgBiAuNwKQAgwBCyAERSEFIABFBEAgDSAEQQBHQQJ0aigCACEAIAYgDSAFQQJ0aigCACIQNgKMAiAGIAA2ApACIAYoAuQBIQoMAQsgBiAGKALkASIAQQFqIgo2AuQBAkACQCAFIAdqIAYoAuABIAB0QR92aiIAQQNGBEAgBigCjAJBAWsiAEF/IAAbIRAMAQsgDSAAQQJ0aigCACIFQX8gBRshECAAQQFGDQELIAYgBigCkAI2ApQCCyAGIAYoAowCNgKQAiAGIBA2AowCCyALIBFqIQUCQCARRQRAIAohAAwBCyAGIAogEWoiADYC5AEgBigC4AEgCnRBACARa3YgA2ohAwsCQCAFQRRJDQAgAEEhTwRAIAZBsBo2AugBDAELIAYoAugBIgcgBigC8AFPBEAgBiAAQQdxIgU2AuQBIAYgByAAQQN2ayIANgLoASAGIAAoAAA2AuABIAUhAAwBCyAHIAYoAuwBIgVGDQAgBiAAIAcgBWsgAEEDdiIAIAcgAGsgBUkbIgVBA3RrIgA2AuQBIAYgByAFayIFNgLoASAGIAUoAAA2AuABCwJAIAtFBEAgACEFDAELIAYgACALaiIFNgLkASAGKALgASAAdEEAIAtrdiAEaiEECwJAIAVBIU8EQEGwGiEAIAZBsBo2AugBDAELIAYoAugBIgAgBigC8AFPBEAgBiAFQQdxIgc2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAA2AuABCwJAIAxBAUYNACAGIBlBAnRBsBlqKAIAIAYoAuABIgtBACAFIBlqIgVrdnEgGmo2AvQBIAYgF0ECdEGwGWooAgAgC0EAIAUgF2oiBWt2cSAdajYChAICQCAFQSFPBEBBsBohACAGQbAaNgLoAQwBCyAGKALwASAATQRAIAYgBUEHcSIHNgLkASAGIAAgBUEDdmsiADYC6AEgBiAAKAAAIgs2AuABIAchBQwBCyAAIAYoAuwBIgdGDQAgBiAAIAAgB2sgBUEDdiIKIAAgCmsgB0kbIgdrIgA2AugBIAYgBSAHQQN0ayIFNgLkASAGIAAoAAAiCzYC4AELIAYgBSAUaiIFNgLkASAGIBRBAnRBsBlqKAIAIAtBACAFa3ZxIBtqNgL8ASAFQSFPBEAgBkGwGjYC6AEMAQsgBigC8AEgAE0EQCAGIAVBB3E2AuQBIAYgACAFQQN2ayIANgLoASAGIAAoAAA2AuABDAELIAAgBigC7AEiB0YNACAGIAUgACAHayAFQQN2IgUgACAFayAHSRsiBUEDdGs2AuQBIAYgACAFayIANgLoASAGIAAoAAA2AuABCyAGIAQ2AqgBIAYgAzYCrAEgBiAQNgKwAQJAAkACQCAGKALMAiIAIARqIgcgD0sNACACIAMgBGoiC2ogHEsNACALQSBqIAkgAmtNDQELIAYgBigCsAE2AhAgBiAGKQOoATcDCCACIAkgBkEIaiAGQcwCaiAPIA4gFiASEDAhCwwBCyACIARqIQUgACkAACEuIAIgACkACDcACCACIC43AAACQCAEQRFJDQAgACkAECEuIAIgACkAGDcAGCACIC43ABAgBEEQa0ERSA0AIABBEGohACACQSBqIQQDQCAAKQAQIS4gBCAAKQAYNwAIIAQgLjcAACAAKQAgIS4gBCAAKQAoNwAYIAQgLjcAECAAQSBqIQAgBEEgaiIEIAVJDQALCyAFIBBrIQAgBiAHNgLMAiAFIA5rIBBJBEAgECAFIBZrSw0JIBIgEiAAIA5rIgBqIgQgA2pPBEAgA0UNAiAFIAQgA/wKAAAMAgtBACAAayIHBEAgBSAEIAf8CgAACyAGIAAgA2oiAzYCrAEgBSAAayEFIA4hAAsgEEEQTwRAIAApAAAhLiAFIAApAAg3AAggBSAuNwAAIANBEUgNASADIAVqIQMgBUEQaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCADSQ0ACwwBCwJAIBBBB00EQCAFIAAtAAA6AAAgBSAALQABOgABIAUgAC0AAjoAAiAFIAAtAAM6AAMgBSAAIBBBAnQiBEHgGmooAgBqIgAoAAA2AAQgACAEQYAbaigCAGshAAwBCyAFIAApAAA3AAALIANBCUkNACADIAVqIQcgBUEIaiIEIABBCGoiAGtBD0wEQANAIAQgACkAADcAACAAQQhqIQAgBEEIaiIEIAdJDQAMAgsACyAAKQAAIS4gBCAAKQAINwAIIAQgLjcAACADQRlIDQAgBUEYaiEEA0AgACkAECEuIAQgACkAGDcACCAEIC43AAAgACkAICEuIAQgACkAKDcAGCAEIC43ABAgAEEgaiEAIARBIGoiBCAHSQ0ACwsgC0GIf0sEQCALIQgMCAUgDEEBayEMIAIgC2ohAgwCCwALCyAGKALoASAGKALsAUcNBSAGKALkAUEgRw0FQQAhAANAIABBA0ZFBEAgFSAAQQJ0IgNqIAMgDWooAgA2AgAgAEEBaiEADAELCyAGKALMAiEEC0G6fyEIIA8gBGsiACAJIAJrSw0EIAIEfyAABEAgAiAEIAD8CgAACyAAIAJqBUEACyABayEIDAQLIARBAkYEQCASIAhrIgMgFSACa0sNASACBH8gAwRAIAIgCCAD/AoAAAsgAiADagVBAAshAiAAQYjsBWohEiAAQYjsAWohCAsgEiAIayIAIBUgAmtLDQAgAgR/IAAEQCACIAggAPwKAAALIAAgAmoFQQALIAFrIQgMAwtBun8hCAwCC0FsIQgMAQtBuH8hCAsgBkHQAmokACAIC7sEAgJ/BH4CQCABRQ0AIAAgACkDACACrXw3AwAgACgCSCIDIAJqQR9NBEAgAgRAIAAgA2pBKGogASAC/AoAAAsgACAAKAJIIAJqNgJIDwsgASACaiECIAMEQEEgIANrIgQEQCAAQShqIANqIAEgBPwKAAALIAAoAkghAyAAQQA2AkggACAAKQMIIAApAChCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AwggACAAKQMQIAApADBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxAgACAAKQMYIAApADhCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AxggACAAKQMgIAApAEBCz9bTvtLHq9lCfnxCH4lCh5Wvr5i23puef343AyAgASADa0EgaiEBCyACIAFBIGpPBEAgAkEgayEDIAApAyAhBSAAKQMYIQYgACkDECEHIAApAwghCANAIAAgASkAAELP1tO+0ser2UJ+IAh8Qh+JQoeVr6+Ytt6bnn9+Igg3AwggACABKQAIQs/W077Sx6vZQn4gB3xCH4lCh5Wvr5i23puef34iBzcDECAAIAEpABBCz9bTvtLHq9lCfiAGfEIfiUKHla+vmLbem55/fiIGNwMYIAAgASkAGELP1tO+0ser2UJ+IAV8Qh+JQoeVr6+Ytt6bnn9+IgU3AyAgAUEgaiIBIANNDQALCyABIAJPDQAgAiABayICBEAgAEEoaiABIAL8CgAACyAAIAI2AkgLC7YCAQV+An4gACkDACICQiBaBEAgACkDECIBQgeJIAApAwgiA0IBiXwgACkDGCIEQgyJfCAAKQMgIgVCEol8IANCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0gAULP1tO+0ser2UJ+Qh+JQoeVr6+Ytt6bnn9+hUKHla+vmLbem55/fkKdo7Xqg7GNivoAfSAEQs/W077Sx6vZQn5CH4lCh5Wvr5i23puef36FQoeVr6+Ytt6bnn9+Qp2jteqDsY2K+gB9IAVCz9bTvtLHq9lCfkIfiUKHla+vmLbem55/foVCh5Wvr5i23puef35CnaO16oOxjYr6AH0MAQsgACkDGELFz9my8eW66id8CyEBIAEgAnwgAEEoaiACpxAyC74BAQd/IwBBEGsiAyQAAkAgACgCnOsBRQ0AIAAoAqzrASIBKAIEIQIgAyAAKALc6QEiBDYCDCACQQFrIgVCyc/ZsvHluuonIANBDGpBBBAyp3EhAiABKAIAIQYDQCAEIAYgAkECdGooAgAiAQR/IAEoAqjVAQVBAAsiB0cEQCACIAVxQQFqIQIgBw0BCwsgAUUNACAAEBogAEF/NgKo6wEgACABNgKc6wEgACAAKALc6QE2AqDrAQsgA0EQaiQAC7IBAQF/IAACfyAEIAIgACgClOsBBH8gACgC0OkBBUGAgAgLIgcgA2pBQGtNckUEQCAAIAEgB2pBIGoiATYC/OsBIAEgA2ohA0EBDAELIANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC68CAQF/IwBBgAFrIg4kACAOIAM2AnwCQAJAAkACQAJAAkAgAkEBaw4DAAMCAQsgBkUEQEG4fyEKDAULIAMgBS0AACICSQ0DIAIgCGotAAAhAyAHIAJBAnRqKAIAIQIgAEEAOgALIABCADcCACAAIAI2AgwgACADOgAKIABBADsBCCABIAA2AgBBASEKDAQLIAEgCTYCAEEAIQoMAwsgCkUNAUEAIQogC0UgDEEZSXINAkEIIAR0QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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`,rv=`display-p3`,iv=`display-p3-linear`;({...J.spaces[ut]});var av=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),ov=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),sv=new WeakMap,cv=0,lv,uv=class e extends tu{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new h0,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new iu(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let n=new iu(this.manager),r,i;n.setPriority(this.priority),n.setCache(this.cache),n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(ov),i=n.loadAsync(av)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),cv>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),cv++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new iu(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(sv.has(e))return sv.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:s,format:l,type:u,dfdFlags:d}}=e,f;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)f=new lc(i,l,u);else{let e=i[0].mipmaps;f=t.layerCount>1?new cc(e,a,s,t.layerCount,l,u):new sc(e,a,s,l,u)}return f.minFilter=i[0].mipmaps.length===1?o:c,f.magFilter=o,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=gv(t),f.premultiplyAlpha=!!(d&1),f}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,x0.length);if(t[0]!==x0[0]||t[1]!==x0[1]||t[2]!==x0[2]||t[3]!==x0[3]||t[4]!==x0[4]||t[5]!==x0[5]||t[6]!==x0[6]||t[7]!==x0[7]||t[8]!==x0[8]||t[9]!==x0[9]||t[10]!==x0[10]||t[11]!==x0[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new b0(e,x0.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new b0(e,x0.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new b0(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new b0(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=S0(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=S0(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new b0(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,j=A+T,M=j+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+j,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+M,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return hv(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return sv.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),cv--}};uv.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},uv.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},uv.EngineFormat={RGBAFormat:w,RGBA_ASTC_4x4_Format:le,RGB_BPTC_UNSIGNED_Format:Te,RGBA_BPTC_Format:Ce,RGBA_ETC2_EAC_Format:ie,RGBA_PVRTC_4BPPV1_Format:I,RGBA_S3TC_DXT5_Format:ee,RGB_ETC1_Format:L,RGB_ETC2_Format:re,RGB_PVRTC_4BPPV1_Format:te,RGBA_S3TC_DXT1_Format:N},uv.EngineType={UnsignedByteType:l,HalfFloatType:g,FloatType:h},uv.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var dv=new Set([w,C,k,D]),fv=new Set([91]),pv={109:w,103:k,100:D,97:w,83:k,76:D,91:w,43:w,37:w,22:k,16:k,15:D,9:D,123:C,122:C,152:ie,148:re,153:ae,154:oe,155:se,156:ce,1000066e3:le,158:le,157:le,[y0]:pe,166:pe,165:pe,134:N,133:N,132:M,131:M,138:ee,137:ee,140:et,139:Ee,142:nt,141:tt,146:Ce,145:Ce,[v0]:I,[g0]:I,[_0]:ne,1000054e3:ne},mv={109:h,103:h,100:h,97:g,83:g,76:g,91:f,43:l,37:l,22:l,16:l,15:l,9:l,123:b,122:x,152:l,148:l,153:l,154:l,155:l,156:l,1000066e3:g,158:l,157:l,[y0]:g,166:l,165:l,134:l,133:l,132:l,131:l,138:l,137:l,140:l,139:l,142:l,141:l,146:l,145:l,[v0]:l,[g0]:l,[_0]:l,1000054e3:l};async function hv(e){let{vkFormat:t}=e,n;if(pv[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);mv[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(lv||=new Promise((e,t)=>{let n=new tv;n.init().then(()=>e(n),t)}),n=await lv);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=mv[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):mv[t]===1016||mv[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):mv[t]===35902||mv[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let a=e.levelCount===0||r.length>1,s;if(dv.has(pv[t]))s=e.pixelDepth===0?new ys(r[0].data,e.pixelWidth,e.pixelHeight):new tr(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),s.mipmaps=r,s.minFilter=a?i:yl,s.magFilter=yl,s.generateMipmaps=e.levelCount===0,s.normalized=fv.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);if(e.faceCount===6){let t=[];for(let n=0;n<6;n++){let i=[];for(let e of r){let t=e.data.length/6;i.push({data:e.data.subarray(n*t,(n+1)*t),width:e.width,height:e.height})}t.push({mipmaps:i,width:e.pixelWidth,height:e.pixelHeight})}s=new lc(t)}else s=new sc(r,e.pixelWidth,e.pixelHeight);s.minFilter=a?c:o,s.magFilter=o}return s.type=mv[t],s.format=pv[t],s.colorSpace=gv(e),s.needsUpdate=!0,s}function gv(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ut:z:t.colorPrimaries===10?t.transferFunction===2?rv:iv:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var _v=new Float64Array(9),vv=class e{blocks=[];trees=null;ground=()=>0;water=()=>!1;movers=null;q=new K;seen=new Set;sphere(e,t,n,r=!1){n.length=0;for(let r of this.blocks){let i=r.cell*r.n,a=e.x-r.x0,o=e.z-r.z0;if(a<0||o<0||a>=i||o>=i)continue;this.seen.clear();let s=Math.max(0,Math.floor((a-t)/r.cell)),c=Math.min(r.n-1,Math.floor((a+t)/r.cell)),l=Math.max(0,Math.floor((o-t)/r.cell)),u=Math.min(r.n-1,Math.floor((o+t)/r.cell));for(let i=l;i<=u;i++)for(let a=s;a<=c;a++){let o=(r.n-1-i)*r.n+a;for(let i=r.start[o];i<r.start[o+1];i++)this.triangle(r,r.ref[i],e,t,n)}}r||(this.trees&&this.tree(e,t,n),this.movers?.(e,t,n))}under(e,t,n){let r=this.ground(e,n);for(let i of this.blocks){let a=i.cell*i.n,o=e-i.x0,s=n-i.z0;if(o<0||s<0||o>=a||s>=a)continue;let c=(i.n-1-Math.floor(s/i.cell))*i.n+Math.floor(o/i.cell);for(let a=i.start[c];a<i.start[c+1];a++){let o=this.height(i,i.ref[a],e,n);o>r&&o<t+.5&&(r=o)}}return r}height(e,t,n,r){let i=t>=0x80000000,a=(i?t-0x80000000:t)*3,o=i?e.roofPos:e.wallPos,s=i?e.roofIndex:e.wallIndex,c=e.scale/65535,l=s[a]*4,u=s[a+1]*4,d=s[a+2]*4,f=e.origin.x+o[d]*c,p=e.origin.z+o[d+2]*c,m=e.origin.x+o[l]*c-f,h=e.origin.z+o[l+2]*c-p,g=e.origin.x+o[u]*c-f,_=e.origin.z+o[u+2]*c-p,v=m*_-g*h;if(Math.abs(v)<1e-4)return-1/0;let y=((n-f)*_-g*(r-p))/v,b=(m*(r-p)-(n-f)*h)/v;return y<0||b<0||y+b>1?-1/0:e.origin.y+(o[d+1]+(o[l+1]-o[d+1])*y+(o[u+1]-o[d+1])*b)*c}triangle(e,t,n,r,i){if(this.seen.has(t))return;this.seen.add(t);let a=t>=0x80000000,o=(a?t-0x80000000:t)*3,s=a?e.roofPos:e.wallPos,c=a?e.roofIndex:e.wallIndex,l=e.scale/65535,u=1/0,d=-1/0;for(let t=0;t<3;t++){let n=c[o+t]*4,r=e.origin.y+s[n+1]*l;_v[t*3+1]=r,r<u&&(u=r),r>d&&(d=r),_v[t*3]=e.origin.x+s[n]*l,_v[t*3+2]=e.origin.z+s[n+2]*l}if(n.y+r<u||n.y-r>d)return;(function(e,t,n,r){let[i,a,o,s,c,l,u,d,f]=_v,p=s-i,m=c-a,h=l-o,g=u-i,_=d-a,v=f-o,y=e-i,b=t-a,x=n-o,S=p*y+m*b+h*x,C=g*y+_*b+v*x;if(S<=0&&C<=0)return void r.set(i,a,o);let w=e-s,T=t-c,E=n-l,D=p*w+m*T+h*E,O=g*w+_*T+v*E;if(D>=0&&O<=D)return void r.set(s,c,l);let k=S*O-D*C;if(k<=0&&S>=0&&D<=0){let e=S/(S-D);r.set(i+p*e,a+m*e,o+h*e);return}let A=e-u,j=t-d,M=n-f,N=p*A+m*j+h*M,P=g*A+_*j+v*M;if(P>=0&&N<=P)return void r.set(u,d,f);let ee=N*C-S*P;if(ee<=0&&C>=0&&P<=0){let e=C/(C-P);r.set(i+g*e,a+_*e,o+v*e);return}let te=D*P-N*O;if(te<=0&&O-D>=0&&N-P>=0){let e=(O-D)/(O-D+(N-P));r.set(s+(u-s)*e,c+(d-c)*e,l+(f-l)*e);return}let F=1/(te+ee+k),I=ee*F,ne=k*F;r.set(i+p*I+g*ne,a+m*I+_*ne,o+h*I+v*ne)})(n.x,n.y,n.z,this.q);let f=n.x-this.q.x,p=n.y-this.q.y,m=n.z-this.q.z,h=f*f+p*p+m*m;if(!(h<r*r))return;let g=Math.sqrt(h);if(g<1e-5){let e=_v[3]-_v[0],t=_v[4]-_v[1],n=_v[5]-_v[2],a=_v[6]-_v[0],o=_v[7]-_v[1],s=_v[8]-_v[2];f=t*s-n*o,p=n*a-e*s,m=e*o-t*a;let c=Math.hypot(f,p,m)||1;i.push({depth:r,nx:f/c,ny:p/c,nz:m/c})}else i.push({depth:r-g,nx:f/g,ny:p/g,nz:m/g})}static treeKey(e,t){return(Math.floor(e/16)+4096)*8192+Math.floor(t/16)+4096}tree(t,n,r){let{cell:i,data:a}=this.trees;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=i.get(e.treeKey(t.x+o*16,t.z+s*16));if(c)for(let e of c){let i=a[e+3],o=t.y-a[e+1];if(o>i+n)continue;let s=t.x-a[e],c=t.z-a[e+2],l=Math.hypot(s,c);if(!(o>i*.34)){let e=.2+i*.014;l<e+n&&r.push({depth:e+n-l,nx:s/(l||1),ny:0,nz:c/(l||1),thing:!0});continue}let u=i*.66,d=i*.3,f=a[e+4]*.78,p=Math.hypot(l/(f+n),(o-u)/(d+n));if(p>=1)continue;let m=s/(f*f),h=(o-u)/(d*d),g=c/(f*f),_=Math.hypot(m,h,g)||1;r.push({depth:(1-p)*Math.min(f,d),nx:m/_,ny:h/_,nz:g/_,thing:!0})}}}},yv={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array},bv=`./data/`;async function xv(e){for(let t=0;;t++)try{let t=await fetch(e);if(t.ok)return t;throw Error(`${e}: HTTP ${t.status}`)}catch(e){if(t>=3)throw e;await new Promise(e=>setTimeout(e,400*2**t))}}async function Sv(e){let t=(await xv(bv+e)).body.pipeThrough(new DecompressionStream(`gzip`)),n=await new Response(t).arrayBuffer(),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a={};for(let[e,t]of Object.entries(i.arrays))a[e]=new yv[t.type](n,4+r+t.offset,t.count);return{meta:i.meta,arrays:a}}async function Cv(e){return(await xv(bv+e)).json()}async function wv(e){let t=await(await xv(bv+e)).blob(),n=await createImageBitmap(t,{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(n,0,0),i.getImageData(0,0,r.width,r.height)}var Tv=`
#ifdef PRO
uniform highp sampler2DShadow uShadowA, uShadowB;
uniform mat4 uShadowMA, uShadowMB;
uniform samplerCube uEnv;
uniform float uPlain; // 1 = Aufnahme des Umgebungsbilds, ohne Feinheiten

float soft(highp sampler2DShadow s, vec3 c, float t) {
  float v = 0.0;
  for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) v += texture(s, vec3(c.xy + vec2(i, j) * t, c.z));
  return v / 9.0;
}

/** Sonne 0..1: scharfe Schatten in der Naehe, weiter weg die vorberechneten */
float sunAt(vec3 p, vec3 n, float baked) {
  float s = baked, slope = 1.0 - max(dot(n, uSun), 0.0);
  vec3 b = (uShadowMB * vec4(p + n * (0.18 + 0.5 * slope), 1.0)).xyz;
  vec2 e = abs(b.xy - 0.5);
  float w = smoothstep(0.5, 0.43, max(e.x, e.y));
  if (w > 0.0) s = mix(s, soft(uShadowB, b - vec3(0.0, 0.0, 0.0001), 1.0 / 3072.0), w);
  vec3 a = (uShadowMA * vec4(p + n * (0.04 + 0.12 * slope), 1.0)).xyz;
  e = abs(a.xy - 0.5);
  w = smoothstep(0.5, 0.42, max(e.x, e.y));
  if (w > 0.0) s = mix(s, soft(uShadowA, a - vec3(0.0, 0.0, 0.00003), 1.0 / 2048.0), w);
  return s;
}

/** Spiegelbild der Umgebung, rauer = verschwommener */
vec3 mirror(vec3 r, float rough, float open) {
  vec3 sky = mix(vec3(0.10, 0.105, 0.11) * (0.5 + open), skySoft(r), smoothstep(-0.12, 0.22, r.y + (open - 0.8) * 0.5));
  if (uPlain > 0.5) return sky;
  return textureLod(uEnv, r, rough * 7.0).rgb;
}
#endif
`,Ev=`
uniform sampler2DArray uHd, uRelief, uStoff;
uniform sampler2D uSigns, uNoise;

float gLayer, gBase, gTall, gMix;
vec2 gx, gy;

float hash1(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

/** Meter auf der Wand -> Ort in der Fassadenschicht; je Fenster eines der 16 Felder, dann wiederholt sich nichts sichtbar */
vec3 spot(vec2 m) {
  vec2 q = vec2(m.x / 12.0, (m.y - gBase) / gTall);
  if (gMix >= 0.0) {
    vec2 c = floor(q * 4.0);
    q += floor(vec2(hash1(c + gMix), hash1(c.yx + gMix + 7.0)) * 4.0) * 0.25;
  }
  return vec3(q.x, -q.y, gLayer);
}

vec3 ink(float r) {
  const vec3 P[10] = vec3[10](vec3(0.02, 0.09, 0.05), vec3(0.30, 0.015, 0.015), vec3(0.012, 0.02, 0.07), vec3(0.012, 0.012, 0.013), vec3(0.55, 0.50, 0.40),
    vec3(0.62, 0.36, 0.02), vec3(0.10, 0.045, 0.02), vec3(0.03, 0.03, 0.035), vec3(0.02, 0.10, 0.16), vec3(0.62, 0.61, 0.58));
  return P[int(r * 9.99)];
}

/** Raum hinter der Scheibe: Strahl gegen Waende, Decke und Boden */
vec3 room(vec2 at, vec2 size, float deep, vec3 d, float r, float office, vec3 day, float lamp) {
  vec3 p = vec3(at, 0.0), dir = vec3(d.xy, max(-d.z, 0.02));
  dir.xy += vec2(lessThan(abs(dir.xy), vec2(0.0005))) * 0.001;
  vec3 b = vec3(size, deep), t = (step(0.0, dir) * b - p) / dir;
  float k = min(t.x, min(t.y, t.z));
  vec3 h = p + dir * k;
  vec3 paint = mix(vec3(0.62, 0.58, 0.50), mix(vec3(0.42, 0.46, 0.48), vec3(0.60, 0.42, 0.30), fract(r * 7.7)), fract(r * 3.1) * 0.7);
  vec3 c = paint;
  float light = 0.0;
  if (k == t.y) {
    if (dir.y > 0.0) {
      c = vec3(0.72);
      vec2 g = office > 0.5 ? abs(fract(h.xz / vec2(2.4, 1.8)) - 0.5) : abs(h.xz / b.xz - 0.5);
      light = office > 0.5 ? step(g.x, 0.30) * step(g.y, 0.07) : smoothstep(0.10, 0.06, length(g * b.xz / 3.0));
    } else c = mix(vec3(0.20, 0.13, 0.08), vec3(0.16, 0.17, 0.18), office);
  } else {
    float s = k == t.z ? h.x : h.z;
    // Moebel und Bilder als dunkle und helle Felder
    float f = hash1(vec2(floor(s * 0.9 + r * 9.0), r * 31.0));
    if (h.y < 0.5 + 1.3 * f && f > 0.25) c *= 0.22 + 0.4 * f;
    else if (f > 0.62 && h.y > 1.3 && h.y < 2.0 && abs(fract(s * 0.9 + r * 9.0) - 0.5) < 0.3) c *= 0.4 + f * 0.8;
  }
  float fall = 1.0 / (1.0 + h.z * h.z * 0.16);
  return c * (day * fall + lamp * vec3(1.0, 0.86, 0.66) * (0.30 + 0.25 * h.y / size.y)) + light * lamp * vec3(3.2, 2.9, 2.4);
}

vec3 facade(vec3 V, float dist, vec3 N, vec2 L) {
  float style = vAttr.x, base = vAttr.y, seed = vAttr.z, vm = vUv.y;
  vec2 m0 = vec2(vUv.x * 3.0, vm);
  vec2 dx = dFdx(m0), dy = dFdy(m0);
  bool low = vm < 4.5;
  gLayer = low ? (base > 16.5 ? 10.0 : min(base, 15.0)) : style;
  if (vWide > 0.5 && low && gLayer > 9.5 && gLayer < 10.5) {
    // ganze Laeden zu je zwei Feldern: Schilder und Tueren enden an der Hausecke
    float f = max(1.0, floor(vWide * 0.5 + 0.5)) * 2.0 / vWide;
    m0.x = (m0.x - mod(seed, 4.0) * 3.0) * f;
    dx.x *= f;
    dy.x *= f;
  }
  gBase = low ? 0.0 : 4.5;
  gTall = low ? 4.5 : 14.4;
  gMix = !low && gLayer < 9.5 && abs(gLayer - 8.0) > 0.5 ? seed : -1.0;
  gx = vec2(dx.x / 12.0, -dx.y / gTall);
  gy = vec2(dy.x / 12.0, -dy.y / gTall);

  // Achsen der Wand
  vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N) + vec3(1e-5, 0.0, 0.0));
  T *= sign(dot(T, dFdx(vWorld) * dy.y - dFdy(vWorld) * dx.y) * (dx.x * dy.y - dy.x * dx.y));
  vec3 B = cross(N, T);
  B *= B.y < 0.0 ? -1.0 : 1.0;
  vec3 vt = vec3(dot(V, T), dot(V, B), dot(V, N));

  float deep = (1.0 - smoothstep(60.0, 150.0, dist)) * (1.0 - uPlain), t = 0.0;
  if (deep > 0.0) {
    vec2 dir = vt.xy / max(-vt.z, 0.10) * 0.5 * deep;
    float n = floor(mix(26.0, 10.0, -vt.z)), was = 0.0, d = 0.0;
    for (float i = 0.0; i <= n; i++) {
      t = i / n;
      d = 1.0 - textureGrad(uRelief, spot(m0 + dir * t), gx, gy).b;
      if (d <= t) {
        t -= (t - d) / max(was + t - d, 0.001) / n;
        break;
      }
      was = d - t;
    }
    m0 += dir * t;
  }
  vec3 at = spot(m0);
  vec3 s = textureGrad(uHd, at, gx, gy).rgb, r = textureGrad(uRelief, at, gx, gy).rgb;
  vec2 bump = r.xy * 2.0 - 1.004;

  // Schatten von Simsen und Laibungen
  float shade = 1.0;
  vec3 lt = vec3(dot(uSun, T), dot(uSun, B), dot(uSun, N));
  if (lt.z > 0.02 && dist < 320.0 && uPlain < 0.5) {
    float from = 1.0 - r.b;
    vec2 ld = lt.xy / max(lt.z, 0.12) * 0.5;
    for (float i = 1.0; i < 9.0; i++) {
      float q = i / 8.0, high = 1.0 - textureGrad(uRelief, spot(m0 + ld * from * q), gx, gy).b;
      shade = min(shade, 1.0 - clamp((from * (1.0 - q) - high) * 14.0, 0.0, 1.0));
    }
    shade = mix(shade, 1.0, smoothstep(200.0, 320.0, dist));
  }
  float sun = L.x > 0.001 || dist < 400.0 ? sunAt(vWorld, N, L.x) * shade : 0.0;
  vec3 sky = mix(uHorizon, uZenith, 0.45);

  bool curtain = style > 2.5 && style < 3.5 || style > 4.5 && style < 5.5;
  bool office = curtain || style > 3.5 && style < 4.5 || style > 5.5 && style < 6.5;
  bool brick = low ? gLayer > 11.5 && gLayer < 12.5 : style < 1.5 || style > 7.5 && style < 8.5;
  float glass = smoothstep(0.30, 0.45, s.g), clear = smoothstep(0.72, 0.9, s.g);
  vec2 pick = vec2(floor(m0.x / 3.0 * (style > 0.5 && style < 2.5 || office ? 2.0 : 1.0)), low ? -7.0 : floor((m0.y - 4.5) / 3.6));
  float rnd = hash1(pick + seed), far = smoothstep(0.35, 1.5, max(length(dx), length(dy)));

  // --- Wand
  vec3 col = vec3(0.0);
  if (glass < 1.0) {
    vec3 stuff = vec3(1.0);
    vec2 rough = vec2(0.0);
    float which = brick ? (vCol.r > vCol.b * 1.7 ? 0.0 : fract(seed * 0.137) > 0.45 ? 1.0 : 2.0) : 2.0;
    float metal = !low && (curtain || style > 14.5 && style < 15.5) ? 1.0 : 0.0;
    float scale = which > 1.5 ? 3.1 : 1.9;
    vec2 q = m0 / scale, qx = dx / scale, qy = dy / scale;
    if (metal < 0.5) {
      float amount = which > 1.5 ? 0.75 : which > 0.5 ? 0.62 : 0.9;
      stuff = mix(vec3(1.0), textureGrad(uStoff, vec3(q.x, -q.y, which), vec2(qx.x, -qx.y), vec2(qy.x, -qy.y)).rgb * 1.992, amount);
      rough = (textureGrad(uStoff, vec3(q.x, -q.y, which + 4.0), vec2(qx.x, -qx.y), vec2(qy.x, -qy.y)).rg * 2.0 - 1.0) * 0.9;
      if (which > 1.5 && !low && style < 1.5 || style > 1.5 && style < 2.5) {
        // Werksteinplatten mit feinen Fugen
        vec2 g = vec2(m0.x / 1.0 + 0.5 * mod(floor(m0.y / 0.6), 2.0), m0.y / 0.6), e = abs(fract(g) - 0.5) * vec2(1.0, 0.6);
        float px = max(fwidth(m0.x), fwidth(m0.y));
        float joint = max(smoothstep(0.5 - 0.012 - px, 0.5 - 0.004, e.x), smoothstep(0.3 - 0.012 - px, 0.3 - 0.004, e.y));
        stuff *= (0.93 + 0.14 * hash1(floor(g) + seed)) * (1.0 - 0.35 * joint * (1.0 - smoothstep(60.0, 200.0, dist)));
      }
    }
    vec3 trim = curtain ? vCol * 0.45 + 0.05 : vec3(0.40, 0.39, 0.36) * (fract(seed * 0.71) > 0.6 ? 0.16 : 1.0);
    if (low && gLayer < 10.5) trim = mix(vec3(0.05), ink(hash1(vec2(floor(m0.x / 6.0), seed))), 0.45);
    vec3 wall = mix(vCol * s.r * 2.0 * stuff, trim * (0.6 + 0.8 * s.r), (1.0 - glass) * s.b);
    float unit = !low && style < 2.5 ? smoothstep(0.84, 0.90, r.b) : 0.0; // Klimageraete aus Blech
    wall = mix(wall, vec3(0.44, 0.43, 0.40) * (0.35 + 1.0 * s.r), unit);
    rough *= 1.0 - unit;
    // Regenfahnen, Russ, Flecken
    float run = texture(uNoise, vec2(m0.x * 0.21 + seed, m0.y * 0.012)).r, patchy = texture(uNoise, m0 * 0.017 + seed * 0.13).g;
    wall *= mix(1.0, 0.62 + 0.75 * run, metal > 0.5 ? 0.15 : 0.5) * (0.80 + 0.40 * patchy);
    wall *= mix(0.72, 1.0, smoothstep(0.0, 2.6, vm + patchy * 1.5));
    vec3 Nw = normalize(T * (bump.x + rough.x * (1.0 - s.b)) + B * (bump.y + rough.y * (1.0 - s.b)) + N);
    vec3 amb = (sky * (0.72 + 0.35 * Nw.y) + vec3(0.20, 0.17, 0.13)) * L.y;
    col = wall * (uSunCol * max(dot(Nw, uSun), 0.0) * sun + amb);
    float f = pow(1.0 - max(dot(-V, Nw), 0.0), 5.0);
    if (metal > 0.5 || s.b > 0.5) {
      vec3 R = reflect(V, Nw);
      col = mix(col, mirror(R, 0.35, L.y), 0.10 + 0.4 * f);
    }
    // Ladenschild
    if (low && gLayer > 9.5 && gLayer < 10.5 && vm > 3.52 && vm < 4.26) {
      float id = floor(m0.x / 6.0) + vWall * 7.0, h = hash1(vec2(id * 3.1, seed));
      vec2 g = vec2((fract(m0.x / 6.0) - 0.03) / 0.94, (vm - 3.56) / 0.66);
      vec3 board = ink(hash1(vec2(id, seed)));
      float bright = dot(board, vec3(0.3, 0.59, 0.11));
      vec3 word = bright > 0.2 ? vec3(0.03) : mix(vec3(0.85, 0.82, 0.72), vec3(0.85, 0.62, 0.2), step(0.7, fract(h * 5.0)));
      float row = floor(h * 47.99);
      vec2 cell = (vec2(mod(row, 4.0), floor(row / 4.0)) + clamp(vec2(g.x, 1.0 - g.y), 0.0, 1.0)) / vec2(4.0, 16.0);
      vec2 k = vec2(1.0 / (5.64 * 4.0), 1.0 / (0.66 * 16.0));
      float on = textureGrad(uSigns, cell, dx * vec2(k.x, -k.y), dy * vec2(k.x, -k.y)).r;
      vec3 face = mix(board * (0.8 + 0.4 * g.y), word, on);
      col = face * (uSunCol * max(dot(N, uSun), 0.0) * sun + sky * L.y + 0.12) + face * on * step(0.5, h) * 0.7;
    }
  }

  // --- Glas
  if (glass > 0.0) {
    vec3 tilt = (fract(rnd * vec3(1.0, 57.3, 113.7)) - 0.5) * (curtain ? 0.015 : 0.008) * (1.0 - far);
    vec2 wave = (texture(uNoise, m0 * 0.09 + seed).ba - 0.5) * (curtain ? 0.024 : 0.018) * (1.0 - far);
    vec3 Ng = normalize(N + tilt + T * wave.x + B * wave.y);
    vec3 R = reflect(V, Ng);
    float cosine = max(dot(-V, Ng), 0.0), f0 = curtain ? 0.26 : office ? 0.14 : 0.07;
    float f = f0 + (1.0 - f0) * pow(1.0 - cosine, 5.0);
    vec3 day = sky * L.y * 0.5 + uSunCol * max(dot(N, uSun), 0.0) * sun * 0.30;
    vec3 inside;
    if (clear < 0.5) inside = vCol * 0.16 * (sky * L.y + uSunCol * max(dot(N, uSun), 0.0) * sun);
    else {
      bool shop = low && gLayer < 11.5;
      vec2 size = shop ? vec2(6.0, 4.5) : office ? vec2(6.0, 3.6) : vec2(3.0, 3.6);
      vec2 id = floor(vec2(m0.x, low ? 0.0 : m0.y - 4.5) / size), p = vec2(m0.x, low ? m0.y : m0.y - 4.5) - id * size;
      float rr = hash1(id + seed * 1.7);
      float lamp = shop ? 0.75 : office ? step(0.45, rr) * 0.5 : step(0.80, rr) * 0.45;
      if (dist < 260.0 && uPlain < 0.5) inside = room(p, size, shop ? 8.0 : office ? 8.0 : 4.6, vt, rr, office || shop ? 1.0 : 0.0, day, lamp);
      else inside = vec3(0.34, 0.31, 0.27) * (day * 0.5 + lamp * 0.35);
      if (!shop) {
        float kind = fract(rnd * 13.7), drop = fract(rnd * 31.3);
        vec3 cloth = mix(vec3(0.62, 0.60, 0.54), vec3(0.42, 0.40, 0.36), fract(rnd * 71.0));
        vec3 lit = day * 1.5 + lamp * 0.10;
        float px = fwidth(m0.y);
        if (kind < (office ? 0.35 : 0.42)) inside = mix(inside, cloth * lit, step(1.0 - 0.15 - drop * 0.7, s.b) * 0.94);
        else if (kind < 0.62) {
          float slat = mix(0.55 + 0.45 * sin(m0.y * 160.0), 0.62, smoothstep(0.006, 0.02, px));
          inside = mix(inside, cloth * lit * slat, step(1.0 - drop, s.b) * 0.85);
        } else if (!office && kind < 0.85) {
          float x = abs(fract(m0.x / 3.0 * (style > 0.5 && style < 1.5 ? 2.0 : 1.0)) - 0.5);
          inside = mix(inside, cloth * lit * (0.75 + 0.25 * sin(m0.x * 70.0)), smoothstep(0.02, 0.04, x - 0.06 - 0.06 * drop) * 0.92);
        }
      }
      inside = mix(inside, vec3(0.34, 0.32, 0.29) * (day * 0.75 + (office ? 0.10 : 0.04)), far);
      inside *= curtain ? mix(vec3(0.7), vCol * 2.2, 0.5) : vec3(0.92, 0.97, 0.94);
      inside *= 0.55 + 0.45 * shade;
    }
    vec3 pane = inside * (1.0 - f) + mirror(R, 0.05 + 0.40 * smoothstep(0.1, 1.2, max(length(dx), length(dy))), L.y) * f * (curtain ? mix(vec3(1.0), vCol * 2.0 + 0.3, 0.35) : vec3(1.0));
    pane += uSunCol * exp2((dot(R, uSun) - 1.0) * 1400.0) * sun * 26.0 * f;
    // Staub in den Ecken der Scheibe
    pane += vec3(0.05) * (sky * L.y + uSunCol * max(dot(N, uSun), 0.0) * sun) * (0.25 + texture(uNoise, m0 * 0.4 + seed).r * 0.5);
    col = mix(col, pane, glass);
  }
  return col;
}
`,ey=`DELI & GROCERY.PIZZA.COFFEE HOUSE.BAGELS.PHARMACY.FLOWERS.BOOKS.LAUNDROMAT.NAILS & SPA.BARBER SHOP.SHOE REPAIR.HARDWARE.DRY CLEANERS.DINER.JEWELRY.WINE & SPIRITS.NOODLE BAR.BAKERY.TAILOR.OPTICIAN.CAMERA & PHOTO.RECORDS.TOYS.ICE CREAM.STEAK HOUSE.TAQUERIA.SUSHI.TEA ROOM.FRUIT MARKET.GIFTS.LUGGAGE.MUSIC STORE.THEATER TICKETS.NEWSSTAND.PRINT & COPY.KEYS CUT HERE.PET SUPPLIES.FABRICS.ANTIQUES.ART SUPPLIES.HATS.JUICE BAR.BURGERS.IRISH PUB.JAZZ CLUB.GALLERY.BICYCLES.SANDWICHES`.split(`.`),ty=[`NOW SHOWING`,`THE BIG NIGHT`,`LIVE TONIGHT`,`NEW SEASON`,`CITY LIGHTS`,`HOT DOGS`,`FLY HIGHER`,`OPEN 24 HOURS`,`THE MUSICAL`,`SUMMER SALE`,`BRIGHT IDEAS`,`JAZZ WEEK`,`TASTE IT`,`WORLD TOUR`,`GOLD RUSH`,`SHOW TIME`],ny=`
uniform sampler2D uStreet; // Abstand zum Bordstein und zum Gehwegrand
uniform vec4 uStreetRect;
uniform sampler2DArray uStoff;

float hash1(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

/** Licht auf Flaechen am Boden */
vec3 groundLight(vec3 p, vec3 n, vec3 bump) {
  vec2 L = cityLight(p, n);
  vec3 sky = mix(uHorizon, uZenith, 0.45);
  return uSunCol * max(dot(bump, uSun), 0.0) * sunAt(p, n, L.x) + (sky * 1.05 + vec3(0.17, 0.15, 0.12)) * L.y;
}

/** Fahrbahn und Gehweg: rgb = Farbe ohne Licht, a = Anteil gegenueber dem Luftbild */
vec4 street(vec2 p, float dist, inout vec3 N) {
  vec2 s = (texture(uStreet, (p - uStreetRect.xy) * uStreetRect.zw).rg * 255.0 - 128.0) / 20.0;
  float road = s.r, px = max(length(dFdx(p)), length(dFdy(p)));
  float walk = max(s.g, min(road + 0.7, 0.4));
  float share = smoothstep(-px, px, max(road, walk)) * (1.0 - smoothstep(520.0, 1000.0, dist));
  if (share <= 0.0) return vec4(0.0);
  float big = texture(uNoise, p * 0.0061).g, mid = texture(uNoise, p * 0.037).r, fine = 1.0 - smoothstep(25.0, 110.0, dist);
  vec3 c;
  vec2 bump = vec2(0.0);
  float on = smoothstep(-px * 0.7, px * 0.7, road);
  // --- Asphalt
  vec3 tex = mix(texture(uStoff, vec3(p / 3.7, 3.0)).rgb, texture(uStoff, vec3(p.yx / 8.9 + 0.37, 3.0)).rgb, 0.4) * 1.992;
  vec3 a = vec3(0.086, 0.085, 0.085) * mix(vec3(1.0), tex, 0.95) * (0.62 + 0.50 * big + 0.26 * mid);
  // Reifenspuren glatt und hell, Tropfen in der Spurmitte dunkel; nur bis 6 m vom Bordstein bekannt
  float lane = fract((road - 2.45) / 3.2), known = smoothstep(2.3, 2.7, road) * (1.0 - smoothstep(5.4, 6.1, road)) * fine;
  a *= 1.0 + known * (0.13 * smoothstep(0.13, 0.03, abs(abs(lane - 0.5) - 0.27)) - 0.24 * smoothstep(0.12, 0.0, abs(lane - 0.5)) * smoothstep(0.35, 0.65, mid + 0.25 * big));
  // Flecken
  float drip = texture(uNoise, p * 0.083 + 0.3).r;
  a *= 1.0 - 0.18 * smoothstep(0.58, 0.82, drip + (tex.g - 1.0) * 0.25) * fine;
  // ausgebesserte Stellen mit Teernaht
  for (int k = 0; k < 2; k++) {
    vec2 size = k == 0 ? vec2(9.0, 14.0) : vec2(17.0, 7.0), q = p / size + float(k) * 0.43, id = floor(q);
    float r = hash1(id + float(k) * 91.0);
    if (r < 0.34) {
      vec2 h = size * (0.10 + 0.32 * vec2(hash1(id + 5.0), hash1(id + 9.0))), o = abs((fract(q) - 0.5) * size) - h;
      float d = max(o.x, o.y);
      a *= mix(1.0, r < 0.2 ? 0.74 : 1.18, 1.0 - smoothstep(-px, px, d));
      a *= 1.0 - 0.45 * (1.0 - smoothstep(0.02, 0.05 + px, abs(d))) * fine;
    }
  }
  // Kanaldeckel
  vec2 mq = p / vec2(19.0, 23.0), mi = floor(mq);
  vec2 mo = (fract(mq) - 0.2 - 0.6 * vec2(hash1(mi + 3.0), hash1(mi + 7.0))) * vec2(19.0, 23.0);
  float md = length(mo);
  if (md < 0.6 && dist < 120.0) {
    float ring = step(0.5, fract(mo.x * 9.0)) * step(0.5, fract(mo.y * 9.0));
    a = mix(a, vec3(0.055, 0.052, 0.050) * (0.8 + 0.7 * ring), 1.0 - smoothstep(0.36, 0.36 + px, md));
    a *= 1.0 - 0.5 * (1.0 - smoothstep(0.015, 0.03 + px, abs(md - 0.38)));
  }
  a *= mix(0.72, 1.0, smoothstep(0.0, 0.9, road + 0.3 * mid)); // Rinnstein
  vec2 ab = texture(uStoff, vec3(p / 3.7, 7.0)).rg * 2.0 - 1.0;
  // --- Gehwegplatten
  vec3 stone = mix(texture(uStoff, vec3(p / 4.6, 2.0)).rgb, texture(uStoff, vec3(p.yx / 1.7 + 0.2, 2.0)).rgb, 0.35) * 1.992;
  vec3 b = vec3(0.240, 0.234, 0.221) * mix(vec3(1.0), stone, 0.9) * (0.70 + 0.36 * big + 0.26 * mid);
  // am Bordstein Betonfelder zu 1,5 m, auf Plaetzen kleine Granitplatten im Verband
  float plaza = smoothstep(-5.9, -6.1, road), wide = 1.0 - smoothstep(120.0, 300.0, dist);
  vec2 g = p / 1.52, e = abs(fract(g) - 0.5) * 1.52, id = floor(g);
  float joint = smoothstep(0.76 - 0.010 - px, 0.76 - 0.003, max(e.x, e.y)), tone = 0.94 + 0.12 * hash1(id);
  if (hash1(id + 40.0) > 0.965) tone *= 0.80; // einzelne erneuerte Felder
  if (plaza > 0.0) {
    vec2 q = p / vec2(0.92, 0.46);
    q.x += 0.5 * mod(floor(q.y), 2.0);
    vec2 h = abs(fract(q) - 0.5) * vec2(0.92, 0.46), pi = floor(q);
    float r = hash1(pi), jp = max(smoothstep(0.46 - 0.006 - px, 0.46 - 0.002, h.x), smoothstep(0.23 - 0.006 - px, 0.23 - 0.002, h.y));
    // Baender aus hellerem Stein alle 7 m
    float band = smoothstep(0.46 + px, 0.46 - px, abs(fract(p.y / 7.36) - 0.5) * 7.36);
    b = mix(b, b * mix(vec3(0.60, 0.61, 0.64), vec3(0.98, 0.96, 0.93), band), plaza);
    tone = mix(tone, mix(1.0, 0.80 + 0.40 * r * r, clamp(0.35 / px, 0.0, 1.0)), plaza);
    joint = mix(joint, jp * 0.8, plaza);
  }
  b *= mix(1.0, tone, wide);
  b *= 1.0 - 0.45 * joint * clamp(0.02 / px, 0.0, 1.0);
  // Laufspuren, Naesse und Schmutz
  float stain = texture(uNoise, p * 0.11 + 0.7).r * 0.6 + texture(uNoise, p * 0.029).g * 0.4;
  b *= 1.0 - 0.17 * smoothstep(0.44, 0.76, stain + (stone.g - 1.0) * 0.3) * wide;
  vec2 gum = p * 2.3, gi = floor(gum);
  b *= 1.0 - 0.35 * step(0.90, hash1(gi)) * (1.0 - smoothstep(0.045, 0.08, length(fract(gum) - 0.25 - 0.5 * vec2(hash1(gi + 1.0), hash1(gi + 2.0))))) * fine;
  vec2 bb = (texture(uStoff, vec3(p / 4.6, 6.0)).rg * 2.0 - 1.0) * 0.6;
  // Bordstein aus Granit
  float kerb = 1.0 - smoothstep(0.17, 0.17 + px, -road);
  vec2 kg = floor(p / 2.4);
  b = mix(b, vec3(0.36, 0.355, 0.345) * (0.85 + 0.25 * hash1(kg)) * (0.8 + 0.4 * mid), kerb * smoothstep(-6.4, -5.0, road));
  c = mix(b, a, on);
  c *= 1.0 - 0.62 * (1.0 - smoothstep(0.03, 0.09 + px, abs(road - 0.05))) * clamp(0.12 / px, 0.0, 1.0); // Schatten an der Kante
  bump = mix(bb, ab, on) * fine * 0.55;
  N = normalize(N + vec3(bump.x, 0.0, bump.y) * share);
  return vec4(c, share);
}
`,ry=`
/** Luftbild, gemittelt ueber m Meter */
vec3 aerial(vec2 p, float m) {
  #ifdef LAYERS
    float n = float(textureSize(uMap, 0).x);
    return textureLod(uMap, vec3((p - vTile.xy) / uRect.z, vTile.z), log2(m * n / uRect.z)).rgb * 1.12;
  #else
    float n = float(textureSize(uMap, 0).x);
    return textureLod(uMap, (p - uRect.xy) * uRect.zw, log2(m * n * uRect.z)).rgb * 1.12;
  #endif
}

vec3 closeGround(vec2 p, float dist, inout vec3 N) {
  vec3 c = aerial(p, 6.0), v = aerial(p, 1.6);
  float lum = dot(c, vec3(0.3, 0.59, 0.11)), px = max(length(dFdx(p)), length(dFdy(p)));
  float lush = smoothstep(0.004, 0.022, v.g - max(v.r, v.b));
  // im Central Park ist alles Wiese oder Waldboden, was nicht hell und grau ist
  const vec4 PARK = vec4(-832.0, -5486.0, -24.0, -1374.0);
  if (p.x > PARK.x && p.y > PARK.y && p.x < PARK.z && p.y < PARK.w) {
    float vl = dot(v, vec3(0.3, 0.59, 0.11)), grey = 1.0 - smoothstep(0.10, 0.24, (max(v.r, v.g) - v.b) / max(vl, 0.02));
    lush = max(lush, 1.0 - grey * smoothstep(0.16, 0.26, vl));
  }
  vec3 hue = mix(vec3(1.0), clamp(c / max(lum, 0.02), 0.6, 1.5), 0.35);
  float big = texture(uNoise, p * 0.0083).g, mid = texture(uNoise, p * 0.047).r, fine = 1.0 - smoothstep(20.0, 90.0, dist);
  // helle Flaechen Beton in Feldern, dunkle Asphalt
  float beton = smoothstep(0.17, 0.30, lum + (big - 0.5) * 0.12);
  vec3 a = vec3(0.105) * mix(texture(uStoff, vec3(p / 3.7, 3.0)).rgb, texture(uStoff, vec3(p.yx / 8.9 + 0.37, 3.0)).rgb, 0.4) * 1.992;
  vec3 b = vec3(0.225, 0.218, 0.204) * mix(texture(uStoff, vec3(p / 4.6, 2.0)).rgb, texture(uStoff, vec3(p.yx / 1.7, 2.0)).rgb, 0.35) * 1.992;
  vec2 e = abs(fract(p / 3.05) - 0.5) * 3.05;
  b *= (0.93 + 0.12 * hash1(floor(p / 3.05))) * (1.0 - 0.42 * smoothstep(1.525 - 0.014 - px, 1.525 - 0.004, max(e.x, e.y)) * clamp(0.03 / px, 0.0, 1.0));
  float stain = texture(uNoise, p * 0.09 + 0.7).r * 0.6 + texture(uNoise, p * 0.027).g * 0.4;
  vec3 hard = mix(a, b, beton) * hue * (0.66 + 0.44 * big + 0.24 * mid) * (1.0 - 0.20 * smoothstep(0.42, 0.76, stain));
  // Rasen: Halme, gelbliche und kahle Stellen
  float blade = texture(uNoise, p * 1.7).r * 0.55 + texture(uNoise, p.yx * 0.61).r * 0.45, tuft = texture(uNoise, p * 0.19).r;
  vec3 g = mix(vec3(0.044, 0.060, 0.020), vec3(0.098, 0.112, 0.042), clamp(tuft * 0.7 + big * 0.5, 0.0, 1.0));
  g = mix(g, vec3(0.120, 0.092, 0.058), smoothstep(0.60, 0.72, mid * 0.6 + big * 0.5) * 0.7);
  g *= mix(1.0, 0.45 + 1.1 * blade, 1.0 - smoothstep(30.0, 130.0, dist));
  vec2 rough = (mix(texture(uStoff, vec3(p / 3.7, 7.0)).rg, texture(uStoff, vec3(p / 4.6, 6.0)).rg, beton) * 2.0 - 1.0) * 0.5;
  vec2 soft = (texture(uNoise, p * 0.7).ba - 0.5) * 2.2;
  rough = mix(rough, soft, lush) * fine;
  vec3 up = normalize(N + vec3(rough.x, 0.0, rough.y));
  vec3 lit = mix(hard, g, lush) * groundLight(vWorld, N, up);
  N = up;
  return lit;
}

vec3 closeRoof(vec2 p, float dist, vec3 N) {
  vec3 c = aerial(p, 3.2), sky = mix(uHorizon, uZenith, 0.45);
  float lum = dot(c, vec3(0.3, 0.59, 0.11)), px = max(length(dFdx(p)), length(dFdy(p)));
  // Reflexion aus dem Luftbild: volle Sonne angenommen, eingebrannte Schatten abgeschwaecht
  float full = dot(uSunCol * uSun.y + sky, vec3(0.3, 0.59, 0.11));
  float al = 0.17 * pow(max(lum / full, 0.004) / 0.17, 0.62);
  vec3 hue = mix(vec3(1.0), clamp(c / max(lum, 0.02), 0.6, 1.6), 0.7);
  float big = texture(uNoise, p * 0.0113).g, mid = texture(uNoise, p * 0.061).r, fine = 1.0 - smoothstep(20.0, 110.0, dist);
  float pale = smoothstep(0.13, 0.24, al);
  vec3 kies = mix(texture(uStoff, vec3(p / 1.3, 3.0)).rgb, texture(uStoff, vec3(p.yx / 4.3, 3.0)).rgb, 0.4) * 1.992;
  vec3 bahn = mix(texture(uStoff, vec3(p / 5.3, 2.0)).rgb, texture(uStoff, vec3(p.yx / 2.1, 2.0)).rgb, 0.3) * 1.992;
  vec3 s = al * hue * mix(kies, bahn, pale) * (0.70 + 0.38 * big + 0.24 * mid);
  // Dachbahnen: 1 m breit, geklebte Naehte, Stoesse alle paar Meter
  float row = floor(p.x), end = fract((p.y + hash1(vec2(row, 3.0)) * 9.0) / 9.0) * 9.0;
  float seam = max(smoothstep(0.5 - 0.035 - px, 0.5 - 0.01, abs(fract(p.x) - 0.5)), 1.0 - smoothstep(0.02, 0.05 + px, end));
  s *= 1.0 - 0.30 * seam * clamp(0.07 / px, 0.0, 1.0);
  s *= mix(1.0, 0.93 + 0.14 * hash1(vec2(row, floor((p.y + hash1(vec2(row, 3.0)) * 9.0) / 9.0))), 1.0 - smoothstep(60.0, 160.0, dist));
  // Pfuetzenraender, Flickstellen
  float pond = texture(uNoise, p * 0.043 + 0.41).r * 0.55 + texture(uNoise, p * 0.017 + 0.2).g * 0.45;
  s *= 1.0 - 0.16 * smoothstep(0.46, 0.64, pond) - 0.06 * smoothstep(0.02, 0.0, abs(pond - 0.56));
  vec2 q = p / vec2(7.0, 5.0), id = floor(q), o = abs(fract(q) - 0.3 - 0.4 * vec2(hash1(id), hash1(id + 7.0))) * vec2(7.0, 5.0);
  if (hash1(id + 3.0) > 0.72) s *= mix(1.0, 0.66, 1.0 - smoothstep(-px, px, max(o.x - 0.8 - hash1(id + 11.0), o.y - 0.5)));
  vec2 rough = (mix(texture(uStoff, vec3(p / 1.3, 7.0)).rg, texture(uStoff, vec3(p / 5.3, 6.0)).rg, pale) * 2.0 - 1.0) * 0.6 * fine;
  return s * groundLight(vWorld, N, normalize(N + vec3(rough.x, 0.0, rough.y)));
}
`,iy=`
in vec3 vWorld;
in vec4 vMark; // laengs, quer in Metern, Art, Breite
in float vLen;
uniform sampler2D uNoise;

float bar(float x, float half_, float px) { return clamp((half_ - abs(x)) / px + 0.5, 0.0, 1.0); }

void main() {
  vec3 toP = vWorld - cameraPosition;
  float dist = length(toP), kind = vMark.z, w = vMark.w * 0.5;
  float pu = max(fwidth(vMark.x), 0.001), pv = max(fwidth(vMark.y), 0.001);
  vec3 c = vec3(0.60, 0.59, 0.56);
  float a = min(1.0, vMark.w / pv);
  if (kind < 0.5) a *= 0.9;
  else if (kind < 1.5) {
    float m = mod(vMark.x, 12.0) - 1.6;
    a *= mix(bar(m, 1.5, pu), 0.25, smoothstep(2.0, 6.0, pu));
  } else if (kind < 2.5) {
    c = vec3(0.62, 0.36, 0.035);
    a = mix(bar(abs(vMark.y) - 0.12, 0.055, pv), 0.6, smoothstep(0.08, 0.2, pv));
  } else if (kind < 3.5) {
    a = mix(bar(mod(vMark.y + w, 1.2) - 0.6, 0.31, pv), 0.52, smoothstep(0.5, 1.2, pv));
  } else if (kind < 4.5) {
  } else if (kind < 5.5) c = vec3(0.30, 0.055, 0.045);
  else if (kind < 6.5) c = vec3(0.065, 0.24, 0.115);
  else {
    // Pfeil geradeaus
    float t = vMark.x / vLen, x = abs(vMark.y);
    a = t < 0.62 ? bar(x, 0.075, pv) : bar(x, 0.42 * (1.0 - t) / 0.38, pv);
  }
  float grit = texture(uStoff, vec3(vWorld.xz / 1.3, 3.0)).g, worn = texture(uNoise, vWorld.xz * 0.9).r * 0.35 + texture(uNoise, vWorld.xz * 0.031).g * 0.4 + grit * 0.5;
  a *= kind > 4.5 && kind < 6.5 ? 0.55 + 0.35 * smoothstep(0.35, 0.6, worn) : 0.52 + 0.42 * smoothstep(0.42, 0.66, worn);
  a *= 1.0 - smoothstep(420.0, 650.0, dist);
  if (a < 0.01) discard;
  vec3 N = vec3(0.0, 1.0, 0.0);
  c *= 0.82 + 0.3 * texture(uStoff, vec3(vWorld.xz / 3.7, 3.0)).r;
  gl_FragColor = vec4(haze(c * groundLight(vWorld, N, N), toP), a);
`,ay=`
vec3 coat(vec3 tint, float kind, vec3 V, vec3 N, vec2 L) {
  float lum = dot(tint, vec3(0.333)), cosine = max(dot(-V, N), 0.0), rim = pow(1.0 - cosine, 5.0);
  bool glass = kind > 1.5, lack = kind > 0.5 && !glass;
  float dull = !glass && !lack ? 1.0 - smoothstep(0.012, 0.03, lum) : 0.0;
  float sun = sunAt(vWorld, N, L.x), ndl = max(dot(N, uSun), 0.0) * sun;
  vec3 amb = (mix(uHorizon, uZenith, 0.45) * (0.72 + 0.35 * N.y) + vec3(0.20, 0.17, 0.13)) * L.y * mix(0.55, 1.0, smoothstep(-0.8, 0.1, N.y));
  vec3 R = reflect(V, N);
  float f = glass ? 0.07 + 0.93 * rim : mix(lack ? 0.045 + 0.75 * rim : 0.02 + 0.25 * rim, 0.01 + 0.08 * rim, dull);
  vec3 env = mirror(R, glass ? 0.10 : lack ? 0.24 : 0.55, L.y);
  float s = max(dot(R, uSun), 0.0);
  float spec = (exp2((s - 1.0) * (glass ? 1200.0 : lack ? 700.0 : 40.0)) * (glass ? 26.0 : lack ? 15.0 : 0.5) + (lack ? exp2((s - 1.0) * 46.0) * 0.5 : 0.0)) * sun * (1.0 - dull);
  return tint * (uSunCol * ndl + amb) * (1.0 - f) + env * f + uSunCol * spec * max(f, 0.04);
}
`,oy=`
in vec2 uv2;
in vec4 iPos;
in vec3 iVar;
in vec3 aMid; // Mitte des Zweigs
out vec3 vWorld, vN, vTint;
out vec2 vUv, vL;
out float vDeep;
uniform vec3 uSun;
uniform float uTime;
void main() {
  float a = iVar.z * 6.2831;
  mat2 rot = mat2(cos(a), sin(a), -sin(a), cos(a));
  bool leaf = uv2.x >= 0.0;
  vec3 s = leaf ? vec3(iVar.x, iPos.w, iVar.x) : vec3(0.16 + iPos.w * 0.014, iPos.w, 0.16 + iPos.w * 0.014);
  vec3 p = position;
  if (leaf) p = aMid * s + (position - aMid) * iVar.x;
  else p *= s;
  p.xz = rot * p.xz;
  float gust = sin(uTime * 1.3 + iPos.x * 0.21 + iPos.z * 0.17) * 0.6 + sin(uTime * 2.9 + iPos.x + p.y) * 0.4;
  if (leaf) p.xz += gust * 0.035 * (p.y / iPos.w) * vec2(0.8, 0.6);
  vWorld = iPos.xyz + p;
  vec3 n = normal;
  n.xz = rot * n.xz;
  vN = normalize(n);
  vUv = uv2;
  vL = cityLight(vec3(iPos.x, vWorld.y, iPos.z), vec3(0.0));
  float k = fract(iVar.z * 17.3), j = fract(dot(aMid, vec3(17.0, 31.0, 47.0)) + iVar.z);
  vec3 c = mix(vec3(0.062, 0.112, 0.024), vec3(0.112, 0.158, 0.036), k);
  if (fract(iVar.z * 41.0) > 0.9) c = vec3(0.17, 0.14, 0.05);
  vTint = leaf ? c * (0.70 + 0.6 * j) : vec3(0.085, 0.070, 0.056);
  vDeep = leaf ? smoothstep(0.15, 0.85, length((aMid - vec3(0.0, 0.62, 0.0)) * vec3(1.0, 2.7, 1.0))) : 1.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,sy=`
in vec3 vWorld, vN, vTint;
in vec2 vUv, vL;
in float vDeep;
uniform sampler2D uLeaf;
void main() {
  float shine = 1.0, alpha = 1.0;
  if (vUv.x >= 0.0) {
    vec4 t = texture(uLeaf, vUv);
    alpha = clamp((t.a - 0.42) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0);
    shine = t.r * 1.75;
  }
  vec3 toP = vWorld - cameraPosition, V = normalize(toP), N = normalize(vN);
  // Zweige genau von der Seite waeren nur Striche
  if (vUv.x >= 0.0) alpha *= smoothstep(0.10, 0.34, abs(dot(normalize(cross(dFdx(vWorld), dFdy(vWorld))), V)));
  if (alpha < 0.05) discard;
  float sun = sunAt(vWorld + N * 0.35, vec3(0.0), vL.x);
  float wrap = clamp(dot(N, uSun) * 0.6 + 0.4, 0.0, 1.0);
  vec3 amb = mix(uHorizon, uZenith, 0.4) * (0.75 + 0.4 * N.y) * vL.y * (0.42 + 0.75 * vDeep);
  vec3 through = vec3(1.0, 1.15, 0.35) * pow(max(dot(V, uSun), 0.0), 2.0) * 0.6;
  vec3 c = vTint * shine * (uSunCol * (wrap + through) * sun * (0.45 + 0.55 * vDeep) + amb);
  gl_FragColor = vec4(haze(c, toP), alpha);
`,cy=`
in vec2 vUv;
uniform sampler2D uLeaf;
void main() {
  if (vUv.x >= 0.0 && texture(uLeaf, vUv).a < 0.45) discard;
  gl_FragColor = vec4(1.0);
}`,ly=new Set,uy=!1;function dy(e,t=`void main() { gl_FragColor = vec4(1.0); }`){return e.defines??={},uy&&(e.defines.PRO=1),ly.add(e),e.addEventListener(`dispose`,()=>ly.delete(e)),t&&(e.userData.depth=new tl({vertexShader:e.vertexShader,fragmentShader:t,uniforms:e.uniforms,defines:{...e.defines,CAST:1},side:2,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2})),e}var fy=`
uniform vec3 uSun, uSunCol, uZenith, uHorizon;
uniform float uTime;

/** Himmel ohne Sonnenhof, fuer Spiegelungen */
vec3 skySoft(vec3 d) {
  float s = max(dot(d, uSun), 0.0);
  s *= s;
  return mix(uHorizon, uZenith, 1.0 - exp2(-4.9 * max(d.y, 0.0))) + vec3(0.10, 0.082, 0.055) * s * s * s;
}

vec3 skyColor(vec3 d) {
  float y = max(d.y, 0.0);
  vec3 c = mix(uHorizon, uZenith, 1.0 - exp(-3.4 * y));
  float s = max(dot(d, uSun), 0.0);
  c += vec3(1.0, 0.82, 0.55) * (0.10 * pow(s, 6.0) + 0.30 * pow(s, 90.0));
  return c;
}

vec3 haze(vec3 col, vec3 toPoint) {
  float d = length(toPoint);
  vec3 dir = toPoint / max(d, 0.001);
  float hgt = 1.0 / (1.0 + max(cameraPosition.y + toPoint.y * 0.5, 0.0) * 0.003);
  #ifdef PRO
    float f = 1.0 - exp2(-d * 0.000082 * (0.45 + 0.75 * hgt));
  #else
    float f = 1.0 - exp2(-d * 0.000105 * (0.45 + 0.75 * hgt));
  #endif
  float s = max(dot(dir, uSun), 0.0), s2 = s * s;
  vec3 c = mix(uHorizon * vec3(0.92, 0.97, 1.02), vec3(1.0, 0.87, 0.68), 0.35 * s2 * s2 * s);
  return mix(col, c, f);
}
`,py=`
uniform sampler2D uLight;
uniform vec4 uLightRect; // x0, z0, 1/breite, 1/tiefe

/** x = Sonne 0..1, y = Himmelslicht 0..1 (Strassenschluchten dunkler) */
vec2 cityLight(vec3 p, vec3 n) {
  vec2 uv = (p.xz + n.xz * 1.8 - uLightRect.xy) * uLightRect.zw;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec2(1.0, 0.9);
  vec2 l = texture(uLight, uv).rg;
  float sun = smoothstep(-1.2, 1.2, p.y - l.r);
  float ao = mix(0.42, 1.0, smoothstep(-6.0, 26.0, p.y - l.g));
  return vec2(sun, ao);
}
`,my=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function hy(e,t,n=!1){return dy(new tl({uniforms:{...e,uFacade:{value:t}},side:n?2:0,vertexShader:`
      in vec2 wuv;
      in vec4 wattr;
      in vec3 wcol;
      in float wslope;
      #ifdef PRO
        in vec2 wwide; // Breite der Wand in Feldern, 0 = unbekannt; Kennzahl der Wand
        flat out float vWide, vWall;
      #endif
      out vec2 vUv;
      out vec3 vWorld;
      out vec3 vN;
      flat out vec4 vAttr;
      flat out vec3 vCol;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        float a = wattr.w * 0.0245436926;
        float ny = wslope * 2.0 - 1.0;
        float h = sqrt(max(1.0 - ny * ny, 0.0));
        vN = vec3(cos(a) * h, ny, -sin(a) * h);
        vUv = vec2(wuv.x / 64.0, wuv.y / 64.0 - 8.0);
        vAttr = wattr;
        #ifdef PRO
          vWide = wwide.x;
          vWall = wwide.y;
        #endif
        vec3 c = wcol * wcol * (0.35 + 0.65 * wcol);
        vCol = c * mix(1.0, 0.66, smoothstep(0.35, 0.9, c.g));
        #ifdef PRO
          // Ziegel und Putz sind verwittert, nicht knallig
          vCol = mix(vec3(dot(vCol, vec3(0.3, 0.59, 0.11))) * vec3(1.04, 1.0, 0.94), vCol, 0.66);
        #endif
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      ${fy}
      ${py}
      ${Tv}
      uniform sampler2DArray uFacade;
      in vec2 vUv;
      in vec3 vWorld;
      in vec3 vN;
      flat in vec4 vAttr;
      flat in vec3 vCol;
      #ifdef PRO
        flat in float vWide, vWall;
        ${Ev}
      #endif

      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * 0.1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      vec3 hue(float h) {
        return clamp(abs(fract(h + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
      }

      /** Zufaelliger Blockbuchstabe aus fuenf Balken. */
      float glyph(vec2 g, float r) {
        if (g.x > 0.84) return 0.0;
        g.x /= 0.84;
        // rechts, oben, Mitte, unten: A B C E F H L O U
        const vec4 T[9] = vec4[9](vec4(1, 1, 1, 0), vec4(1, 1, 1, 1), vec4(0, 1, 0, 1), vec4(0, 1, 1, 1), vec4(0, 1, 1, 0), vec4(1, 0, 1, 0), vec4(0, 0, 0, 1), vec4(1, 1, 0, 1), vec4(1, 0, 0, 1));
        vec4 on = T[int(fract(r * 7.13) * 8.99)];
        float bar = step(0.80, g.y) * on.y + step(abs(g.y - 0.5), 0.10) * on.z + step(g.y, 0.20) * on.w;
        return min(1.0, step(g.x, 0.30) + step(0.70, g.x) * on.x + bar);
      }

      /** Leuchtreklame: erfundene Plakate in kraeftigen, aber gedeckten Druckfarben. */
      vec3 billboard(vec2 p, float seed, float px) {
        const vec3 P[8] = vec3[8](vec3(0.62, 0.015, 0.02), vec3(0.012, 0.012, 0.018), vec3(0.01, 0.07, 0.42), vec3(0.88, 0.40, 0.015),
                                  vec3(0.0, 0.19, 0.17), vec3(0.42, 0.01, 0.12), vec3(0.82, 0.80, 0.74), vec3(0.02, 0.035, 0.13));
        vec2 size = vec2(3.0 + floor(hash(vec2(seed, 3.0)) * 4.0), 7.0 + floor(hash(vec2(seed, 5.0)) * 3.0) * 3.0);
        #ifdef PRO
          // ganze Tafeln von Ecke zu Ecke
          if (vWide > 0.5) {
            p.x -= mod(seed, 4.0);
            seed += vWall * 0.618;
            size.x = vWide / max(1.0, floor(vWide / size.x + 0.5));
          }
        #endif
        vec2 id = floor(p / size), q = fract(p / size);
        float k = hash(id + seed);
        float t = uTime * (0.07 + 0.08 * k) + k * 40.0;
        float page = floor(t);
        float r = hash(vec2(page + 3.0, k * 91.0));
        int i = int(r * 7.99), j = int(fract(r * 37.0) * 7.99);
        vec3 bg = P[i], other = P[j];
        vec3 ink = i == 6 || i == 3 ? P[7] : vec3(0.93, 0.90, 0.82);
        float kind = hash(vec2(k * 17.0, page + 2.0));
        vec2 m = vec2(size.x * 3.0, size.y); // ungefaehr Meter
        vec3 c = bg * (0.8 + 0.4 * q.y);
        if (kind > 0.45) {
          // bewegtes Bild: weiche Farbflaechen
          vec2 w = q * m * 0.22;
          float f = sin(w.x * 1.7 + uTime * 0.5 + k * 9.0) + sin(w.y * 2.3 - uTime * 0.37 + w.x) + sin((w.x + w.y) * 1.1 + uTime * 0.21);
          c = mix(c, other, smoothstep(-0.9, 1.4, f));
          vec2 o = (q - vec2(0.68, 0.52)) * m;
          float rad = min(m.x, m.y) * 0.30;
          c = mix(c, ink * (0.7 + 0.4 * q.y), (1.0 - smoothstep(rad - 0.15 - px, rad + px, length(o))) * step(0.72, kind));
        }
        // Schriftzug
        float rows = 1.0 + floor(fract(k * 23.0 + page * 0.37) * 2.99);
        vec2 l = (q - vec2(0.09, 0.18)) / vec2(0.82, kind > 0.45 ? 0.26 : 0.62);
        if (l.x > 0.0 && l.x < 1.0 && l.y > 0.0 && l.y < 1.0) {
          if (kind > 0.45) rows = 1.0;
          float row = floor(l.y * rows);
          float lh = (kind > 0.45 ? 0.26 : 0.62) * m.y / rows;
          float n = max(3.0, floor(0.82 * m.x / (lh * 0.62)));
          float col = floor(l.x * n);
          float len = floor(n * (0.55 + 0.45 * hash(vec2(row, page + k * 7.0))));
          vec2 g = vec2(fract(l.x * n), (fract(l.y * rows) - 0.12) / 0.76);
          #ifdef PRO
            float pick = floor(hash(vec2(row * 31.0 + 5.0, page + k * 13.0)) * 15.99);
            vec2 at = (vec2(mod(pick, 4.0), 12.0 + floor(pick / 4.0)) + vec2(l.x, 1.0 - clamp((fract(l.y * rows) - 0.06) / 0.88, 0.0, 1.0))) / vec2(4.0, 16.0);
            float on = textureLod(uSigns, at, log2(max(px / lh * 128.0, 1.0))).r;
            c = mix(c, ink, on);
          #else
            float on = col < len && g.y > 0.0 && g.y < 1.0 ? glyph(g, hash(vec2(col + row * 31.0, page + k * 13.0))) : 0.0;
            c = mix(c, ink, mix(on, 0.45, smoothstep(0.15, 0.6, px / lh * 3.0)));
          #endif
        }
        vec2 e = min(q, 1.0 - q) * m;
        #ifdef PRO
          // Leuchtdioden: Raster aus der Naehe, bei Tag etwas matter
          float led = 1.0 - smoothstep(0.004, 0.02, px);
          vec2 d = abs(fract(p * vec2(75.0, 25.0)) - 0.5);
          c *= mix(1.0, 1.5 * smoothstep(0.5, 0.2, max(d.x, d.y)), led);
          c = mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.86) * 0.86;
        #endif
        return c * smoothstep(0.10, 0.22, min(e.x, e.y)) * smoothstep(0.0, 0.05, fract(t)) * 1.55 + 0.004;
      }
      void main() {
        vec3 toP = vWorld - cameraPosition;
        float dist = length(toP);
        vec3 V = toP / dist;
        vec3 N = normalize(gl_FrontFacing ? vN : -vN);
        float style = vAttr.x, seed = vAttr.z;
        vec2 L = cityLight(vWorld, N);
        float ndl = max(dot(N, uSun), 0.0) * L.x;
        vec3 sky = mix(uHorizon, uZenith, 0.45);
        vec3 amb = (sky * (0.72 + 0.35 * N.y) + vec3(0.20, 0.17, 0.13)) * L.y;
        vec3 col;
        #ifdef PRO
        if (style > 15.5) {
          vec2 q = vec2(abs(N.x) > abs(N.z) ? vWorld.z : vWorld.x, vWorld.y) / 3.1;
          vec3 stuff = mix(vec3(1.0), texture(uStoff, vec3(q, 2.0)).rgb * 1.992, 0.7) * (0.75 + 0.5 * texture(uNoise, vec2(q.x * 0.6, q.y * 0.05)).r);
          col = vCol * stuff * (uSunCol * max(dot(N, uSun), 0.0) * sunAt(vWorld, N, L.x) + amb * 1.05);
        } else {
          col = facade(V, dist, N, L);
          if (vAttr.y > 16.5 && vUv.y > 5.0 && vUv.y < 34.0) col = billboard(vec2(vUv.x, vUv.y - 5.0), seed, fwidth(vUv.y));
        }
        #else
        if (style > 15.5) {
          col = vCol * (uSunCol * ndl + amb * 1.05);
        } else {
          float vm = vUv.y;
          bool low = vm < 4.5;
          float base = vAttr.y;
          float layer = low ? min(base, 15.0) : style;
          if (low && base > 16.5) layer = 10.0;
          vec2 uv = vec2(vUv.x * 0.25, low ? vm / 4.5 : (vm - 4.5) / 14.4 + 1.0);
          vec3 t = texture(uFacade, vec3(uv.x, -uv.y, layer)).rgb;
          vec2 cell = vec2(floor(vUv.x), low ? -7.0 : floor((vm - 4.5) / 3.6));
          float rnd = hash(cell + seed);
          bool curtain = style > 2.5 && style < 3.5 || style > 4.5 && style < 5.5;
          vec3 trim = curtain ? vCol * 0.55 + 0.05 : vec3(0.42, 0.41, 0.38);
          if (low) trim = mix(vec3(0.42, 0.40, 0.37), hue(hash(vec2(floor(vUv.x * 0.34), seed))), 0.42) * (0.18 + 0.4 * hash(vec2(seed, floor(vUv.x * 0.34) + 2.0)));
          float glass = smoothstep(0.25, 0.75, t.g);
          vec3 wall = mix(vCol * t.r * 2.0, trim, (1.0 - glass) * t.b);
          vec3 lit = uSunCol * ndl + amb;
          vec3 solid = wall * lit;
          float near = 1.0 - smoothstep(60.0, 420.0, dist);
          // jede Scheibe minimal verkippt, dadurch brechen Spiegelungen wie an echten Fassaden
          vec3 Ng = near > 0.0 ? normalize(N + (fract(rnd * vec3(1.0, 57.3, 113.7)) - 0.5) * 0.035 * near) : N;
          vec3 R = reflect(V, Ng);
          vec3 env = mix(vec3(0.10, 0.105, 0.11) * (0.5 + L.y), skySoft(R), smoothstep(-0.12, 0.22, R.y + (L.y - 0.8) * 0.5));
          float fr = 1.0 - abs(dot(V, N));
          fr *= fr;
          fr *= fr;
          float refl = (curtain ? 0.34 : 0.14) + 0.62 * fr;
          vec3 inside = vec3(t.b * t.b) * (0.75 + 0.5 * rnd) * vec3(1.0, 0.93, 0.82) * (amb * 0.55 + uSunCol * ndl * 0.22);
          if (curtain) inside = inside * 0.6 + vCol * 0.35 * lit * 0.5;
          if (low) inside += vec3(1.0, 0.8, 0.52) * t.b * 0.32;
          else if (rnd > 0.93) inside += vec3(1.0, 0.78, 0.48) * 0.22 * t.b;
          float spec = exp2((dot(R, uSun) - 1.0) * 606.0) * L.x * 14.0;
          vec3 pane = inside * (1.0 - refl) + env * refl + uSunCol * spec * refl;
          col = mix(solid, pane, glass);
          if (base > 16.5 && vm > 5.0 && vm < 34.0) col = billboard(vec2(vUv.x, vm - 5.0), seed, fwidth(vm));
        }
        #endif
        col = haze(col, toP);
        gl_FragColor = vec4(col, 1.0);
        ${my}
      }`}))}var gy=`
  in vec4 rnrm;
  out vec3 vWorld;
  out vec3 vN;
  out float vFloor; // 1 = Gelaende, 0 = Dach
  #ifdef LAYERS
    uniform vec4 uRect; // x0, z0 (Suedwestecke), Kachelbreite, Spalten
    flat out vec3 vTile; // x0, z0 der Kachel, Schicht
  #endif
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vN = rnrm.xyz;
    vFloor = step(rnrm.w, -0.001);
    #ifdef LAYERS
      float layer = floor(abs(rnrm.w) * 127.0 + 0.5) - 1.0;
      float row = floor((layer + 0.5) / uRect.w);
      vTile = vec3(uRect.x + (layer - row * uRect.w) * uRect.z, uRect.y - (row + 1.0) * uRect.z, layer);
    #endif
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;function _y(e,t,n,r,i,a=!1){return dy(new tl({defines:{...i?{DETAIL:1}:{},...a?{LAYERS:1}:{}},uniforms:{...e,...t,uMap:{value:n},uRect:{value:r}},vertexShader:gy,fragmentShader:`
      ${fy}
      uniform sampler2D uWater, uNoise;
      uniform vec4 uRect, uWaterRect;
      #ifdef LAYERS
        uniform sampler2DArray uMap;
        flat in vec3 vTile;
      #else
        uniform sampler2D uMap;
      #endif
      in vec3 vWorld;
      in vec3 vN;
      in float vFloor;
      #ifdef PRO
        ${py}
        ${Tv}
        ${ny}
        #ifdef DETAIL
          ${ry}
        #endif
      #endif
      void main() {
        vec3 toP = vWorld - cameraPosition;
        float dist = length(toP);
        vec3 V = toP / dist;
        #ifdef LAYERS
          vec3 col = texture(uMap, vec3((vWorld.xz - vTile.xy) / uRect.z, vTile.z)).rgb * 1.12;
        #else
          vec3 col = texture(uMap, (vWorld.xz - uRect.xy) * uRect.zw).rgb * 1.12;
        #endif
        // Farbrauschen des Luftbilds in Schatten daempfen, Gruen bleibt gruen
        float lum = dot(col, vec3(0.3, 0.59, 0.11));
        float veg = clamp((col.g - max(col.r, col.b)) * 22.0, 0.0, 1.0);
        float keep = mix(0.16, 0.92, smoothstep(0.05, 0.34, lum));
        col = lum * vec3(1.0, 0.995, 0.985) + (col - lum) * max(keep, veg * 0.9);
        #ifdef DETAIL
          float near = 1.0 - smoothstep(8.0, 70.0, dist);
          if (near > 0.0) {
            float n = texture(uNoise, vWorld.xz * 0.37).r + texture(uNoise, vWorld.xz * 0.071).g - 1.0;
            col *= 1.0 + n * 0.55 * near;
          }
        #endif
        #ifdef PRO
        #ifdef DETAIL
          vec3 N = normalize(vN);
          float shade = sunAt(vWorld, N, 1.0);
          col *= mix(1.0, mix(0.46, 1.06, shade), (1.0 - smoothstep(260.0, 420.0, dist)) * smoothstep(0.03, 0.13, lum));
          // Luftbild ist aus der Naehe unscharf: Koernung von Teer, Kies und Beton darueber, Gras bleibt Gras
          float grain = 1.0 - smoothstep(50.0, 190.0, dist);
          if (grain > 0.0) {
            vec3 g = mix(texture(uStoff, vec3(vWorld.xz / 2.3, 3.0)).rgb, texture(uStoff, vec3(vWorld.zx / 7.1, 2.0)).rgb, 0.35) * 1.992;
            float blade = 0.55 + 0.9 * texture(uNoise, vWorld.xz * 1.9).r;
            col *= mix(vec3(1.0), mix(g, vec3(blade), veg), grain * 0.8);
          }
          float close = (1.0 - smoothstep(80.0, 230.0, dist)) * (1.0 - uPlain);
          if (close > 0.0) {
            vec3 Nc = N;
            col = mix(col, vFloor > 0.5 ? closeGround(vWorld.xz, dist, Nc) : closeRoof(vWorld.xz, dist, N), close);
          }
          if (vFloor > 0.5) {
            vec3 Ns = N;
            vec4 s = street(vWorld.xz, dist, Ns);
            if (s.a > 0.0) {
              vec3 lit = s.rgb * groundLight(vWorld, N, Ns);
              // bei flachem Blick spiegelt Asphalt ein wenig
              float f = pow(1.0 - max(dot(-V, N), 0.0), 5.0) * 0.22;
              lit = mix(lit, mirror(reflect(V, normalize(mix(N, Ns, 0.4))), 0.6, 0.9), f);
              col = mix(col, lit, s.a);
            }
          }
        #endif
        #endif
        float w = vWorld.y < 14.0 ? texture(uWater, (vWorld.xz - uWaterRect.xy) * uWaterRect.zw).r : 0.0;
        // helle Stellen in der Wasserflaeche sind Piers und Schiffe, die bleiben fest
        w = smoothstep(0.42, 0.58, w) * step(0.5, vN.y) * (1.0 - smoothstep(0.13, 0.24, lum));
        if (w > 0.0) {
          vec2 p = vWorld.xz;
          vec2 a = texture(uNoise, p * 0.021 + uTime * vec2(0.006, 0.004)).ba - 0.5;
          vec2 b = texture(uNoise, p * 0.0043 - uTime * vec2(0.0012, 0.002)).ba - 0.5;
          float calm = 1.0 / (1.0 + dist * 0.0016);
          vec3 n = normalize(vec3((a * 0.36 + b * 0.30) * calm, 1.0).xzy);
          vec3 R = reflect(V, n);
          R.y = abs(R.y);
          float f = 0.03 + 0.80 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
          float glint = pow(max(dot(R, uSun), 0.0), 180.0) * 5.0;
          vec3 deep = mix(vec3(0.028, 0.055, 0.062), col, 0.16);
          col = mix(col, deep * (1.0 - f) + skyColor(R) * f + uSunCol * glint * (0.25 + f), w);
        }
        col = haze(col, toP);
        gl_FragColor = vec4(col, 1.0);
        ${my}
      }`}))}function vy(e,t){return dy(new tl({defines:t?{NEAR:1}:{},uniforms:{...e,uSwitch:{value:new wn(0,0,0,220)}},vertexShader:`
      ${py}
      uniform vec4 uSwitch; // Drohnenposition, Umschaltradius
      uniform vec3 uSun;
      in vec4 iPos;  // xyz, Hoehe
      in vec3 iVar;  // Radius, Art, Zufall
      out vec3 vWorld;
      out vec3 vN;
      out vec3 vObj;
      out vec2 vL;
      out vec3 vTint;
      out float vLeaf;
      void main() {
        float d = distance(iPos.xz, uSwitch.xz);
        #ifdef NEAR
          float show = 1.0;
        #else
          float show = step(uSwitch.w, d);
        #endif
        float a = iVar.z * 6.2831;
        mat2 rot = mat2(cos(a), sin(a), -sin(a), cos(a));
        vec3 p = position;
        bool crown = p.y > 0.3;
        // Stammradius unabhaengig vom Kronenradius
        vec3 s = crown ? vec3(iVar.x, iPos.w, iVar.x) : vec3(0.16 + iPos.w * 0.014, iPos.w, 0.16 + iPos.w * 0.014);
        p.xz = rot * p.xz;
        vec3 w = iPos.xyz + p * s * show;
        vec3 n = normal;
        n.xz = rot * n.xz;
        vN = normalize(n / vec3(iVar.x, iPos.w * 0.5, iVar.x));
        vWorld = w;
        vObj = position + iVar.z * 7.0;
        vec3 mid = vec3(iPos.x, w.y, iPos.z);
        vL = cityLight(mid, vec3(0.0));
        float k = fract(iVar.z * 17.3);
        vec3 leaf = mix(vec3(0.060, 0.115, 0.022), vec3(0.115, 0.165, 0.035), k);
        #ifdef PRO
          leaf *= vec3(0.80, 0.78, 0.86);
        #endif
        if (fract(iVar.z * 41.0) > 0.9) leaf = vec3(0.17, 0.14, 0.045);
        vLeaf = crown ? 1.0 : 0.0;
        vTint = crown ? leaf : vec3(0.075, 0.058, 0.045);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:`
      ${fy}
      uniform sampler2D uNoise;
      in vec3 vWorld;
      in vec3 vN;
      in vec3 vObj;
      in vec2 vL;
      in vec3 vTint;
      in float vLeaf;
      void main() {
        vec3 toP = vWorld - cameraPosition;
        vec3 N = normalize(vN);
        float wrap = clamp(dot(N, uSun) * 0.65 + 0.35, 0.0, 1.0) * vL.x;
        #if defined(NEAR) || defined(PRO)
          // Laubbueschel: Rauschen von drei Seiten, am Rand der Krone ausgefranst
          vec3 q = vWorld * 0.42;
          vec3 k = N * N;
          vec2 nb = texture(uNoise, q.zy).rg * k.x + texture(uNoise, q.xz).rg * k.y + texture(uNoise, q.xy).rg * k.z;
          float n = nb.x, big = nb.y;
          if (vLeaf > 0.5 && abs(dot(N, normalize(toP))) < (n * 1.5 - 0.42) * 0.85) discard;
          float tex = 0.12 + 1.55 * smoothstep(0.28, 0.72, n) * (0.45 + 0.75 * big);
        #else
          float tex = 0.55 + 0.45 * texture(uNoise, vWorld.xy * 0.12 + vWorld.z * 0.07).r * 2.0;
        #endif
        vec3 amb = mix(uHorizon, uZenith, 0.4) * (0.55 + 0.45 * N.y) * vL.y;
        vec3 back = vec3(0.9, 1.0, 0.35) * pow(max(dot(normalize(toP), uSun), 0.0), 3.0) * vL.x * 0.5;
        vec3 col = vTint * tex * (uSunCol * wrap + amb + back);
        col = haze(col, toP);
        gl_FragColor = vec4(col, 1.0);
        ${my}
      }`}))}function yy(e,t,n=!1){return dy(new tl({defines:{...t?{MANY:1}:{},...n?{WALK:1}:{}},uniforms:e,side:2,vertexShader:`
      ${py}
      in vec4 aCol; // Farbe, Art
      #ifdef MANY
        in vec4 iPos, iDir, iCol;
      #endif
      out vec3 vWorld;
      out vec3 vN;
      out vec3 vTint;
      out vec2 vL;
      flat out float vKind;
      #ifdef WALK
        /** Drehung um eine Querachse in der Hoehe y, nach hinten positiv */
        void bend(inout vec3 p, float y, float a) {
          float c = cos(a), s = sin(a), h = p.y - y;
          p.yz = vec2(y + h * c + p.z * s, p.z * c - h * s);
        }
      #endif
      void main() {
        vKind = aCol.w;
        vTint = aCol.rgb;
        #ifdef MANY
          if (aCol.w > 0.5 && aCol.w < 1.5) vTint = iCol.rgb;
          vec3 f = normalize(iDir.xyz);
          vec3 r = normalize(vec3(-f.z, 0.0, f.x));
          vec3 u = cross(r, f);
          vec3 p = position;
          if (aCol.w > 3.5) p = mix(vec3(0.0, 1.0, 0.0), p, step(0.5, iCol.w));
          #ifdef WALK
            // Fussgaenger: iCol.w = Stelle im Schritt, negativ = steht
            vKind = 0.0;
            float part = fract(aCol.w), go = step(0.0, iCol.w), ph = iCol.w + (p.x > 0.0 ? 3.1416 : 0.0);
            if (part > 0.05 && part < 0.15) {
              if (p.y < 0.48) bend(p, 0.48, go * 0.95 * max(0.0, cos(ph)));
              bend(p, 0.9, -go * 0.42 * sin(ph));
            } else if (part > 0.15 && part < 0.25) {
              if (p.y < 1.12) bend(p, 1.12, -0.18 - 0.25 * go);
              bend(p, 1.42, go * 0.42 * sin(ph));
            }
            p.y += go * 0.022 * abs(cos(ph)) - go * 0.02;
          #endif
          p.y *= iDir.w;
          vec3 w = iPos.xyz + (r * p.x + u * p.y - f * p.z) * iPos.w;
          vN = r * normal.x + u * normal.y - f * normal.z;
          vL = cityLight(iPos.xyz + vec3(0.0, 1.0, 0.0), vec3(0.0));
        #else
          vec3 w = (modelMatrix * vec4(position, 1.0)).xyz;
          vN = mat3(modelMatrix) * normal;
          vL = cityLight(w, vec3(0.0));
        #endif
        vWorld = w;
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:`
      ${fy}
      in vec3 vWorld;
      in vec3 vN;
      in vec3 vTint;
      in vec2 vL;
      flat in float vKind;
      #ifdef PRO
        ${py}
        ${Tv}
        ${ay}
      #endif
      void main() {
        vec3 toP = vWorld - cameraPosition;
        vec3 V = normalize(toP);
        vec3 N = normalize(gl_FrontFacing ? vN : -vN);
        vec3 col;
        if (vKind > 2.5) {
          col = vTint * (vKind > 3.5 ? 1.6 : 3.0);
        } else {
          #ifdef PRO
          col = coat(vTint, vKind, V, N, vL);
          #else
          float ndl = max(dot(N, uSun), 0.0) * vL.x;
          vec3 amb = (mix(uHorizon, uZenith, 0.45) * (0.72 + 0.35 * N.y) + vec3(0.20, 0.17, 0.13)) * vL.y;
          float fr = 1.0 - abs(dot(V, N));
          fr *= fr;
          fr *= fr;
          bool glass = vKind > 1.5;
          float refl = glass ? 0.22 + 0.6 * fr : 0.04 + 0.22 * fr;
          vec3 R = reflect(V, N);
          vec3 env = mix(vec3(0.10) * (0.5 + vL.y), skySoft(R), smoothstep(-0.12, 0.22, R.y)) * vL.y;
          float spec = exp2((dot(R, uSun) - 1.0) * 180.0) * vL.x * (glass ? 6.0 : 1.4);
          col = vTint * (uSunCol * ndl + amb) * (1.0 - refl) + env * refl + uSunCol * spec * refl;
          #endif
        }
        col = haze(col, toP);
        gl_FragColor = vec4(col, 1.0);
        ${my}
      }`}))}var by=[[2.38,.95,1.46],[2.42,.99,1.74],[2.95,1.02,2.5],[3.75,1.2,3.45],[6.05,1.3,3.15]],xy=e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){if(t>e[n][0])continue;let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]},Sy={wheel:.34,axles:[-1.42,1.38],sill:.24,wide:[[-2.38,.6],[-2.33,.76],[-2.2,.86],[-1.9,.905],[-1,.925],[1.4,.925],[2.05,.885],[2.28,.8],[2.36,.66]],belt:[[-2.38,.56],[-2.3,.64],[-1.95,.74],[-.9,.88],[.4,.92],[1.5,.95],[2.1,.93],[2.3,.86],[2.36,.7]],top:[[-2.38,.62],[-2.3,.71],[-1.95,.81],[-.95,.96],[-.12,1.4],[.3,1.455],[.9,1.43],[1.25,1.35],[1.88,1.03],[2.2,1],[2.32,.92],[2.36,.76]],roof:[[-2.38,.5],[-2.2,.74],[-.95,.8],[-.12,.6],[.9,.585],[1.25,.61],[1.88,.73],[2.36,.56]],side:[[-.62,-.1],[-.02,.36],[.46,1.12],[1.2,1.5]],front:[-.93,-.12],back:[1.02,1.84],lamps:[-2.3,-1.93,2.04,2.33]},Cy={wheel:.375,axles:[-1.45,1.43],sill:.3,wide:[[-2.4,.66],[-2.34,.82],[-2.2,.91],[-1.9,.95],[-1,.965],[1.5,.965],[2.15,.93],[2.34,.86],[2.41,.76]],belt:[[-2.4,.7],[-2.3,.82],[-1.95,.93],[-.95,1.05],[1.5,1.12],[2.2,1.12],[2.41,.98]],top:[[-2.4,.78],[-2.3,.92],[-1.95,1.02],[-1.02,1.13],[-.35,1.62],[.2,1.72],[1.4,1.7],[1.95,1.62],[2.33,1.16],[2.41,1.02]],roof:[[-2.4,.56],[-2.2,.8],[-1.02,.85],[-.35,.68],[1.4,.67],[1.95,.7],[2.33,.8],[2.41,.7]],side:[[-.72,-.24],[-.16,.38],[.48,1.2],[1.28,1.86]],front:[-1,-.35],back:[1.97,2.31],lamps:[-2.33,-1.96,2.14,2.38]},wy={wheel:.37,axles:[-1.85,1.65],sill:.34,wide:[[-2.92,.74],[-2.84,.88],[-2.6,.96],[-2,1],[2.7,1],[2.9,.98],[2.94,.94]],belt:[[-2.92,.8],[-2.8,.96],[-2.35,1.12],[-1.7,1.24],[2.94,1.24]],top:[[-2.92,.9],[-2.8,1.06],[-2.35,1.24],[-1.4,2.16],[-1,2.42],[-.4,2.5],[2.8,2.5],[2.94,2.42]],roof:[[-2.92,.6],[-2.35,.88],[-1.4,.82],[-1,.8],[2.94,.8]],side:[[-1.86,-1]],front:[-2.33,-1.4],back:[9,10]};function Ty(e,t,n){let r=xy(t.wide),i=xy(t.belt),a=xy(t.top),o=xy(t.roof),s=[...t.wide,...t.belt,...t.top,...t.roof].map(e=>e[0]);s.push(...t.side.flat());let c=t.wheel+.07,l=n?s:t.top.map(e=>e[0]).concat(t.side[0][0],t.side[t.side.length-1][1]);if(n)for(let e of t.axles)for(let t=0;t<=10;t++)l.push(e-Math.cos(t/10*Math.PI)*c);t.lamps&&l.push(...t.lamps);let u=t.wide[0][0],d=t.wide[t.wide.length-1][0],f=l.filter(e=>e>=u&&e<=d).sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>.012),p=e=>{let r=t.sill;if(n)for(let n of t.axles)Math.abs(e-n)<c&&(r=Math.max(r,t.wheel+Math.sqrt(c*c-(e-n)**2)));return r},m=e=>{let t=r(e),n=p(e),s=i(e),c=Math.max(a(e),s+.02),l=Math.min(o(e),t*.96),u=Math.min(.055,(c-s)*.45);return[[t*.93,n,e],[t,n+(s-n)*.32,e],[t,n+(s-n)*.72,e],[t*.965,s,e],[l,c-u,e],[l*.74,c-u*.22,e],[0,c,e]]},h=e=>[-e[0],e[1],e[2]],g=f.map(m);for(let n=0;n+1<g.length;n++){let r=(f[n]+f[n+1])/2,i=g[n],a=g[n+1];for(let n=0;n<6;n++){let o=n===3?t.side.some(([e,t])=>r>e&&r<t):n>3&&(r>t.front[0]&&r<t.front[1]||r>t.back[0]&&r<t.back[1]),s=n===3&&!o&&r>t.front[0]&&r<Math.min(t.back[1],t.side[t.side.length-1][1]),c=t.lamps&&n===2?r>t.lamps[0]&&r<t.lamps[1]?0xd4dce4:r>t.lamps[2]&&r<t.lamps[3]?9307913:0:0;c?e.paint(c,2):t.lamps&&n===0?e.paint(1382170):o?e.paint(790805,2):s?e.paint(1053204):e.paint(0xffffff,1),e.quad(i[n],i[n+1],a[n+1],a[n]),e.quad(h(a[n]),h(a[n+1]),h(i[n+1]),h(i[n]))}}e.paint(0xffffff,1);let _=g[0],v=g[g.length-1];for(let n=0;n<6;n++)t.lamps&&n===0?e.paint(1118997):e.paint(0xffffff,1),e.quad(_[n],h(_[n]),h(_[n+1]),_[n+1]),e.quad(h(v[n]),v[n],v[n+1],h(v[n+1]))}function Ey(e,t,n,r,i,a=5,o=20){let s=Math.sign(t),c=(e,i,a)=>{let c=a/o*Math.PI*2;return[t+s*e,r+Math.cos(c)*i,n+Math.sin(c)*i]},l=(t,n,r,i,a)=>{s>0?e.quad(c(t,n,a),c(r,i,a),c(r,i,a+1),c(t,n,a+1)):e.quad(c(t,n,a+1),c(r,i,a+1),c(r,i,a),c(t,n,a))},u=i/2,d=r*.68;for(let t=0;t<o;t++){e.paint(657931),l(-u,r*.9,-u+.03,r,t),l(-u+.03,r,u-.03,r,t),l(u-.03,r,u,r*.9,t),l(u,r*.9,u,d,t);let n=t%(o/a)<o/a/2;e.paint(9278102),l(u,d,u-.035,d*.92,t),e.paint(n?0x9ea3a7:460552),l(n?u-.035:u-.1,d*.92,n?u-.02:u-.1,r*.16,t),e.paint(8225414).tri(...s>0?[c(u-.015,0,t),c(u-.02,r*.16,t),c(u-.02,r*.16,t+1)]:[c(u-.015,0,t),c(u-.02,r*.16,t+1),c(u-.02,r*.16,t)])}}function e2(e,t,n,r,i,a,o=.012){for(let s of[-1,1])e.quad([s*t,n,r-o/2],[s*t,i,a-o/2],[s*t,i,a+o/2],[s*t,n,r+o/2])}function t2(e,t,n){e.paint(0xd8d2b4).box(0,t,n,.32,.15,.02).paint(1846357).box(0,t,n+Math.sign(n)*.011,.2,.055,.004)}function n2(e,t){let n=new $,r=e===Cy,[i,a]=e.axles,o=xy(e.wide),s=xy(e.top),c=xy(e.belt),l=e.wide[e.wide.length-1][0],u=e.wide[0][0];Ty(n,e,t),t?(n.smooth(38),n.paint(526602).box(0,.5,0,1.36,.44,4.2)):n.paint(526602).box(0,.3,0,1.7,.24,4.3);for(let r of[-1,1])for(let s of[i,a])t?Ey(n,r*(o(s)-.115),s,e.wheel,.225):n.paint(789517).wheel(r*(o(s)-.09),e.wheel,s,e.wheel,.24,8);let d=c(u+.12)-.005;if(n.paint(592395).box(0,d-.1,u+.012,.98,r?.2:.13,.05).box(0,.33,u+.03,1.1,.13,.06),t){n.paint(8128265,2).box(0,s(e.back[0])-.015,e.back[0]+.05,.3,.03,.05),n.paint(394758).box(0,c(l-.02)-.13,l-.004,1.12,.008,.02);for(let e of[-1,1])n.paint(8128265,2).box(e*.5,.47,l-.002,.16,.04,.02);n.paint(9080723).rod([.46,.27,l-.16],[.46,.27,l+.02],.032)}if(n.paint(0xfff4d8,4).box(0,s(.3)+.12,.3,.62,.17,.2),!t)return n;n.paint(0xb9bec2);for(let e=0;e<4;e++)n.box(0,d-.155+e*.036,u-.01,.92,.008,.012);t2(n,.44,u-.012),t2(n,r?.8:.72,l+.012);let f=o(0)+.0015,[p,m,h]=r?[-.86,.43,1.34]:[-.78,.41,1.22];n.paint(328965),e2(n,f,.32,p,c(p)-.05,p-.03),e2(n,f,.32,m,c(m)-.05,m),e2(n,f,e.wheel+.46,h-.05,c(h)-.05,h+.06);for(let t of[-1,1]){for(let e of[m-.2,h-.15])n.paint(0xffffff,1).box(t*(f+.012),c(e)-.13,e,.03,.026,.17);n.paint(1382170).box(t*(f-.01),.3,0,.05,.09,a-i-.86),n.paint(0xffffff,1).ball(t*(o(-.7)+.09),c(-.7)+.09,e.front[0]+.38,.1,.072,.055,8),n.paint(1053462).rod([t*o(-.7)*.93,c(-.7)+.02,e.front[0]+.4],[t*(o(-.7)+.05),c(-.7)+.07,e.front[0]+.4],.02),n.paint(460810).rod([t*.5-.1,s(e.front[0])+.012,e.front[0]+.02],[t*.5-.42,s(e.front[0])+.1,e.front[0]+.14],.007)}if(r)for(let e of[-1,1])n.paint(2764080).rod([e*.62,1.74,-.1],[e*.62,1.73,1.7],.018);return n}var r2=[e=>n2(Sy,e),e=>n2(Cy,e),function(e){let t=new $,n=wy;Ty(t,n,e),e&&t.smooth(38),t.paint(526602).box(0,.55,0,1.44,.5,5.4);for(let r of[-1,1])for(let i of n.axles)e?Ey(t,r*.875,i,n.wheel,.24,6,18):t.paint(789517).wheel(r*.89,n.wheel,i,n.wheel,.26,8);for(let n of[-1,1])t.paint(0xdfe7ee,2).ball(n*.72,.92,-2.76,.17,.12,.12,e?10:6),t.paint(0x9c0a0c,2).box(n*.9,1.35,2.93,.1,.55,.05);if(t.paint(658188).box(0,.74,-2.92,1,.2,.05).box(0,.45,-2.9,1.5,.16,.08).box(0,.46,2.94,1.86,.15,.1),t.paint(790805,2).box(-.45,1.85,2.935,.56,.5,.02).box(.45,1.85,2.935,.56,.5,.02),!e)return t;t2(t,.6,-2.95),t2(t,.72,2.96),t.paint(328965),e2(t,1.0025,.5,-.92,2.2,-.92),e2(t,1.0025,.5,.35,2.2,.35),t.box(0,1.35,2.945,.014,1.9,.01);for(let e of[-1,1])t.paint(789774).box(e*1.17,1.5,-1.75,.16,.34,.1).rod([e*.98,1.42,-1.72],[e*1.14,1.5,-1.74],.022),t.paint(1382170).box(+e,.78,.2,.03,.1,2.5);return t},function(e){let t=new $;Ty(t,{wheel:.48,axles:[-2.75,20],sill:.5,wide:[[-3.72,.86],[-3.66,.98],[-3.45,1.05],[-1.75,1.06]],belt:[[-3.72,1.2],[-3.6,1.36],[-1.75,1.42]],top:[[-3.72,1.32],[-3.62,1.46],[-3.3,2.18],[-3.05,2.34],[-1.85,2.38],[-1.75,2.32]],roof:[[-3.72,.8],[-3.3,.88],[-1.75,.88]],side:[[-3.2,-2.2]],front:[-3.62,-3.3],back:[9,10]},e),e&&t.smooth(38),t.paint(1447962).box(0,.72,.6,1,.24,6).box(0,.62,-2.7,1.5,.3,1.8),t.paint(0xe6e5de).box(0,2.18,1.05,2.4,2.5,5.3),t.paint(0x9b9fa2);for(let e of[-1,1]){t.box(e*1.2,.94,1.05,.05,.1,5.32).box(e*1.2,3.42,1.05,.05,.06,5.32);for(let n of[-1.59,3.69])t.box(e*1.19,2.18,n,.07,2.52,.05)}for(let n of[-1,1])e?(Ey(t,n*.95,-2.75,.48,.28,6,18),Ey(t,n*.95,2.35,.48,.5,6,18)):t.paint(789517).wheel(n*.95,.48,-2.75,.48,.28).wheel(n*.95,.48,2.35,.48,.5),t.paint(0xdfe7ee,2).box(n*.78,.98,-3.72,.28,.17,.08),t.paint(0x9c0a0c,2).box(n*.95,.82,3.7,.3,.12,.05),t.paint(789774).box(n*1.24,1.8,-3.35,.16,.42,.1);if(t.paint(658188).box(0,1.02,-3.74,1.1,.24,.05).box(0,.62,-3.74,1.98,.2,.12).box(0,.6,3.68,2.2,.12,.1),!e)return t;t.paint(0xc9c8c2);for(let e=0;e<9;e++)t.box(0,1.1+e*.25,3.71,2.1,.235,.03);return t2(t,.62,-3.82),t2(t,.82,3.74),t.paint(328965),e2(t,1.0625,.62,-2.15,1.4,-2.15),t},function(e){let t=new $,n=[[1.2,.34,0],[1.275,.42,0],[1.28,1.2,0],[1.275,2.5,0],[1.2,2.86,0],[.98,3,0],[0,3.05,0]],r=[-6.02,-5.92,-5.35,-4.35];for(let e=-4.27;e<5;e+=1.42)r.push(e,e+1.34);r.push(5.92,6.02);let i=e=>{let t=Math.abs(e)>5.97?.93:1;return n.map(([n,r])=>[n*t,r<.5||t===1?r:r*.985,e])};for(let e=0;e+1<r.length;e++){let n=i(r[e]),a=i(r[e+1]),o=r[e+1]-r[e]>.5;for(let e=0;e<6;e++){e===2?t.paint(o?725012:1118997,o?2:0):t.paint(e>3?0xe4e6e4:0xffffff,e>3?0:1);let r=e=>[-e[0],e[1],e[2]];t.quad(n[e],n[e+1],a[e+1],a[e]).quad(r(a[e]),r(a[e+1]),r(n[e+1]),r(n[e]))}}e&&t.smooth(34);for(let e of[-6.02,6.02]){let n=i(e),r=Math.sign(e),a=e=>[-e[0],e[1],e[2]];t.paint(0xffffff,1);for(let e=0;e<6;e++)r<0?t.quad(n[e],a(n[e]),a(n[e+1]),n[e+1]):t.quad(a(n[e]),n[e],n[e+1],a(n[e+1]))}t.paint(725012,2).box(0,1.72,-6.02-.01,2.2,1.45,.03).box(0,2,6.029999999999999,1.9,.9,.03),t.paint(329223).box(0,2.68,-6.01,2.1,.32,.06),t.paint(0xff9a1c,3);for(let n=0;n<(e?22:1);n++)e?n%5<4&&t.box(-.78+n*.075,2.68+n%3*.02-.02,-6.045,.045,.1+n*7%3*.03,.01):t.box(0,2.68,-6.02-.02,1.5,.12,.02);t.paint(658188).box(0,.42,0,2.2,.3,11.6),t.paint(0xc7cac8).box(0,3.12,3.1,1.8,.24,3).box(0,3.1,-2,1.6,.16,2);for(let n of[-1,1]){for(let r of[-3.5,3.1])t.paint(526602).box(n*1.262,.62,r,.05,.62,1.24),e?Ey(t,n*1.17,r,.49,.26,8,16):t.paint(789517).wheel(n*1.18,.49,r,.49,.26);t.paint(0xdfe7ee,2).box(n*.95,.82,-6.02-.01,.36,.2,.05),t.paint(0x9c0a0c,2).box(+n,1.05,6.029999999999999,.24,.4,.04),t.paint(789774).box(n*1.42,2.05,-6.14,.2,.46,.14).rod([n*1.2,2.5,-5.97],[n*1.42,2.28,-6.14],.025)}for(let e of[-5,.72])t.paint(725012,2).box(1.285,1.42,e,.03,2.05,1.12).paint(657930).box(1.302,1.42,e,.01,2.05,.03);return e&&t.paint(0xe8b820).box(-1.283,1.08,0,.012,.05,11.7).box(1.283,1.08,0,.012,.05,11.7),t}],i2=class{group=new ai;fine;rough;n=new Int32Array(10);eye=new K;reach=80;constructor(e,t){let n=[1,1,.5,.25,.12];this.fine=r2.map((t,r)=>new c_(t(!0),e,Math.ceil(260*n[r]))),this.rough=r2.map((r,i)=>new c_(r(!1),e,Math.ceil(t*n[i]))),this.group.add(...this.fine.map(e=>e.mesh),...this.rough.map(e=>e.mesh));for(let e of this.fine)e.mesh.userData.d=20}begin(e){this.eye.copy(e),this.n.fill(0)}add(e,t,n,r,i,a,o,s,c,l){let u=this.eye,d=(t-u.x)**2+(n-u.y)**2+(r-u.z)**2,f=this.fine[e],p=e;if((d>this.reach*this.reach||this.n[p]*4>=f.at.length)&&(f=this.rough[e],p=e+5,this.n[p]*4>=f.at.length))return;let m=this.n[p]++*4;f.at[m]=t,f.at[m+1]=n,f.at[m+2]=r,f.at[m+3]=i,f.dir[m]=a,f.dir[m+1]=o,f.dir[m+2]=s,f.dir[m+3]=1;for(let e=0;e<4;e++)f.tint[m+e]=c[l+e]}end(){this.fine.forEach((e,t)=>e.count=this.n[t]),this.rough.forEach((e,t)=>e.count=this.n[t+5])}},a2=(e,t,n,r,i)=>{for(let a of[-1,1])e.paint(0xffffff).ball(a*t,n,r,i,i,i*.6).paint(1052690).ball(a*t,n,r-i*.5,i*.5,i*.5,i*.3);return e},o2=(e,t,n,r=0)=>(i,a)=>void(i.rotation[e]=r+Math.sin(a*t)*n),s2=e=>(t,n)=>void(t.rotation.y=n*e),c2=(e,t,n,r,i,a)=>{for(let o of[-1,1])for(let s of[n,r])e.rod([o*t,i,s],[o*t,0,s],a);return e},l2={gorilla:function(){let e=3879472,t=new $().paint(e).ball(0,4.4,.4,3.4,3.8,2.7).ball(-1.9,1.3,-.8,1.3,1.4,2).ball(1.9,1.3,-.8,1.3,1.4,2);t.paint(7166546).ball(0,5,-1.9,2,1.9,.8),t.paint(e).ball(0,9,-.6,2,2,1.9).ball(-2,9.2,-.3,.6,.7,.4).ball(2,9.2,-.3,.6,.7,.4),t.paint(9073256).ball(0,8.5,-2,1.4,1,.8),a2(t,.65,9.5,-2.2,.36);let n=()=>new $().paint(e).ball(0,-1.6,0,1.1,2.4,1.1).ball(0,-3.9,-1,.95,.95,1.4),r=e=>(t,n)=>t.rotation.set(.75+Math.max(0,Math.sin(n*5+(e>0?0:Math.PI)))*.6,0,e*-.35);return{name:`Trommelnder Gorilla`,r:5,parts:[{kit:t},{kit:n(),at:[-3.3,7,0],move:r(-1)},{kit:n(),at:[3.3,7,0],move:r(1)}]}},ente:function(){let e=new $().paint(0xffc81e).ball(0,3,.6,4,3,5).ball(0,7.4,-2.4,2.5,2.5,2.5,12);e.tube([[4,1.6,4],[7,0,6.2]],8);for(let t of[-1,1])e.ball(t*3.7,3.6,1,.9,1.7,2.9);return e.paint(0xff7a14).ball(0,7,-5,1.6,.5,1.3),a2(e,1.05,8.2,-4.4,.55),{name:`Badeente`,r:6.5,parts:[{kit:e}],move:(e,t)=>e.rotation.z=Math.sin(t*1.3)*.06}},dino:function(){let e=new $().paint(5216821).ball(0,6,0,2.3,2.8,3.6);e.tube([[2,2,5.6],[5,1.2,4.6],[9.5,0,3.6]],8);for(let t of[-1,1])e.ball(t*1.6,3.4,.4,1,2.4,1.3).box(t*1.6,.5,-.5,1.3,1,2.6).ball(t*1.7,7,-3,.35,.35,1);e.paint(0xe8d9a0).ball(0,5.6,-1.2,1.8,2.2,2.8),e.paint(0xe5762a);for(let t=0;t<6;t++)e.fin([7.9-t*.75,.4+t*1.3,1],[9.2-t*.85,1+t*1.3,.1],.2);let t=new $().paint(5216821).ball(0,1.6,0,1.2,2,1.3).ball(0,3.4,-1.4,1.5,1.2,2.4).ball(0,2.3,-1.6,1.2,.5,2);t.paint(0xffffff);for(let e of[-1,1])for(let n=0;n<4;n++)t.hull(2.4,[.03,-3.2+n*.6,-3.15+n*.6],2.85,[.16,-3.4+n*.6,-3+n*.6],!0,e*.95);return a2(t,.95,4.2,-2,.42),{name:`Tyrannosaurus Rex`,r:7,parts:[{kit:e},{kit:t,at:[0,7.6,-2.2],move:(e,t)=>e.rotation.set(Math.sin(t*1.1)*.16,Math.sin(t*.6)*.55,0)}]}},ufo:function(){let e=new $().paint(8818069);for(let t=0;t<3;t++){let n=t/3*Math.PI*2,r=Math.sin(n),i=Math.cos(n);e.rod([r*3,3.2,i*3],[r*5,0,i*5],.18)}for(let t of[-1,1])e.paint(7327804).ball(t*5.4,.9,-4.2,.5,.9,.45).ball(t*5.4,2.3,-4.2,.75,.7,.65),e.rod([t*5.8,1.3,-4.2],[t*6.7,2.7,-4.2],.12).rod([t*5.4,2.9,-4.2],[t*5.4,3.7,-4.2],.05).ball(t*5.4,3.8,-4.2,.18,.18,.18,6),e.paint(1052690).ball(t*5.4-.27,2.35,-4.8,.17,.26,.1,6).ball(t*5.4+.27,2.35,-4.8,.17,.26,.1,6);let t=new $().paint(0xb9c2ca).ball(0,0,0,6,1.1,6,18).paint(8378600,2).ball(0,.9,0,2.5,2,2.5,12);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.paint([0xff3b30,0xffcc00,3458905][e%3],3).ball(Math.sin(n)*5,.45,Math.cos(n)*5,.36,.36,.36,6)}return{name:`Gelandetes UFO`,r:7,parts:[{kit:e},{kit:t,at:[0,4.2,0],move:(e,t)=>{e.rotation.y=t*.8,e.position.y=4.2+Math.sin(t*1.4)*.25}}]}},krake:function(){let e=new $().paint(9387952).ball(0,5.6,0,3.4,4,3.4,14);a2(e,1.4,5.4,-3,.85),e.paint(0xff9ed0).ball(0,3.6,-3,.9,.35,.4);let t=new $().paint(9387952);for(let e=0;e<8;e++){let n=(e+.5)/8*Math.PI*2,r=Math.cos(n),i=Math.sin(n),a=e%2?2.6:1.2,o=[[r*2.4,2.4,i*2.4],[r*4.6,.7,i*4.6],[r*6.4,.6,i*6.4],[r*7.4,a,i*7.4]];for(let e=0;e<3;e++)t.rod(o[e],o[e+1],.95-e*.25)}return{name:`Krake`,r:7.6,parts:[{kit:e,move:(e,t)=>e.scale.y=1+Math.sin(t*1.6)*.05},{kit:t,move:(e,t)=>e.rotation.y=Math.sin(t*.7)*.14}]}},roboter:function(){let e=new $().paint(5079748).box(0,6.6,0,5,4.6,3.2);e.paint(0x9aa4ae).box(-1.4,2.3,0,1.3,4,1.5).box(1.4,2.3,0,1.3,4,1.5),e.paint(3356734).box(-1.4,.4,-.4,1.9,.8,2.8).box(1.4,.4,-.4,1.9,.8,2.8),e.paint(0xffcc00,3).box(-1.2,7.2,-1.65,.8,.8,.1).paint(0xff3b30,3).box(0,7.2,-1.65,.8,.8,.1).paint(3458905,3).box(1.2,7.2,-1.65,.8,.8,.1);let t=new $().paint(0xd5dbe0).box(0,1.3,0,3.2,2.4,2.6).paint(3356734).box(0,.6,-1.32,1.8,.3,.1).rod([0,2.4,0],[0,3.8,0],.1);t.paint(0xff3b30,3).ball(0,4,0,.35,.35,.35,8).paint(6742271,3).box(-.75,1.6,-1.32,.7,.6,.1).box(.75,1.6,-1.32,.7,.6,.1);let n=()=>new $().paint(0x9aa4ae).box(0,-1.7,0,.9,3.4,.9).paint(3356734).ball(0,-3.7,0,.8,.8,.8,8);return{name:`Winkender Roboter`,r:5,parts:[{kit:e},{kit:t,at:[0,9,0],move:(e,t)=>e.rotation.y=Math.sin(t*.8)*.5},{kit:n(),at:[-3.1,8.2,0]},{kit:n(),at:[3.1,8.2,0],move:(e,t)=>e.rotation.z=2.6+Math.sin(t*5)*.35}]}},drache:function(){let e=new $().paint(0xc4282a).ball(0,3.4,.6,2.2,2.2,4).tube([[4,1.3,3],[7,.8,2.2],[10,0,3.2]],8);e.rod([0,4.4,-2.4],[0,7.6,-4.6],1).ball(0,8.1,-5.6,1.1,.95,1.9);for(let t of[-1.6,1.6])for(let n of[-1.4,2.6])e.ball(t,1.2,n,.7,1.4,.9);e.paint(0xf2c14a).ball(0,3,-.2,1.6,1.9,3.4);for(let t of[-1,1])e.rod([t*.6,8.8,-4.9],[t*.9,10.2,-4],.2);a2(e,.7,8.8,-6.1,.32);let t=e=>({kit:new $().paint(0xe8772e).panel([0,0,-1.6],[e*5.4,1.4,-2.2],[e*6,1.2,1.4],[0,0,2],[0,.12,0]),at:[e*1.4,5,.4],move:(t,n)=>t.rotation.z=e*(.35+Math.sin(n*2.6)*.4)}),n=new $().paint(0xffa428,3).tube([[-4.4,0],[-3.4,.9],[0,.15]],8);return{name:`Feuerspeiender Drache`,r:7.5,parts:[{kit:e},t(-1),t(1),{kit:n,at:[0,7.8,-7.3],move:(e,t)=>e.scale.setScalar(Math.max(.01,Math.sin(t*.9)*1.1+Math.sin(t*23)*.1))}]}},rakete:function(){let e=new $().paint(0xf2f2ee).lathe([[1.4,1.5],[3,2.1],[8,2.1],[10.5,1.5]],12).paint(0xd62828).lathe([[10.5,1.5],[12.4,.7],[13.6,0]],12);for(let t=0;t<4;t++){let n=t/4*Math.PI*2+.4,r=Math.sin(n),i=Math.cos(n);e.panel([r*1.7,4.6,i*1.7],[r*3.7,1.8,i*3.7],[r*3.7,0,i*3.7],[r*1.6,1.8,i*1.6],[i*.25,0,-r*.25])}return e.paint(2912179,2).ball(0,7.8,-1.9,.9,.9,.45).ball(0,5.2,-2,.55,.55,.35),{name:`Mondrakete`,r:4.5,parts:[{kit:e,move:(e,t)=>e.position.y=Math.max(0,Math.sin(t*.5))*2}]}},giraffe:function(){let e=new $().paint(0xe9b44c).ball(0,5.4,.8,1.6,1.6,2.8);for(let t of[-.95,.95])for(let n of[-1,2.6])e.rod([t,4.8,n],[t,0,n],.34);e.paint(0x9a5b22);for(let[t,n,r]of[[1.4,5.9,0],[1.4,5.2,1.6],[-1.4,5.8,.4],[-1.4,5.1,2],[.5,6.8,1.2],[-.5,6.8,-.2]])e.ball(t,n,r,.45,.45,.45,6);let t=new $().paint(0xe9b44c).rod([0,0,0],[0,6,-1.8],.62).ball(0,6.5,-2.5,.75,.75,1.3);for(let e of[-1,1])t.rod([e*.3,7,-1.9],[e*.35,7.9,-1.8],.09);return t.paint(0x9a5b22).ball(.4,2,-1.1,.4,.4,.3,6).ball(-.4,3.4,-1.5,.4,.4,.3,6).ball(.35,4.6,-1.9,.35,.35,.3,6),a2(t,.55,6.9,-3,.22),{name:`Giraffe mit Aussicht`,r:4.5,parts:[{kit:e},{kit:t,at:[0,6,-1.2],move:(e,t)=>e.rotation.set(Math.sin(t*.7)*.14,Math.sin(t*.5)*.4,0)}]}},pinguine:function(){let e=[];for(let t=0;t<5;t++){let n=new $().paint(1513757).ball(0,1.9,0,1.25,1.9,1.1).ball(0,4.1,0,.95,.9,.9);n.paint(0xffffff).ball(0,1.8,-.4,.95,1.6,.85).paint(0xff9a1f).ball(0,4,-1,.3,.2,.6,6).ball(-.55,.1,-.5,.45,.16,.75,6).ball(.55,.1,-.5,.45,.16,.75,6),n.paint(1513757);for(let e of[-1,1])n.rod([e*1.1,2.8,0],[e*1.9,1.2,0],.22);a2(n,.38,4.4,-.78,.2);let r=(t-2)*2.9,i=Math.abs(t-2)*1.4-1.4;e.push({kit:n,at:[r,0,i],move:(e,n)=>{let r=Math.max(0,Math.sin(n*2.4-t*.8));e.position.y=r*1.2,e.rotation.z=Math.sin(n*4.8+t)*.09}})}return{name:`Tanzende Pinguine`,r:7.4,parts:e}},einhorn:function(){let e=new $().paint(0xfafafa).ball(0,4.6,.5,1.7,1.6,2.9).rod([0,5.2,-1.6],[0,8,-3],.75).ball(0,8.3,-3.7,.85,.9,1.6);for(let t of[-.9,.9])for(let n of[-1.2,2.3])e.rod([t,4,n],[t,0,n],.36);return e.paint(0xffcf3a).lathe([[9,.28],[11.2,0]],8,0,-4.2),[0xff4f5e,0xff9f2e,0xffe04a,5230186,4892927,0xa765ee].forEach((t,n)=>{e.paint(t).ball(0,8.9-n*.62,-2.6+n*.32,.42,.6,.6,6),e.rod([(n-2.5)*.16,5.2,3.2],[(n-2.5)*.4,1.8,5],.14);for(let t=0;t<10;t++){let r=t/10*Math.PI,i=(t+1)/10*Math.PI,a=7.2-n*.45,o=a-.45;e.quad([-Math.cos(r)*a,Math.sin(r)*a,5.6],[-Math.cos(i)*a,Math.sin(i)*a,5.6],[-Math.cos(i)*o,Math.sin(i)*o,5.6],[-Math.cos(r)*o,Math.sin(r)*o,5.6])}}),a2(e,.66,8.7,-4.3,.26),{name:`Einhorn mit Regenbogen`,r:7.4,parts:[{kit:e}]}},eis:function(){let e=new $().paint(0xd99a4e).lathe([[0,.3],[6.4,2.5]],12).paint(0xff9ec0).ball(0,7.2,0,2.8,2.5,2.8,12).paint(8014378).ball(0,10,0,2.3,2.1,2.3,12).paint(0xfff3d6).ball(0,12.3,0,1.7,1.6,1.7,12);e.paint(0xd6182b).ball(0,14.1,0,.6,.6,.6,8);for(let t=0;t<16;t++){let n=t*2.4,r=6.6+t%4*1.6,i=2.75-t%4*.3;e.paint([4892927,0xffe04a,5230186,0xffffff][t%4]).ball(Math.sin(n)*i,r,Math.cos(n)*i,.2,.32,.2,5)}return{name:`Eis mit Kirsche`,r:3.5,parts:[{kit:e,move:(e,t)=>e.rotation.y=t*.5}]}},pirat:function(){let e=new $().paint(8014370).hull(.6,[.9,-4,5],2.8,[2.3,-6.4,6],!1).quad([-2.2,2.4,5.6],[2.2,2.4,5.6],[2.2,2.4,-5.8],[-2.2,2.4,-5.8]).box(0,3.4,4.6,4.2,1.8,2.6);e.paint(5320719).rod([0,2.4,-1.6],[0,11.5,-1.6],.24).rod([0,2.4,3],[0,9.4,3],.2).rod([0,3,-6],[0,4.6,-9],.16),e.paint(0xf4efe2).panel([-2.8,9.8,-1.8],[2.8,9.8,-1.8],[3.3,5,-2.4],[-3.3,5,-2.4],[0,0,.1]).panel([-2.2,8.4,2.8],[2.2,8.4,2.8],[2.6,5,2.3],[-2.6,5,2.3],[0,0,.1]),e.paint(1184276).box(.9,11.2,-1.6,1.7,1.1,.08).paint(0xffffff).ball(.9,11.3,-1.66,.3,.3,.06,6).ball(.9,11.3,-1.54,.3,.3,.06,6),e.paint(2237480);for(let t of[-1,1])for(let n of[-2.6,0,2.4])e.rod([t*1.7,1.9,n],[t*2.7,2,n],.22);return{name:`Piratenschiff`,r:7.6,parts:[{kit:e,move:(e,t)=>{e.rotation.x=Math.sin(t*.9)*.07,e.rotation.z=Math.sin(t*.7)*.06,e.position.y=.4}}]}},teddy:function(){let e=new $().paint(0xa9713c).ball(0,3.4,0,2.8,3.2,2.4).ball(0,8,0,2.3,2.1,2).ball(-1.8,9.8,0,.8,.8,.5).ball(1.8,9.8,0,.8,.8,.5);for(let t of[-1,1])e.ball(t*1.8,1.1,-2.2,1.1,1.1,2);e.paint(0xe6c08e).ball(0,3.4,-1.3,1.9,2.2,1.4).ball(0,7.4,-1.7,1,.8,.8).ball(-1.8,1.1,-4,.7,.7,.3).ball(1.8,1.1,-4,.7,.7,.3),e.paint(1708560).ball(0,7.8,-2.5,.35,.28,.2,6),a2(e,.8,8.6,-1.8,.3),e.paint(0xd6182b).ball(-.9,5.9,-2,.9,.6,.3).ball(.9,5.9,-2,.9,.6,.3);let t=()=>new $().paint(0xa9713c).ball(0,-1.4,0,.9,1.9,.9),n=new $;return[0xff4f5e,4892927,0xffe04a].forEach((e,t)=>n.paint(0xdddddd).rod([0,0,0],[(t-1)*1.7,5+t%2,0],.04).paint(e).ball((t-1)*1.7,6.3+t%2,0,1.1,1.35,1.1)),{name:`Teddy mit Luftballons`,r:5,parts:[{kit:e},{kit:t(),at:[-2.6,5.6,0],move:(e,t)=>e.rotation.z=-2.4+Math.sin(t*4)*.3},{kit:t(),at:[2.6,5.6,0],move:e=>e.rotation.z=2.2},{kit:n,at:[4.4,7.4,0],move:(e,t)=>e.rotation.z=Math.sin(t*.9)*.12}]}},schneemann:function(){let e=new $().paint(0xf7f9fb).ball(0,2.4,0,2.8,2.5,2.8,12).ball(0,5.8,0,2.1,1.9,2.1,12).ball(0,8.5,0,1.5,1.4,1.5,12);e.paint(1381914).lathe([[9.5,1.9],[9.7,1.9],[9.7,1.1],[11.5,1.1],[11.5,0]],12);for(let t of[5,5.9,6.8])e.ball(0,t,-2,.2,.2,.16,6);return e.paint(0xff7a14).tube([[-3.2,0,8.4],[-1.3,.28,8.4]],8).paint(0xc4182b).lathe([[7,1.5],[7.6,1.6],[7.7,1.2]],12).box(.8,6.4,-1.9,.6,1.8,.2),e.paint(5978910).rod([-1.9,6.2,0],[-4.4,8,0],.13).rod([1.9,6.2,0],[4.4,7.4,0],.13),a2(e,.55,8.9,-1.25,.24),{name:`Schneemann, der nie schmilzt`,r:4.5,parts:[{kit:e}]}},wal:function(){let e=new $().paint(4159669).ball(0,3,0,3.2,2.8,5.4,14).tube([[4,1.5,3.2],[7.4,.5,5]],8).panel([0,5,6.6],[-3,5.8,8.4],[0,5.2,7.8],[3,5.8,8.4],[0,.35,0]);e.paint(0xdfe9f2).ball(0,1.9,-.7,2.7,1.8,4.8,12);for(let t of[-1,1])e.paint(4159669).ball(t*3.5,1.7,-.6,1.7,.3,.9);a2(e,2.5,3.6,-3.1,.4);let t=new $().paint(0xbfe6ff,2).lathe([[0,.3],[2.6,.35],[3.2,1.6],[2.5,2.2]],10);return{name:`Wal mit Wasserfontäne`,r:7,parts:[{kit:e},{kit:t,at:[0,5.6,-1.4],move:(e,t)=>{let n=Math.max(.01,Math.sin(t*1.2));e.scale.set(n,n,n)}}]}},katze:function(){let e=0xd98032,t=new $().paint(e).ball(0,1.5,0,2.7,1.5,2.1,14).ball(-2,1.3,-1.3,1.25,1.1,1.1,12);t.paint(0xf6e3cc).ball(-2.1,.9,-2,.7,.5,.5).paint(e);for(let e of[-1,1])t.lathe([[2,.42],[2.9,0]],4,-2+e*.65,-1.2);t.paint(9061908);for(let e=0;e<4;e++)t.ball(-.4+e*.75,2.5-Math.abs(e-1)*.2,0,.18,.55,1.4,8);t.paint(2759184).box(-2.45,1.45,-2.36,.4,.07,.07).box(-1.6,1.45,-2.36,.4,.07,.07).paint(0xe0788a).ball(-2.02,1.15,-2.45,.14,.1,.1,6);let n=new $().paint(e).rod([0,0,0],[1.2,.1,-1.4],.35).rod([1.2,.1,-1.4],[.4,.2,-2.8],.3);return{name:`Schlafende Katze`,r:3.2,size:.45,parts:[{kit:t,move:(e,t)=>void(e.scale.y=1+Math.sin(t*1.5)*.03)},{kit:n,at:[2.2,.5,.6],move:o2(`y`,.8,.25)}]}},tauben:function(){let e=[];return[[0,0,.3],[3.4,-1.2,2.2],[-3.2,.8,-1],[1.4,3.2,3.6],[-1.6,-3.1,1.1]].forEach(([t,n,r],i)=>{let a=new $().paint(i===3?0xe9e7e2:8160655).ball(0,1.3,.2,.75,.8,1.35,10).tube([[1.2,.35,1.35,1.4],[2.3,.12,1.2,3]],6);a.paint(4081231).ball(.62,1.4,.5,.2,.5,1,6).ball(-.62,1.4,.5,.2,.5,1,6).paint(0xc4423a).rod([.3,.6,0],[.3,0,-.1],.08).rod([-.3,.6,0],[-.3,0,-.1],.08);let o=new $().paint(4160099).ball(0,.35,-.2,.45,.6,.42,8).paint(7107967).ball(0,.95,-.4,.42,.42,.48,8).paint(3354668).ball(0,.88,-.9,.1,.1,.28,5);o.paint(0xff8a1f).ball(.36,1.02,-.55,.09,.1,.1,5).ball(-.36,1.02,-.55,.09,.1,.1,5),e.push({kit:a,at:[t,0,n],move:e=>void(e.rotation.y=r)}),e.push({kit:o,at:[t-Math.sin(r)*.9,1.7,n-Math.cos(r)*.9],move:(e,t)=>{e.rotation.order=`YXZ`,e.rotation.y=r,e.rotation.x=-Math.max(0,Math.sin(t*5+i*2)*Math.sin(t*.9+i))*1.5}})}),{name:`Taubenversammlung`,r:5,size:.9,parts:e}},waschbaer:function(){let e=7762283,t=new $().paint(e).ball(0,2,0,1.6,2,1.5,12).ball(0,4.6,-.3,1.5,1.25,1.35,12);for(let n of[-1,1])t.paint(e).ball(n*1.05,5.7,-.2,.45,.5,.25,8).paint(1841947).ball(n*.65,4.7,-1.35,.62,.42,.3,8).ball(n*.9,.3,-1.1,.5,.3,.8,6);t.paint(0xf1efe9).ball(0,4.2,-1.5,.6,.42,.65,8).ball(0,2,-.8,1,1.5,.9,10).paint(1118481).ball(0,4.35,-2.1,.2,.16,.14,6),a2(t,.6,4.8,-1.6,.2);for(let n=0;n<5;n++)t.paint(n%2?1841947:e).ball(1.3+n*.6,.7+n*.16,1.4+n*.35,.65,.62,.5,8);t.paint(9279389).lathe([[0,1.5],[3.6,1.8]],14,-3.4,0).paint(7634564);for(let e of[1,2.4])t.lathe([[e,1.72],[e+.2,1.8],[e+.3,1.72]],14,-3.4,0);let n=new $().paint(0x9aa4aa).lathe([[0,2],[.3,1.9],[.6,0]],14).rod([-.4,.8,0],[.4,.8,0],.1);return{name:`Waschbär an der Mülltonne`,r:4.6,size:.75,parts:[{kit:t},{kit:n,at:[-3.4,3.65,0],move:(e,t)=>void(e.rotation.z=Math.max(0,Math.sin(t*3))*.35)}]}},hund:function(){let e=new $().paint(0xc79256).ball(0,2.6,.6,1.2,1.2,2.3,12);c2(e,.7,-.9,2,2.2,.32).ball(0,4.3,-1.8,1.05,1,1.1,12).ball(0,3.4,-1.2,.8,1,.8),e.paint(0xefdcc0).ball(0,4,-2.8,.55,.48,.75).paint(1380623).ball(0,4.25,-3.5,.22,.18,.15,6),e.paint(8146725);for(let t of[-1,1])e.ball(t*1.05,4.1,-1.7,.25,.85,.5,8);a2(e,.45,4.7,-2.65,.2),e.paint(0xf5f2e8).rod([-1.1,3.6,-3.4],[1.1,3.6,-3.4],.2).paint(0xd6182b).lathe([[3.1,.92],[3.45,.9]],10,0,-1.3);for(let t of[-1,1])e.paint(0xf5f2e8).ball(t*1.2,3.75,-3.4,.28,.28,.28,6).ball(t*1.2,3.45,-3.4,.28,.28,.28,6);let t=new $().paint(0xc79256).rod([0,0,0],[0,1.5,.9],.2);return{name:`Hund mit Knochen`,r:3.4,size:.6,parts:[{kit:e},{kit:t,at:[0,3.1,2.7],move:o2(`z`,11,.55)}]}},eichhorn:function(){let e=new $().paint(0xa9502a).ball(0,1.8,0,1.1,1.7,1.2,12).ball(0,3.9,-.5,.95,.85,1.05,12);for(let t of[-1,1])e.lathe([[4.5,.28],[5.4,0]],5,t*.55,-.3).ball(t*.8,.35,-.7,.4,.35,.9,6).rod([t*.8,2.5,-.6],[t*.3,2.2,-1.6],.2);e.paint(0xf6eadb).ball(0,1.8,-.55,.75,1.3,.8).paint(9067042).ball(0,2.3,-1.8,.5,.6,.5,8).paint(5978642).ball(0,2.75,-1.8,.52,.25,.52,8),a2(e,.5,4.1,-1.25,.2);let t=new $().paint(0xb75c33).ball(0,1,.4,.8,1.4,.8).ball(0,2.6,.9,.95,1.4,.9).ball(0,4.1,.5,.75,.8,.9);return{name:`Eichhörnchen mit Nuss`,r:2.6,size:.4,parts:[{kit:e},{kit:t,at:[0,.3,1],move:o2(`x`,2.2,.12)}]}},flamingos:function(){let e=[];for(let t=0;t<4;t++){let n=new $().paint(0xff6f9f).ball(0,4.6,0,1,.95,1.6,12).rod([0,5,-1.2],[0,7,-1.8],.22).rod([0,7,-1.8],[0,7.7,-1.2],.22).rod([0,7.7,-1.2],[0,7.2,-2.1],.2).ball(0,7.6,-1.6,.38,.36,.5,8);n.paint(1447450).ball(0,7.1,-2.3,.14,.2,.3,6).paint(0x9c9ea2).rod([0,4,0],[0,0,0],.09),n.paint(0xff93b6).rod([.2,4,0],[.7,2.5,.4],.1).rod([.7,2.5,.4],[.2,1.8,-.2],.09);let r=t*1.7,i=Math.sin(r)*2.6,a=Math.cos(r)*2.6;e.push({kit:n,at:[i,0,a],move:(e,n)=>e.rotation.set(0,r,Math.sin(n*1.1+t)*.07)})}return{name:`Flamingos auf einem Bein`,r:4,size:.8,parts:e}},schildkroete:function(){let e=new $().paint(4946485).ball(5,.9,0,1.6,1.25,2,14).paint(3101986);for(let[t,n]of[[0,0],[.8,.7],[-.8,.7],[.8,-.7],[-.8,-.7]])e.ball(5+t,1.7-Math.hypot(t,n)*.32,n,.42,.4,.45,6);e.paint(0x9ab85a);for(let t of[-1.2,1.2])for(let n of[-1.2,1.2])e.ball(5+t,.35,n,.45,.35,.6,6);e.ball(5,1.2,-2.5,.6,.55,.75,10);for(let t of[-1,1])e.paint(1052690).ball(5+t*.36,1.4,-3,.12,.14,.12,6);e.paint(0xffffff).ball(5,2.12,0,.5,.1,.5,10).paint(0xd6182b).box(5,2.24,0,.14,.03,.6);let t=new $().paint(3356734).rod([0,0,0],[0,4,0],.08);for(let e=0;e<12;e++)t.paint(e%2^Math.floor(e/4)%2?0xffffff:1118481).box(.35+e%4*.5,3.8-Math.floor(e/4)*.5,0,.5,.5,.05);return{name:`Schildkröte beim Wettrennen`,r:7,size:1,parts:[{kit:e,move:s2(.12)},{kit:t}]}},frosch:function(){let e=new $().paint(5813562).ball(0,1.4,.2,1.7,1.3,1.8,12).ball(0,2.5,-.9,1.4,.95,1.1,12);for(let t of[-1,1])e.paint(5813562).ball(t*1.6,.8,.9,.6,.8,1.2,8).ball(t*1.3,.15,-1.4,.55,.15,.6,6).ball(t*.75,3.3,-1.1,.48,.48,.48,8);a2(e,.75,3.35,-1.45,.28),e.paint(0xb83232).box(0,2.25,-1.93,1.5,.08,.1).paint(0xffc928).lathe([[3.4,.7],[3.9,.75]],10,0,-.5);for(let t=0;t<6;t++)e.lathe([[3.9,.22],[4.5,0]],4,Math.sin(t*1.047)*.62,-.5+Math.cos(t*1.047)*.62);return{name:`Froschkönig`,r:2.6,size:.35,parts:[{kit:e,move:(e,t)=>{let n=t*.8%2;e.position.y=n<.6?Math.sin(n/.6*Math.PI)*1.8:0,e.rotation.y=Math.floor(t*.4)*1.3}}]}},bienen:function(){let e=new $().paint(0xe0a83a);for(let t=0;t<6;t++)e.ball(0,1+t*.75,0,[2.2,2.5,2.4,2,1.5,.8][t],.5,[2.2,2.5,2.4,2,1.5,.8][t],14);e.paint(3810060).ball(0,1.8,-2.35,.55,.6,.3,10).paint(9067052).box(0,.25,0,5,.5,5);let t=(e,t,n)=>{let r=new $;for(let i=0;i<e;i++){let a=i/e*Math.PI*2,o=Math.cos(a)*t,s=Math.sin(a)*t,c=n+Math.sin(i*2.3)*1.1;r.paint(0xffc21a).ball(o,c,s,.24,.24,.34,6).paint(1512204).ball(o,c,s,.26,.26,.09,6).paint(0xe8f2ff).ball(o,c+.28,s,.42,.05,.16,6)}return r};return{name:`Bienenstock`,r:4.4,size:.7,parts:[{kit:e},{kit:t(5,3.4,3),move:s2(1.7)},{kit:t(4,4.2,4.4),move:s2(-1.2)}]}},nest:function(){let e=new $().paint(8084020).torus(0,.8,0,2.2,.75,`y`,16,8).paint(6177573).ball(0,.5,0,2.2,.4,2.2,12);for(let t=0;t<14;t++)e.paint(t%2?9267776:5060125).rod([Math.cos(t*2.4)*2.8,.7+t%3*.3,Math.sin(t*2.4)*2.8],[Math.cos(t*2.4+1)*2.4,1+t%4*.2,Math.sin(t*2.4+1)*2.4],.07);let t=[{kit:e}];for(let e=0;e<3;e++){let n=new $().paint(0xf6d443).ball(0,.8,0,.75,.95,.75,10).ball(0,1.9,0,.6,.55,.6,10).paint(0xff8420).lathe([[2.2,.36],[2.9,.02]],6);a2(n,.33,2.1,-.42,.14);let r=e*2.1;t.push({kit:n,at:[Math.cos(r)*.95,.4,Math.sin(r)*.95],move:(t,n)=>{t.position.y=.4+Math.max(0,Math.sin(n*6+e*2))*.4}})}return{name:`Vogelnest mit Küken`,r:3.1,size:.4,parts:t}},schnecke:function(){let e=new $().paint(0xc9b48a).ball(0,.5,-.2,.7,.5,2.8,12).ball(0,1.3,-2.4,.5,1,.5,8);for(let t of[-1,1])e.rod([t*.25,2,-2.5],[t*.55,3.1,-2.8],.09).ball(t*.55,3.2,-2.8,.2,.2,.2,6);return e.paint(0x9b5a2c).ball(0,2,.5,.95,1.7,1.7,14).paint(0xe0a05a).torus(0,2,.5,1.15,.3,`x`,18,6).torus(0,2.1,.45,.55,.42,`x`,14,6),e.paint(3961013).box(0,3.9,.5,1.2,.8,.1).paint(0xffffff).box(-.25,3.9,.43,.1,.5,.05).box(.2,3.9,.43,.3,.5,.05),{name:`Schnecke mit Hausnummer`,r:3,size:.32,parts:[{kit:e,move:(e,t)=>{e.position.z=Math.sin(t*.25)*1.2,e.scale.z=1+Math.sin(t*2)*.05}}]}},maus:function(){let e=new $().paint(0xf3c231).hull(0,[2,-.4,2.8],.01,[2,-.4,2.8]).tri([-2,0,2.8],[2,0,2.8],[2,2,2.8]).tri([-2,0,2.8],[2,2,2.8],[-2,2,2.8]);e.quad([-2,2,2.8],[2,2,2.8],[2,2,0],[-2,2,0]).quad([-2,0,0],[-2,2,0],[2,2,0],[2,0,0]).quad([2,0,0],[2,2,0],[2,2,2.8],[2,0,2.8]).quad([-2,0,2.8],[-2,2,2.8],[-2,2,0],[-2,0,0]),e.paint(0xc99515);for(let[t,n,r]of[[-1.1,1.2,.42],[.3,.7,.3],[1.2,1.4,.36],[.2,1.5,.22]])e.ball(t,n,0,r,r,.12,8);let t=new $().paint(0x9b9ea3).ball(0,.9,.3,.75,.85,1.2,10).ball(0,1.4,-1,.55,.52,.75,10).paint(0xf0a5b0);for(let e of[-1,1])t.ball(e*.55,2,-.7,.45,.48,.12,8);return t.ball(0,1.35,-1.75,.13,.12,.12,6).rod([0,.6,1.3],[.9,.3,2.6],.07).paint(1052690).ball(.26,1.65,-1.45,.1,.12,.1,6).ball(-.26,1.65,-1.45,.1,.12,.1,6),{name:`Maus mit Riesenkäse`,r:3.2,size:.35,parts:[{kit:e},{kit:t,at:[0,0,-2],move:(e,t)=>{e.rotation.y=Math.PI+Math.sin(t*1.3)*.5,e.position.y=Math.max(0,Math.sin(t*8))*.15}}]}},krabbe:function(){let e=0xe2502e,t=new $().paint(e).ball(0,1.3,0,1.9,.9,1.4,14);for(let n of[-1,1]){for(let r=0;r<3;r++)t.paint(e).rod([n*1.5,1.2,-.5+r*.6],[n*2.7,1.6,-.7+r*.9],.14).rod([n*2.7,1.6,-.7+r*.9],[n*3.3,0,-.9+r*1.1],.12);t.rod([n*.5,2,-1],[n*.6,2.9,-1.2],.1)}a2(t,.6,3.05,-1.2,.28);let n=t=>({kit:new $().paint(e).rod([0,0,0],[t*.9,.5,-1.2],.2).ball(+t,.7,-1.7,.5,.4,.8,8).paint(0xffc1a8).ball(t*.75,1,-2.2,.15,.15,.5,6),at:[t*1.5,1.4,-.8],move:(e,n)=>void(e.rotation.x=Math.max(0,Math.sin(n*4+t))*.9)});return{name:`Krabbe im Seitwärtsgang`,r:3.6,size:.45,parts:[{kit:t},n(-1),n(1)],move:(e,t)=>void(e.position.x=Math.sin(t*.9)*2)}},igel:function(){let e=new $().paint(7031342).ball(0,1.4,.4,1.6,1.4,1.9,12).paint(0xe3c39a).ball(0,1.05,-1.5,.85,.75,.9,10).ball(0,.95,-2.3,.35,.3,.5,8).paint(1315344).ball(0,1.05,-2.85,.2,.18,.16,6);a2(e,.4,1.45,-2.1,.16);for(let t=0;t<70;t++){let n=t*2.4,r=Math.acos(1-t/70*1.1),i=Math.sin(r)*Math.cos(n),a=Math.cos(r),o=Math.sin(r)*Math.sin(n);o<-.72||e.paint(t%3?4139544:0xc9a77c).rod([i*1.5,1.4+a*1.3,.4+o*1.8],[i*2,1.4+a*1.85,.4+o*2.3],.05)}return e.paint(0xd0242a).ball(.2,3.5,.4,.75,.7,.75,12).paint(4885034).ball(.5,4.3,.4,.35,.08,.18,6),{name:`Igel mit Apfel`,r:2.6,size:.36,parts:[{kit:e,move:(e,t)=>{e.rotation.z=Math.sin(t*7)*.04,e.rotation.y=Math.sin(t*.4)*.8}}]}},eule:function(){let e=new $().paint(8082225).ball(0,2.2,0,1.5,2.1,1.3,12).paint(0xd8bd93).ball(0,2,-.6,1.05,1.6,.85,10).paint(0xe39a2c).ball(-.5,.15,-.8,.35,.18,.5,6).ball(.5,.15,-.8,.35,.18,.5,6),t=new $().paint(8082225).ball(0,0,0,1.45,1.15,1.2,12);for(let e of[-1,1])t.lathe([[.7,.35],[1.7,0]],4,e*.9,0).paint(0xf3e3c2).ball(e*.6,.1,-.95,.6,.6,.2,10).paint(0xffb21a).ball(e*.6,.1,-1.12,.38,.38,.12,10).paint(1052688).ball(e*.6,.1,-1.2,.2,.2,.1,8).paint(8082225);return t.paint(0xd98a1e).lathe([[-.7,.02],[-.2,.2]],6,0,-1.2),t.paint(1447964).lathe([[.8,.9],[1.25,.9]],12).box(0,1.3,0,2.6,.12,2.6).paint(0xffc928).rod([0,1.4,0],[1.2,1.35,.9],.05).rod([1.2,1.35,.9],[1.25,.5,.95],.08),{name:`Kluge Eule`,r:2.2,size:.38,parts:[{kit:e},{kit:t,at:[0,4.7,-.1],move:(e,t)=>void(e.rotation.y=Math.sin(t*.7)*1.5)}]}},delfin:function(){let e=new $().paint(3114710).torus(0,.6,0,3.6,.6,`y`,22,8).paint(8376560,2).lathe([[.55,3.3],[.56,0]],20),t=new $().paint(7180206).ball(3,0,0,.6,.65,1.7,12).ball(3,-.05,-1.7,.25,.2,.6,8).fin([.5,-.3,.9],[1.3,.4,.3],.1,3).panel([2.2,0,2.1],[3.8,0,2.1],[3.3,0,1.4],[2.7,0,1.4],[0,.1,0]);return t.paint(0xe6eef4).ball(3,-.25,-.2,.5,.5,1.4,10).paint(1052690).ball(3.45,.15,-1,.1,.1,.1,6).ball(2.55,.15,-1,.1,.1,.1,6),{name:`Springender Delfin`,r:4.2,size:.8,parts:[{kit:e},{kit:t,at:[-3,.4,0],move:(e,t)=>void(e.rotation.x=-t*2.2)}]}},zwerg:function(){let e=new $().paint(2908856).lathe([[.6,1.4],[1.6,1.6],[3.4,1]],12).paint(5978654).ball(-.7,.4,-.5,.65,.45,1,8).ball(.7,.4,-.5,.65,.45,1,8).lathe([[1.9,1.6],[2.2,1.55]],12);return e.paint(0xf0bd98).ball(0,4,0,1,.95,.95,12).ball(0,3.95,-1,.28,.28,.3,8).paint(0xf7f7f4).ball(0,3,-.7,.95,1.2,.5,10).paint(0xd01f26).lathe([[4.4,1.2],[5.4,.8],[7.4,0]],12),a2(e,.38,4.3,-.85,.15),e.paint(8018490).rod([1.9,0,-.6],[1.9,5,-.6],.1).paint(0x9aa4ae).panel([1.4,5.8,-.6],[2.4,5.8,-.6],[2.3,4.7,-.6],[1.5,4.7,-.6],[0,0,.12]),{name:`Gartenzwerg`,r:2.4,size:.35,parts:[{kit:e}]}},skateboard:function(){let e=new $().paint(0xe0472b).panel([-1,1,-2.8],[1,1,-2.8],[1,1,2.8],[-1,1,2.8],[0,.18,0]).panel([-.9,1.5,-3.9],[.9,1.5,-3.9],[1,1,-2.8],[-1,1,-2.8],[0,.18,0]).panel([-1,1,2.8],[1,1,2.8],[.9,1.5,3.9],[-.9,1.5,3.9],[0,.18,0]);e.paint(2369323).box(0,1.11,0,1.9,.03,5.4).paint(0xffd21f).box(0,1.14,0,.5,.02,4).paint(0xa7adb3).box(0,.7,-2,1.5,.25,.3).box(0,.7,2,1.5,.25,.3).paint(0xf4f1e4);for(let t of[-.85,.85])for(let n of[-2,2])e.wheel(t,.42,n,.42,.4,12);return{name:`Vergessenes Skateboard`,r:4,size:.8,parts:[{kit:e,move:(e,t)=>void(e.position.z=Math.sin(t*.8)*3.5)}]}},picknick:function(){let e=new $;for(let t=0;t<6;t++)for(let n=0;n<6;n++)e.paint((t+n)%2?0xd62c30:0xf7f5ef).quad([t-2,.06,n-3],[t-3,.06,n-3],[t-3,.06,n-2],[t-2,.06,n-2]);e.paint(0xb27a3c).hull(0,[1,-.7,.7],1.2,[1.2,-.85,.85],!0,1.4).rod([.3,1.2,0],[.7,2.3,0],.08).rod([.7,2.3,0],[2.1,2.3,0],.08).rod([2.1,2.3,0],[2.5,1.2,0],.08),e.paint(0xf0ead8).lathe([[.08,.6],[.16,.95],[.18,0]],14,-1.3,-1).paint(0xe6b566).box(-1.3,.42,-1,.9,.14,.9).box(-1.3,.78,-1,.9,.14,.9).paint(5875770).box(-1.3,.58,-1,1,.1,1).paint(0xe05a4a).box(-1.3,.68,-1,.95,.07,.95),e.paint(4165434).ball(-1.2,.75,1.5,.9,.7,.7,12).paint(0xd52f3f).ball(-.75,.75,1.5,.5,.62,.62,10);let t=new $().paint(1708557);for(let e=0;e<12;e++){let n=e/12*Math.PI*2,r=Math.cos(n)*4,i=Math.sin(n)*4;t.ball(r,.16,i,.1,.1,.1,5).ball(r-Math.sin(n)*.18,.16,i+Math.cos(n)*.18,.13,.12,.13,5),e%3==0&&t.paint(0xe8c987).ball(r,.36,i,.2,.12,.2,5).paint(1708557)}return{name:`Picknick mit Ameisen`,r:4.4,size:1.1,parts:[{kit:e},{kit:t,move:s2(.35)}]}},schach:function(){let e=new $().paint(5912346).box(0,.3,0,8.8,.6,8.8);for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.paint((t+n)%2?7226146:0xeed9ae).quad([t-3,.62,n-4],[t-4,.62,n-4],[t-4,.62,n-3],[t-3,.62,n-3]);let t=(e,t,n,r,i)=>{e.paint(r?0xf6efdf:2103831).lathe([[.62,.36],[.8,.34],[1,.16],[i-.35,.13],[i-.3,.26]],10,t,n).ball(t,i,n,.24,.26,.24,8),i>2&&e.rod([t,i+.2,n],[t,i+.65,n],.05).rod([t-.15,i+.48,n],[t+.15,i+.48,n],.05)};for(let[n,r,i,a]of[[-3.5,3.5,1,2.2],[-1.5,2.5,1,1.5],[.5,2.5,1,1.5],[2.5,1.5,1,1.9],[3.5,-3.5,0,2.2],[1.5,-2.5,0,1.5],[-.5,-1.5,0,1.5],[-2.5,-2.5,0,1.9]])t(e,n,r,i===1,a);let n=new $;return t(n,0,0,!0,2.1),{name:`Schachpartie im Freien`,r:6,size:.7,parts:[{kit:e},{kit:n,at:[-1.5,0,.5],move:(e,t)=>{let n=Math.min(1,Math.max(0,(Math.sin(t*.7)+.3)*1.5));e.position.set(-1.5+n*3,Math.sin(n*Math.PI)*.8,.5-n*2)}}]}},planschbecken:function(){let e=new $().paint(3647464).torus(0,.55,0,3.6,.55,`y`,24,8).paint(0xffd23c).torus(0,1.45,0,3.6,.5,`y`,24,8).paint(7327982,2).lathe([[1.3,3.3],[1.31,0]],24),t=new $().paint(0xffc81e).ball(0,.5,.1,.8,.6,1,10).ball(0,1.4,-.5,.5,.5,.5,10).paint(0xff7a14).ball(0,1.35,-1.05,.3,.1,.25,6);a2(t,.2,1.55,-.92,.1);let n=new $;return[0xe0332f,0xffffff,3108816,0xffffff].forEach((e,t)=>n.paint(e).ball(Math.cos(t*1.57)*.18,.7,Math.sin(t*1.57)*.18,.62,.72,.62,10)),{name:`Planschbecken`,r:4.2,size:1,parts:[{kit:e},{kit:t,at:[0,1.1,0],move:(e,t)=>{e.position.set(Math.cos(t*.5)*1.9,1.1+Math.sin(t*2.2)*.1,-Math.sin(t*.5)*1.9),e.rotation.y=t*.5}},{kit:n,at:[.3,1,.4],move:(e,t)=>void(e.rotation.y=t)}]}},liegestuhl:function(){let e=new $().paint(0x9b6a35);for(let t of[-1,1])e.rod([t*1.3,0,2],[t*1.3,3.6,1.8],.12).rod([t*1.3,0,-2.2],[t*1.3,3.8,2.3],.12);for(let t=0;t<7;t++){let n=t/7,r=(t+1)/7,i=e=>[.7+e*e*3,-2+e*4.2],[a,o]=i(n),[s,c]=i(r);e.paint(t%2?0xf7f5ef:2787016).panel([-1.2,a,o],[1.2,a,o],[1.2,s,c],[-1.2,s,c],[0,.06,0])}e.paint(0xf0f0ea).rod([3,0,1],[3,6.4,1],.12);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=(t+1)/8*Math.PI*2;e.paint(t%2?0xffffff:0xe8452f).tri([3,6.6,1],[3+Math.cos(r)*3,5.4,1+Math.sin(r)*3],[3+Math.cos(n)*3,5.4,1+Math.sin(n)*3])}return e.paint(0xb27a3c).lathe([[.9,.7],[1,.7],[1,0]],10,-2.4,0).rod([-2.4,0,0],[-2.4,.9,0],.1).paint(0xff9a2e,2).lathe([[1,.22],[1.8,.32],[1.75,0]],10,-2.4,0).paint(0xe8323a).rod([-2.4,1.2,0],[-2.2,2.4,.1],.04),{name:`Liegestuhl mit Limonade`,r:4.6,size:1.1,parts:[{kit:e}]}},sandburg:function(){let e=new $().paint(0xdcb877).lathe([[0,4.4],[.5,3.8],[.6,0]],18).box(0,1.7,0,3.4,2.3,3.4);for(let t of[-1.9,1.9])for(let n of[-1.9,1.9]){e.lathe([[.4,.95],[3.4,.75],[3.4,.95],[3.9,.95],[3.9,0]],12,t,n);for(let r=0;r<6;r++)e.box(t+Math.cos(r*1.047)*.78,4.05,n+Math.sin(r*1.047)*.78,.3,.35,.3)}e.lathe([[2.8,1],[5,.75],[5,.95],[6.6,0]],12).paint(7162406).box(0,1.2,-1.75,1,1.4,.1).paint(0xf4efe4).ball(-1.2,2.1,-1.75,.3,.3,.1,6).ball(1.2,2.1,-1.75,.3,.3,.1,6),e.paint(3356734).rod([0,6.4,0],[0,8.2,0],.05).paint(3114710).lathe([[0,.7],[1.5,.95]],12,3.7,-2.6).paint(0xe0332f).rod([3.1,.2,-3.6],[2.2,1.9,-4],.12);let t=new $().paint(0xe0332f).panel([0,0,0],[1.4,-.3,0],[1.4,-.4,0],[0,-.8,0],[0,0,.05]);return{name:`Sandburg`,r:4.8,size:.8,parts:[{kit:e},{kit:t,at:[0,8.2,0],move:o2(`y`,2.3,.6)}]}},zelt:function(){let e=new $().paint(0xe87a22).panel([0,3.4,-2.6],[-2.3,0,-2.6],[-2.3,0,2.6],[0,3.4,2.6],[.06,.05,0]).panel([0,3.4,2.6],[2.3,0,2.6],[2.3,0,-2.6],[0,3.4,-2.6],[.06,.05,0]).paint(0xc05c12).tri([0,3.4,2.5],[-2.3,0,2.5],[2.3,0,2.5]);e.paint(3811094).tri([0,3.2,-2.2],[1.9,0,-2.2],[-1.9,0,-2.2]).paint(0xd9d3c0).rod([0,3.4,-2.6],[0,0,-4],.03).rod([0,3.4,2.6],[0,0,4],.03),e.paint(5978654).rod([2.2,.2,-4.4],[3.8,.4,-5.4],.2).rod([3.8,.2,-4.4],[2.2,.4,-5.4],.2).rod([3,.2,-3.9],[3,.4,-5.9],.2).paint(8159366);for(let t=0;t<9;t++)e.ball(3+Math.cos(t*.7)*1.3,.2,-4.9+Math.sin(t*.7)*1.3,.32,.26,.32,6);let t=new $().paint(0xff8420,3).lathe([[0,.6],[.7,.5],[2,0]],7).paint(0xffd84a,3).lathe([[0,.62],[.5,.35],[1.3,0]],7);return{name:`Zelt am Lagerfeuer`,r:6,size:1.2,parts:[{kit:e},{kit:t,at:[3,.3,-4.9],move:(e,t)=>{e.scale.set(1,.8+Math.sin(t*13)*.15+Math.sin(t*7.3)*.15,1),e.rotation.y=t*3}}]}},grill:function(){let e=new $().paint(1908514).ball(0,3,0,2,1.2,2,16).paint(0xff5a1a,3).lathe([[3.55,1.5],[3.56,0]],14).paint(0x9ba1a7);for(let t=0;t<9;t++)e.rod([-1.6+t*.4,4.1,-Math.sqrt(3.6-(-1.6+t*.4)**2)],[-1.6+t*.4,4.1,Math.sqrt(3.6-(-1.6+t*.4)**2)],.04);for(let t=0;t<3;t++)e.rod([Math.cos(t*2.1)*1.2,2.4,Math.sin(t*2.1)*1.2],[Math.cos(t*2.1)*2,0,Math.sin(t*2.1)*2],.1);e.paint(0xa8481f);for(let t=0;t<4;t++)e.ball(-.9+t*.6,4.35,.1,.2,.2,.9,8);let t=new $().paint(0xd6d6d4).ball(0,0,0,.4,.35,.4,6).ball(.3,1.1,0,.55,.45,.5,6).ball(-.1,2.3,.2,.7,.5,.6,6);return{name:`Würstchen auf dem Grill`,r:2.6,size:.7,parts:[{kit:e},{kit:t,at:[0,5,0],move:(e,t)=>{let n=t*.5%1;e.position.y=5+n*2,e.scale.setScalar(Math.max(.01,Math.sin(n*Math.PI)))}}]}},sonnenblume:function(){let e=new $().paint(0xb8592e).lathe([[0,1.1],[1.9,1.5],[1.9,1.7],[2.3,1.7]],14).paint(3811351).lathe([[2.1,1.5],[2.11,0]],12),t=new $().paint(5082927).rod([0,0,0],[0,6,0],.16).ball(.9,2,0,.9,.12,.45,8).ball(-.9,3.2,.1,.9,.12,.45,8).paint(0xffc21c);for(let e=0;e<16;e++)t.ball(Math.cos(e*.3927)*1.5,6.6+Math.sin(e*.3927)*1.5,-.35-e%2*.12,.5,.5,.09,6);return t.paint(5911316).ball(0,6.6,-.45,1.1,1.1,.3,12),a2(t,.38,6.85,-.75,.2),t.paint(0xf5d9b0).torus(0,6.35,-.72,.32,.06,`z`,10,5),{name:`Lachende Sonnenblume`,r:2.4,size:.5,parts:[{kit:e},{kit:t,at:[0,2,0],move:(e,t)=>e.rotation.set(Math.sin(t*.9)*.08,Math.sin(t*.5)*.5,Math.sin(t*1.3)*.1)}]}},papierflieger:function(){return{name:`Papierflieger`,r:5,size:1.4,parts:[{kit:new $().paint(0xfafafa).panel([5,0,-1.8],[6.4,.3,1.6],[5.1,.1,1.6],[5,0,-1.7],[0,.03,0]).panel([5,0,-1.8],[3.6,.3,1.6],[4.9,.1,1.6],[5,0,-1.7],[0,.03,0]).paint(0xdfe5ec).fin([-.7,1,.6],[.1,-1.7,3.3],.03,5),at:[0,4,0],move:(e,t)=>{e.rotation.y=t*.9,e.position.y=4+Math.sin(t*1.4)*1.2,e.rotation.z=.12}}]}},musik:function(){let e=new $().paint(0xc9ced3).box(0,2,0,7,3.6,1.8).paint(2369323).box(0,3.2,-.92,6.4,.7,.05).paint(3399802,3);for(let t=0;t<8;t++)e.box(-2.6+t*.35,3.2,-.97,.22,.15+t*7%4*.12,.03);e.paint(0xe0332f,3).box(2.4,3.2,-.97,.2,.2,.03).paint(1382170).rod([-2.8,3.8,0],[-2.8,5,0],.14).rod([2.8,3.8,0],[2.8,5,0],.14).rod([-2.8,5,0],[2.8,5,0],.16).paint(3817285).box(0,1.7,-.93,1.6,1.3,.06).paint(0xb9bec4).rod([2.4,3.8,.4],[3.6,7,.4],.04);let t=()=>new $().paint(1382170).lathe([[0,1.25],[.01,0]],16).paint(5988712).torus(0,0,0,1.2,.12,`y`,18,6).paint(3883078).ball(0,.05,0,.55,.25,.55,12),n=(e,t)=>{e.rotation.x=-Math.PI/2,e.scale.setScalar(1+Math.max(0,Math.sin(t*12.5))**6*.09)},r=e=>({kit:new $().paint(e?0xff4fa0:3114751).ball(0,0,0,.3,.24,.14,8).rod([.26,0,0],[.26,1.2,0],.05).rod([.26,1.2,0],[.75,.85,0],.07),at:[0,5,0],move:(t,n)=>{let r=(n*.4+e*.5)%1;t.position.set(-1.5+e*3+Math.sin(n*2+e)*.5,5.2+r*3.5,0),t.scale.setScalar(Math.max(.01,Math.sin(r*Math.PI))*1.4)}});return{name:`Ghettoblaster`,r:4,size:.6,parts:[{kit:e},{kit:t(),at:[-2.2,1.6,-.94],move:n},{kit:t(),at:[2.2,1.6,-.94],move:n},r(0),r(1)]}},rennauto:function(){let e=new $().paint(2072650).hull(.5,[.95,-2,1.9],1.1,[.8,-1.7,1.7],!0,5).hull(1.1,[.65,-.5,1.1],1.7,[.5,-.2,.9],!0,5).paint(1382170,2).hull(1.15,[.66,-.55,1.15],1.6,[.54,-.3,.95],!1,5);e.paint(0xffffff).box(5,1.12,-1.1,.4,.04,1).paint(0xffd21f).box(5,1.75,1.7,1.9,.1,.5).rod([4.4,1.1,1.6],[4.4,1.75,1.7],.06).rod([5.6,1.1,1.6],[5.6,1.75,1.7],.06).paint(2106150);for(let t of[4,6])for(let n of[-1.3,1.2])e.wheel(t+0,.55,n,.55,.5,12);e.paint(0x9aa0a6).rod([5.4,1.6,.8],[5.4,3.8,1],.03);let t=new $;for(let[e,n]of[[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]])t.paint(0xf26a1b).lathe([[.1,.5],[1.4,.06]],10,e,n).box(e,.06,n,1.1,.12,1.1);return{name:`Ferngesteuertes Rennauto`,r:6.5,size:1.6,parts:[{kit:e,move:s2(1.9)},{kit:t}]}},eisenbahn:function(){let e=new $().paint(6965802);for(let t=0;t<28;t++){let n=t/28*Math.PI*2,r=Math.cos(n),i=Math.sin(n);e.rod([r*4.1,.08,i*4.1],[r*5.9,.08,i*5.9],.12)}e.paint(0xaab0b6).torus(0,.24,0,4.5,.07,`y`,40,4).torus(0,.24,0,5.5,.07,`y`,40,4),e.paint(5214010).lathe([[0,2.4],[1.6,1.4],[2.6,0]],12).paint(0xf4f7fa).lathe([[1.9,1.1],[2.62,0]],12);let t=(e,t)=>{let n=new $;t(n),n.paint(1711135);for(let e of[4.35,5.65])for(let t of[-.6,.6])n.wheel(e,.5,t,.3,.12,10);return{kit:n,move:(t,n)=>void(t.rotation.y=n*.8-e)}};return{name:`Modelleisenbahn`,r:6.2,size:1.6,parts:[{kit:e},t(0,e=>e.paint(0xc4282a).box(5,.75,0,1.3,.3,2.4).box(5,1.5,.7,1.3,1.4,1).paint(2303530).tube([[-1.2,.5,1.3],[.4,.5,1.3]],12,5).lathe([[1.7,.16],[2.3,.28]],8,5,-.8).paint(0xffd84a,3).ball(5,1.35,-1.25,.18,.18,.08,6).paint(2303530).box(5,2.28,.7,1.5,.14,1.3)),t(.56,e=>e.paint(3105464).hull(.6,[.55,-1.1,1.1],1.6,[.7,-1.2,1.2],!1,5).paint(1710101).ball(5,1.4,0,.6,.45,1,8)),t(1.1,e=>e.paint(0xf2b51c).box(5,1.35,0,1.3,1.5,2.3).paint(2767690,2).box(5,1.55,0,1.34,.55,1.8).paint(0xc4282a).box(5,2.15,0,1.45,.14,2.5))]}},flugdrachen:function(){let e=new $().paint(0xe0332f).tri([0,1.8,0],[-1.3,.4,0],[0,.4,-.2]).tri([0,1.8,0],[0,.4,-.2],[1.3,.4,0]).paint(0xffd21f).tri([-1.3,.4,0],[0,-1.9,0],[0,.4,-.2]).tri([0,.4,-.2],[0,-1.9,0],[1.3,.4,0]);e.paint(3114710).tri([0,1.8,.03],[0,.4,-.17],[-1.3,.4,.03]).tri([0,1.8,.03],[1.3,.4,.03],[0,.4,-.17]).tri([-1.3,.4,.03],[0,.4,-.17],[0,-1.9,.03]).tri([0,.4,-.17],[1.3,.4,.03],[0,-1.9,.03]),e.paint(0xf4f1e4).rod([0,.2,-.1],[0,-8,-4],.02);for(let t=0;t<5;t++)e.paint(t%2?3114710:0xe0332f).box(Math.sin(t*1.3)*.3,-2.4-t*.6,.4+t*.35,.55,.22,.05);return{name:`Flugdrachen`,r:3.2,size:.9,parts:[{kit:new $().paint(9067052).box(0,.4,0,1,.8,1).paint(0xc4282a).lathe([[.8,.4],[1.3,.4],[1.3,0]],10),at:[0,0,0]},{kit:e,at:[0,9,4],move:(e,t)=>{e.position.x=Math.sin(t*.8)*.5,e.rotation.z=Math.sin(t*1.7)*.22}}]}},teleskop:function(){let e=new $().paint(8016432);for(let t=0;t<3;t++)e.rod([0,3.6,0],[Math.cos(t*2.1)*1.8,0,Math.sin(t*2.1)*1.8],.12);let t=new $().paint(0xf1f1ee).tube([[-3.4,.62],[-2.6,.62],[-2.55,.5],[1.4,.5],[1.45,.3],[2.2,.28],[2.22,0]],14).paint(1846357,2).tube([[-3.38,0,0],[-3.36,.55,0]],14).paint(0xc89b3c).torus(0,0,-2.6,.58,.07,`z`,14,5).torus(0,0,1.4,.45,.07,`z`,14,5).rod([0,0,0],[0,-.8,0],.18);return{name:`Teleskop für Sternengucker`,r:2.8,size:.7,parts:[{kit:e},{kit:t,at:[0,4.2,0],move:(e,t)=>{e.rotation.order=`YXZ`,e.rotation.x=.6,e.rotation.y=Math.sin(t*.25)*1.4}}]}},schuhe:function(){let e=new $;for(let[t,n]of[[-1.1,0],[1.2,.7]]){e.paint(0xf7f7f3).ball(t,.35,n,.85,.35,2.2,12).paint(0xd8322c).ball(t,.95,n+.5,.72,.75,1.5,12).ball(t,.75,n-1,.7,.5,.95,10).paint(0xf7f7f3).ball(t,.6,n-1.75,.6,.4,.45,8),e.lathe([[1.2,.55],[1.95,.6]],12,t,n+.9).paint(1382170).lathe([[1.9,.52],[1.91,0]],10,t,n+.9).paint(0xffffff);for(let r=0;r<4;r++)e.rod([t-.35,1.3+r*.12,n-.7+r*.32],[t+.35,1.3+r*.12,n-.55+r*.32],.05)}return{name:`Vergessene Turnschuhe`,r:2.8,size:.4,parts:[{kit:e}]}},pizza:function(){let e=new $().paint(0xb58a55).box(0,.12,0,8.4,.24,8.4).panel([-4.2,.2,4.2],[4.2,.2,4.2],[4.2,5,6.6],[-4.2,5,6.6],[0,.1,.1]).paint(0xd98a35).torus(0,.5,0,3.4,.36,`y`,26,8).paint(0xf2c04a).lathe([[.55,3.3],[.56,0]],26);e.paint(0xc2341f);for(let t=0;t<11;t++)e.ball(Math.cos(t*2.4)*(.8+t%4*.72),.6,Math.sin(t*2.4)*(.8+t%4*.72),.45,.07,.45,10);e.paint(4165434);for(let t=0;t<9;t++)e.ball(Math.cos(t*1.9+1)*(1+t%3*.9),.66,Math.sin(t*1.9+1)*(1+t%3*.9),.28,.06,.16,6);e.paint(0xd8322c).box(0,2.9,5.35,5,.8,.08);let t=new $().paint(0xf2c04a).panel([0,0,-2.6],[1.1,0,.6],[-1.1,0,.6],[0,0,-2.5],[0,.18,0]).paint(0xd98a35).rod([-1.1,.05,.7],[1.1,.05,.7],.25).paint(0xc2341f).ball(0,.12,-.3,.35,.07,.35,8).ball(.1,.12,-1.3,.28,.07,.28,8);return{name:`Familienpizza`,r:5.6,size:.7,parts:[{kit:e},{kit:t,at:[0,2.6,0],move:(e,t)=>{e.position.y=2.6+Math.sin(t*1.7)*.4,e.rotation.y=t*.8}}]}},donut:function(){let e=new $().paint(0xc9894a).torus(0,1.1,0,2.2,1.1,`y`,26,12).paint(0xff7db3).torus(0,1.3,0,2.2,1.02,`y`,26,12);for(let t=0;t<40;t++){let n=t*2.4,r=1.6+t*7%11*.12,i=1.3+Math.sqrt(Math.max(0,1.05-(r-2.2)**2)),a=Math.cos(n)*r,o=Math.sin(n)*r;e.paint([4892927,0xffe04a,5230186,0xffffff][t%4]).rod([a-Math.cos(t)*.16,i,o-Math.sin(t)*.16],[a+Math.cos(t)*.16,i,o+Math.sin(t)*.16],.06)}return{name:`Donut mit Streuseln`,r:3.4,size:.4,parts:[{kit:e,move:s2(.4)}]}},burger:function(){let e=new $().paint(0xd9913f).lathe([[0,2.2],[.4,2.5],[.9,2.4],[.9,0]],20).paint(5976088).lathe([[.9,2.4],[1.1,2.6],[1.6,2.6],[1.8,2.4]],20).paint(0xffb52a).panel([-2.5,1.85,-2.5],[2.5,1.85,-2.5],[2.5,1.85,2.5],[-2.5,1.85,2.5],[0,.1,0]);e.paint(5877818);for(let t=0;t<14;t++)e.ball(Math.cos(t*.449)*2.4,2+t%2*.12,Math.sin(t*.449)*2.4,.6,.12,.6,7);e.paint(0xd62c30).lathe([[2,2.3],[2.3,2.3],[2.3,0]],18).paint(0xd9913f).ball(0,2.3,0,2.6,1.8,2.6,20).paint(0xf7ecd0);for(let t=0;t<22;t++){let n=t*2.4,r=.25+t/22*.85;e.ball(Math.sin(r)*Math.cos(n)*2.6,2.3+Math.cos(r)*1.82,Math.sin(r)*Math.sin(n)*2.6,.12,.07,.12,5)}return{name:`Doppelter Cheeseburger`,r:3.4,size:.4,parts:[{kit:e}]}},hotdog:function(){let e=new $().paint(0xe0a355).ball(-.75,.8,0,.8,.75,3,12).ball(.75,.8,0,.8,.75,3,12).paint(0xb8452a).ball(0,1.35,0,.6,.6,3.5,12).paint(0xffcf1f);for(let t=0;t<12;t++)e.rod([t%2?.3:-.3,1.95,-2.6+t*.43],[t%2?-.3:.3,1.95,-2.17+t*.43],.09);return e.paint(0xf6f3ea).box(0,.08,0,3.6,.1,7.4),{name:`New Yorker Hotdog`,r:3.8,size:.4,parts:[{kit:e}]}},schatz:function(){let e=new $().paint(8014370).box(0,1.3,0,5,2.6,3).paint(0xd6a52c).box(-1.8,1.3,0,.4,2.66,3.06).box(1.8,1.3,0,.4,2.66,3.06).box(0,2.2,-1.53,.8,.9,.1).paint(0xffc928).ball(0,2.5,0,2.2,.8,1.2,14);for(let t=0;t<16;t++)e.paint(t%5==0?0xd0204a:t%5==1?3121376:0xffd84a).ball(Math.cos(t*2.4)*1.7,2.75+t%3*.14,Math.sin(t*2.4)*.9,.25,.14,.25,7);let t=new $().paint(8014370);for(let e=0;e<6;e++){let n=e/6*Math.PI,r=(e+1)/6*Math.PI,i=e=>[Math.sin(e)*1.3,-1.5+Math.cos(e)*1.5],[a,o]=i(n),[s,c]=i(r);t.panel([-2.5,a,o],[2.5,a,o],[2.5,s,c],[-2.5,s,c],[0,.12,.05])}return t.paint(0xd6a52c).box(-1.8,1.25,-1.5,.4,.2,1.6).box(1.8,1.25,-1.5,.4,.2,1.6),{name:`Schatztruhe`,r:3.4,size:.5,parts:[{kit:e},{kit:t,at:[0,2.6,1.5],move:(e,t)=>void(e.rotation.x=.7+Math.sin(t*.9)*.55)}]}},wuerfel:function(){let e=new $().paint(1118740).box(0,0,0,3,3,3),t=[0xffffff,0xffd500,0xb71234,0xff5800,18093,39752];for(let n=0;n<6;n++)for(let r=0;r<3;r++)for(let i=0;i<3;i++){let a=r-1,o=i-1,s=n%2?1:-1;e.paint(t[(n*5+r*3+i*i*7+r*i)%6]),n<2?e.box(a,s*1.51,o,.88,.05,.88):n<4?e.box(a,o,s*1.51,.88,.88,.05):e.box(s*1.51,a,o,.05,.88,.88)}return{name:`Zauberwürfel`,r:2.6,size:.3,parts:[{kit:e,at:[0,2.9,0],move:(e,t)=>{e.rotation.set(.6,t*.7,.78)}}]}},tomaten:function(){let e=new $().paint(9067052).box(0,.6,.6,6.4,1.2,2.4).paint(3811351).box(0,1.22,.6,6,.06,2);for(let t=0;t<3;t++){let n=-2.1+t*2.1;e.paint(0xc9a46a).rod([n,1.2,.8],[n,5,.8],.06).paint(4165434).rod([n,1.2,.6],[n,4.6,.6],.09);for(let t=0;t<6;t++)e.paint(4890686).ball(n+Math.cos(t*2.4)*.5,2+t*.45,.6+Math.sin(t*2.4)*.4,.42,.14,.3,6);for(let r=0;r<4;r++)e.paint(r===2?0xe89a2a:0xdc2b24).ball(n+Math.cos(r*2+t)*.55,1.9+r*.62,.5+Math.sin(r*2+t)*.5,.3,.29,.3,8)}return e.paint(4168287).lathe([[0,.9],[1.7,.8],[1.7,0]],14,1.8,-2).rod([1,.4,-2],[-.4,1.9,-2],.13).ball(-.5,2,-2,.35,.3,.35,8).rod([2.6,.5,-2],[3.2,1.4,-2],.09).rod([3.2,1.4,-2],[2.3,2.1,-2],.09),{name:`Tomatenbeet mit Gießkanne`,r:4,size:.9,parts:[{kit:e}]}},haengematte:function(){let e=new $().paint(9067052);for(let t of[-1,1])e.rod([t*3.8,0,0],[t*4.4,4.4,0],.16).rod([t*2,.1,0],[t*4.1,2.4,0],.1);e.rod([-3.8,.12,0],[3.8,.12,0],.16).rod([-3,.1,-1.6],[-3,.1,1.6],.14).rod([3,.1,-1.6],[3,.1,1.6],.14);let t=new $;for(let e=0;e<10;e++){let n=e=>[-3+e*6,-2+(e*2-1)**2*1.2],[r,i]=n(e/10),[a,o]=n((e+1)/10);t.paint([0xe0472b,0xffc928,3121284,3108816][e%4]).panel([r,i,-1.1],[a,o,-1.1],[a,o,1.1],[r,i,1.1],[0,.06,0])}return t.paint(0xe8e2d0).rod([-3,-.8,0],[-4.4,0,0],.05).rod([3,-.8,0],[4.4,0,0],.05),t.paint(3825562).ball(.4,-1.5,0,1.3,.4,.55,10).ball(2,-1.2,.25,.9,.22,.22,8).ball(2,-1.2,-.25,.9,.22,.22,8).paint(0xe3b48c).ball(-1.4,-1.2,0,.45,.42,.42,10).paint(0xd0343a).box(-1.4,-.78,0,.7,.08,.9),{name:`Mittagsschlaf in der Hängematte`,r:4.8,size:1.2,parts:[{kit:e},{kit:t,at:[0,4.4,0],move:o2(`x`,1.4,.3)}]}},fahrrad:function(){let e=new $;for(let t of[-2.3,2.3]){e.paint(1513756).torus(0,1.6,t,1.5,.11,`x`,26,6).paint(0xc4c9ce);for(let n=0;n<8;n++)e.rod([0,1.6,t],[0,1.6+Math.cos(n*.785)*1.45,t+Math.sin(n*.785)*1.45],.02)}return e.paint(2138280).rod([0,1.6,2.3],[0,3.5,1],.09).rod([0,1.6,2.3],[0,1.4,.3],.09).rod([0,1.4,.3],[0,3.8,1.1],.1).rod([0,1.4,.3],[0,3.6,-1.6],.1).rod([0,3.4,1],[0,3.8,-1.6],.1).rod([0,4.2,-1.5],[0,1.6,-2.3],.1),e.paint(5911576).ball(0,4,1.2,.35,.16,.7,8).paint(0xaab0b6).rod([-.9,4.4,-1.2],[.9,4.4,-1.2],.07).rod([0,4.1,-1.5],[0,4.4,-1.2],.07).torus(0,1.4,.3,.45,.06,`x`,14,5),e.paint(0xb98a4e).hull(3.5,[.6,-2.9,-1.9],4.3,[.75,-3.1,-1.8]).paint(0xe85a8a).ball(-.3,4.5,-2.4,.28,.28,.28,8).paint(0xffd23c).ball(.25,4.55,-2.6,.28,.28,.28,8).paint(8093830).rod([0,1.3,.6],[.9,0,.9],.05),{name:`Fahrrad mit Blumenkorb`,r:4,size:.9,parts:[{kit:e}]}},basketball:function(){let e=new $().paint(3817285).rod([0,0,2],[0,6,2],.16).rod([0,6,2],[0,7,.9],.12).box(0,.2,2.2,2.4,.4,2).paint(0xf6f8fa).box(0,7.4,.8,3.6,2.4,.14).paint(0xe0472b).box(0,7.1,.7,1.2,.08,.06).box(0,7.9,.7,1.2,.08,.06).box(-.6,7.5,.7,.08,.86,.06).box(.6,7.5,.7,.08,.86,.06);e.torus(0,6.6,-.2,.75,.06,`y`,18,5).paint(0xffffff);for(let t=0;t<10;t++)e.rod([Math.cos(t*.628)*.73,6.6,-.2+Math.sin(t*.628)*.73],[Math.cos(t*.628+.4)*.45,5.5,-.2+Math.sin(t*.628+.4)*.45],.02);let t=new $().paint(0xe07a2a).ball(0,0,0,.55,.55,.55,14).paint(2758672).torus(0,0,0,.55,.02,`y`,18,4).torus(0,0,0,.55,.02,`x`,18,4);return{name:`Basketballkorb`,r:3.4,size:.8,parts:[{kit:e},{kit:t,at:[0,6,-.2],move:(e,t)=>{let n=t*.55%1,r=Math.min(1,n/.45);n<.45?e.position.set(0,.55+6.05*r+Math.sin(r*Math.PI)*2.6,-5+4.8*r):e.position.set(0,.55+Math.max(0,6.05*(1-((n-.45)/.2)**2)),-.2-Math.max(0,n-.65)*13.7),e.rotation.x=-t*5}}]}},gitarre:function(){let e=new $().paint(0xc8742a).ball(0,1.9,0,1.7,1.6,.45,18).ball(0,3.9,0,1.25,1.15,.42,16).paint(1708556).ball(0,3.2,-.4,.55,.55,.1,14).paint(4861208).box(0,6.6,-.3,.5,4.6,.2).box(0,9.3,-.25,.85,1.2,.2).box(0,1.4,-.5,1.1,.16,.12).paint(0xe6e8ea);for(let t=0;t<6;t++)e.rod([-.18+t*.072,1.4,-.58],[-.18+t*.072,9,-.44],.012);for(let t=0;t<9;t++)e.box(0,4.9+t*.46,-.41,.5,.03,.03);for(let t of[-1,1])for(let n=0;n<3;n++)e.ball(t*.55,8.95+n*.35,-.25,.14,.09,.09,6);return e.paint(2764081).rod([-1,0,1.2],[0,3,.45],.09).rod([1,0,1.2],[0,3,.45],.09),{name:`Gitarre`,r:2.2,size:.4,parts:[{kit:e,move:o2(`z`,2.4,.05)}]}},schlagzeug:function(){let e=new $().paint(0xc0202c).tube([[-.9,1.7,1.7],[.9,1.7,1.7]],20).paint(0xf4f1e8).tube([[-.92,0,1.7],[-.9,1.65,1.7]],20).paint(0xc4c9ce).torus(0,1.7,-.9,1.7,.08,`z`,22,5),t=(t,n,r,i,a)=>e.paint(0xc0202c).lathe([[n,i],[n+a,i]],16,t,r).paint(0xf4f1e8).lathe([[n+a,i],[n+a+.01,0]],16,t,r);t(-.9,3.6,0,.8,.9),t(.9,3.6,0,.8,.9),t(2.4,1.2,1.4,1.1,1.6),t(-2.2,1.9,1.5,.95,.7),e.paint(0x9aa0a6).rod([-2.9,0,0],[-2.9,5.4,0],.05).rod([2.9,0,0],[2.9,5.6,0],.05).rod([-2.2,0,1.5],[-2.2,1.9,1.5],.07).rod([2.4,0,1.4],[2.4,1.2,1.4],.07).rod([0,3.2,0],[0,4,0],.1);let n=(e,t,n)=>({kit:new $().paint(0xe3b83a).lathe([[-.12,1.2],[.05,.3],[.22,0]],18),at:[e,t,0],move:(e,t)=>{e.rotation.x=Math.sin(t*13)*.18*Math.max(0,Math.sin(t*2.2+n)),e.rotation.z=.12}});return{name:`Schlagzeug ohne Schlagzeuger`,r:4,size:.9,parts:[{kit:e},n(-2.9,5.4,0),n(2.9,5.6,2)]}},kaktus:function(){let e=new $().paint(0xb8592e).lathe([[0,1.2],[1.7,1.6],[1.7,1.8],[2.1,1.8]],14).paint(0xd9c08a).lathe([[1.9,1.6],[1.91,0]],12),t=new $().paint(4887616).ball(0,2.6,0,1.15,2.9,1.15,14).ball(1.7,2.6,0,.8,.45,.45,8).ball(2.2,3.4,0,.45,1.1,.45,10).ball(-1.6,3.3,0,.75,.42,.42,8).ball(-2.1,4,0,.42,.95,.42,10).paint(0xf4f1d8);for(let e=0;e<40;e++){let n=e*2.4,r=.6+e/40*4.4,i=1.15*Math.sqrt(Math.max(.02,1-((r-2.6)/2.9)**2));t.rod([Math.cos(n)*i,r,Math.sin(n)*i],[Math.cos(n)*(i+.28),r+.05,Math.sin(n)*(i+.28)],.02)}return t.paint(1118740).box(-.5,3.9,-1.05,.8,.5,.12).box(.5,3.9,-1.05,.8,.5,.12).box(0,4,-1.05,.4,.1,.12).paint(0xffffff).box(0,2.9,-1.16,.9,.18,.08).paint(0xff5fa0).ball(0,5.6,0,.5,.35,.5,8).ball(2.2,4.6,0,.25,.2,.25,6),{name:`Cooler Kaktus`,r:2.6,size:.4,parts:[{kit:e},{kit:t,at:[0,1.8,0],move:(e,t)=>void(e.rotation.z=Math.sin(t*3)*.09)}]}},kuerbis:function(){let e=new $().paint(0xe87818);for(let t=0;t<10;t++)e.ball(Math.cos(t*.628)*1.1,1.8,Math.sin(t*.628)*1.1,1.25,1.75,1.25,10);e.paint(4880938).rod([0,3.3,0],[.3,4.4,.2],.22);let t=new $().paint(0xffc83a,3);for(let e of[-1,1])t.panel([e*.75,2.75,-2.26],[e*.35,2.05,-2.38],[e*1.2,2.05,-2.15],[e*.76,2.74,-2.26],[0,0,.12]);for(let e=0;e<6;e++)t.box(-1+e*.4,1.15+e%2*.18+Math.abs(e-2.5)*.09,-2.3+Math.abs(e-2.5)*.06,.36,.32,.14);return{name:`Leuchtender Kürbis`,r:2.9,size:.4,parts:[{kit:e},{kit:t,move:(e,t)=>void(e.visible=Math.sin(t*17)+Math.sin(t*5.3)>-1.5)}]}},geschenk:function(){let e=new $().paint(8011712).box(0,1.6,0,3.4,3.2,3.4).paint(0xffd23c).box(0,1.6,0,.6,3.24,3.46).box(0,1.6,0,3.46,3.24,.6),t=new $().paint(9064400).box(0,.35,0,3.8,.7,3.8).paint(0xffd23c).box(0,.36,0,.6,.74,3.86).box(0,.36,0,3.86,.74,.6).torus(-.6,1.1,0,.5,.18,`z`,12,6).torus(.6,1.1,0,.5,.18,`z`,12,6),n=new $().paint(0xb8bec4);for(let e=0;e<5;e++)n.torus(0,e*.35,0,.6,.08,`y`,12,5);n.paint(0xf6e6d8).ball(0,2.6,0,.9,.9,.9,12).paint(0xe0332f).ball(0,2.6,-.95,.25,.25,.25,8).ball(-.95,2.9,0,.4,.5,.5,8).ball(.95,2.9,0,.4,.5,.5,8).box(0,2.2,-.82,.7,.12,.1),a2(n,.33,2.9,-.78,.15);let r=e=>Math.min(1,Math.max(0,Math.sin(e*1.1)*2.4-.6));return{name:`Überraschungspaket`,r:2.8,size:.42,parts:[{kit:e},{kit:t,at:[0,3.2,0],move:(e,t)=>{let n=r(t);e.position.set(0,3.2+n*3.6,n*.6),e.rotation.x=n*.5}},{kit:n,at:[0,2.6,0],move:(e,t)=>{let n=r(t);e.visible=n>.02,e.scale.set(1,Math.max(.05,n),1),e.rotation.z=Math.sin(t*9)*.12}}]}},astronaut:function(){let e=new $().paint(0xf2f3f4).ball(0,3.2,0,1.3,1.5,1,12).box(0,3.4,1,1.8,2.2,.8).paint(3105464).box(0,3.3,-1,.9,.6,.2).paint(0xe0332f,3).box(-.25,3.35,-1.12,.14,.14,.04).paint(3458905,3).box(.1,3.35,-1.12,.14,.14,.04);e.paint(0xf2f3f4).ball(0,5.5,0,1.25,1.2,1.2,14).paint(0xe0a020,2).ball(0,5.5,-.45,1,.85,.9,14);for(let t of[-1,1])e.paint(0xf2f3f4).ball(t*.65,1.3,0,.55,1.3,.6,10).paint(9278619).ball(t*.65,.25,-.2,.55,.28,.8,8);let t=()=>new $().paint(0xf2f3f4).ball(0,-.9,0,.42,1.1,.42,8).paint(9278619).ball(0,-2,0,.4,.4,.4,8),n=new $().paint(0xb8bec4).rod([0,0,0],[0,6,0],.07);for(let e=0;e<7;e++)n.paint(e%2?0xf7f7f5:0xc02030).box(1.3,5.8-e*.24,0,2.6,.24,.05);return n.paint(2373230).box(.55,5.44,0,1.1,.96,.08),{name:`Astronaut auf Landgang`,r:3.4,size:.5,parts:[{kit:e},{kit:n,at:[2.6,0,-.4]},{kit:t(),at:[1.5,4.2,0],move:e=>void(e.rotation.z=.8)},{kit:t(),at:[-1.5,4.2,0],move:(e,t)=>void(e.rotation.z=-2.6+Math.sin(t*4)*.3)}],move:(e,t)=>void(e.position.y=Math.abs(Math.sin(t*.8))*.9)}},held:function(){let e=new $().paint(2068314).ball(0,3.4,0,1.1,1.4,.7,12);for(let t of[-1,1])e.paint(2068314).ball(t*.5,1.6,0,.45,1.4,.5,8).paint(0xffd23c).ball(t*.5,.35,-.2,.45,.35,.75,8).paint(2068314).rod([+t,4.2,0],[t*1.7,3,0],.26).rod([t*1.7,3,0],[t*.95,2.4,-.2],.24);e.paint(0xffd23c).ball(0,3.8,-.68,.5,.42,.12,8).lathe([[2.3,.85],[2.55,.85]],12).paint(0xe3b48c).ball(0,5.6,0,.8,.85,.8,12).paint(2068314).ball(0,5.85,-.05,.86,.45,.86,12).paint(2759184).ball(0,6.35,.1,.7,.35,.7,10),a2(e,.3,5.8,-.8,.14);let t=new $().paint(0xd62c30);for(let e=0;e<5;e++)t.panel([-1-e*.12,-e*.8,e*.35],[1+e*.12,-e*.8,e*.35],[1.12+e*.12,-(e+1)*.8,(e+1)*.35],[-1.12-e*.12,-(e+1)*.8,(e+1)*.35],[0,0,.05]);return{name:`Superheld bei der Arbeit`,r:2.4,size:.4,parts:[{kit:e},{kit:t,at:[0,4.6,.7],move:(e,t)=>void(e.rotation.x=-.25-Math.sin(t*3)*.22)}]}},windrad:function(){let e=new $().paint(0xf4f1e8).rod([0,0,0],[0,6,0],.12).paint(8372058).lathe([[0,1.3],[.3,1],[.4,0]],12),t=new $;return[0xe0332f,0xffd23c,3114710,4173402].forEach((e,n)=>{let r=n*1.571,i=(e,t,n)=>[Math.cos(r)*e-Math.sin(r)*t,Math.sin(r)*e+Math.cos(r)*t,n];t.paint(e).tri(i(0,0,-.1),i(2.2,0,0),i(1.5,1.4,-.5)).tri(i(0,0,-.08),i(1.5,1.4,-.48),i(2.2,0,.02))}),t.paint(0xffffff).ball(0,0,-.2,.22,.22,.14,8),{name:`Buntes Windrad`,r:2.4,size:.4,parts:[{kit:e},{kit:t,at:[0,6,-.25],move:(e,t)=>void(e.rotation.z=t*5+Math.sin(t*.7)*2)}]}},seifenblasen:function(){let e=[{kit:new $().paint(0xe85a8a).lathe([[0,1],[2.4,1],[2.6,.7]],14).paint(0xffffff).lathe([[.7,1.03],[1.7,1.03]],14).paint(3114710).rod([0,2.4,0],[.4,4.4,-.3],.1).torus(.45,4.95,-.35,.5,.08,`z`,14,5)}];for(let t=0;t<6;t++){let n=.3+t%3*.18;e.push({kit:new $().paint([0xbfe6ff,0xffd6f0,0xd6ffe6][t%3],2).ball(0,0,0,n,n,n,12),at:[0,5,0],move:(e,n)=>{let r=(n*.22+t/6)%1;e.position.set(.4+Math.sin(t*2.4+n*.7)*r*3,5+r*5,-.4-r*2.5*Math.cos(t)),e.scale.setScalar(r>.96?.01:.4+r)}})}return{name:`Seifenblasen`,r:3,size:.6,parts:e}},puppen:function(){let e=new $,t=[0xd62c30,3114710,4173402,0xf2a51c],n=[];return[1.5,1.15,.85,.55].forEach((e,r)=>{let i=new $().paint(t[r]).lathe([[0,.9*e],[.5*e,1.2*e],[1.6*e,1.1*e],[2.2*e,.75*e]],14).ball(0,2.7*e,0,.85*e,.85*e,.85*e,14).paint(0xf7e2cf).ball(0,2.7*e,-.35*e,.6*e,.6*e,.55*e,12).paint(0xf7e9b8).ball(0,1.1*e,-.75*e,.7*e,.7*e,.5*e,10).paint(0xe0332f).ball(0,1.15*e,-1.2*e,.25*e,.25*e,.1*e,8);a2(i,.22*e,2.8*e,-.84*e,.1*e),n.push({kit:i,at:[-3.6+r*2.6-r*r*.18,0,0],move:(e,t)=>void(e.rotation.z=Math.sin(t*2+r)*.08)})}),n.push({kit:e.paint(9067052).box(-.4,.05,0,9.4,.1,3.6)}),{name:`Steckpuppen-Familie`,r:4.8,size:.55,parts:n}},uboot:function(){let e=new $().paint(0xffd21f).tube([[-3,.1,0],[-2.6,.8,0],[-1.4,1.25,0],[1.4,1.25,0],[3,.4,0]],16).lathe([[.9,.8],[2.2,.7],[2.2,0]],12).paint(0xe0332f).fin([-.2,2,1.2],[1.6,2.5,.8],.12).fin([.2,2,1.2],[-1.6,2.5,.8],.12).rod([.2,2.2,0],[.2,3.6,0],.09).rod([.2,3.6,0],[.2,3.6,-.6],.09);for(let t=0;t<3;t++)for(let n of[-1,1])e.paint(0xc89b3c).torus(n*1.2,.1,-1.2+t*1.2,.34,.08,`x`,12,5).paint(8376560,2).ball(n*1.16,.1,-1.2+t*1.2,.12,.3,.3,8);let t=new $().paint(0xc89b3c);for(let e=0;e<3;e++)t.panel([0,0,0],[Math.cos(e*2.1)*.9,Math.sin(e*2.1)*.9,.1],[Math.cos(e*2.1+.5)*.9,Math.sin(e*2.1+.5)*.9,-.1],[0,.05,0],[0,0,.06]);return{name:`U-Boot in der Regentonne`,r:3.8,size:.6,parts:[{kit:new $().paint(0x9ba4ab).lathe([[0,3.6],[.9,3.6],[.9,3.4]],20).paint(5748444,2).lathe([[.7,3.4],[.71,0]],20)},{kit:e,at:[0,1.6,0],move:(e,t)=>{e.position.y=1.5+Math.sin(t*1.2)*.3,e.rotation.x=Math.sin(t*1.2+1)*.06}},{kit:t,at:[0,1.6,3.1],move:(e,t)=>void(e.rotation.z=t*9)}]}}},u2=Object.keys(l2);u2.length;var d2=620,f2=85,p2=class{single;world;group=new ai;caption=``;found=new Set;onFound=()=>{};limit=24;reach=4.5;places;kinds=[];cleaners;near=[];toys=new Map;settled=new Set;hits=[];fleets;time=0;scan=0;until=0;hintAt=0;hinted=-1;v=new K;constructor(e,t,n,r){this.single=t,this.world=r,this.cleaners=e.arrays.cleaners,this.places=e.arrays.roofs;let i=[];for(let e=0;e<this.places.length;e+=4){if(!i.length){i=[...u2];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}}this.kinds.push(i.pop())}let a=this.cleaners.length/7;this.fleets=[function(){let e=new $().paint(0xd9dde0).box(0,.08,0,5.4,.16,1).paint(0xffb400).box(0,.35,-.5,5.4,.4,.05).box(0,.35,.5,5.4,.4,.05);e.paint(0xc8ccd0);for(let t of[-2.65,0,2.65])for(let n of[-.5,.5])e.rod([t,.1,n],[t,1.15,n],.035);for(let t of[-.5,.5])e.rod([-2.65,1.15,t],[2.65,1.15,t],.035);for(let t of[-2.65,2.65])e.rod([t,1.15,.5],[t,2.3,0],.04).rod([t,1.15,-.5],[t,2.3,0],.04);for(let t of[-1.4,1.4])e.paint(0xffffff,1).box(t,1.25,.15,.5,.7,.3).paint(2569802).box(t-.13,.55,.15,.2,.8,.24).box(t+.13,.55,.15,.2,.8,.24),e.paint(0xd9a07c).ball(t,1.78,.15,.15,.18,.16,8).paint(0xffd400).ball(t,1.88,.15,.2,.14,.21,8);return e.paint(3112912).box(.1,.36,.1,.42,.4,.42).paint(0xf4fbff).ball(.1,.58,.1,.24,.13,.24,6),e}(),function(){let e=new $;for(let t of[-1.4,1.4])e.paint(0xffffff,1).rod([t+.22,1.5,.1],[t+.35,1.8,-.55],.07).paint(1382428).rod([t+.35,1.7,-.6],[t+.35,2.2,-.85],.03).box(t+.35,2.2,-.88,.7,.07,.07);return e.paint(0xeaf6ff).box(-1.05,2.05,-.95,.7,.2,.02).box(1.75,2.05,-.95,.7,.2,.02)}(),function(){let e=new $().paint(3816769);for(let t of[-2.65,2.65])e.rod([t,0,0],[t,1,0],.03);return e}(),function(){let e=new $().paint(0xd43a2a);for(let t of[-2.65,2.65])e.rod([t,.9,.05],[t,.9,2.6],.09).rod([t,0,2.2],[t,1,2.2],.09).box(t,.3,2.6,.6,.6,.6);return e}()].map(e=>new c_(e,n,a)),this.group.add(...this.fleets.map(e=>e.mesh))}settle(e){if(this.settled.has(e))return;this.settled.add(e);let t=this.places,n=e*4;for(let e=0;e<8;e++){this.v.set(t[n],t[n+1]+.5,t[n+2]),this.world.sphere(this.v,.55,this.hits);let e=this.hits.filter(e=>e.ny<.6),r=this.hits.filter(e=>e.ny>.9);for(let r of e)t[n]+=r.nx*(r.depth+.05),t[n+2]+=r.nz*(r.depth+.05);if(r.length?t[n+1]=Math.max(...r.map(e=>this.v.y-.55+e.depth)):!e.length&&this.v.y>this.world.ground(this.v.x,this.v.z)+.55&&(t[n+1]-=.45),!e.length&&r.length)break}}take(e){this.settle(e);let t=this.kinds[e],n=this.places,r=e*4,i=this.toys.get(t);if(!i){let e=l2[t]();this.toys.set(t,i={toy:e,geos:e.parts.map(e=>e.kit.build()),free:[]})}let a=i.free.pop();if(!a){let n=new ai,r=new ai;i.toy.parts.forEach((e,t)=>{let n=new _s(i.geos[t],this.single);e.at&&n.position.set(...e.at),n.renderOrder=1,r.add(n)}),n.add(r),this.group.add(n),a={spot:e,id:t,toy:i.toy,scale:(i.toy.size??.5)/2/i.toy.r,group:n,mesh:r},n.scale.setScalar(a.scale)}return a.spot=e,a.group.visible=!0,a.group.position.set(n[r],n[r+1],n[r+2]),a.group.rotation.y=e*2.4,a}update(e,t,n){this.time+=e,--this.scan<=0&&(this.scan=12,this.select(t));for(let e of this.near)e.toy.move?.(e.mesh,this.time),e.toy.parts.forEach((t,n)=>t.move?.(e.mesh.children[n],this.time));this.discover(t,n),this.clean(t)}select(e){let t=this.places,n=[];for(let r=0;r<t.length;r+=4){let i=t[r]-e.x,a=t[r+2]-e.z;if(Math.abs(i)>f2||Math.abs(a)>f2)continue;let o=Math.hypot(i,a,t[r+1]-e.y);o<f2&&n.push({spot:r/4,d:o})}n.sort((e,t)=>e.d-t.d).splice(this.limit);let r=new Map(n.map(e=>[e.spot,e.d]));for(let e=this.near.length-1;e>=0;e--){let t=this.near[e];r.has(t.spot)||(t.group.visible=!1,this.toys.get(t.id).free.push(t),this.near.splice(e,1))}let i=new Set(this.near.map(e=>e.spot));for(let e of n)i.has(e.spot)||this.near.push(this.take(e.spot));for(let e of this.near)for(let t of e.mesh.children)t.userData.d=r.get(e.spot);this.near.sort((e,t)=>r.get(e.spot)-r.get(t.spot))}discover(e,t){this.time>this.until&&(this.caption=``);let n=this.near.find(e=>!this.found.has(e.id));if(!n)return;this.v.copy(n.group.position).sub(e);let r=this.v.length();r>this.reach||(-this.v.x*Math.sin(t)-this.v.z*Math.cos(t))/r<.3?r<32&&!this.caption&&this.time>this.hintAt&&n.spot!==this.hinted&&(this.hinted=n.spot,this.hintAt=this.time+25,this.caption=`Hier auf dem Dach ist etwas versteckt`,this.until=this.time+4):(this.found.add(n.id),this.caption=`Entdeckt: ${n.toy.name} (${this.found.size} von ${u2.length})`,this.until=this.time+5,this.onFound(this.found))}touch(e,t,n){for(let r of this.near){let i=r.toy.r*r.scale*.8;this.v.copy(e).sub(r.group.position),this.v.y-=i;let a=this.v.length(),o=i+t-a;o>0&&a>.01&&n.push({depth:o,nx:this.v.x/a,ny:this.v.y/a,nz:this.v.z/a})}}clean(e){let t=this.cleaners,[n,r,i,a]=this.fleets,o=0;for(let s=0;s<t.length;s+=7){let c=t[s],l=t[s+1],u=t[s+2]+8,d=t[s+3];if(Math.abs(c-e.x)>d2||Math.abs(l-e.z)>d2)continue;let f=d-6-u,p=Math.max(1,Math.floor(f/3.6)),m=s/7,h=(this.time+m*137)/10,g=Math.floor(h),_=Math.max(0,(h-g-.7)/.3),v=e=>{let t=e%(2*p);return t<p?t:2*p-t},y=_*_*(3-2*_),b=d-6-(v(g)*(1-y)+v(g+1)*y)*3.6,x=t[s+4],S=t[s+5],C=Math.sin(m*5.3)*(t[s+6]/2-4),w=c+x*1.05-S*C,T=l+S*1.05+x*C,E=_>0?0:Math.sin(this.time*2.6+m)*.42,D=(e,t,n,r)=>{e.at.set([w+S*t,n,T-x*t,1],o*4),e.dir.set([-x,0,-S,r],o*4),e.tint.set(m%2?[.9,.24,.02,0]:[.02,.3,.75,0],o*4)};D(n,0,b,1),D(r,E,b,1),D(i,0,b+2.3,d+.9-b-2.3),D(a,0,d,1),o++}for(let e of this.fleets)e.count=o}},m2=.1,h2=.2,g2=700,_2=165,v2=42,y2=1.45,b2=16;function x2(e,t,n){return S2(e,[[t,.166,.12],[1.08,.152,.108],[1.22,.172,.12],[1.33,.188,.118],[1.395,.18,.098],[1.44,.115,.076],[1.48,.058,.056]],n)}function S2(e,t,n=1){for(let r=0;r+1<t.length;r++)for(let i=0;i<14;i++){let a=(e,r)=>[Math.cos(r/14*Math.PI*2)*t[e][1]*n,t[e][0],Math.sin(r/14*Math.PI*2)*t[e][2]*n];e.quad(a(r,i+1),a(r,i),a(r+1,i),a(r+1,i+1))}return e}function C2(e,t,n){let r=new $;for(let t of[-.095,.095])r.paint(e,m2).rod([t,0,0],[t,.92,0],.09);r.paint(0xffffff,1).hull(.88,[.17,-.11,.11],1.44,[.2,-.11,.11]);for(let e of[-.22,.22])r.paint(0xffffff,1+h2).rod([e,.82,0],[e,1.42,0],.055);return r.paint(n).ball(0,1.62,0,.085,.13,.1,5).paint(t).ball(0,1.69,.02,.092,.09,.1,5)}var w2=[{skin:0xc98f6b,hair:2759184,legs:2042948,shoes:1710620,short:!0},{skin:0xe0ac8a,hair:7029795,legs:1381914,shoes:2759186,coat:9071176,long:!0,bag:2757906},{skin:0xd9a27c,hair:1709074,top:1843760,legs:1843760,shoes:921104},{skin:7029289,hair:788744,legs:1579293,shoes:0xc8c8c8,long:!0,bag:8003359,short:!0},{skin:0xe3b594,hair:0xb08a50,legs:0x9a8c6e,shoes:0xd8d8d4,shorts:!0,short:!0,cap:0x9c1c1c,pack:2572394},{skin:4860956,hair:657415,legs:2106412,shoes:0xb8b8b8,pack:1316120},{skin:0xd8a585,hair:3941394,legs:2763306,shoes:1708560,skirt:8002608,long:!0,short:!0},{skin:0xcf9a78,hair:9210502,legs:3947062,shoes:1840144,coat:2895670,hat:2499103},{skin:0xb77f58,hair:1051658,legs:3560828,shoes:0xe0e0dc,long:!0},{skin:0xdba888,hair:5913120,legs:5003836,shoes:4863268,cap:1780292,short:!0}],T2=[0xe8e6e0,0xd8d6d0,1316378,2303532,3817544,7107192,2373212,4876946,8133664,0xb0302a,2902580,0xb89058,0xd0a838,9063020,5016212,0xc8683c],E2=class e{ground;traffic;group=new ai;limit=0;list=[];pts;first;near=[];weight=[];centre=new K(1e9,0,0);ends=new Map;fine;far;constructor(t,n,r,i){this.ground=r,this.traffic=i,this.pts=t.arrays.walks,this.first=t.arrays.first;for(let t=0;t+1<this.first.length;t++)for(let n of[0,1]){let r=(n?this.first[t+1]-1:this.first[t])*2,i=e.key(this.pts[r],this.pts[r+1]),a=this.ends.get(i);a?a.push(t*2+n):this.ends.set(i,[t*2+n])}this.fine=w2.map(e=>new c_(function(e){let t=new $,n=(n=0)=>e.top===void 0?t.paint(0xffffff,1+n):t.paint(e.top,n);for(let n of[-.095,.095])e.shorts||e.skirt!==void 0?(t.paint(e.skin,m2).lathe([[.07,.04],[.3,.056],[.48,.05],[.66,.066]],8,n,.01),e.shorts&&t.paint(e.legs,m2).lathe([[.54,.095],[.88,.102]],8,n,0)):t.paint(e.legs,m2).lathe([[.06,.066],[.28,.066],[.48,.066],[.7,.085],[.9,.1]],8,n,.01),t.paint(e.shoes,m2).ball(n,.05,-.05,.05,.052,.135,8);e.skirt!==void 0&&t.paint(e.skirt).lathe([[.56,.23],[.8,.185],[1,.15]],10),e.coat===void 0?(S2(t.paint(e.skirt??e.legs),[[.8,.12,.09],[.85,.172,.118],[.95,.158,.112]]),x2(n(),.92,1)):(S2(t.paint(e.coat),[[.52,.225,.17],[.8,.2,.15],[.98,.18,.13]]),x2(t.paint(e.coat),.96,1.08));for(let r of[-.212,.212]){let i=()=>e.coat===void 0?n(h2):t.paint(e.coat,h2);e.short?(i().lathe([[1.17,.056],[1.33,.052]],9,r,0).ball(r*.95,1.33,0,.06,.066,.06,9),t.paint(e.skin,h2).lathe([[.86,.03],[1.1,.04],[1.2,.045]],7,r,0)):i().lathe([[.86,.038],[1.1,.046],[1.33,.052]],9,r,0).ball(r*.95,1.33,0,.06,.066,.06,9),t.paint(e.skin,h2).ball(r,.81,-.01,.03,.065,.045,6)}t.paint(e.skin).lathe([[1.4,.062],[1.47,.052],[1.58,.05]],8,0,.012).ball(0,1.645,-.01,.078,.112,.095,12),t.paint(e.skin).ball(0,1.632,-.1,.011,.02,.016,5);for(let n of[-.078,.078])t.paint(e.skin).ball(n,1.638,.005,.01,.026,.016,5);for(let n of[-.029,.029])t.paint(1511693).ball(n,1.656,-.092,.012,.006,.008,5).paint(e.hair).box(n,1.675,-.093,.03,.005,.01);return t.paint(9062978).box(0,1.592,-.091,.036,.007,.01),t.paint(e.hair).ball(0,1.69,.02,.087,.086,.097,12),e.long&&t.paint(e.hair).ball(0,1.56,.055,.088,.17,.06,8),e.hat!==void 0&&t.paint(e.hat).lathe([[1.7,.15],[1.712,.15],[1.715,.095],[1.81,.088],[1.82,0]],12,0,.005),e.cap!==void 0&&t.paint(e.cap).ball(0,1.71,.005,.095,.075,.108,10).box(0,1.695,-.135,.13,.014,.1),e.pack!==void 0&&t.paint(e.pack).hull(1,[.14,.11,.27],1.38,[.12,.11,.23]),e.bag!==void 0&&t.paint(e.bag).box(.3,.86,.02,.09,.24,.3).rod([.28,.98,.1],[.12,1.46,.02],.012).rod([.28,.98,-.06],[.12,1.46,-.02],.012),t.smooth(70)}(e),n,90)),this.far=[C2(1843760,1708556,0xc98f6b),C2(2896964,5913120,0xe0ac8a),C2(1513500,657415,7029289)].map(e=>new c_(e,n,300)),this.group.add(...this.fine.map(e=>e.mesh),...this.far.map(e=>e.mesh))}static key(e,t){return Math.floor(e/b2+600)*2048+Math.floor(t/b2+600)}gap(e){let t=this.first[e]*2,n=this.pts;return Math.hypot(n[t+2]-n[t],n[t+3]-n[t+1])}survey(e){this.centre.copy(e),this.near.length=this.weight.length=0;let t=0;for(let n=0;n+1<this.first.length;n++){let r=this.first[n],i=this.first[n+1]-1,a=(r+i>>1)*2;Math.hypot(this.pts[a]-e.x,this.pts[a+1]-e.z)>205||(t+=this.gap(n)*(i-r),this.near.push(n),this.weight.push(t))}}at={x:0,z:0,dx:0,dz:0};locate(e,t){let n=this.first[e],r=this.first[e+1]-n-1,i=this.gap(e),a=Math.max(0,Math.min(r-1,Math.floor(t/i))),o=(n+a)*2,s=this.pts,c=s[o+2]-s[o],l=s[o+3]-s[o+1],u=Math.hypot(c,l)||1,d=t/i-a;this.at.x=s[o]+c*d,this.at.z=s[o+1]+l*d,this.at.dx=c/u,this.at.dz=l/u}length(e){return this.gap(e)*(this.first[e+1]-this.first[e]-1)}spawn(e,t,n){for(let r=0;r<6&&this.near.length;r++){let r=Math.random()*this.weight[this.weight.length-1],i=0,a=this.weight.length-1;for(;i<a;){let e=i+a>>1;this.weight[e]<r?i=e+1:a=e}let o=this.near[i],s=Math.random()*this.length(o);this.locate(o,s);let c=Math.hypot(this.at.x-t.x,this.at.z-t.z);if(!(c>_2||n&&c<95))return e.path=o,e.s=s,e.way=Math.random()<.5?1:-1,e.goal=null,e.ox=e.oz=0,e.hx=this.at.dx*e.way,e.hz=this.at.dz*e.way,e.x=this.at.x-this.at.dz*e.side,e.z=this.at.z+this.at.dx*e.side,!0}return!1}create(){let e=Math.random()<.05;return{path:0,s:0,way:1,v:e?1.05:1.15+Math.random()*.5,side:(Math.random()-.5)*1.5,phase:Math.random()*6.28,look:Math.floor(Math.random()*w2.length),tall:e?.72:.94+Math.random()*.12,x:0,z:0,hx:0,hz:1,ox:0,oz:0,size:0,still:Math.random()<.08?20+Math.random()*60:0,goal:null,c:new Y(T2[Math.floor(Math.random()*T2.length)])}}onward(t){let n=this.pts,r=t.way>0?this.first[t.path+1]-1:this.first[t.path],i=n[r*2],a=n[r*2+1],o=null,s=0;for(let r=-2;r<=2;r++)for(let c=-2;c<=2;c++)for(let l of this.ends.get(e.key(i+r*b2,a+c*b2))??[]){let e=l>>1,r=l&1;if(e===t.path)continue;let c=(r?this.first[e+1]-1:this.first[e])*2,u=c+(r?-2:2),d=n[c]-i,f=n[c+1]-a,p=Math.hypot(d,f);if(p>30)continue;let m=this.gap(e),h=((n[u]-n[c])*t.hx+(n[u+1]-n[c+1])*t.hz)/m,g=p>3?(d*t.hx+f*t.hz)/p:0;if(h<-.3||g<-.3||p>9&&Math.max(Math.abs(d),Math.abs(f))/p<.9)continue;let _=(h>.7?3:1)/(4+p);s+=_,Math.random()*s<_&&(o=[n[c],n[c+1],e,r?-1:1])}o?t.goal=o:t.way=-t.way}update(e,t){let n=Math.hypot(t.x-this.centre.x,t.z-this.centre.z);this.limit&&n>40&&this.survey(t),n>400&&(this.list.length=0);let r=!this.list.length,i=t.y-this.ground(t.x,t.z),a=this.near.length&&i<160?Math.min(this.limit,g2,Math.round(this.weight[this.weight.length-1]/9)):0;for(let e=0;this.list.length<a&&e<(r?g2:4);e++){let e=this.create();this.spawn(e,t,!r)&&(r&&(e.size=1),this.list.push(e))}this.list.length>a&&(this.list.length=a);let o=Array(this.fine.length+this.far.length).fill(0);for(let n of this.list){e>0&&this.walk(n,e,t,i);let r=Math.hypot(n.x-t.x,n.z-t.z,i)<v2&&o[n.look]<90?n.look:this.fine.length+n.look%3,a=r<this.fine.length?this.fine[r]:this.far[r-this.fine.length];if(r>=this.fine.length&&o[r]>=300)continue;let s=o[r]++*4,c=n.x+n.ox,l=n.z+n.oz;a.at.set([c,this.ground(c,l),l,n.size*n.tall],s),a.dir.set([n.hx,0,n.hz,1],s),a.tint.set([n.c.r,n.c.g,n.c.b,n.still>0?-1:n.phase],s)}[...this.fine,...this.far].forEach((e,t)=>e.count=o[t])}walk(e,t,n,r){let i=Math.hypot(e.x-n.x,e.z-n.z);if(i>185){this.spawn(e,n,!0)&&(e.size=0);return}e.size=Math.min(1,e.size+t*1.5);let a=0,o=0;if(r<4&&i<3.5){let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r)||1;a=t/i*(3.5-i),o=r/i*(3.5-i)}let s=1-Math.exp(-t*4),c,l;if(e.ox+=(a-e.ox)*s,e.oz+=(o-e.oz)*s,e.still>0){e.still-=t;return}if(e.goal){let[n,r,i,a]=e.goal,o=n-e.x,s=r-e.z,u=Math.hypot(o,s);if(u<.5+Math.abs(e.side)){e.goal=null,e.path=i,e.way=a,e.s=a>0?0:this.length(i);return}if(u>9&&this.traffic.light(Math.abs(o)>Math.abs(s),e.z)!==0&&!this.crossing.has(e)){e.still=.4+Math.random()*.6;return}u>9?this.crossing.add(e):this.crossing.delete(e),c=e.x+o/u*e.v*t*1.1,l=e.z+s/u*e.v*t*1.1}else{if(e.s+=e.way*e.v*t,e.s<0||e.s>this.length(e.path)){e.s=Math.max(0,Math.min(this.length(e.path),e.s)),this.onward(e);return}this.locate(e.path,e.s);let n=this.at.x-this.at.dz*e.side,r=this.at.z+this.at.dx*e.side,i=n-e.x,a=r-e.z,o=Math.hypot(i,a),s=o>e.v*t*1.6?e.v*t*1.6/o:1;c=e.x+i*s,l=e.z+a*s,Math.random()<t*.004&&(e.still=3+Math.random()*12)}let u=c-e.x,d=l-e.z,f=Math.hypot(u,d);if(e.x=c,e.z=l,e.phase=(e.phase+f/(y2*e.tall)*Math.PI*2)%(Math.PI*2),f<1e-4)return;let p=1-Math.exp(-t*6);e.hx+=(u/f-e.hx)*p,e.hz+=(d/f-e.hz)*p;let m=Math.hypot(e.hx,e.hz)||1;e.hx/=m,e.hz/=m}crossing=new WeakSet;clear(){this.list.length=0;for(let e of[...this.fine,...this.far])e.count=0}},e4=class{max;mesh;at;tint;vel;life;base;next=0;geo=new lo;constructor(e,t=170){this.max=t,this.at=new Float32Array(t*4),this.tint=new Float32Array(t*4),this.vel=new Float32Array(t*3),this.life=new Float32Array(t*5).fill(1),this.base=new Float32Array(t*4),this.geo.setAttribute(`position`,new X(new Float32Array(t*3),3)),this.geo.setAttribute(`aAt`,new X(this.at,4).setUsage(pt)),this.geo.setAttribute(`aTint`,new X(this.tint,4).setUsage(pt)),this.mesh=new ac(this.geo,function(e){return new tl({uniforms:{...e,uPixels:{value:1e3}},transparent:!0,depthWrite:!1,vertexShader:`
      ${py}
      uniform float uPixels;
      in vec4 aAt, aTint; // Ort und Durchmesser, Farbe und Deckkraft
      out vec4 vTint;
      out vec3 vWorld;
      out float vSeed;
      void main() {
        vec4 p = viewMatrix * vec4(aAt.xyz, 1.0);
        gl_Position = projectionMatrix * p;
        gl_PointSize = min(aAt.w * projectionMatrix[1][1] * uPixels * 0.5 / max(-p.z, 0.05), 900.0);
        vec2 l = cityLight(aAt.xyz, vec3(0.0));
        vTint = vec4(aTint.rgb * (max(aTint.r, max(aTint.g, aTint.b)) > 1.5 ? 1.0 : 0.55 + 1.5 * l.x + 0.45 * l.y), aTint.a);
        vWorld = aAt.xyz;
        vSeed = float(gl_VertexID) * 0.37;
      }`,fragmentShader:`
      ${fy}
      uniform sampler2D uNoise;
      in vec4 vTint;
      in vec3 vWorld;
      in float vSeed;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float n = texture(uNoise, q * 0.45 + vSeed).r * 0.6 + texture(uNoise, q * 1.3 + vSeed * 2.0).r * 0.4;
        float a = smoothstep(0.5, 0.12, length(q) + (n - 0.45) * 0.38) * vTint.a;
        if (a < 0.004) discard;
        vec3 col = vTint.rgb * (0.7 + 0.6 * n) * (1.1 - 0.5 * q.y);
        gl_FragColor = vec4(haze(col, vWorld - cameraPosition), a);
        ${my}
      }`})}(e)),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=20,this.mesh.onBeforeRender=(e,t,n)=>{let r=n.viewport;this.mesh.material.uniforms.uPixels.value=r?r.w:e.domElement.height,this.mesh.material.uniformsNeedUpdate=!0}}add(e,t,n,r,i,a,o,s,c,l,u=0){let d=this.next;this.next=(d+1)%this.max,this.at.set([e.x,e.y,e.z,s],d*4),this.vel.set([t,n,r],d*3),this.base.set([i.r*(1+o*5),i.g*(1+o*5),i.b*(1+o*5),a],d*4),this.life.set([0,l,s,c,u],d*5),this.mesh.visible=!0}update(e){if(!this.mesh.visible||e<=0)return;let t=0;for(let n=0;n<this.max;n++){let r=n*5,i=(this.life[r]+=e)/this.life[r+1];if(i>=1){this.at[n*4+3]=0;continue}t++;let a=Math.exp(-e*1.7);for(let t=0;t<3;t++)this.vel[n*3+t]*=a,this.at[n*4+t]+=this.vel[n*3+t]*e;this.at[n*4+1]+=this.life[r+4]*e,this.at[n*4+3]=this.life[r+2]+(this.life[r+3]-this.life[r+2])*Math.sqrt(i),this.tint.set([this.base[n*4],this.base[n*4+1],this.base[n*4+2],this.base[n*4+3]*Math.min(1,i*12)*(1-i)**1.3],n*4)}this.mesh.visible=t>0;for(let e of[`aAt`,`aTint`])this.geo.getAttribute(e).needsUpdate=!0}},t4=[[function(){let e=new $().paint(3948611);for(let t of[-1.4,1.4])for(let n of[-.9,.9])e.box(t,.2,n,.12,.4,.12);e.paint(0x9ba0a2).box(0,1.5,0,3.2,2.2,2.2);for(let t=0;t<9;t++)for(let n of[-1,1])e.paint(t%2?5527900:8093827).box(0,.62+t*.13,n*1.11,2.9,.07,.05);e.paint(8225413).box(0,2.14,0,3.26,.08,2.26).box(1.62,1.2,0,.08,1.2,.7),e.paint(9212308).lathe([[2.6,.95],[3.05,1]],18).paint(1382426).lathe([[2.62,.9],[2.66,0]],18),e.paint(5988451);for(let t=0;t<4;t++)e.rod([0,2.86,0],[Math.cos(t*1.571)*.86,2.84,Math.sin(t*1.571)*.86],.06);return e.paint(7238775).lathe([[3.02,.94],[3.05,1]],18).rod([-1.5,.5,-1.25],[-1.5,.1,-3],.09),e},300,160,1.6,3,1.1],[function(){let e=new $().paint(3093044).box(-.55,.06,0,.12,.12,1.1).box(.55,.06,0,.12,.12,1.1);e.paint(0xb3b1a8).box(0,.66,0,1.5,1.08,1.05).paint(0x9a988f).box(0,1.215,0,1.54,.04,1.09);for(let t=0;t<7;t++)e.paint(t%2?3422266:7172205).box(-.2,.3+t*.12,-.53,.95,.07,.02);e.paint(1711391).lathe([[1.24,.42],[1.245,0]],14).paint(6251622).torus(0,1.26,0,.42,.025,`y`,14,5);for(let t=0;t<3;t++)e.rod([Math.cos(t*1.05)*.42,1.27,Math.sin(t*1.05)*.42],[-Math.cos(t*1.05)*.42,1.27,-Math.sin(t*1.05)*.42],.012);return e.paint(7829882).rod([.6,.3,.52],[.6,.12,1.1],.03).rod([.6,.12,1.1],[.6,.02,1.6],.03)},170,200,.75,1.25,.53],[()=>new $().paint(9409686).lathe([[0,.3],[.06,.3],[.08,.17],[.5,.17]],12).paint(0xa9adae).lathe([[.48,.32],[.56,.34],[.7,.24],[.76,0]],14).paint(5001298).lathe([[.48,.32],[.49,.1]],12),90,140,.3,.75,.3],[()=>new $().paint(3816509).lathe([[0,.2],[.05,.12],[.06,.065],[.85,.065],[.86,.045]],9).lathe([[0,.16],[.04,.1],[.05,.05],[.5,.05],[.51,.035]],9,.55,.2),80,120,.1,.8,.1],[function(){let e=new $().paint(8751242).box(0,.17,0,2,.34,1.4),t=[-.94,.34,-.64],n=[.94,.34,-.64],r=[.94,.34,.64],i=[-.94,.34,.64],a=[-.94,.78,0],o=[.94,.78,0];e.paint(3753804,2).quad(a,o,n,t).quad(o,a,i,r).tri(t,i,a).tri(r,n,o).paint(7106674).rod(a,o,.03);for(let t of[-.94,-.31,.31,.94])e.rod([t,.35,-.65],[t,.79,0],.022).rod([t,.35,.65],[t,.79,0],.022);return e},150,90,1,.6,.7],[function(){let e=new $().paint(3881528),t=[[-1.25,-1.25],[1.25,-1.25],[1.25,1.25],[-1.25,1.25]];t.forEach(([n,r],i)=>{let[a,o]=t[(i+1)%4];e.rod([n,0,r],[n,3.4,r],.1).rod([n,.25,r],[a,3.1,o],.035).rod([a,.25,o],[n,3.1,r],.035).rod([n,3.35,r],[a,3.35,o],.1).box(n,.06,r,.4,.12,.4)}),e.paint(5063992).box(0,3.5,0,3.3,.14,3.3);let n=[6967616,6047286,7625034,6574143,8020818];for(let t=0;t<34;t++){let r=t/34*Math.PI*2,i=(t+1)/34*Math.PI*2,a=1.75,o=1.68;e.paint(n[t*7%5]).quad([Math.cos(i)*a,3.57,Math.sin(i)*a],[Math.cos(r)*a,3.57,Math.sin(r)*a],[Math.cos(r)*o,7,Math.sin(r)*o],[Math.cos(i)*o,7,Math.sin(i)*o])}e.paint(3354669);for(let t=0;t<8;t++)e.torus(0,3.8+t*t*.012+t*.36,0,1.755-t*.008,.022,`y`,26,4);e.paint(5657681).lathe([[6.95,1.92],[7,1.92],[8.15,.12],[8.3,0]],24).paint(3881528).rod([0,0,0],[0,3.5,0],.12);for(let t of[-.2,.2])e.rod([t,0,1.95],[t,7.1,1.85],.025);for(let t=0;t<18;t++)e.rod([-.2,.4+t*.37,1.94],[.2,.4+t*.37,1.94],.015);return e},420,90,1.7,7.6,1.7],[function(){let e=new $().paint(8159362).rod([0,0,0],[0,2.6,0],.03).rod([0,.7,0],[0,.85,-.22],.025);e.paint(0xc9cbca).ball(0,.92,-.26,.36,.36,.07,14).paint(6053986).rod([0,.62,-.28],[0,.88,-.68],.015).box(0,.88,-.7,.07,.07,.12),e.paint(0x9a9ea0).rod([0,2.5,-.7],[0,2.5,.7],.015);for(let t=0;t<7;t++)e.rod([-.5+t*.04,2.5,-.6+t*.2],[.5-t*.04,2.5,-.6+t*.2],.009);return e},110,50,.1,1.2,.1],[function(){let e=new $().paint(8148037).box(0,1.25,0,2.7,2.5,3.3).paint(9276035).box(0,2.56,0,2.95,.14,3.55).paint(3882560).box(0,2.66,0,2.7,.06,3.3);return e.paint(5002583).box(.3,1.05,-1.66,.95,2.1,.05).paint(2895922).box(.3,2.14,-1.67,1.1,.1,.07).box(-.02,1.02,-1.7,.05,.14,.05).paint(0xd8d4c0).box(.3,2.32,-1.72,.2,.14,.14),e.paint(2107436,2).box(1.36,1.5,.5,.03,.8,.7).paint(0x9b978e).box(1.37,1.06,.5,.08,.07,.85),e},320,140,1.35,2.6,1.65],[function(){let e=new $;for(let t=0;t<5;t++)e.paint(t%2?0xa0a5a7:9870237).box(0,.68,-2+t,.72,.56,.99).paint(8291205).box(0,.68,-1.5+t,.8,.64,.05);e.paint(9870237).box(0,.42,2.72,.72,.84,.5).box(0,1.2,-2.2,.72,.6,.6).paint(2435114).box(0,1.22,-2.51,.6,.46,.02).paint(0x9a9fa1).box(0,1.55,-2.35,.9,.05,1),e.paint(4474954);for(let t of[-1.5,.5])for(let n of[-.42,.42])e.rod([n,0,t],[n,.5,t],.03);return e},200,130,.36,1.1,2.6]],n4=40,r4=class e{ground;group=new ai;steam;parts;stacks;cells=t4.map(()=>new Map);fleets=[];chimneys;last=new K(1e9,0,0);open=[];wait=0;v=new K;white=new Y(0xdfe2e4);on=!1;constructor(t,n,r,i){this.ground=i,this.parts=t.arrays.roofs,this.stacks=t.arrays.steam;for(let t=0;t<this.parts.length;t+=4){let n=this.cells[Math.floor(this.parts[t+3])],r=e.key(this.parts[t],this.parts[t+2]),i=n.get(r);i?i.push(t):n.set(r,[t])}this.fleets=t4.map(([e,,t])=>new c_(e().smooth(35),n,t)),this.chimneys=new c_(function(){let e=new $().paint(3815994).lathe([[0,.46],[.08,.46],[.12,.34]],16);for(let t=0;t<6;t++)e.paint(t%2?0xe4e2da:0xd9541a).lathe([[.1+t*.42,.31],[.52+t*.42,.31]],16);return e.paint(1776411).lathe([[2.6,.31],[2.61,.26],[2.3,.26]],16)}().smooth(35),n,12),this.steam=new e4(r,150),this.group.add(...this.fleets.map(e=>e.mesh),this.chimneys.mesh,this.steam.mesh)}static key(e,t){return Math.floor(e/n4+500)*1024+Math.floor(t/n4+500)}gather(t){this.last.copy(t),t4.forEach(([,n,r],i)=>{let a=Math.ceil(n/n4),o=[],s=this.fleets[i];for(let r=-a;r<=a;r++)for(let s=-a;s<=a;s++)for(let a of this.cells[i].get(e.key(t.x+r*n4,t.z+s*n4))??[]){let e=Math.hypot(this.parts[a]-t.x,this.parts[a+1]-t.y,this.parts[a+2]-t.z);e<n&&o.push({o:a,d:e})}o.sort((e,t)=>e.d-t.d).splice(r),o.forEach(({o:e},t)=>{let n=this.parts[e+3]%1*8*Math.PI/2;s.at.set([this.parts[e],this.parts[e+1],this.parts[e+2],1],t*4),s.dir.set([Math.sin(n),0,-Math.cos(n),1],t*4)}),s.count=o.length}),this.open.length=0;for(let e=0;e<this.stacks.length;e+=2)Math.hypot(this.stacks[e]-t.x,this.stacks[e+1]-t.z)<260&&this.open.push(e);this.open.sort((e,n)=>Math.hypot(this.stacks[e]-t.x,this.stacks[e+1]-t.z)-Math.hypot(this.stacks[n]-t.x,this.stacks[n+1]-t.z)).splice(6),this.open.forEach((e,t)=>{let n=this.stacks[e],r=this.stacks[e+1];this.chimneys.at.set([n,this.ground(n,r),r,1],t*4),this.chimneys.dir.set([0,0,-1,1],t*4)}),this.chimneys.count=this.open.length}update(e,t){if(this.group.visible=this.on,this.on){if(this.last.distanceToSquared(t)>100&&this.gather(t),(this.wait-=e)<=0){this.wait=.2;for(let e of this.open){let t=this.stacks[e],n=this.stacks[e+1];this.v.set(t,this.ground(t,n)+2.75,n),this.steam.add(this.v,.5+Math.random()*.5,2.4+Math.random(),-.3+Math.random()*.6,this.white,.4,0,.5,4.6+Math.random()*1.5,4.2,.75)}}this.steam.update(e)}}touch(t,n,r){this.on&&t4.forEach(([,,,i,a,o],s)=>{if(s!==2&&s!==3&&s!==6){for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)if(!c&&!l||e.key(t.x+c*4,t.z+l*4)!==e.key(t.x,t.z))for(let u of this.cells[s].get(e.key(t.x+c*4,t.z+l*4))??[]){let e=Math.round(this.parts[u+3]%1*8)%2,s=e?o:i,c=e?i:o,l=t.x-this.parts[u],d=t.y-this.parts[u+1],f=t.z-this.parts[u+2],p=s+n-Math.abs(l),m=c+n-Math.abs(f),h=a+n-d;p<=0||m<=0||h<=0||d<-1||(h<=p&&h<=m?r.push({depth:h,nx:0,ny:1,nz:0}):p<=m?r.push({depth:p,nx:Math.sign(l),ny:0,nz:0}):r.push({depth:m,nx:0,ny:0,nz:Math.sign(f)}))}}})}},i4=24,a4=56,o4=4,s4=9,c4=190,l4=340,u4=10,d4=50,f4=[0xe02424,0xf7c313,2060256,2271301,0xf25aa3,0xf47a1c,0xf4f4f0,8011728],p4={drohne:[[-.07,-.12,-.2],[.07,-.12,-.2]],f16:[[-.75,.45,-3.2]],doppeldecker:[[-.24,.78,-1.9],[.24,.78,-1.9]]},m4=()=>{let e=new $().paint(0xe9ebec).tube([[-1.15,.1],[1.25,.1]],10).paint(0xc4201c).tube([[-1.6,0],[-1.45,.05],[-1.15,.1]],10);e.paint(3356476).tube([[-.5,.104],[-.38,.104]],10).tube([[1.25,.1],[1.26,0]],10),e.paint(0x9aa1a8);for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])for(let[r,i,a]of[[.85,.42,.24],[-.6,.25,.14]])e.panel([t*.09,n*.09,r],[t*(.09+a),n*(.09+a),r+i*.55],[t*(.09+a),n*(.09+a),r+i],[t*.09,n*.09,r+i],[n*.02,t*.02,0]);return e.paint(0xff9430,3).tube([[1.27,.09],[1.75,.24],[3.4,0]],9).paint(0xfff0c0,3).tube([[1.27,.06],[1.7,.13],[2.5,0]],7)},h4=class{world;sky;puffs;group=new ai;limit=a4;score=0;gain=0;gainFor=0;onShot=()=>{};onPop=()=>{};onAttack=()=>{};onLaunch=()=>{};shots=[];balloons=[];missiles=[];angry=[];tracers;bunch;rockets;ring;target=null;look=0;load=0;hot=0;gun=0;next=0;last=null;clock=0;hits=[];c=new Y;a=new K;b=new K;o=new K;dir=new K;constructor(e,t,n,r){this.world=t,this.sky=n,this.puffs=r,this.tracers=new c_(new $().paint(0xffa52e,3).tube([[-1.3,0],[-1,.075],[.4,.055],[1.7,0]],5).paint(0xfff2c8,3).tube([[-1.36,0],[-1.05,.085],[-.6,0]],5),e,i4),this.bunch=new c_(function(){let e=[[-1.3,0],[-1.26,.09],[-1.17,.035]];for(let t=1;t<=9;t++){let n=t/9*Math.PI,r=-Math.cos(n);e.push([r<0?r*1.14:r,Math.sin(n)*(r<0?1-.1*r*r:1)])}e[e.length-1][1]=0;let t=new $().paint(0xffffff,1).lathe(e,14).smooth(70);t.paint(0xe8e4da).rod([0,-1.28,0],[.05,-2.3,.03],.012).rod([.05,-2.3,.03],[-.02,-3.4,-.03],.012),t.paint(0xffe890,4);for(let e of[-1,1])for(let n=0;n<10;n++){let r=t=>{let n=t/10*Math.PI*2,r=t%2?.2:.5,i=Math.sin(n)*r,a=Math.cos(n)*r;return[i*e,a,e*(Math.sqrt(Math.max(0,1-i*i-a*a))+.02)]};t.tri([0,0,e*1.02],r(n+1),r(n))}return t}(),e,a4),this.rockets=new c_(m4(),e,o4);for(let e=0;e<i4;e++)this.shots.push({on:!1,pos:new K,dir:new K,speed:0,far:0,goal:null});for(let e=0;e<a4;e++)this.balloons.push({on:!1,home:new K,pos:new K,r:1,color:0,gold:!1,age:0,phase:0});let i=[],a=(e,t,n,r,a)=>{for(let o=0;o<a;o++){let s=n+(r-n)*o/a,c=n+(r-n)*(o+1)/a,l=(e,t)=>[Math.cos(t)*e,Math.sin(t)*e,0];i.push(...l(e,s),...l(t,s),...l(t,c),...l(e,s),...l(t,c),...l(e,c))}};for(let e=0;e<4;e++)a(.88,1,e*Math.PI/2+.22,(e+1)*Math.PI/2-.22,8);a(0,.07,0,Math.PI*2,8);let o=new lo().setAttribute(`position`,new Sa(i,3));this.ring=new _s(o,new Eo({transparent:!0,depthTest:!1,depthWrite:!1,side:2})),this.ring.frustumCulled=!1,this.ring.visible=!1,this.ring.renderOrder=90,this.group.add(this.tracers.mesh,this.bunch.mesh,this.rockets.mesh,this.ring),this.bunch.mesh.userData.d=60,this.draw()}clear(){this.calm();for(let e of this.shots)e.on=!1;for(let e of this.balloons)e.on=!1;this.last=this.target=null,this.ring.visible=!1,this.draw()}calm(){this.missiles.length=this.angry.length=0,this.rockets.count=0}begin(){this.score=this.gain=this.gainFor=0}get danger(){return this.missiles.length+this.angry.length>0}update(e,t,n,r,i,a){if(e<=0)return;this.clock+=e,this.gainFor=Math.max(0,this.gainFor-e);let o=t.state!==`crashed`;i?(this.o.setFromMatrixPosition(n.matrixWorld),this.dir.set(0,0,-1).transformDirection(n.matrixWorld)):(this.o.copy(t.pos),this.dir.set(0,0,-1).applyQuaternion(t.quat)),this.float(e,t),((this.look-=e)<=0||!this.valid(this.target))&&(this.look=.1,this.target=o?this.seek(a):null),this.load=Math.max(0,this.load-e),this.hot=Math.max(0,this.hot-e),r&&o&&t.state===`flying`&&this.load<=0&&(this.load=1/s4,this.hot=1.5,this.fire(t)),this.fly(e),this.chase(e,t),this.draw(),this.mark(n,o&&t.state===`flying`,t.craft.plane!==null)}float(e,t){let n=t.craft.plane!==null,r=(n?380:260)+t.speed*2.2,i=3;for(let a=0;a<a4;a++){let o=this.balloons[a];if(o.on){o.age+=e,o.home.y+=e*.25;let n=this.clock*.5+o.phase;o.pos.set(o.home.x+Math.sin(n)*.8,o.home.y+Math.sin(n*1.7)*.35,o.home.z+Math.cos(n*.8)*.8);let i=o.pos.distanceTo(t.pos);a>=this.limit||i>r*1.4?o.on=!1:i<o.r+t.craft.radius&&t.state!==`crashed`&&this.pop(o,t.pos)}else a<this.limit&&i>0&&this.clock>this.next&&(i--,o.r=(n?1.7:.95)*(.85+Math.random()*.4),this.seat(o,t,r)&&(o.on=!0,o.age=0,o.phase=Math.random()*20,o.gold=Math.random()<.09,o.color=o.gold?0xf0b020:f4[Math.floor(Math.random()*f4.length)],this.last=o))}}seat(e,t,n){let r=e.home,i=this.last;if(i?.on&&Math.random()<.5){let t=Math.random()*Math.PI*2,n=(e.r+i.r)*1.15;if(r.set(i.home.x+Math.cos(t)*n,i.home.y+(Math.random()-.4)*2.4*e.r,i.home.z+Math.sin(t)*n),this.balloons.some(t=>t.on&&t.home.distanceTo(r)<(t.r+e.r)*1.02))return!1}else{let e=t.heading+(Math.random()<.66?(Math.random()-.5)*2.2:Math.random()*Math.PI*2),i=n*(.13+.87*Math.random()**.8),a=t.pos.x-Math.sin(e)*i,o=t.pos.z-Math.cos(e)*i,s=this.sky.roofs.at(a,o);r.set(a,Math.max(this.world.ground(a,o)+7,s?s+6:0,t.pos.y-25+Math.random()*70),o)}return this.world.sphere(r,e.r+2.2,this.hits,!0),!this.hits.length&&(e.pos.copy(r),!0)}pop(e,t){e.on=!1;let n=e.gold?d4:u4;this.score+=n,this.gain=this.gainFor>0?this.gain+n:n,this.gainFor=1.4,this.next=this.clock+.6,this.c.setHex(e.color);for(let t=0;t<9;t++){let t=this.a.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(e.r*7);this.puffs.add(e.pos,t.x,t.y,t.z,this.c,.85,0,e.r*.35,e.r*.9,.45,-3)}this.onPop(n,e.pos.distanceTo(t))}place(e){return`craft`in e?e.group.position:e.pos}valid(e){return e!==null&&(`craft`in e?e.group.visible:e.on)}seek(e){let t=[],n=180/Math.PI,r=e=>{this.a.subVectors(e,this.o);let t=this.a.length();return{far:t,off:Math.acos(sn.clamp(this.a.dot(this.dir)/(t||1),-1,1))*n}};for(let n of this.balloons){if(!n.on)continue;let{far:i,off:a}=r(n.pos);i<l4&&a<e&&t.push({t:n,k:a*(1+i/250)*(n===this.target?.6:1)})}for(let e of this.sky.list){if(e.craft.launch)continue;let{far:i,off:a}=r(e.group.position);i<l4&&a<3+Math.atan(e.craft.long*.35/i)*n&&t.push({t:e,k:100+a})}t.sort((e,t)=>e.k-t.k);for(let{t:e}of t.slice(0,3))if(this.open(this.o,this.place(e)))return e;return null}open(e,t){let n=Math.ceil(e.distanceTo(t)/2.8);for(let r=1;r<n;r++)if(this.b.lerpVectors(e,t,r/n),!(this.sky.roofs.at(this.b.x,this.b.z)<this.b.y)&&(this.world.sphere(this.b,1.6,this.hits,!0),this.hits.length))return!1;return!0}fire(e){let t=this.shots.find(e=>!e.on);if(!t)return;let n=p4[e.craft.id];t.pos.set(...n[this.gun++%n.length]).applyQuaternion(e.quat).add(e.pos),t.goal=this.target,t.goal?this.a.copy(this.place(t.goal)):this.a.copy(this.o).addScaledVector(this.dir,160),t.dir.subVectors(this.a,t.pos).normalize(),t.speed=c4+Math.max(0,e.vel.dot(t.dir)),t.far=0,t.on=!0,this.onShot(e.craft.id)}fly(e){for(let t of this.shots){if(!t.on)continue;t.goal&&this.valid(t.goal)?t.dir.subVectors(this.place(t.goal),t.pos).normalize():t.goal=null;let n=t.speed*e,r=this.b.copy(t.pos);t.pos.addScaledVector(t.dir,n),t.far+=n;let i=!1;for(let e of this.balloons){if(!e.on)continue;let a=sn.clamp(this.a.subVectors(e.pos,r).dot(t.dir),0,n);if(!(this.a.copy(r).addScaledVector(t.dir,a).distanceToSquared(e.pos)>(e.r+.5)**2)){this.pop(e,this.o),i=!0;break}}if(!i){let e=this.sky.hit(r,t.pos);e&&(i=!0,this.spark(t.pos),this.provoke(e));for(let e=Math.ceil(n/2.6)-1;e>=0&&!i;e--){let r=this.a.copy(t.pos).addScaledVector(t.dir,-Math.min(e*2.6,n));this.sky.roofs.at(r.x,r.z)<r.y-1||(this.world.sphere(r,1.5,this.hits,!0),this.hits.length&&(i=!0,this.spark(r)))}!i&&t.pos.y<this.world.ground(t.pos.x,t.pos.z)+.3&&(i=!0,this.spark(t.pos))}(i||t.far>l4)&&(t.on=!1)}}spark(e){this.puffs.add(e,0,.6,0,this.c.setHex(0xffb050),.9,1,.3,.9,.18),this.puffs.add(e,0,.8,0,this.c.setHex(0xa9a196),.45,0,.4,2.2,.9,.4)}provoke(e){this.angry.some(t=>t.from===e)||this.missiles.some(t=>t.from===e)||this.missiles.length+this.angry.length>=o4||(this.angry.push({from:e,wait:.9}),this.onAttack(e.craft.name))}chase(e,t){for(let t=this.angry.length-1;t>=0;t--){let n=this.angry[t];if((n.wait-=e)>0)continue;this.angry.splice(t,1);let{group:r,craft:i,path:a}=n.from,o=r.position.clone();o.y-=i.body+.8,this.missiles.push({pos:o,dir:new K(a.dx,.05,a.dz).normalize(),speed:25,age:0,smoke:0,turn:Math.random()*6.3,from:n.from}),this.onLaunch()}let n=this.sky.roofs;for(let r=this.missiles.length-1;r>=0;r--){let i=this.missiles[r];i.age+=e,i.speed=Math.min(Math.max(95,t.speed*1.4+30),i.speed+80*e);let a=this.a.subVectors(t.pos,i.pos),o=a.length(),s=Math.hypot(a.x,a.z);if(t.state===`crashed`||o<i.speed*e+t.craft.radius+1){this.blast(t.state===`crashed`?i.pos:t.pos,t.craft.plane!==null),this.missiles.splice(r,1),t.state!==`crashed`&&t.shotDown(i.dir);continue}a.divideScalar(o);let c=3+i.age;if(i.age<.35)a.copy(i.dir);else if(s>30&&i.age<12){let e=(t.pos.x-i.pos.x)/s,r=(t.pos.z-i.pos.z)/s;for(let t=1;t<=6;t++){let o=Math.min(t*i.speed*.16,s-14),l=n.at(i.pos.x+e*o,i.pos.z+r*o)+9;l<i.pos.y+a.y*o||(a.set(e,Math.max(a.y,(l+4-i.pos.y)/o),r),c=9)}if(o>70){let t=Math.sin(i.age*4.2+i.turn)*.42;a.x-=r*t,a.z+=e*t,a.y+=Math.cos(i.age*4.2+i.turn)*.2}a.normalize()}else(o<60||i.age>=12)&&(c=16);o<22||i.age>14?i.dir.copy(a):i.dir.lerp(a,1-Math.exp(-e*c)),i.dir.lengthSq()<.01&&i.dir.copy(a),i.dir.normalize(),i.pos.addScaledVector(i.dir,i.speed*e),(i.smoke-=e)<=0&&(i.smoke=.026,this.b.copy(i.pos).addScaledVector(i.dir,-3.4),this.puffs.add(this.b,-i.dir.x*4,-i.dir.y*4,-i.dir.z*4,this.c.setHex(0xb9b5b0),.8,0,.8,4.4,2.6,.3))}}blast(e,t){let n=t?5:1.4,r=e=>(Math.random()-.5)*e;for(let t=0;t<9;t++)this.puffs.add(e,r(9*n),r(9*n),r(9*n),this.c.setHex(t%3?0xff9a2c:0xffe0a0),.95,1,.4*n,1.3*n,.4+Math.random()*.4,1);for(let t=0;t<8;t++)this.puffs.add(e,r(6*n),r(6*n),r(6*n),this.c.setHex(2762533),.6,0,.4*n,2*n,1.6+Math.random()*1.6,1.4)}draw(){let e=0;for(let t of this.shots)!t.on||t.far<1||(this.tracers.at.set([t.pos.x,t.pos.y,t.pos.z,sn.clamp(t.far/28,.12,2.4)],e*4),this.tracers.dir.set([t.dir.x+1e-4,t.dir.y,t.dir.z,1],e++*4));this.tracers.count=e,e=0;for(let t of this.balloons){if(!t.on)continue;let n=this.clock*.7+t.phase,r=Math.min(1,t.age/.9),i=t.phase+Math.sin(n*.4)*.6;this.c.setHex(t.color),this.bunch.at.set([t.pos.x,t.pos.y,t.pos.z,t.r*r*(2-r)],e*4),this.bunch.dir.set([Math.cos(i),Math.sin(n)*.12,Math.sin(i),1],e*4),this.bunch.tint.set([this.c.r,this.c.g,this.c.b,+!!t.gold],e++*4)}this.bunch.count=e,e=0;for(let t of this.missiles)this.rockets.at.set([t.pos.x,t.pos.y,t.pos.z,1.9],e*4),this.rockets.dir.set([t.dir.x+1e-4,t.dir.y,t.dir.z,1],e++*4);this.rockets.count=e}mark(e,t,n){let r=this.target,i=this.ring;if(i.visible=t&&(r!==null||n||this.hot>0),!i.visible)return;i.quaternion.setFromRotationMatrix(e.matrixWorld),this.a.setFromMatrixPosition(e.matrixWorld),r?i.position.copy(this.place(r)):i.position.copy(this.o).addScaledVector(this.dir,160);let a=i.position.distanceTo(this.a);i.scale.setScalar(r?Math.max(`craft`in r?Math.min(r.craft.long,14):r.r*1.55,a*.03):a*.022),i.material.color.setHex(r?`craft`in r?0xff3a20:0xffc21a:0xffffff).multiplyScalar(1.6),i.material.opacity=r?.95:.55}},g4=0xf0f0ec,_4=1776928,v4=9067052,y4=1317924;function b4(e,t,n,r=_4){let i=new $().paint(r);for(let r=0;r<t;r++){let a=r/t*Math.PI*2,o=Math.cos(a),s=Math.sin(a);i.panel([-s*n,o*n,-.03],[o*e-s*n*.6,s*e+o*n*.6,0],[o*e+s*n*.6,s*e-o*n*.6,0],[s*n,-o*n,.03],[0,0,.05])}return i}function x4(e,t,n){let r=new $().paint(2764081);for(let i=0;i<t;i++){let a=i/t*Math.PI*2,o=Math.cos(a),s=Math.sin(a);r.panel([-s*n,0,o*n],[o*e-s*n,0,s*e+o*n],[o*e+s*n,0,s*e-o*n],[s*n,0,-o*n],[0,.06,0])}return r}var S4=(e,t,n,...r)=>r.map((r,i)=>({kit:b4(e,t,e*.09),at:r,axis:`z`,rate:i%2?-n:n}));function C4(e,t,n,r,i,a,o){for(let s of[-1,1])e.paint(o).tube([[r,i*.9,n],[r+a*.25,i,n],[r+a,i*.62,n]],10,s*t),e.paint(789775).tube([[r+.05,0,n],[r+.06,i*.86,n]],10,s*t),e.paint(3816768).tube([[r+a,i*.6,n],[r+a*1.18,0,n]],8,s*t)}function w4(e,t,n,r,i,a){e.paint(2106925,2);for(let o of[-1,1])e.box(o*t,n,(r+i)/2,.06,a,i-r)}function T4(){let e=new $().paint(g4);return e.tube([[-35,.3,-.6],[-33,1.9,-.3],[-29,3.1],[14,3.2],[28,1.7,1],[35,.3,1.9]],16),e.tube([[-32,.3,1.8],[-29,1.9,2.6],[-15,1.9,2.6],[-8,.3,2.1]],12),e.paint(0xd4d8da).wing([0,-1.7,-14,15],[12,-.6,-3.5,9.5],1.1).wing([12,-.6,-3.5,9.5],[31,1.6,13,3.4],.6),e.wing([0,1.3,25,7.5],[11,2.1,32,2.6],.4),e.paint(1851270).fin([2,22,11],[14,32,4.5],.55),e.box(3.2,-.7,-8,.06,.5,44).box(-3.2,-.7,-8,.06,.5,44),C4(e,11.7,-2.6,-7.8,1.45,5.6,0xc6cacc),C4(e,20.8,-1.3,.8,1.45,5.6,0xc6cacc),w4(e,3.2,.5,-28,20,.4),e.paint(y4,2).box(0,3.35,-30.4,2.6,.7,1),e}function E4(e,t,n,r=1){let i=e=>n+e*r;e.paint(g4).tube([[i(-18),.1,t-.5*r],[i(-16.6),1.3*r,t-.2*r],[i(-12.5),2.5*r,t],[i(-10),2.6*r,t],[i(14),2.6*r,t],[i(15),2.4*r,t]],14),e.paint(1382170).tube([[i(-18.1),.15,t-.6*r],[i(-16.9),1.25*r,t-.42*r],[i(-15.8),1.6*r,t-.4*r]],14);for(let[n,a]of[[g4,.16],[1382170,-.16]])e.paint(n).wing([0,t+(-1.9+a)*r,i(-7),20.5*r],[4.4*r,t+(-1.9+a)*r,i(1),12.5*r],.3*r),e.wing([4.4*r,t+(-1.9+a)*r,i(1),12.5*r],[11.9*r,t+(-1.7+a)*r,i(8.6),4.6*r],.26*r);e.paint(1382170).box(0,t-2.45*r,i(-.5),4.4*r,.4*r,26*r),e.paint(g4).fin([t+2.2*r,i(8.4),7*r],[t+9.6*r,i(15),3.4*r],.45*r);for(let n of[-1,1])e.tube([[i(9.5),.2,t+2.1*r],[i(12),1.15*r,t+2.1*r],[i(16),+r,t+2.1*r]],10,n*1.7*r);e.paint(4869456);for(let[n,a]of[[0,1.1],[-1.4,-.9],[1.4,-.9]])e.tube([[i(14.8),.5*r,t+a*r],[i(17.4),1.15*r,t+a*r]],10,n*r);e.paint(y4,2).box(0,t+1.75*r,i(-13.4),2.6*r,.7*r,1.1*r),e.paint(2106925).box(2.62*r,t+.6*r,i(2),.05,.12,15*r).box(-2.62*r,t+.6*r,i(2),.05,.12,15*r)}var e3=[function(){let e=new $().paint(0xe6dcc0);for(let t of[-.9,.95])e.wing([0,t,-1,2],[6.15,t-.12,-1,2],.09);e.paint(0xe6dcc0).wing([0,-.55,-4.1,.75],[1.9,-.55,-4.1,.75],.05).wing([0,.1,-4.1,.75],[1.9,.1,-4.1,.75],.05);for(let t of[-.4,.4])e.fin([-.6,3.6,.6],[1,3.6,.6],.05,t);e.paint(v4);for(let t of[.9,2.6,4.3,5.9])for(let n of[-1,1])for(let r of[-.85,.75])e.rod([n*t,-.9,r],[n*t,.9,r],.035);for(let t of[-1,1])e.rod([t*.7,-1.15,-4.2],[t*.7,-1.15,1.2],.045).rod([t*.7,-1.15,-4.2],[t*.7,-.5,-3.8],.035),e.rod([t*.4,.9,.9],[t*.4,.8,3.7],.03).rod([t*.4,-.9,.9],[t*.4,-.5,3.7],.03),e.rod([t*.9,-.9,-.85],[t*2.6,.9,-.85],.014).rod([t*2.6,-.9,-.85],[t*4.3,.9,-.85],.014),e.rod([t*1.5,0,1],[t*1.5,0,.2],.05).rod([t*1.5,-.9,.7],[t*1.5,.9,.7],.03);return e.paint(4935508).box(.5,-.6,0,.5,.5,.8),e.paint(2303531).box(-.35,-.68,.2,.42,.26,1.5),e.paint(0xc99a78).box(-.35,-.55,-.68,.22,.26,.24),{name:`Wright Flyer, 1903`,kit:e,spins:[-1.5,1.5].map(e=>({kit:b4(1.3,2,.12,v4),at:[e,0,1.1],axis:`z`,rate:e<0?3:-3})),speed:14,half:6.2,long:4.2,body:1.2,view:60,slope:.12,sway:4}},function(){let e=new $().paint(1524364);e.tube([[-3.6,.1,-.3],[-2.7,.85,-.1],[-.8,1.2],[1.4,1.1,.05],[2.8,.4,.5]],10),e.paint(g4).tube([[2.6,.42,.5],[7.6,.16,.8]],8).fin([.7,7,1.1],[2.3,7.9,.7],.1).wing([0,.8,6,.7],[1.3,.8,6.1,.5],.07),e.paint(y4,2).tube([[-3.35,.35,-.05],[-2.5,.88,.02],[-1.1,1.2,.06]],10).box(0,.35,.2,2.34,.6,1.8),e.paint(2369323).box(0,1.35,.2,.8,.5,1.8).rod([0,1.4,0],[0,2,0],.09);for(let t of[-1,1])e.rod([t*1.1,-1.75,-2.6],[t*1.1,-1.75,1.9],.06).rod([t*.6,-.9,-1],[t*1.1,-1.75,-1],.05).rod([t*.6,-.9,.9],[t*1.1,-1.75,.9],.05);return{name:`Rundflug-Hubschrauber`,kit:e,speed:34,half:5.6,long:7.5,body:1.6,view:80,slope:.35,sway:2,spins:[{kit:x4(5.4,4,.16),at:[0,2,0],axis:`y`,rate:4.3},{kit:b4(.95,2,.1),at:[.25,1.9,8.1],axis:`x`,rate:7}]}},function(){let e=T4();E4(e,8.2,4),e.paint(5593437);for(let t of[-1,1])e.rod([t*1.5,2.8,12],[t*2,6,12],.25);return e.rod([0,2.8,-8],[0,5.8,-8],.3),e.paint(g4).fin([0,28,5],[7,30,4],.4,10.8).fin([0,28,5],[7,30,4],.4,-10.8),{name:`Boeing 747 mit Space Shuttle huckepack`,kit:e,spins:[],speed:78,half:32,long:36,body:5,view:330,slope:.1}},function(){let e=new $().paint(0xc3c7c9),t=[];for(let e=0;e<=14;e++){let n=e/14;t.push([-60+120*n,11.5*Math.sin(Math.PI*n**.72)**.62*(e===14?0:1)])}return e.tube(t,16),e.paint(0xa81c1c).wing([4,0,40,15],[17,0,47,9],.7).fin([5,40,15],[17,47,9],.7).fin([-5,40,15],[-17,47,9],.7),e.paint(7106676).hull(-14.2,[1.5,-33,-20],-10.4,[1.9,-35,-18]),e.paint(y4,2).box(0,-12.6,-26.5,3.55,1,12),C4(e,9.5,-8,-6,1.1,4.5,7106676),C4(e,9,-8.4,18,1.1,4.5,7106676),{name:`Zeppelin, 1930er-Jahre`,kit:e,spins:S4(2.6,2,2.5,[-9.5,-8,-1],[9.5,-8,-1],[-9,-8.4,23],[9,-8.4,23]),speed:15,half:17,long:60,body:11,view:260,slope:.06}},function(){let e=new $;e.paint(3816511).tube([[-2.75,0],[-2.74,.42],[-2.1,.5]],10),e.paint(0xa81414).tube([[-2.1,.5],[-.4,.5],[3,.12]],8);for(let[t,n]of[[-.55,2.9],[.35,3.2],[1.2,3.6]])e.wing([0,t,-1.75+t*.12,1.05],[n,t,-1.75+t*.12,1.05],.1);e.wing([0,.05,2.3,.8],[1.35,.05,2.5,.6],.05),e.paint(g4).fin([0,2.4,.7],[.9,2.5,.7],.05),e.paint(_4);for(let t of[-1,1])e.rod([t*2.2,-.55,-1.2],[t*2.2,1.2,-1.1],.05).rod([t*.5,-.4,-1.4],[t*.85,-1.25,-1.4],.04);for(let t of[-1,1])e.box(t*2.7,1.27,-1.05,.7,.02,.16).box(t*2.7,1.27,-1.05,.16,.02,.7);return e.wheel(-.9,-1.25,-1.4,.36,.14,10).wheel(.9,-1.25,-1.4,.36,.14,10),e.paint(5981746).box(0,.6,-.1,.34,.4,.34),{name:`Fokker Dreidecker, 1917`,kit:e,spins:S4(1.3,2,5,[0,0,-2.85]),speed:34,half:3.7,long:2.9,body:.7,view:55,slope:.3,sway:5}},function(){let e=new $;return E4(e,0,0),{name:`Space Shuttle im Gleitflug, 1981`,kit:e,spins:[],speed:88,half:12,long:18,body:3,view:170,slope:.2}},function(){let e=new $().paint(0xb4bac0);return e.tube([[-8.8,.1,-.2],[-8,.85,-.1],[-6,1.3],[2,1.3],[8.5,.55,.4],[10.2,.08,.6]],12),e.wing([0,-.8,-3.6,4.4],[5,-.7,-3.4,3.9],.45).wing([5,-.7,-3.4,3.9],[14.5,.5,-1.2,1.3],.28),e.wing([0,.5,7.6,2.4],[4,.6,8.5,1.1],.14).fin([.9,6.4,3.2],[3.9,8.6,1.4],.16),C4(e,2.9,-.45,-5.4,.72,3.4,0xb4bac0),w4(e,1.27,.35,-5,4.5,.42),e.paint(y4,2).box(0,.75,-7,1.5,.5,.9),e.paint(1916794).box(1.31,-.05,-.5,.05,.16,13).box(-1.31,-.05,-.5,.05,.16,13),{name:`Douglas DC-3, 1935`,kit:e,spins:S4(1.7,3,5,[-2.9,-.45,-5.6],[2.9,-.45,-5.6]),speed:52,half:14.6,long:10,body:1.5,view:150,slope:.14,sway:2}},function(){let e=new $,t=[0xc9281f,0xf2b01e,2051994,0xf0ede4],n=[[0,1.6],[4,4.2],[8,6.9],[12,8.1],[15.5,7.4],[18.3,4.6],[19.6,0]];for(let r=0;r<16;r++){e.paint(t[r%4]);let i=r/16*Math.PI*2,a=(r+1)/16*Math.PI*2;for(let t=0;t+1<n.length;t++){let[r,o]=n[t],[s,c]=n[t+1];e.quad([Math.cos(a)*o,r,Math.sin(a)*o],[Math.cos(i)*o,r,Math.sin(i)*o],[Math.cos(i)*c,s,Math.sin(i)*c],[Math.cos(a)*c,s,Math.sin(a)*c])}}e.paint(v4).box(0,-5,0,1.6,1.1,1.3),e.paint(3356218);for(let t of[-.7,.7])for(let n of[-.55,.55])e.rod([t,-4.5,n],[t*2,.1,n*2],.03);return e.paint(0xffa030,3).tube([[-.25,0,-2.1],[0,.22,-2.1],[.25,0,-2.1]],6),e.paint(2767448).box(-.35,-4.1,0,.4,.9,.34),e.paint(8004656).box(.35,-4.15,.1,.4,.8,.34),e.paint(0xc99a78).box(-.35,-3.5,0,.24,.28,.24).box(.35,-3.6,.1,.24,.28,.24),{name:`Heißluftballon`,kit:e,spins:[],speed:5,half:8.2,long:8,body:7,view:110,slope:.1}},function(){let e=new $().paint(g4);e.tube([[-31,.05,-.7],[-26,.75,-.4],[-20,1.4],[18,1.45],[28,.5,.4],[31,.05,.6]],12),e.wing([0,-.9,-16,34],[4.5,-.9,-3,21],.4).wing([4.5,-.9,-3,21],[12.8,-.8,13,5],.28),e.fin([1.2,13,13],[8.4,24,5],.35);for(let t of[-1,1])e.paint(0xa9adb0).box(t*5.4,-1.7,12,2.7,1.3,11).paint(0xff9a50,3).tube([[17.6,.45,-1.7],[21,0,-1.7]],8,t*4.8).tube([[17.6,.45,-1.7],[21,0,-1.7]],8,t*6.1);return w4(e,1.42,.35,-18,14,.22),e.paint(y4,2).box(0,.65,-25.2,1.1,.4,1.2),{name:`Concorde, 1969`,kit:e,spins:[],speed:125,half:13,long:31,body:2,view:260,slope:.14}},function(){let e=new $().paint(5595197);e.tube([[-4.4,.12],[-3.9,.42],[-1,.55,0,.85],[1.5,.45,0,.8],[4.6,.08]],10),e.wing([0,-.3,-1.6,2.6],[3.6,0,-1.35,2],.18).wing([3.6,0,-1.35,2],[5.6,.18,-.7,.7],.12),e.wing([0,.12,3.5,1.1],[1.6,.12,3.8,.6],.08).fin([.1,3.4,1.2],[1.4,4,.7],.08),e.paint(y4,2).hull(.35,[.32,-.7,1.4],.86,[.18,-.2,.6]);for(let t of[-1,1])e.paint(2109546).tube([[.1,0,0],[.11,.01,0]],4,t*4),e.paint(1846374).box(t*4.1,.2,-.3,.95,.04,.95),e.paint(0xa01818).box(t*4.1,.23,-.3,.4,.04,.4);return{name:`Supermarine Spitfire, 1936`,kit:e,spins:S4(1.6,3,6,[0,0,-4.35]),speed:72,half:5.7,long:4.6,body:.7,view:90,slope:.28,sway:6}},function(){return{name:`Boeing 747, 1969`,kit:T4(),spins:[],speed:82,half:32,long:35,body:4,view:330,slope:.1}},function(){let e=new $().paint(g4);return e.tube([[-3.4,.05],[-2.6,.36],[-.6,.42],[1,.2],[4.2,.1]],10),e.wing([0,.25,-.9,.95],[5,.4,-.85,.8],.1).wing([5,.4,-.85,.8],[9,.85,-.5,.35],.06),e.fin([.05,3.4,.9],[1.35,3.8,.6],.07).wing([0,1.35,3.7,.6],[1.5,1.38,3.85,.35],.04),e.paint(y4,2).hull(.2,[.32,-2.5,-.6],.56,[.18,-2,-1]),{name:`Segelflugzeug`,kit:e,spins:[],speed:26,half:9.1,long:4.2,body:.7,view:70,slope:.12,sway:8}},function(){let e=new $().paint(8818326);return e.tube([[-8.2,.05,0],[-5.5,.55,0],[-2,.8],[4,.85],[6.4,.6]],10),e.hull(-1.1,[.5,-3.2,3],-.4,[.7,-3.2,5]),e.wing([.6,0,-2.2,6.4],[4.9,0,1.5,1.5],.16).wing([.5,-.1,4.1,2.6],[2.8,-.25,5.7,1],.12),e.fin([.6,2.9,3.4],[3.5,5.4,1.4],.12),e.paint(3878676,2).hull(.45,[.4,-4.9,-1.6],1.15,[.2,-4,-2.4]),e.paint(0xffa860,3).tube([[6.4,.5],[10.5,0]],8),e.paint(5002073).tube([[5.9,.62],[6.9,.52]],10),{name:`F-16-Formation, 1978`,kit:e,spins:[],speed:145,half:5,long:8,body:1,view:140,slope:.24,wing:[[14,-1,13],[-14,-1,13]]}},function(){let e=new $().paint(g4);e.tube([[-7.5,.1,.1],[-6.4,.8],[-3,1.15],[2,1.05,.1],[8.2,.25,.9]],10),e.paint(0xc8281e).hull(-1.35,[.35,-5.6,1],-.55,[1.02,-6.6,3],!1),e.paint(0xe0a81c).wing([0,1.9,-2.6,3],[14,2.1,-2.2,2],.32),e.paint(g4).fin([.9,6,2.6],[3.9,7.2,1.5],.16).wing([0,2.6,6.8,1.9],[4.4,2.7,7.2,1.2],.12),e.hull(1,[.45,-2.2,.4],1.95,[.45,-2.2,.4]),C4(e,3,1.95,-4.2,.62,2.8,0xe0a81c);for(let t of[-1,1])e.paint(g4).tube([[-2.6,.05,0],[-1.8,.38,0],[.8,.08,.1]],8,t*10).rod([t*10,.2,-1.2],[t*10,2,-1.2],.09);return e.paint(y4,2).box(0,.85,-4.7,1.5,.55,1.2),{name:`Flugboot, 1930er-Jahre`,kit:e,spins:S4(1.6,3,5,[-3,1.95,-4.4],[3,1.95,-4.4]),speed:44,half:14.2,long:8,body:1.6,view:130,slope:.16,sway:2}},function(){let e=new $().paint(g4);e.tube([[-18.5,.2,-.3],[-17,1.3,-.1],[-14,2],[9,2],[16,.9,.7],[19,.15,1.2]],14),e.paint(0xd4d8da).wing([0,-1.2,-5.5,7.4],[6,-.7,-1.2,4.4],.6).wing([6,-.7,-1.2,4.4],[17,.6,4.6,1.6],.35);for(let t of[-1,1])e.fin([.6,4.7,1.5],[2.7,5.9,.7],.12,t*17,t*.5);return e.wing([0,.8,13.5,4],[6.2,1.2,16.6,1.5],.22),e.paint(0xc22a1e).fin([1.4,11.6,6],[7.9,16.4,2.4],.32),C4(e,5.7,-1.9,-4.4,1.15,4,0xc22a1e),w4(e,2,.45,-13.5,11,.32),e.paint(y4,2).box(0,.9,-16.1,1.9,.55,.8),{name:`Airbus A320neo`,kit:e,spins:[],speed:78,half:17.5,long:19,body:2.4,view:210,slope:.12}},function(){let e=new $().paint(3422269);e.wing([0,0,-9,14.5],[8.5,0,-2.2,10.6],1).wing([8.5,0,-2.2,10.6],[14,0,2.2,3.4],.6).wing([14,0,2.2,3.4],[26,0,11.8,1],.35),e.paint(3817285).tube([[-7.6,.1,.5],[-4,1.4,.6,1.5],[2,1.1,.6,1.6],[5,.1,.4]],10);for(let t of[-1,1])e.tube([[-3,.1,.5],[-1,.8,.5,1.4],[4.5,.1,.4]],8,t*4.6);return e.paint(y4,2).box(0,1.7,-4.2,2.6,.5,.9),{name:`B-2 Tarnkappenbomber, 1989`,kit:e,spins:[],speed:92,half:26,long:11,body:2,view:230,slope:.12}},function(){let e=new $().paint(4870712);e.hull(-1.4,[1.2,-6.8,5.6],.9,[1.3,-7.4,7.6]).hull(-1.4,[1.2,-7.2,-6.8],.9,[1,-8.2,-7.4]),e.hull(.9,[.8,-7,-4.4],2.2,[.5,-6.4,-5]).hull(.9,[.9,3.8,7.8],3.9,[.5,5.2,7.2]),e.paint(y4,2).box(0,.35,-7.85,1.9,.75,.5);for(let t of[-1,1])e.paint(3949616).tube([[3.8,.5,1.8],[6.2,.45,1.8]],8,t*1.4);return e.paint(_4).wheel(-1.4,-1.7,-4.4,.4,.3).wheel(1.4,-1.7,-4.4,.4,.3).wheel(-1.4,-1.7,4,.4,.3).wheel(1.4,-1.7,4,.4,.3),{name:`Chinook-Transporthubschrauber`,kit:e,speed:40,half:9,long:9,body:2,view:120,slope:.28,spins:[{kit:x4(8.8,3,.28),at:[0,2.5,-5.7],axis:`y`,rate:3},{kit:x4(8.8,3,.28),at:[0,4.2,6.2],axis:`y`,rate:-3}]}},function(){let e=new $;E4(e,4.6,6),e.paint(0xb5602a).tube([[-23,.2,-3.2],[-20,2.2,-3.2],[-15,4.1,-3.2],[19,4.2,-3.2],[23,2.6,-3.2]],14);for(let t of[-1,1])e.paint(g4).tube([[-18,.1,-3.2],[-14,1.85,-3.2],[23,1.85,-3.2],[25,2.4,-3.2]],12,t*6.3),e.paint(0xffd9a0,3).tube([[25,1.6,-3.2],[34,2.6,-3.2],[70,0,-3.2]],10,t*6.3);return e.paint(0xbfd4ff,3).tube([[23,1.4,4.6],[40,0,4.6]],8),{name:`Start eines Space Shuttle`,kit:e,spins:[],speed:60,half:12,long:40,body:0,view:2600,slope:0,launch:!0}},function(){let e=new $().paint(g4);e.tube([[-2.7,.1,-.1],[-1.9,.75],[-.2,.95],[1.4,.6,.15],[3.6,.12,.5]],10),e.paint(y4,2).tube([[-2.55,.3,.12],[-1.8,.78,.1],[-.4,.96,.08]],10),e.paint(2896182).wing([0,1,-.6,1],[5.4,1.15,-.5,.7],.12),e.paint(1613984).fin([.4,2.9,.8],[1.7,3.5,.5],.08);let t=[];for(let n of[-4.6,-2.6,2.6,4.6]){e.paint(2896182).rod([n,1.1,-1.7],[n,1.1,1.5],.1);for(let e of[-1.7,1.5])t.push({kit:x4(.95,2,.09),at:[n,1.3,e],axis:`y`,rate:n>0?6:-6})}return{name:`Elektrisches Flugtaxi`,kit:e,spins:t,speed:30,half:5.6,long:3.4,body:1.2,view:55,slope:.35,sway:2}}],t3=10,n3=20,r3=16,i3=class{near;w;h;top;constructor(e,t){this.near=t,this.w=Math.ceil((t[1]-t[0])/t3),this.h=Math.ceil((t[3]-t[2])/t3),this.top=new Float32Array(this.w*this.h);for(let t of e)this.add(t,t.wallPos,t.wallIndex),this.add(t,t.roofPos,t.roofIndex)}add(e,t,n){if(!t||!n)return;let r=e.scale/65535,{w:i,h:a,top:o}=this,s=e.origin.x-this.near[0],c=e.origin.z+this.near[3],l=e.origin.y;for(let e=0;e<n.length;e+=3)for(let u=0;u<3;u++){let d=n[e+u]*4,f=n[e+(u+1)%3]*4,p=s+t[d]*r,m=l+t[d+1]*r,h=c+t[d+2]*r,g=s+t[f]*r,_=l+t[f+1]*r,v=c+t[f+2]*r,y=Math.ceil(Math.max(Math.abs(g-p),Math.abs(v-h))/(t3*.8))||1;for(let e=0;e<y;e++){let t=e/y,n=Math.floor((p+(g-p)*t)/t3),r=Math.floor((h+(v-h)*t)/t3);if(n<0||r<0||n>=i||r>=a)continue;let s=m+(_-m)*t;s>o[r*i+n]&&(o[r*i+n]=s)}}}at(e,t){let n=Math.floor((e-this.near[0])/t3),r=Math.floor((t+this.near[3])/t3);return n<0||r<0||n>=this.w||r>=this.h?0:this.top[r*this.w+n]}},a3=e=>Math.max(3.5,Math.min(e.speed*.36,e.view/11)),o3=class{roofs;ground;bounds;group=new ai;limit=3;caption=``;flights=[];hangar;deck=[];wait=2.5;plan=null;captionUntil=0;clock=0;plume;a=new K;b=new K;constructor(e,t,n,r){this.roofs=e,this.ground=t,this.bounds=n,this.hangar=e3.map(e=>{let t=e(),n=new ai,i=[],a=t.kit.build(),o=t.spins.map(e=>({...e,geo:e.kit.build()}));for(let[e,s,c]of[[0,0,0],...t.wing??[]]){let t=new ai;t.position.set(e,s,c),t.add(new _s(a,r));for(let e of o){let n=new _s(e.geo,r);n.position.set(...e.at),n.userData.spin=e,i.push(n),t.add(n)}n.add(t)}return n.traverse(e=>e.renderOrder=1),n.rotation.order=`YXZ`,n.visible=!1,this.group.add(n),{craft:t,group:n,spins:i}}),this.plume=new _s(new $().paint(0xcfcdc8).tube([[0,2,0],[.05,9,0],[.4,16,0],[1,34,0]],12).build(),r),this.plume.visible=!1,this.plume.frustumCulled=!1,this.group.add(this.plume),this.deck=[...e3.keys()].reverse()}get list(){return this.flights}get names(){return this.flights.map(e=>e.craft.name)}hurry(){this.plan=null,this.wait=Math.min(this.wait,1.5)}clear(){for(let e of this.flights)e.group.visible=!1;this.flights.length=0,this.plume.visible=!1,this.caption=``,this.plan=null}draw(){if(!this.deck.length){this.deck=[...e3.keys()];for(let e=this.deck.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.deck[e],this.deck[t]]=[this.deck[t],this.deck[e]]}}for(let e=this.deck.length-1;e>=0;e--)if(!this.flights.some(t=>t.craft===this.hangar[this.deck[e]].craft))return this.deck.splice(e,1)[0];return-1}attempt(e,t,n,r){let[i,a,o,s]=this.bounds,c=a3(e),l=Math.min(3200,Math.max(190,c*18,e.view*2.6)),u=l*1.4,d=l/(c*1.5),f=Math.min(d,9)*.6,p=t.x+n.x*f,m=t.z+n.z*f,h=Math.random()<.45,g=r+(Math.random()-.5)*(h?.25:.9),_=e.view*(.7+Math.random()*.7),v=p-Math.sin(g)*_,y=m-Math.cos(g)*_,b;b=h?r+(Math.random()<.5?0:Math.PI)+(Math.random()-.5)*.12:r+(Math.random()<.5?1:-1)*(Math.PI/2+(Math.random()-.5)*.9);let x=Math.round(b/(Math.PI/2))*(Math.PI/2);Math.abs(b-x)<.2&&(b=x);let S=-Math.sin(b),C=-Math.cos(b),w=l+u,T=Math.ceil(w/n3)+1,E=v-S*l,D=y-C*l,O=e.half+10,k=new Float32Array(T);for(let t=0;t<T;t++){let n=E+S*t*n3,r=D+C*t*n3,i=this.ground(n,r)+26;for(let e=-O;e<=O;e+=t3)for(let t=0;t<n3;t+=t3)i=Math.max(i,this.roofs.at(n+S*t-C*e,r+C*t+S*e)+14);k[t]=i+e.body}let A=Math.min(t.y+_*(.08+Math.random()*.22),880),j=new Float32Array(T),M=Math.ceil((e.long+40)/n3);for(let e=0;e<T;e++){let t=A;for(let n=Math.max(0,e-M);n<=Math.min(T-1,e+M);n++)t=Math.max(t,k[n]);j[e]=t}let N=e.slope*n3;for(let e=1;e<T;e++)j[e]=Math.max(j[e],j[e-1]-N);for(let e=T-2;e>=0;e--)j[e]=Math.max(j[e],j[e+1]-N);let P=new Float32Array(T);for(let e=0;e<T;e++){let t=0,n=0;for(let r=-M;r<=M;r++)t+=j[Math.min(T-1,Math.max(0,e+r))],n++;P[e]=Math.max(t/n,k[Math.max(0,e-1)],k[e],k[Math.min(T-1,e+1)])}let ee=0,te=1e9,F=l/n3;for(let e=-3;e<=3;e++){let n=Math.min(T-1,Math.max(0,Math.round(F+e*c*2.2/n3))),r=E+S*n*n3,i=D+C*n*n3,a=P[n],o=Math.hypot(r-p,i-m),s=Math.ceil(o/14);for(let e=1;e<s;e++){let n=e/s;if(this.roofs.at(p+(r-p)*n,m+(i-m)*n)>t.y+(a-t.y)*n){ee++;break}}te=Math.min(te,Math.hypot(o,a-t.y))}let I=(P[Math.round(F)]-t.y)/_,ne=ee/7*2+Math.max(0,Math.abs(I-.2)-.15)+Math.random()*.15;return te<e.half+e.body+18&&(ne+=3),(v<i||v>a||-y<o||-y>s)&&(ne+=1),{x:E,z:D,dx:S,dz:C,y:P,length:w,score:ne}}pad(e,t,n){let r=n+(Math.random()-.5)*.5,i=t.x-Math.sin(r)*e.view,a=t.z-Math.cos(r)*e.view;return{x:i,z:a,dx:-Math.sin(n),dz:-Math.cos(n),y:new Float32Array([this.ground(i,a)]),length:7e3,score:0}}begin(e,t){let n=this.hangar[e];n.group.visible=!0,this.flights.push({...n,path:t,s:0,time:0,shown:!1})}update(e,t,n,r){if(this.clock+=e,e>0){if(this.plan){let{item:e}=this.plan,i=this.hangar[e].craft;if(i.launch)this.begin(e,this.pad(i,t,r)),this.plan=null;else{for(let e=0;e<2;e++){let e=this.attempt(i,t,n,r);e&&(!this.plan.best||e.score<this.plan.best.score)&&(this.plan.best=e)}this.plan.tries+=2,this.plan.tries>=r3&&(this.plan.best&&this.begin(e,this.plan.best),this.plan=null)}}else if((this.wait-=e)<=0&&(this.wait=8+Math.random()*9,this.flights.length<this.limit)){let e=this.draw();e>=0&&(this.plan={item:e,best:null,tries:0})}}for(let n=this.flights.length-1;n>=0;n--)this.fly(this.flights[n],e,t,r)||this.flights.splice(n,1);this.clock>this.captionUntil&&(this.caption=``)}fly(e,t,n,r){let{craft:i,path:a,group:o}=e;if(e.time+=t,i.launch){let t=a.y[0]+30+1.5*e.time*e.time;o.position.set(a.x,t,a.z),o.rotation.set(Math.PI/2,Math.atan2(-a.dx,-a.dz),0),e.s=t;let n=Math.min(t-a.y[0],1500);this.plume.visible=!0,this.plume.position.set(a.x,t-34,a.z),this.plume.rotation.set(Math.PI/2,0,0),this.plume.scale.set(1.3,1.3,Math.max(n-34,1))}else{let r=sn.smoothstep(o.position.distanceTo(n),i.view*1.7,i.view*3.6);e.s+=a3(i)*(1+r*1.2)*t;let s=Math.min(e.s/n3,a.y.length-1.01),c=Math.floor(s),l=s-c,u=a.y[c]*(1-l)+a.y[c+1]*l,d=(a.y[Math.min(c+1,a.y.length-1)]-a.y[Math.max(c,0)])/n3,f=(a.y[Math.min(c+2,a.y.length-1)]-a.y[c+1])/n3,p=(i.sway??0)*Math.PI/180;o.position.set(a.x+a.dx*e.s,u+Math.sin(e.time*.9)*(i.sway?.4:0),a.z+a.dz*e.s);let m=i.slope>.06&&i.spins[0]?.axis!==`y`&&i.name!==`Heißluftballon`?Math.atan(d*(1-l)+f*l):0;o.rotation.set(m,Math.atan2(-a.dx,-a.dz),Math.sin(e.time*.7)*p)}let s=Math.min(1,e.time/1.2+.02,(a.length-e.s)/(a3(i)*1.2)+.02);if(s<=.02&&e.time>1)return o.visible=!1,i.launch&&(this.plume.visible=!1),!1;o.scale.setScalar(s);let c=o.position.distanceTo(n);o.traverse(e=>e.userData.d=c);for(let n of e.spins){let{axis:e,rate:r}=n.userData.spin;n.rotation[e]+=r*Math.PI*2*t}return!e.shown&&c<i.view*1.9+i.long&&(!i.launch||e.time>2)&&(this.a.copy(o.position).sub(n).normalize(),-this.a.x*Math.sin(r)-this.a.z*Math.cos(r)>.8&&this.open(n,o.position)&&(e.shown=!0,this.caption=i.name,this.captionUntil=this.clock+7)),!0}open(e,t){let n=Math.min(120,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/14));for(let r=1;r<n;r++)if(this.b.lerpVectors(e,t,r/n),this.roofs.at(this.b.x,this.b.z)>this.b.y)return!1;return!0}hit(e,t){for(let n of this.flights){let{craft:r,group:i,path:{dx:a,dz:o}}=n;if(!(r.launch||n.time<1||i.position.distanceToSquared(t)>(Math.max(r.long,r.half)+30)**2))for(let[s,c,l]of[[0,0,0],...r.wing??[]]){let u=i.position.x-o*s-a*l,d=i.position.y+c,f=i.position.z+a*s-o*l,p=Math.max(r.long-r.body,0),m=Math.max(r.body,1.5)+.9;for(let i=0;i<=4;i++){this.a.lerpVectors(e,t,i/4);let s=this.a.x-u,c=this.a.y-d,l=this.a.z-f,h=s*a+l*o,g=l*a-s*o,_=h-sn.clamp(h,-p,p);if(_*_+g*g+c*c<m*m||Math.abs(g)<r.half&&Math.abs(c)<1.6&&Math.abs(h)<r.long*.3)return n}}}return null}touch(e,t,n){for(let r of this.flights){let{craft:i,group:a}=r;if(!i.body||a.position.distanceToSquared(e)>(i.long+i.body+4)**2)continue;let o=Math.max(i.long-i.body,0),s=sn.clamp((e.x-a.position.x)*r.path.dx+(e.z-a.position.z)*r.path.dz,-o,o);this.a.set(e.x-a.position.x-r.path.dx*s,e.y-a.position.y,e.z-a.position.z-r.path.dz*s);let c=this.a.length(),l=i.body+t-c;l<=0||l>1.2||c<.01||n.push({depth:l,nx:this.a.x/c,ny:this.a.y/c,nz:this.a.z/c})}}},s3=1500,c3=620,l3=3.2,u3=11,d3=46,f3=25,p3=28,m3=43,h3=1/12,g3=[0xf2f2ee,0xe6e6e2,1382170,1842980,3817285,7172984,0xa9aeb2,0x9da3a8,2044757,7214360,2572335,9206364],_3=0xf5a800,v3=[0xf0efea,0xf0efea,0xe4e2da,5978654,2106926,0xd8b21c],y3=class{cars;ground;visible=!0;limit=s3;gap=18;edges;start;pts;count;along;length;out=[];alive=0;edge=new Int32Array(s3);lane=new Uint8Array(s3);next=new Int32Array(s3);kind=new Uint8Array(s3);s=new Float32Array(s3);v=new Float32Array(s3);a=new Float32Array(s3);want=new Float32Array(s3);size=new Float32Array(s3);leaving=new Uint8Array(s3);x=new Float32Array(s3);z=new Float32Array(s3);hx=new Float32Array(s3);hz=new Float32Array(s3);color=new Float32Array(s3*4);head;link=new Int32Array(s3);slot=new Int32Array(s3).fill(-1);time=Math.random()*d3;think=0;way={on:!1,x:0,z:0,dx:0,dz:-1};near=[];weight=[];centre=new K(1e9,0,0);c=new Y;constructor(e,t,n){this.cars=t,this.ground=n,this.edges=e.arrays.edges,this.start=e.arrays.start,this.pts=e.arrays.pts,this.count=this.start.length-1,this.along=new Float32Array(this.pts.length/2),this.length=new Float32Array(this.count),this.head=new Int32Array(this.count*8);for(let t=0;t<e.meta.nodes;t++)this.out.push([]);for(let e=0;e<this.count;e++){this.out[this.edges[e*6]].push(e);let t=0;for(let n=this.start[e];n<this.start[e+1];n++)n>this.start[e]&&(t+=Math.hypot(this.pts[n*2]-this.pts[n*2-2],this.pts[n*2+1]-this.pts[n*2-1])),this.along[n]=t;this.length[e]=t}}get active(){return this.alive}yield(e,t,n){this.way={on:e,x:t.x,z:t.z,dx:-Math.sin(n),dz:-Math.cos(n)}}p={x:0,z:0,dx:0,dz:0};locate(e,t,n){let r=this.start[e],i=this.start[e+1]-2;for(;r<i&&this.along[r+1]<n;)r++;let a=this.pts[r*2],o=this.pts[r*2+1],s=this.pts[r*2+2],c=this.pts[r*2+3],l=this.along[r+1]-this.along[r]||1,u=(n-this.along[r])/l,d=(s-a)/l,f=(c-o)/l,p=this.edges[e*6+2],m=(this.edges[e*6+3]?t+.5:t-(p-1)/2)*l3;this.p.x=a+(s-a)*u-f*m,this.p.z=o+(c-o)*u+d*m,this.p.dx=d,this.p.dz=f}choose(e){let t=this.out[this.edges[e*6+1]],n=(this.start[e+1]-1)*2,r=this.pts[n]-this.pts[n-2],i=this.pts[n+1]-this.pts[n-1],a=Math.hypot(r,i)||1,o=0,s=-1;for(let e of t){let t=this.start[e]*2,n=this.pts[t+2]-this.pts[t],c=this.pts[t+3]-this.pts[t+1],l=(r*n+i*c)/(a*(Math.hypot(n,c)||1));if(l<-.6)continue;let u=l>.75?6:1;o+=u,Math.random()*o<u&&(s=e)}return s}survey(e){this.centre.copy(e),this.near.length=this.weight.length=0;let t=0;for(let n=0;n<this.count;n++){let r=this.start[n]+this.start[n+1]>>1;this.length[n]<12||Math.hypot(this.pts[r*2]-e.x,this.pts[r*2+1]-e.z)>c3||(t+=this.length[n]*Math.sqrt(this.edges[n*6+2]),this.near.push(n),this.weight.push(t))}}enlist(e,t){let n=this.slot[e];if(n>=0){if(this.head[n]===e)this.head[n]=this.link[e];else for(let t=this.head[n];t>=0;t=this.link[t])if(this.link[t]===e){this.link[t]=this.link[e];break}}this.slot[e]=t,this.link[e]=this.head[t],this.head[t]=e}clearLists(){this.head.fill(-1),this.slot.fill(-1)}spawn(e,t,n){if(!this.near.length)return!1;for(let r=0;r<6;r++){let r=Math.random()*this.weight[this.weight.length-1],i=0,a=this.weight.length-1;for(;i<a;){let e=i+a>>1;this.weight[e]<r?i=e+1:a=e}let o=this.near[i],s=Math.floor(Math.random()*this.edges[o*6+2]),c=4+Math.random()*(this.length[o]-8);this.locate(o,s,c);let l=Math.hypot(this.p.x-t.x,this.p.z-t.z);if(l>c3||n&&l<260)continue;let u=!0;for(let e=this.head[o*8+s];e>=0&&u;e=this.link[e])u=Math.abs(this.s[e]-c)>14;if(u)return this.edge[e]=o,this.lane[e]=s,this.s[e]=c,this.next[e]=this.choose(o),this.v[e]=6,this.a[e]=0,this.x[e]=this.p.x,this.z[e]=this.p.z,this.hx[e]=this.p.dx,this.hz[e]=this.p.dz,this.size[e]=.01,this.leaving[e]=0,this.enlist(e,o*8+s),!0}return!1}dress(e){let t=Math.random(),n=this.kind[e]=e%28==5?4:e%11==3?3:e%9==4?2:+(e%5<2),r=n<=1&&t<.3;this.c.setHex(r?_3:n===4?1920913:n===2?v3[Math.floor(Math.random()*v3.length)]:g3[Math.floor(Math.random()*g3.length)]),this.color.set([this.c.r,this.c.g,this.c.b,+!!r],e*4),this.want[e]=(n>1?8.5:10)+Math.random()*3}free(e){if(!this.edges[e*6+5])return!0;let t=this.pts[(this.start[e+1]-1)*2+1],n=((this.time+t/11)%d3+d3)%d3;return this.edges[e*6+4]?n<f3:n>p3&&n<m3}light(e,t){let n=((this.time+t/11)%d3+d3)%d3;return e?n<f3?2:+(n<p3):n>p3&&n<m3?2:+(n>=m3)}index(){this.clearLists();for(let e=0;e<this.alive;e++)this.enlist(e,this.edge[e]*8+this.lane[e])}decide(){this.index();for(let e=0;e<this.alive;e++){let t=this.edge[e],n=by[this.kind[e]][0],r=1e9,i=0;for(let a=this.head[t*8+this.lane[e]];a>=0;a=this.link[a]){let t=this.s[a]-this.s[e];if(a===e||t<0||t===0&&a<e)continue;let o=t-n-by[this.kind[a]][0];o<r&&(r=o,i=this.v[a])}let a=this.length[t]-this.s[e],o=this.next[e];if(a<70){let s=a-u3-n;if(s>-2&&s<r&&!this.free(t)&&this.v[e]**2/9<s+2.5&&(r=s,i=0),o>=0){let t=Math.min(this.lane[e],this.edges[o*6+2]-1);for(let e=this.head[o*8+t];e>=0;e=this.link[e]){let t=a+this.s[e]-n-by[this.kind[e]][0];t<r&&(r=t,i=this.v[e])}}}if(this.way.on){let t=this.way,a=t.x-this.x[e],o=t.z-this.z[e],s=a*this.hx[e]+o*this.hz[e],c=Math.abs(a*this.hz[e]-o*this.hx[e]),l=-(a*t.dx+o*t.dz),u=Math.abs(o*t.dx-a*t.dz);(s>0&&s<60&&c<5&&s-n-9<r||l>-10&&l<130&&u<7)&&(r=l>-10&&u<7?.3:s-n-9,i=0)}let s=this.v[e],c=Math.max(r,.3),l=2+Math.max(0,s*1.2+s*(s-i)/6.3);this.a[e]=Math.max(-8,2.2*(1-(s/this.want[e])**4-(r<1e8?(l/c)**2:0)))}}update(e,t){this.time+=e;let n=Math.hypot(t.x-this.centre.x,t.z-this.centre.z);n>60&&this.survey(t),n>400&&(this.alive=0);let r=this.alive===0;r&&this.clearLists();let i=this.near.length>3?Math.min(this.limit,Math.round(this.weight[this.weight.length-1]/this.gap)):0;for(let e=0;this.alive<i&&e<(r?2250:6);e++)this.dress(this.alive),this.spawn(this.alive,t,!r)&&(r&&(this.size[this.alive]=1),this.alive++);this.alive>this.limit&&(this.alive=this.limit),e>0&&(this.think-=e,this.think<=0&&(this.think=h3,this.decide()),this.move(e,t)),this.write()}move(e,t){let n=1-Math.exp(-e*4.5);for(let r=0;r<this.alive;r++){this.v[r]=Math.max(0,this.v[r]+this.a[r]*e),this.s[r]+=this.v[r]*e;let i=this.edge[r];for(;this.s[r]>=this.length[i];){let e=this.next[r];if(e<0){this.s[r]=this.length[i],this.leaving[r]=1;break}this.s[r]-=this.length[i],this.edge[r]=i=e,this.lane[r]=Math.min(this.lane[r],this.edges[e*6+2]-1),this.next[r]=this.choose(e)}let a=Math.hypot(this.x[r]-t.x,this.z[r]-t.z);if(this.leaving[r]?this.size[r]=Math.max(0,this.size[r]-e*2):this.size[r]<1&&(this.size[r]=Math.min(1,this.size[r]+e*1.5)),a>660||this.leaving[r]&&this.size[r]===0){this.spawn(r,t,!0)||(this.size[r]=0);continue}this.locate(i,this.lane[r],this.s[r]);let o=!1;if(this.way.on){let e=this.way,t=this.p.x-e.x,n=this.p.z-e.z,r=t*e.dx+n*e.dz,i=n*e.dx-t*e.dz;if(r>-12&&r<130&&Math.abs(i)<5){let t=(i<0?-1:1)*(5-Math.abs(i))*Math.min(1,(130-r)/40,(r+12)/6);this.p.x-=e.dz*t,this.p.z+=e.dx*t,o=!0}}let s=(this.p.x-this.x[r])*n,c=(this.p.z-this.z[r])*n;this.x[r]+=s,this.z[r]+=c;let l=Math.hypot(s,c);if(l>.004&&!o){let t=1-Math.exp(-e*7);this.hx[r]+=(s/l-this.hx[r])*t,this.hz[r]+=(c/l-this.hz[r])*t;let n=Math.hypot(this.hx[r],this.hz[r])||1;this.hx[r]/=n,this.hz[r]/=n}}}write(){for(let e=0;e<this.alive;e++){let t=this.kind[e],n=by[t][0]*.6,r=this.hx[e]*n,i=this.hz[e]*n,a=this.ground(this.x[e]+r,this.z[e]+i),o=this.ground(this.x[e]-r,this.z[e]-i);this.cars.add(t,this.x[e],(a+o)/2,this.z[e],this.size[e],this.hx[e],(a-o)/(2*n),this.hz[e],this.color,e*4)}}hear(e,t){if(!this.visible)return[];let n=[];for(let t=0;t<this.alive;t++){let r=this.x[t]-e.x,i=this.z[t]-e.z,a=r*r+i*i;a<4e4&&this.size[t]>.5&&n.push({i:t,d:a})}return n.sort((e,t)=>e.d-t.d),n.filter((e,n)=>n<t||n%9==0).map(({i:t})=>({id:t,x:this.x[t]-e.x,y:this.ground(this.x[t],this.z[t])+.7-e.y,z:this.z[t]-e.z,v:this.v[t],kind:+(this.kind[t]>1)}))}touch(e,t,n){if(this.visible)for(let r=0;r<this.alive;r++){let i=e.x-this.x[r],a=e.z-this.z[r];if(i*i+a*a>64||this.size[r]<.9)continue;let[o,s,c]=by[this.kind[r]],l=e.y-this.ground(this.x[r],this.z[r]),u=i*this.hx[r]+a*this.hz[r],d=-i*this.hz[r]+a*this.hx[r],f=o+t-Math.abs(u),p=s+t-Math.abs(d),m=c+t-l;f<=0||p<=0||m<=0||(m<=f&&m<=p?n.push({depth:m,nx:0,ny:1,nz:0}):p<=f?n.push({depth:p,nx:-this.hz[r]*Math.sign(d),ny:0,nz:this.hx[r]*Math.sign(d)}):n.push({depth:f,nx:this.hx[r]*Math.sign(u),ny:0,nz:this.hz[r]*Math.sign(u)}))}}},b3=40,x3=500,S3=5,C3=7,w3=0,T3=1,E3=360,e6=90;function t6(e,t){let n=new $().paint(4409675);n.lathe([[0,.24],[.5,.2],[.58,.12],[e?6.4:3.6,.075],[e?6.5:3.7,0]],8);let r=e?[[-3.2,5.5],[-5.4,5.6],[-.32,3.2]]:[[0,3.9]];e&&n.rod([0,6,0],[-5.7,6.35,0],.055).rod([0,5.2,0],[-2.2,6.1,0],.03);for(let[i,a]of r){n.paint(0xc9960c).box(i,a,0,.34,.98,.24),e&&i<-1&&n.rod([i,a+.45,0],[i,6.3,0],.03);for(let e=0;e<3;e++){let r=a+.3-e*.3;n.paint(526602).box(i,r+.12,.2,.25,.02,.2);let o=new $().paint(e===t?[0xff1408,0xffa000,1239144][e]:[2753796,2759682,204814][e],e===t?3:0);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=(e+1)/12*Math.PI*2;o.tri([0,0,0],[Math.cos(t)*.105,Math.sin(t)*.105,0],[Math.cos(n)*.105,Math.sin(n)*.105,0])}n.append(o,[i,r,.126])}}return n.paint(1053204).box(.02,2.6,-.22,.3,.32,.18),e&&n.paint(809524).box(.75,5.1,0,1.3,.28,.02).paint(0xe8ebe8).box(.75,5.1,.012,1,.1,.004),n}var n6=class e{ground;cars;group=new ai;marks=[];parked;things;carCells=new Map;thingCells=new Map;fleets;signals;lights=[];near=[];last=new K(1e9,0,0);tick=0;color=new Float32Array(4);limit=600;range=260;constructor(t,n,r,i,a){this.ground=i,this.cars=a;let{marks:o,mdata:s,parked:c,things:l}=t.arrays;this.parked=c,this.things=l,this.paint(o,s,function(e){return dy(new tl({uniforms:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`
      in vec4 aMark;
      in float aLen;
      out vec3 vWorld;
      out vec4 vMark;
      out float vLen;
      void main() {
        vWorld = position;
        vMark = aMark;
        vLen = aLen;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      #ifdef PRO
      ${fy}
      ${py}
      ${Tv}
      ${ny.replace(`uniform vec4 uStreetRect;`,`uniform vec4 uStreetRect;
uniform sampler2D uNoise;`)}
      ${iy.replace(`uniform sampler2D uNoise;`,``)}
        ${my}
      }
      #else
      void main() { discard; }
      #endif`}),null)}(n));let u=(t,n,r)=>{for(let i=0;i<t.length;i+=n){let n=e.key(t[i],t[i+1]),a=r.get(n);a?a.push(i):r.set(n,[i])}};u(c,3,this.carCells),u(l,5,this.thingCells),this.fleets=[function(){let e=new $().paint(3949125);return e.lathe([[0,.2],[.35,.17],[.42,.11],[8.2,.065],[8.3,0]],8),e.rod([0,8,0],[0,8.75,-.9],.045).rod([0,8.75,-.9],[0,8.9,-2.2],.04),e.paint(0x9a9e9f).ball(0,8.86,-2.55,.17,.09,.42,8).paint(0xe9ecec,2).ball(0,8.79,-2.6,.12,.06,.27,8)}(),new $,new $().paint(1513755).lathe([[0,.17],[.06,.17],[.08,.11],[.5,.11],[.54,.14],[.58,.14],[.6,.1]],10).paint(0xa8abad).lathe([[.6,.12],[.68,.1],[.75,.04],[.8,.03],[.8,0]],10).rod([-.19,.42,0],[.19,.42,0],.045).rod([0,.4,0],[0,.4,-.2],.06),function(){let e=new $().paint(1915434).lathe([[0,.24],[.04,.26],[.86,.31],[.92,.34],[.94,.3],[.7,.28]],14).paint(0xdedfdd).ball(0,.78,0,.27,.16,.27,9);e.paint(1188888);for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.rod([Math.cos(n)*.27,.05,Math.sin(n)*.27],[Math.cos(n)*.32,.88,Math.sin(n)*.32],.012)}return e}(),new $().paint(1391224).box(0,.62,0,.52,.9,.5).hull(1.07,[.26,-.25,.25],1.24,[.26,-.13,.13]).box(-.2,.09,-.18,.07,.18,.07).box(.2,.09,-.18,.07,.18,.07).box(-.2,.09,.18,.07,.18,.07).box(.2,.09,.18,.07,.18,.07).paint(0xe6e8e8).box(0,.75,-.255,.32,.12,.01),function(){let e=new $;return[0xb01d1a,0xd9d9d4,1920143].forEach((t,n)=>{let r=(n-1)*.52;e.paint(t).box(r,.68,0,.46,.72,.42).paint(1382427).box(r,.16,0,.1,.32,.1).paint(922648,2).box(r,.82,-.215,.36,.3,.01)}),e}(),new $().paint(9146514).rod([0,0,0],[0,2.75,0],.028).paint(0xe9eae8).box(0,2.45,.035,.32,.46,.012).paint(0xa81512).box(0,2.58,.043,.26,.11,.004).box(0,2.38,.043,.24,.03,.004).box(0,2.31,.043,.24,.03,.004).paint(1336890).box(0,2.08,.035,.32,.22,.012),function(){let e=new $().paint(0xb4b8ba).box(0,.78,0,1.9,.86,1).paint(0xd6d9da).box(0,1.23,0,2,.05,1.1).paint(9409686).box(.45,1.36,0,.8,.22,.7);e.paint(0xc22a1c).box(-.05,.85,-.51,1.6,.42,.02).paint(0xf3c62c).box(-.05,.85,-.525,1.3,.16,.01),e.paint(1382170).wheel(-.7,.3,-.45,.3,.09,14).wheel(.7,.3,-.45,.3,.09,14).wheel(-.7,.3,.45,.3,.09,14).wheel(.7,.3,.45,.3,.09,14),e.paint(0xc9cccd).rod([-.5,1.25,0],[-.5,2.75,0],.025);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=(t+1)/8*Math.PI*2,i=(e,t,n)=>[-.5+Math.cos(e)*t,n,Math.sin(e)*t];e.paint(t%2?0xf2c21e:2054312).tri([-.5,2.78,0],i(r,1.35,2.3),i(n,1.35,2.3)).quad(i(r,1.35,2.3),i(r,1.36,2.12),i(n,1.36,2.12),i(n,1.35,2.3))}return e}()].map(e=>new c_(e.smooth(40),r,E3)),this.signals=[0,1,2].map(e=>t6(!0,e)).concat([0,1,2].map(e=>t6(!1,e))).map(e=>new c_(e,r,e6)),this.group.add(...this.fleets.filter((e,t)=>t!==T3).map(e=>e.mesh),...this.signals.map(e=>e.mesh))}static key(e,t){return Math.floor(e/b3+500)*1024+Math.floor(t/b3+500)}paint(e,t,n){let r=new Map,i=e.length/8;for(let t=0;t<i;t++){let n=`${Math.floor(e[t*8]/x3)}_${Math.floor(e[t*8+1]/x3)}`,i=r.get(n);i?i.push(t):r.set(n,[t])}for(let[i,a]of r){let r=new Float32Array(a.length*12),o=new Float32Array(a.length*16),s=new Float32Array(a.length*4),c=new Uint32Array(a.length*6);a.forEach((n,i)=>{let[a,l,u,d]=t.subarray(n*4,n*4+4);for(let t=0;t<4;t++){let c=e[n*8+t*2],f=e[n*8+t*2+1];r.set([c,this.ground(c,f)+.035,f],(i*4+t)*3),o.set([(d+(t>1?l:0))/100,(t===1||t===2?1:-1)*u/200,a,u/100],(i*4+t)*4),s[i*4+t]=l/100}c.set([i*4,i*4+3,i*4+2,i*4,i*4+2,i*4+1],i*6)});let l=new lo;l.setAttribute(`position`,new X(r,3)),l.setAttribute(`aMark`,new X(o,4)),l.setAttribute(`aLen`,new X(s,1)),l.setIndex(new X(c,1)),l.computeBoundingSphere();let u=new _s(l,n),[d,f]=i.split(`_`).map(Number);u.renderOrder=4,u.visible=!1,this.marks.push({mesh:u,x:(d+.5)*x3,z:(f+.5)*x3}),this.group.add(u)}}setDetail(e,t,n){this.fancy=e,this.limit=t,this.range=n,this.last.x=1e9}fancy=!1;gather(t){this.last.copy(t);for(let e of this.marks)e.mesh.visible=this.fancy&&Math.hypot(Math.max(Math.abs(t.x-e.x)-x3/2,0),Math.max(Math.abs(t.z-e.z)-x3/2,0),t.y)<650;this.near.length=this.lights.length=0;let n=Array(8).fill(0),r=Math.ceil(this.range/b3),i=[this.range,this.range,90,90,90,160,110];for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){let r=e.key(t.x+a*b3,t.z+o*b3);for(let e of this.carCells.get(r)??[]){let n=Math.hypot(this.parked[e]-t.x,this.parked[e+1]-t.z);n<this.range&&this.near.push({o:e,d:n})}for(let e of this.thingCells.get(r)??[]){let r=this.things[e],a=this.things[e+1],o=this.things[e+2],s=this.things[e+3]===S3&&e%3?C3:this.things[e+3];if(Math.hypot(r-t.x,a-t.z)>(i[s]??160)||!this.fancy&&s!==w3&&s!==T3)continue;if(s===T3){this.lights.push(e);continue}if(n[s]>=E3)continue;let c=this.fleets[s],l=n[s]++*4,u=s===C3?.5:0,d=r-Math.sin(o)*u,f=a+Math.cos(o)*u;c.at.set([d,this.ground(d,f),f,1],l),c.dir.set([Math.sin(o),0,-Math.cos(o),1],l)}}this.fleets.forEach((e,t)=>t!==T3&&(e.count=n[t])),this.near.sort((e,t)=>e.d-t.d),this.near.length>this.limit&&(this.near.length=this.limit),this.tick=0}kind(e){let t=e*.7548776662%1;return t<.5?0:t<.92?1:2}c=new Y;update(e,t){this.last.distanceToSquared(e)>225&&this.gather(e);for(let{o:e}of this.near){let t=this.parked[e],n=this.parked[e+1],r=this.parked[e+2],i=Math.sin(r),a=-Math.cos(r),o=this.kind(e),s=e*.5698402909%1,c=o!==2&&s<.04;this.c.setHex(c?_3:o===2?s<.7?0xecebe6:2764598:g3[Math.floor(s*g3.length)]),this.color[0]=this.c.r,this.color[1]=this.c.g,this.color[2]=this.c.b,this.color[3]=+!!c;let l=this.ground(t+i*1.4,n+a*1.4),u=this.ground(t-i*1.4,n-a*1.4);this.cars.add(o,t,(l+u)/2,n,1,i,(l-u)/2.8,a,this.color,0)}if(this.tick-->0)return;this.tick=12;let n=[,,,,,,].fill(0);for(let e of this.lights){let r=this.things[e],i=this.things[e+1],a=this.things[e+2],o=this.things[e+4]-1,s=t.light((o&1)==1,i)+(o&2?3:0);if(n[s]>=e6)continue;let c=this.signals[s],l=n[s]++*4;c.at.set([r,this.ground(r,i),i,1],l),c.dir.set([Math.sin(a),0,-Math.cos(a),1],l)}this.signals.forEach((e,t)=>e.count=n[t])}touch(t,n,r){for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++)for(let o of this.carCells.get(e.key(t.x+i*4,t.z+a*4))??[]){let e=t.x-this.parked[o],i=t.z-this.parked[o+1];if(e*e+i*i>36)continue;let a=Math.sin(this.parked[o+2]),s=-Math.cos(this.parked[o+2]),[c,l,u]=by[this.kind(o)],d=e*a+i*s,f=-e*s+i*a,p=t.y-this.ground(this.parked[o],this.parked[o+1]),m=c+n-Math.abs(d),h=l+n-Math.abs(f),g=u+n-p;m<=0||h<=0||g<=0||(g<=m&&g<=h?r.push({depth:g,nx:0,ny:1,nz:0}):h<=m?r.push({depth:h,nx:-s*Math.sign(f),ny:0,nz:a*Math.sign(f)}):r.push({depth:m,nx:a*Math.sign(d),ny:0,nz:s*Math.sign(d)}))}}},r6=class{material;group=new ai;built=new Map;out=0;constructor(e){this.material=e}get(e){let t=this.built.get(e);if(t)return t;let n=g_[e](),r=new ai,i=e=>{let t=new _s(e.build(),this.material);return t.renderOrder=1,t.frustumCulled=!1,t.userData.d=1,r.add(t),t};if(i(n.body),t={group:r,hood:n.hood&&i(n.hood),inside:n.inside&&i(n.inside),gear:n.gear?i(n.gear):null,spins:n.spins.map(e=>{let t=i(e.kit);return t.position.set(...e.at),{mesh:t,axis:e.axis,rate:e.rate}}),jet:null},n.jet){let[e,i,a,o]=n.jet;t.jet=function(e){let t=[],n=[];for(let r of[[[0,.95,.5,.2,.05],[.3,1.05,.3,.09,.02],[1,.25,0,0,0]],[[0,.8,.75,.6,.45],[.2,.75,.3,.32,.5],[.62,.1,0,0,0]],[[0,.95,.5,.24,.08],[.001,0,1,.8,.55]]])for(let i=0;i+1<r.length;i++)for(let a=0;a<14;a++)for(let[o,s]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let[c,l,u,d,f]=r[i+s],p=(a+o)/14*Math.PI*2;t.push(Math.sin(p)*l*e,Math.cos(p)*l*e,c),n.push(u,d,f)}let r=new lo;r.setAttribute(`position`,new Sa(t,3)),r.setAttribute(`color`,new Sa(n,3));let i=new _s(r,new Eo({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2}));return i.frustumCulled=!1,i.renderOrder=19,i}(o),r.add(t.jet),t.jet.position.set(e,i,a)}return r.visible=!1,this.group.add(r),this.built.set(e,t),t}prepare(e){this.get(e)}update(e,t,n,r){let i=this.get(t.craft.id);for(let e of this.built.values())e.group.visible=!1;if(i.group.visible=n&&(r||t.craft.plane!==null),i.group.visible){i.group.position.copy(t.pos),i.group.quaternion.copy(t.quat),i.hood&&(i.hood.visible=r),i.inside&&(i.inside.visible=!r),i.gear&&(this.out=Math.max(0,Math.min(1,this.out+(t.wheels?e:-e)*1.4)),i.gear.visible=this.out>.05,i.gear.position.y=(1-this.out)*.7);for(let n of i.spins)n.mesh.rotation[n.axis]+=n.rate*Math.PI*2*e*Math.min(1.4,.15+t.thrust);if(i.jet){let e=Math.max(0,t.thrust-.9);i.jet.visible=t.state===`flying`,i.jet.scale.set(1,1,.5+e*7*(.92+Math.random()*.16))}}}},i6=9.81,a6=new K(0,1,0),o6=(e,t,n,r=1,i)=>{let a=e.build();return{pos:Array.from(a.getAttribute(`position`).array,e=>e*r),nrm:a.getAttribute(`normal`).array,col:a.getAttribute(`aCol`).array,home:[t[0]*r,t[1]*r,t[2]*r],r:n*r,life:i}},s6=class{material;group=new ai;puffs;centre=new K;sets=new Map;now=null;age=1e9;wet=!1;size=1;fume=0;c=[];v=new K;v2=new K;q=new cn;col=new Y;origin=new K;constructor(e,t){this.material=e,this.puffs=new e4(t),this.group.add(this.puffs.mesh)}prepare(e){let t=this.sets.get(e);if(t)return t;let n=[];if(e===`drohne`){for(let e of p_())n.push(o6(e.kit,e.at,e.r,f_));for(let e=0;e<16;e++){let t=.006+Math.random()*.014;n.push(o6(new $().paint([1776928,2764081,3854442,0xf2b51c][e%4]).panel([-t,0,-t*.5],[t,0,-t*.3],[t*.6,0,t],[-t*.7,0,t*.5],[0,.002,0]),[(Math.random()-.5)*.1,.02,(Math.random()-.5)*.14],.008,f_))}}else{let t=g_[e](),r=new $().append(t.body,[0,0,0]);t.hood&&r.append(t.hood,[0,0,0]);for(let e of t.spins)r.append(e.kit,e.at);n.push(...function(e,t){let n=e.build(),r=n.getAttribute(`position`).array,i=n.getAttribute(`normal`).array,a=n.getAttribute(`aCol`).array,o=new Map;for(let e=0;e<r.length;e+=9){let n=[0,1,2].map(n=>Math.floor((r[e+n]+r[e+3+n]+r[e+6+n])/3/t[n]+.5)).join(),i=o.get(n);i||o.set(n,i=[]),i.push(e/3)}return[...o.values()].map(e=>{let t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let i of e)for(let e=i;e<i+3;e++)for(let i=0;i<3;i++)t[i]=Math.min(t[i],r[e*3+i]),n[i]=Math.max(n[i],r[e*3+i]);let o=[0,1,2].map(e=>(t[e]+n[e])/2),s=[],c=[],l=[];for(let t of e)for(let e=t;e<t+3;e++){for(let t=0;t<3;t++)s.push(r[e*3+t]-o[t]),c.push(i[e*3+t]);for(let t=0;t<4;t++)l.push(a[e*4+t])}return{pos:s,nrm:c,col:l,home:o,r:Math.min(.35,Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2])*.16)}})}(r,[1.7,1.3,1.9]))}let r=e===`drohne`?1:7;for(let e=0;e<16;e++)n.push(o6(new $().paint(e%3?0xffb43a:0xfff0c0,3).box(0,0,0,.004,.004,.022),[0,.02,0],.004,r,.35+Math.random()*.6));let i=0;for(let e of n)i+=e.pos.length;let a=new Float32Array(i),o=new Float32Array(i),s=new Float32Array(i/3*4),c=[],l=0;for(let e of n)a.set(e.pos,l),o.set(e.nrm,l),s.set(e.col,l/3*4),c.push({first:l/3,count:e.pos.length/3,r:e.r,life:e.life??60,home:new K(...e.home),pos:new K,vel:new K,quat:new cn,spin:new K,rest:!1}),l+=e.pos.length;let u=new lo;u.setAttribute(`position`,new X(new Float32Array(i),3).setUsage(pt)),u.setAttribute(`normal`,new X(new Float32Array(i),3).setUsage(pt)),u.setAttribute(`aCol`,new X(s,4));let d=new _s(u,this.material);return d.frustumCulled=!1,d.visible=!1,d.renderOrder=1,d.userData.d=3,this.group.add(d),t={mesh:d,geo:u,pos0:a,nrm0:o,pieces:c},this.sets.set(e,t),t}burst(e,t,n,r,i,a){this.clear();let o=this.now=this.prepare(e),s=e!==`drohne`;this.size=s?9:1,this.age=0,this.wet=a,this.fume=0,this.origin.copy(t),this.centre.copy(t),o.mesh.position.copy(t),o.mesh.visible=!0;let c=Math.min(r.length(),s?70:25),l=r.dot(i),u=s?1.5:1;for(let e of o.pieces)e.rest=!1,e.quat.copy(n),e.pos.copy(e.home).applyQuaternion(n).add(t),e.vel.copy(r).addScaledVector(i,-l).multiplyScalar(.12+Math.random()*.28),e.vel.addScaledVector(i,(1.1*u+c*(.05+Math.random()*.13))*(.35+Math.random())),this.v.set(Math.random()-.5,Math.random()-.35,Math.random()-.5).multiplyScalar(2*u+c*.16),e.vel.add(this.v),e.life<1&&e.vel.multiplyScalar(2.2),e.spin.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(s?11:34);let d=this.size,f=e=>(Math.random()-.5)*e,p=(e,n,r,a,o,s,c,l,u)=>{this.col.setHex(n);for(let n=0;n<e;n++){let e=l*(.3+Math.random());this.puffs.add(t,i.x*e+f(l),i.y*e+Math.abs(f(l))*.6,i.z*e+f(l),this.col,r,a,o*d*(.6+Math.random()*.8),s*d*(.6+Math.random()*.8),c*(.6+Math.random()*.8),u)}};a?(p(26,0xe9f3f7,.55,0,.12,.75,1.1,s?14:3.4,-1.2),p(8,0xf6fafc,.7,0,.08,.35,.8,s?20:5,-2.5)):(s&&(p(16,0xffa030,.95,1,.3,1.15,.9,13,3),p(18,1841689,.8,0,.25,1.5,4.5,9,3.5)),p(16,0x9d958a,.4,0,.1,.95,1.5,s?10:2.2,.25))}clear(){this.now&&(this.now.mesh.visible=!1),this.now=null}update(e,t){this.puffs.update(e);let n=this.now;if(!n||e<=0)return;this.age+=e;let r=n.geo.getAttribute(`position`),i=n.geo.getAttribute(`normal`),a=r.array,o=i.array,{x:s,y:c,z:l}=this.origin;if(!this.wet&&this.age<9&&(this.fume-=e)<=0){this.fume=.16;let e=this.size;this.puffs.add(this.centre,(Math.random()-.5)*.3*e,.5,(Math.random()-.5)*.3*e,this.col.setHex(e>1?2367775:7039076),e>1?.55:.32,0,.1*e,.65*e,2.4,.5+e*.25)}this.v.set(0,0,0);let u=0;for(let r of n.pieces){let i=this.age>r.life;!i&&!r.rest&&this.fly(r,e,t),!i&&r.life>1&&r.count>60&&(this.v.add(r.pos),u++);let d=+!i,{x:f,y:p,z:m,w:h}=r.quat,g=f*f,_=p*p,v=m*m,y=f*p,b=f*m,x=p*m,S=h*f,C=h*p,w=h*m,T=1-2*(_+v),E=2*(y-w),D=2*(b+C),O=2*(y+w),k=1-2*(g+v),A=2*(x-S),j=2*(b-C),M=2*(x+S),N=1-2*(g+_),P=r.pos.x-s,ee=r.pos.y-c,te=r.pos.z-l;for(let e=r.first*3,t=e+r.count*3;e<t;e+=3){let t=n.pos0[e]*d,r=n.pos0[e+1]*d,i=n.pos0[e+2]*d;a[e]=T*t+E*r+D*i+P,a[e+1]=O*t+k*r+A*i+ee,a[e+2]=j*t+M*r+N*i+te;let s=n.nrm0[e],c=n.nrm0[e+1],l=n.nrm0[e+2];o[e]=T*s+E*c+D*l,o[e+1]=O*s+k*c+A*l,o[e+2]=j*s+M*c+N*l}}u&&this.centre.copy(this.v.divideScalar(u)),r.needsUpdate=i.needsUpdate=!0}fly(e,t,n){e.vel.y-=i6*t,e.vel.multiplyScalar(1-Math.min(.5,t*(e.r<.02?.9:.25))),e.pos.addScaledVector(e.vel,t);let r=e.spin.length();r>.01&&e.quat.premultiply(this.q.setFromAxisAngle(this.v2.copy(e.spin).divideScalar(r),r*t)).normalize(),n.sphere(e.pos,e.r,this.c);let i=n.ground(e.pos.x,e.pos.z);if(e.pos.y<i+e.r*.4){if(n.water(e.pos.x,e.pos.z)){e.pos.y<i-.6*this.size&&(e.rest=!0),e.vel.multiplyScalar(.8);return}this.c.push({depth:i+e.r*.4-e.pos.y,nx:0,ny:1,nz:0})}for(let t of this.c){let n=e.vel.x*t.nx+e.vel.y*t.ny+e.vel.z*t.nz;if(e.pos.x+=t.nx*t.depth,e.pos.y+=t.ny*t.depth,e.pos.z+=t.nz*t.depth,n>=0)continue;let r=-n*1.35;e.vel.x+=t.nx*r,e.vel.y+=t.ny*r,e.vel.z+=t.nz*r,e.vel.multiplyScalar(.72),e.spin.multiplyScalar(.55),t.ny>.7&&e.vel.length()<.35&&(e.rest=!0,this.v2.set(0,1,0).applyQuaternion(e.quat),this.v2.y<0&&this.v2.negate(),e.quat.premultiply(this.q.setFromUnitVectors(this.v2,a6)))}}lookout(e,t,n,r,i){let a=Math.abs(n.y)<.6,o=this.size,s=a?Math.atan2(n.x,n.z):Math.atan2(-t.x,-t.z);for(let t of o>1?[23,15,9]:[1.9,1.4,1])for(let n of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,Math.PI]){let o=s+n,c=Math.sin(o),l=Math.cos(o),u=t*(a?.35:.55),d=!0;for(let n=2;n<=9&&d;n++){let a=n/9;i.set(e.x+c*t*a,e.y+u*a+.1,e.z+l*t*a),r.sphere(i,.3,this.c),d=!this.c.length&&i.y>r.ground(i.x,i.z)+.3}if(d)return i}return i.copy(e).addScaledVector(n,.9*o)}},c6=14,l6=class{collider;group=new ai;traffic;cars;streets;sky;fun;ride;wreck;shoot;people;rooftop;boats=[];ships;on=!0;constructor(e,t,n,r,i,a,o){this.collider=o;let s=yy(i,!0),c=yy(i,!1);this.cars=new i2(s,s3+700),this.traffic=new y3(e,this.cars,o.ground),this.streets=new n6(n,i,s,o.ground,this.cars),this.sky=new o3(new i3(o.blocks,a.near),o.ground,a.near,c),this.fun=new p2(t,c,s,o),this.ride=new r6(c),this.wreck=new s6(c,i),this.shoot=new h4(s,o,this.sky,this.wreck.puffs),this.people=new E2(r,yy(i,!0,!0),o.ground,this.traffic),this.rooftop=new r4(r,s,i,o.ground),this.ships=new c_(function(){let e=new $;e.paint(0xffffff,1).hull(-.4,[3.6,-15,16],2.4,[4.6,-19,17]),e.paint(0xf0f0ea).hull(2.4,[4,-11,14],5,[4,-11,14]).hull(5,[3.4,-8,9],7.4,[3.2,-7,8.6]),e.paint(1581611,2).box(0,3.9,1.5,8.1,1,22).box(0,6.5,-1,6.7,.9,13),e.paint(2764081).box(0,8.4,5,1.4,2,2).rod([0,7.4,-4],[0,11.5,-4],.12),e.paint(0xb9c4c8);for(let t of[-1,1])e.quad([+t,.25,-17],[t*9,.2,14],[t*7.5,.2,14],[+t,.25,-14]);return e.quad([-2.6,.22,16],[2.6,.22,16],[4.5,.2,58],[-4.5,.2,58])}(),s,c6),this.ships.mesh.userData.d=900,this.route(a),this.group.add(this.cars.group,this.streets.group,this.sky.group,this.fun.group,this.ships.mesh,this.shoot.group,this.people.group,this.rooftop.group),o.movers=(e,t,n)=>{if(!this.on)return;let r=n.length;this.traffic.touch(e,t,n),this.streets.touch(e,t,n),this.sky.touch(e,t,n),t<1&&(this.fun.touch(e,t,n),this.rooftop.touch(e,t,n));for(let e=r;e<n.length;e++)n[e].thing=!0}}route(e){let[t,n,r,i]=e.near,a=7,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=(e,t)=>{for(let n=0;n<6;n++)if(!this.collider.water(e+Math.cos(n*Math.PI/3)*90,t+Math.sin(n*Math.PI/3)*90))return!1;return!0},c=new Y,l=[0xe8762c,2047864,0xf2f2ee,0x9c1f1f,1335402];for(let e=0;e<6e3&&this.boats.length<c6;e++){let e=t+400+o()*(n-t-800),a=-(r+400+o()*(i-r-800));if(!s(e,a))continue;let u=(o()-.5)*1.2,d=Math.sin(u),f=-Math.cos(u),p=0;for(;p<4e3&&s(e+d*(p+60),a+f*(p+60));)p+=60;p<1500||(c.setHex(l[this.boats.length%l.length]),this.ships.tint.set([c.r,c.g,c.b,0],this.boats.length*4),this.boats.push({x:e,z:a,dx:d,dz:f,length:p,s:o()*p,way:o()<.5?1:-1,heading:0}))}for(let e of this.boats)e.heading=Math.atan2(e.dx*e.way,e.dz*e.way)}setDetail(e,t,n,r){this.on=t,this.group.visible=this.traffic.visible=t,this.traffic.limit=n?1200:[620,520,400,280][e],this.traffic.gap=n?16:18,this.cars.reach=r?95:n?60:[28,24,18,10][e],this.streets.setDetail(r,n?700:[110,90,60,30][e],n?300:[110,100,85,70][e]),this.sky.limit=[3,3,3,2][e],this.fun.limit=n?24:6,this.shoot.limit=n?56:[38,32,24,18][e],this.people.limit=r?700:0,this.rooftop.on=r,t||(this.people.clear(),this.sky.clear(),this.shoot.clear())}get caption(){return this.on?this.fun.caption||this.sky.caption:``}update(e,t,n,r){this.on&&(this.cars.begin(t),this.traffic.update(e,t),this.streets.update(t,this.traffic),this.cars.end(),this.sky.update(e,t,n,r),this.fun.update(e,t,r),this.people.update(e,t),this.rooftop.update(e,t),this.boats.forEach((t,n)=>{let r=Math.atan2(t.dx*t.way,t.dz*t.way),i=Math.atan2(Math.sin(r-t.heading),Math.cos(r-t.heading));Math.abs(i)>.05?t.heading+=Math.sign(i||1)*Math.min(Math.abs(i),e*.16):(t.s+=t.way*e*9,(t.s<0||t.s>t.length)&&(t.s=Math.min(t.length,Math.max(0,t.s)),t.way=-t.way));let a=t.x+t.dx*t.s,o=t.z+t.dz*t.s;this.ships.at.set([a,this.collider.ground(a,o),o,1],n*4),this.ships.dir.set([Math.sin(t.heading),0,Math.cos(t.heading),1],n*4)}),this.ships.count=this.boats.length)}},u6=e=>e instanceof mo?{array:e.data.array,stride:e.data.stride}:{array:e.array,stride:e.itemSize};function d6(e,t){let n=new K(1/0,1/0,1/0),r=n.clone().negate();for(let{mesh:t}of e){let e=t.position,i=t.scale.x;n.min(e),r.max(new K(e.x+i,e.y+i,e.z+i))}let i=Math.max(r.x-n.x,r.y-n.y,r.z-n.z),a=e.map(({levels:e})=>{let n=e[t].index.array,r=new Int32Array(e[0].getAttribute(`position`).count).fill(-1);for(let e=0;e<n.length;e++)r[n[e]]=0;return r}),o=0;for(let e of a)for(let t=0;t<e.length;t++)e[t]===0&&(e[t]=o++);let s=e[0].levels[0],c={},l=new Uint16Array(o*4),u=new ta,d=new K;e.forEach(({mesh:e,levels:t},r)=>{let{array:o,stride:s}=u6(t[0].getAttribute(`position`)),c=e.scale.x/i,f=[e.position.x-n.x,e.position.y-n.y,e.position.z-n.z].map(e=>e/i*65535);a[r].forEach((e,t)=>{if(!(e<0)){for(let n=0;n<3;n++)l[e*4+n]=Math.round(o[t*s+n]*c+f[n]);l[e*4+3]=o[t*s+3],u.expandByPoint(d.set(l[e*4],l[e*4+1],l[e*4+2]).multiplyScalar(1/65535))}})});let f=new uo(l,4);for(let[t,n]of Object.entries(s.attributes))if(t===`position`)c[t]=new mo(f,3,0,!0);else if(t===`wslope`)c[t]=new mo(f,1,3,!0);else{let{array:r,stride:i}=u6(n),s=new r.constructor(o*i);e.forEach(({levels:e},n)=>{let r=u6(e[0].getAttribute(t)).array;a[n].forEach((e,t)=>{if(e>=0)for(let n=0;n<i;n++)s[e*i+n]=r[t*i+n]})}),c[t]=n instanceof mo?new mo(new uo(s,i),n.itemSize,n.offset,n.normalized):new X(s,n.itemSize,n.normalized)}let p=[];for(let n=t;n<e[0].levels.length;n++){let t=e.reduce((e,t)=>e+t.levels[n].index.count,0),r=o<65536?new Uint16Array(t):new Uint32Array(t),i=0;e.forEach((e,t)=>{let o=e.levels[n].index.array;for(let e=0;e<o.length;e++)r[i++]=a[t][o[e]]});let s=new lo;for(let[e,t]of Object.entries(c))s.setAttribute(e,t);s.setIndex(new X(r,1)),s.boundingBox=u,s.boundingSphere=u.getBoundingSphere(new Ea),p.push(s)}let m=new _s(p[0],e[0].mesh.material);return m.position.copy(n),m.scale.setScalar(i),m.renderOrder=e[0].mesh.renderOrder,m.visible=!1,{mesh:m,levels:p}}var f6=4096,p6=3072,m6=e=>[e%3*1365,Math.floor(e/3)*912,1365,912],h6=e=>[e*832,1824,832,1248],g6={sparkasse:m6(0),familie:m6(1),krippe:m6(2),gymnasium:m6(3),siegburg:m6(4),caravan:m6(5),nudeln:h6(0),hotdog:h6(1),strand:h6(2),pizza:h6(3)},_6=[{line:[-598.4,-88,-598.4,-144],field:[20.6,49.8],ads:[[`pizza`,9.2,35.2,17.6],[`hotdog`,28,35.2,17.6],[`nudeln`,46.8,35.2,17.6]]},{line:[-598,-171.9,-598.2,-218.1],field:[20.2,40.7],ads:[[`gymnasium`,11.6,30.5,22.3],[`siegburg`,34.6,30.5,22.3]]},{line:[-601.2,-28.2,-601.3,-44.2],ads:[[`strand`,8,36,16]]},{line:[-563.4,-221.7,-555.9,-175.6],field:[20,33.3],ads:[[`caravan`,11.7,28.6,22.4],[`krippe`,35,28.6,22.4]]},{line:[-550.4,-145.3,-543.9,-105.7],field:[20.6,42.7],ads:[[`familie`,13.8,31.7,26],[`strand`,33.5,31.7,11.55]]},{line:[-532.1,-56,-520.9,-16.3],field:[21.2,50.4],ads:[[`sparkasse`,14.1,30.8,27.4],[`nudeln`,34.8,30.8,12.18],[`familie`,7,45.4,13.2],[`caravan`,20.6,45.4,13.2],[`krippe`,34.2,45.4,13.2]]},{line:[-541.7,26.3,-566.7,26.3],ads:[[`pizza`,12.5,36,16]]}],v6=.4,y6=.85,b6=.22,x6=7,S6=1700,C6=[[450,1],[900,.6],[1700,.35],[3e3,.2]];function w6(e,t,n){let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)}function T6(e,t){let n=new vc(1,e).rotateZ(.5536),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getY(e),a=r.getZ(e),o=1+(w6(Math.round(n*9),Math.round(i*9),Math.round(a*9))-.5)*t;r.setXYZ(e,n*o,.66+i*o*.335,a*o)}return n}function E6(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=t.reduce((e,t)=>e+t.getAttribute(`position`).count,0),r=new Float32Array(n*3),i=new Float32Array(n*3),a=0;for(let e of t)r.set(e.getAttribute(`position`).array,a),i.set(e.getAttribute(`normal`).array,a),a+=e.getAttribute(`position`).count*3;return{pos:r,nrm:i}}var eb=600,tb=class{shared;group=new ai;data;near;leaves=null;nearGeo;nearPos=new Float32Array(S6*4);nearVar=new Float32Array(S6*3);last=new K(1e9,0,0);cells=new Map;order=new Uint32Array(S6);dist=new Float32Array(S6);posCopy=new Float32Array(S6*4);varCopy=new Float32Array(S6*3);radius=170;reach=170;domes;limit=S6;range=1;far=[];wide=[];switchUniforms=[];constructor(e,t,n){this.shared=t,this.data=e.arrays.data;let r=this.data.length/x6;for(let e=0;e<r;e++){let t=vv.treeKey(this.data[e*x6],this.data[e*x6+2]),n=this.cells.get(t);n?n.push(e*x6):this.cells.set(t,[e*x6])}let i=vy(t,!1);this.switchUniforms.push(i.uniforms.uSwitch.value);let a=E6([function(){let e=[],t=[],n=(e,t,n,r)=>{let i=(e+r)/5*Math.PI*2;return[Math.cos(i)*t,n,Math.sin(i)*t]},r=(...n)=>{for(let r of n){e.push(...r);let n=new K(r[0],(r[1]-.6)*2.4,r[2]).normalize();t.push(n.x,n.y,n.z)}};for(let e=0;e<5;e++){let t=n(e,.98,.45,0),i=n(e+1,.98,.45,0),a=n(e,.74,.84,.5),o=n(e+1,.74,.84,.5);r(i,t,a),r(i,a,o),r([0,.98,0],o,a)}let i=new lo;return i.setAttribute(`position`,new Sa(e,3)),i.setAttribute(`normal`,new Sa(t,3)),i}()]);this.domes=[a,E6([T6(1,.5)])];let o=new Map,[s,,c]=n.core;for(let e=0;e<r;e++){let t=e*x6,n=`${Math.floor((this.data[t]-s)/500)}_${Math.floor((-this.data[t+2]-c)/500)}`,r=o.get(n);r?r.push(t):o.set(n,[t])}let l=e=>{e.sort((e,t)=>this.data[e+6]*977%1-this.data[t+6]*977%1);let t=new mu;t.setAttribute(`position`,new X(a.pos,3)),t.setAttribute(`normal`,new X(a.nrm,3));let n=new Float32Array(e.length*4),r=new Float32Array(e.length*3),o=new ta,s=new K;e.forEach((e,t)=>{n.set(this.data.subarray(e,e+4),t*4),r.set(this.data.subarray(e+4,e+7),t*3),o.expandByPoint(s.set(this.data[e],this.data[e+1],this.data[e+2]))}),t.setAttribute(`iPos`,new bs(n,4)),t.setAttribute(`iVar`,new bs(r,3)),t.instanceCount=e.length,t.boundingSphere=o.expandByScalar(25).getBoundingSphere(new Ea);let c=new _s(t,i);return c.renderOrder=1,this.group.add(c),{mesh:c,total:e.length,center:t.boundingSphere.center,distance:0}},u=new Map;for(let[e,t]of o){let n=l(t);this.far.push(n);let[r,i]=e.split(`_`).map(Number),a=`${r>>1}_${i>>1}`,o=u.get(a)??{list:[],members:[]};o.list.push(...t),o.members.push(n),u.set(a,o)}for(let{list:e,members:t}of u.values())t.length>1&&this.wide.push({field:l(e),members:t});let d=new gc(.75,1,.5,5,1,!0);d.translate(0,.25,0);let f=d.getAttribute(`position`);for(let e=0;e<f.count;e++)f.getY(e)>.29&&f.setY(e,.29);let p=E6([T6(1,.42),d]);this.nearGeo=new mu,this.nearGeo.setAttribute(`position`,new X(p.pos,3)),this.nearGeo.setAttribute(`normal`,new X(p.nrm,3));let m=new bs(this.nearPos,4),h=new bs(this.nearVar,3);m.setUsage(pt),h.setUsage(pt),this.nearGeo.setAttribute(`iPos`,m),this.nearGeo.setAttribute(`iVar`,h),this.nearGeo.instanceCount=0,this.near=new _s(this.nearGeo,vy(t,!0)),this.near.frustumCulled=!1,this.near.renderOrder=1,this.near.userData.d=-1,this.group.add(this.near)}collision(){return{cell:this.cells,data:this.data}}setPro(e){if(e&&!this.leaves){let e=function(){let e=[],t=[],n=[],r=[],i=new K,a=new K,o=new K,s=new K,c=new K,l=[[0,.8,0,.5],[.44,.62,.1,.46],[-.28,.66,.42,.45],[-.3,.58,-.4,.44],[.2,.74,-.42,.38],[.14,.52,.46,.36]];for(let u=0;u<l.length*22;u++){let[d,f,p,m]=l[Math.floor(u/22)],h=1-2*(u%22+.5)/22,g=u*2.39996,_=Math.sqrt(1-h*h),v=m*(.62+.42*w6(u,1,2));s.set(Math.cos(g)*_,h,Math.sin(g)*_),i.set(d+s.x*v,f+s.y*v*.4,p+s.z*v),a.set(w6(u,3,1)-.5,w6(u,4,1)-.5,w6(u,5,1)-.5).cross(s).normalize(),o.crossVectors(s,a).addScaledVector(s,(w6(u,6,1)-.5)*1.6).normalize();let y=.17+.11*w6(u,7,1);for(let[l,u]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){c.copy(i).addScaledVector(a,l*y).addScaledVector(o,u*y),e.push(c.x,c.y,c.z),r.push(i.x,i.y,i.z),n.push(l*.5+.5,u*.5+.5);let d=s.clone().multiplyScalar(.8).addScaledVector(a,l*.35).addScaledVector(o,u*.35).normalize();t.push(d.x,d.y,d.z)}}let u=(i,a,o,s)=>{i.y*=35,a.y*=35;let c=new gc(s,o,i.distanceTo(a),6,1,!0).toNonIndexed();c.applyQuaternion(new cn().setFromUnitVectors(new K(0,1,0),a.clone().sub(i).normalize())),c.translate((i.x+a.x)/2,(i.y+a.y)/2,(i.z+a.z)/2);let l=c.getAttribute(`position`),u=c.getAttribute(`normal`);for(let i=0;i<l.count;i++)e.push(l.getX(i),l.getY(i)/35,l.getZ(i)),t.push(u.getX(i),u.getY(i),u.getZ(i)),n.push(-1,-1),r.push(0,.5,0)},d=(e,t,n)=>new K(e,t,n);u(d(0,0,0),d(0,.4,0),1,.74),u(d(0,.38,0),d(.6,.8,.3),.7,.2);for(let[e,t,n]of[[4.4,.62,1],[-2.8,.66,4],[-3,.58,-3.8],[2,.72,-4]])u(d(0,.34+.02*e*.3,0),d(e,t,n),.5,.14);let f=new mu;return f.setAttribute(`position`,new Sa(e,3)),f.setAttribute(`normal`,new Sa(t,3)),f.setAttribute(`uv2`,new Sa(n,2)),f.setAttribute(`aMid`,new Sa(r,3)),f.instanceCount=0,f}();for(let t of[`iPos`,`iVar`])e.setAttribute(t,this.nearGeo.getAttribute(t));this.leaves=new _s(e,function(e,t){return dy(new tl({uniforms:{...e,uLeaf:{value:t}},side:2,alphaToCoverage:!0,vertexShader:py+oy,fragmentShader:`#ifdef PRO
      ${fy}
      ${py}
      ${Tv}
      ${sy}
        ${my}
      }
      #else
      void main() { discard; }
      #endif`}),cy)}(this.shared,function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<420;e++){let n=r()*6.283,i=Math.sqrt(r())*.44*512,a=Math.round(70+e/420*150*(.6+.4*r()));t.save(),t.translate(256+Math.cos(n)*i,256+Math.sin(n)*i),t.rotate(r()*6.283),t.fillStyle=`rgb(${a},${a},${a})`,t.beginPath(),t.ellipse(0,0,15+r()*7,7+r()*4,0,0,6.283),t.fill(),t.restore()}let i=new dc(e);return i.anisotropy=4,i}())),this.leaves.frustumCulled=!1,this.leaves.renderOrder=1,this.leaves.userData.d=-1,this.group.add(this.leaves)}this.leaves&&(this.leaves.visible=e),this.near.visible=!e,this.reach=e?250:170;let{pos:t,nrm:n}=this.domes[+!!e],r=new X(t,3),i=new X(n,3);for(let e of[...this.far,...this.wide.map(e=>e.field)])e.mesh.geometry.setAttribute(`position`,r).setAttribute(`normal`,i);this.last.x=1e9}setDetail(e,t){this.range=e,this.limit=t,this.last.x=1e9}update(e){if(Math.hypot(e.x-this.last.x,e.z-this.last.z)<25)return;this.last.copy(e);for(let t of this.far){let n=Math.max(0,t.center.distanceTo(e)-300),r=n/this.range,i=C6.find(e=>r<e[0])?.[1]??0;t.mesh.visible=i>0,t.mesh.userData.d=t.distance=n,t.mesh.geometry.instanceCount=Math.ceil(t.total*i)}for(let{field:e,members:t}of this.wide){let n=Math.min(...t.map(e=>e.distance)),r=n>eb*this.range,i=t.reduce((e,t)=>e+(t.mesh.visible?t.mesh.geometry.instanceCount:0),0);if(e.mesh.visible=r&&i>0,r){e.mesh.userData.d=n,e.mesh.geometry.instanceCount=i;for(let e of t)e.mesh.visible=!1}}let t=0;for(let n=0;n<3&&!((t=this.collect(e,this.radius))<=this.limit);n++)this.radius*=.8;let n=this.radius;t<this.limit*.5&&(this.radius=Math.min(this.reach,this.radius*1.15)),t=Math.min(t,this.limit),this.sortNear(e,t),this.nearGeo.instanceCount=t,this.leaves&&(this.leaves.geometry.instanceCount=t);for(let[e,n]of[[`iPos`,4],[`iVar`,3]]){let r=this.nearGeo.getAttribute(e);r.clearUpdateRanges(),r.addUpdateRange(0,t*n),r.needsUpdate=!0}for(let t of this.switchUniforms)t.set(e.x,e.y,e.z,n)}sortNear(e,t){let n=this.nearPos,r=this.nearVar,{dist:i,posCopy:a,varCopy:o}=this;a.set(n),o.set(r);for(let r=0;r<t;r++)this.order[r]=r,i[r]=(n[r*4]-e.x)**2+(n[r*4+2]-e.z)**2;let s=this.order.subarray(0,t).sort((e,t)=>i[e]-i[t]);for(let e=0;e<t;e++){let t=s[e];for(let r=0;r<4;r++)n[e*4+r]=a[t*4+r];for(let n=0;n<3;n++)r[e*3+n]=o[t*3+n]}}collect(e,t){let n=0,r=Math.ceil(t/16);for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){let r=this.cells.get(vv.treeKey(e.x+i*16,e.z+a*16));if(r)for(let i of r)Math.hypot(this.data[i]-e.x,this.data[i+2]-e.z)>=t||(n<S6&&(this.nearPos.set(this.data.subarray(i,i+4),n*4),this.nearVar.set(this.data.subarray(i+4,i+7),n*3)),n++)}return n}},nb=12.5,rb=2,ib=[[340,8],[700,30],[1300,100]],ab=[[1500,50],[3200,180]],ob=125,sb={walls:0,trees:1,ground:2,far:3,sky:10},cb=330,lb=26;function ub(e,t,n,r,i,a){let[o,s]=t;return(t,c)=>{let l=Math.min(Math.max((t-n)/i,0),s-1.001),u=Math.min(Math.max((c-r)/a,0),o-1.001),d=Math.floor(u),f=Math.floor(l),p=u-d,m=l-f,h=d*s+f,g=e[h],_=e[h+1],v=e[h+s],y=e[h+s+1];return(m>p?g+(_-g)*m+(y-_)*p:g+(v-g)*p+(y-v)*m)/100}}var db=class e{renderer;scene=new pi;root=new ai;collider=new vv;world;trees;life;shared;sun=new K;stats={hires:0,triangles:0};detailLevel=1;water;ktx;core=[];lods=[];farWalls;clusters=[];base;lodAt=new K(1e9,0,0);hires=[];loading=0;pendingUpload=null;sky;constructor(e){this.renderer=e,this.scene.add(this.root),e.setOpaqueSort((e,t)=>e.renderOrder-t.renderOrder||(e.object.userData.d??0)-(t.object.userData.d??0)||e.id-t.id),this.ktx=new uv().setTranscoderPath(`./basis/`).setWorkerLimit(2).detectSupport(e)}async load(e,t){let n=this.world=await Cv(`world.json`),r=sn.degToRad(n.sun.azimuth),i=sn.degToRad(n.sun.elevation);this.sun.set(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i)),this.shared=function(e){return{uSun:{value:e},uSunCol:{value:new Y(1,.93,.8).multiplyScalar(2.35)},uZenith:{value:new Y(.1,.24,.56)},uHorizon:{value:new Y(.6,.71,.83)},uLight:{value:null},uLightRect:{value:new wn},uTime:{value:0},uNoise:{value:null},uShadowA:{value:null},uShadowB:{value:null},uShadowMA:{value:new nr},uShadowMB:{value:new nr},uEnv:{value:null},uPlain:{value:0},uHd:{value:null},uRelief:{value:null},uStoff:{value:null},uSigns:{value:null},uStreet:{value:null},uStreetRect:{value:new wn}}}(this.sun),this.shared.uNoise.value=this.makeNoise();let a=n.blocks,o=a.length+56+14+11+(t?4:0),s=0,c=(t,n)=>t.then(t=>(e(++s/o,n),t)),[l,u,d,f,p,m,h,g,_]=await Promise.all([c(wv(`facades.png`),`Fassaden`),c(wv(`water.png`),`Hudson und East River`),c(Sv(`geo/light.bin`),`Sonnenlicht`),c(Sv(`geo/terrain.bin`),`Gelände`),c(Sv(`geo/trees.bin`),`Bäume`),c(Sv(`geo/roads.bin`),`Straßen`),c(Sv(`geo/spots.bin`),`Überraschungen`),c(Sv(`geo/streets.bin`),`Markierungen`),c(Sv(`geo/details.bin`),`Gehwege und Dächer`)]);t&&await this.loadFine(e=>c(e,`feine Oberflächen`)),this.setupLight(d),this.setupWater(u);let v=this.facadeArray(l),y=hy(this.shared,v);this.farWalls=hy(this.shared,v,!0),this.setupGround(f);let[b,x,S]=n.core,C=a.find(e=>e.core).size;this.base=_y(this.shared,this.water,null,new wn(b,-S,C,(x-b)/C),!0,!0);let w=[...a],T=[],E=async()=>{for(let e=w.shift();e;e=w.shift())await c(e.core?this.addCore(e,y,f):this.addSkyline(e,y),e.core?`Midtown`:`Skyline`)};for(let e=0;e<6;e++)T.push(E());let D=this.loadGroundTextures(f,e=>c(e,`Luftbilder`)),O=c(Promise.resolve(null),`Plakate`);await Promise.all([...T,D]);let k=await O;k&&(k.anisotropy=8,this.root.add(function(e,t){let n=[],r=[],i=[],a=[],o=new K,s=new K,c=new K(0,1,0),l=new K,u=new K,d=(e,t,d,f)=>{let[p,m,h,g]=f??[0,0,0,0],_=(e,t,d)=>{let f=n.length/3;e.forEach(([e,a,f],_)=>{u.copy(l).addScaledVector(s,e).addScaledVector(c,a).addScaledVector(o,f),n.push(u.x,u.y,u.z),r.push(t.x,t.y,t.z);let v=+(_===1||_===2),y=_>1?0:1;i.push(d?(p+2+v*(h-4))/f6:-1,d?(m+2+y*(g-4))/p6:-1)}),a.push(f,f+1,f+2,f,f+2,f+3)},v=f?b6:0,y=e+v,b=t+v,x=d+v*.4;_([[-e,-t,d],[e,-t,d],[e,t,d],[-e,t,d]],o,f!==null),f&&(_([[-y,-b,x],[y,-b,x],[y,-t,x],[-y,-t,x]],o,!1),_([[-y,t,x],[y,t,x],[y,b,x],[-y,b,x]],o,!1),_([[-y,-t,x],[-e,-t,x],[-e,t,x],[-y,t,x]],o,!1),_([[e,-t,x],[y,-t,x],[y,t,x],[e,t,x]],o,!1));let S=o.clone().negate(),C=s.clone().negate(),w=c.clone().negate();_([[-y,b,x],[y,b,x],[y,b,.02],[-y,b,.02]],c,!1),_([[-y,-b,.02],[y,-b,.02],[y,-b,x],[-y,-b,x]],w,!1),_([[-y,-b,.02],[-y,-b,x],[-y,b,x],[-y,b,.02]],C,!1),_([[y,-b,x],[y,-b,.02],[y,b,.02],[y,b,x]],s,!1),_([[y,-b,.02],[-y,-b,.02],[-y,b,.02],[y,b,.02]],S,!1)};for(let{line:[e,t,n,r],field:i,ads:a}of _6){let c=Math.hypot(n-e,r-t);s.set((n-e)/c,0,(r-t)/c),o.set(-s.z,0,s.x);let u=(n,r)=>l.set(e+s.x*n,r,t+s.z*n);i&&(u(c/2,(i[0]+i[1])/2),d(c/2,(i[1]-i[0])/2,v6,null));for(let[e,t,n,r]of a){let i=g6[e];u(t,n),d(r/2,r*i[3]/i[2]/2,y6,i)}}let f=new lo;f.setAttribute(`position`,new Sa(n,3)),f.setAttribute(`normal`,new Sa(r,3)),f.setAttribute(`uv`,new Sa(i,2)),f.setIndex(a),f.computeBoundingSphere();let p=new _s(f,dy(new tl({uniforms:{...e,uPoster:{value:t}},vertexShader:`
      out vec3 vWorld;
      out vec3 vN;
      out vec2 vUv;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vN = normal;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      ${fy}
      ${py}
      uniform sampler2D uPoster;
      in vec3 vWorld;
      in vec3 vN;
      in vec2 vUv;
      void main() {
        vec3 toP = vWorld - cameraPosition;
        vec3 N = normalize(vN), V = normalize(toP);
        vec2 L = cityLight(vWorld, N);
        float ndl = max(dot(N, uSun), 0.0) * L.x;
        float f = pow(1.0 - abs(dot(V, N)), 5.0);
        vec3 col;
        if (vUv.x < 0.0) {
          col = vec3(0.018, 0.019, 0.021) * (uSunCol * ndl + uHorizon * L.y) + skySoft(reflect(V, N)) * 0.05 * L.y;
        } else {
          // Umkehrung der Filmkurve: das Foto soll so aussehen, wie es ist
          vec3 y = min(texture(uPoster, vUv).rgb * 0.94, 0.93);
          vec3 a = 2.51 - 2.43 * y, b = 0.03 - 0.59 * y;
          col = (-b + sqrt(b * b + 0.56 * a * y)) / (2.0 * a);
          col = col * (0.92 + 0.10 * ndl) + skySoft(reflect(V, N)) * (0.012 + 0.25 * f) * L.y;
        }
        gl_FragColor = vec4(haze(col, toP), 1.0);
        ${my}
      }`})));return p.userData.d=60,p}(this.shared,k))),this.buildClusters(),this.root.add(this.spareDetail()),this.trees=new tb(p,this.shared,n),this.root.add(this.trees.group),this.collider.trees=this.trees.collision(),this.life=new l6(m,h,g,_,this.shared,n,this.collider),this.scene.add(this.life.group,this.life.ride.group,this.life.wreck.group),this.sky=new _s(new bc(1,32,24),function(e){return dy(new tl({uniforms:e,side:1,depthWrite:!1,vertexShader:`
      out vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position = p.xyww;
        gl_Position.z = p.w * 0.999999;
      }`,fragmentShader:`
      ${fy}
      uniform sampler2D uNoise;
      in vec3 vDir;
      #ifdef PRO
      float cloud(vec2 p) {
        vec2 q = p + (texture(uNoise, p * 0.09).ba - 0.5) * 0.9;
        return texture(uNoise, q * 0.047 + uTime * 0.00012).g * 0.50 + texture(uNoise, q * 0.13 + uTime * 0.0002).g * 0.27
             + texture(uNoise, q * 0.27).r * 0.14 + texture(uNoise, q * 0.83).r * 0.09;
      }
      #endif
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = skyColor(d);
        #ifdef PRO
        if (d.y > 0.012) {
          vec2 p = d.xz / (d.y + 0.07);
          float n = cloud(p), k = smoothstep(0.488, 0.60, n) * smoothstep(0.012, 0.16, d.y);
          // Licht: zur Sonne hin duenner heisst heller, dicke Stellen unten grau
          vec2 l = uSun.xz * 0.30;
          float lit = clamp(0.62 + (n - cloud(p + l)) * 5.0 - smoothstep(0.60, 0.80, n) * 0.35, 0.0, 1.0);
          float s = max(dot(d, uSun), 0.0);
          vec3 body = mix(vec3(0.56, 0.62, 0.72), vec3(1.30, 1.24, 1.14), lit) + vec3(0.9, 0.75, 0.5) * pow(s, 10.0) * (1.0 - k) * 0.8;
          c = mix(c, mix(body, uHorizon * 1.05, smoothstep(0.18, 0.02, d.y) * 0.6), k * 0.86);
        }
        #else
        if (d.y > 0.015) {
          vec2 p = d.xz / (d.y + 0.08);
          float n = texture(uNoise, p * 0.018 + uTime * 0.00012).g * 0.6
                  + texture(uNoise, p * 0.05 + uTime * 0.0002).r * 0.28
                  + texture(uNoise, p * 0.13).r * 0.12;
          float k = smoothstep(0.50, 0.72, n) * smoothstep(0.02, 0.22, d.y);
          float s = max(dot(d, uSun), 0.0);
          vec3 cloud = mix(vec3(0.86, 0.90, 0.96), vec3(1.25, 1.17, 1.05), 0.4 + 0.6 * pow(s, 3.0));
          c = mix(c, cloud, k * 0.72);
        }
        #endif
        float s = dot(d, uSun);
        c += vec3(1.0, 0.92, 0.78) * smoothstep(0.99985, 0.99997, s) * 18.0;
        gl_FragColor = vec4(c, 1.0);
        ${my}
      }`}),null)}(this.shared)),this.sky.frustumCulled=!1,this.sky.renderOrder=sb.sky,this.root.add(this.sky),this.root.traverse(e=>{e.updateMatrixWorld(!0),e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1}),e(1,`Bereit`)}makeNoise(){let e=(e,t)=>{let n=new Float32Array(e*e),r=t;for(let e=0;e<n.length;e++)r=r*16807%0x7fffffff,n[e]=r/0x7fffffff;let i=new Float32Array(65536);for(let t=0;t<256;t++)for(let r=0;r<256;r++){let a=r/256*e,o=t/256*e,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(t,r)=>n[r%e*e+t%e];i[t*256+r]=(p(s,c)*(1-d)+p(s+1,c)*d)*(1-f)+(p(s,c+1)*(1-d)+p(s+1,c+1)*d)*f}return i},t=(t,n)=>{let r=new Float32Array(65536),i=.5,a=0;return t.forEach((t,o)=>{let s=e(t,n+o*101);for(let e=0;e<r.length;e++)r[e]+=s[e]*i;a+=i,i*=.55}),r.map(e=>e/a)},n=t([32,64,128],11),r=t([4,8,16,32],57),i=t([8,16,32,64],91),a=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let o=e*256+t,s=i[e*256+(t+1)%256]-i[e*256+(t+256-1)%256],c=i[(e+1)%256*256+t]-i[(e+256-1)%256*256+t];a.set([n[o]*255,r[o]*255,128+s*900,128+c*900].map(e=>Math.max(0,Math.min(255,e))),o*4)}let s=new ys(a,256,256,w);return s.wrapS=s.wrapT=To,s.magFilter=o,s.minFilter=c,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}fineReady=null;pro=!1;loadFine(e=e=>e){return this.fineReady??=(async()=>{let t=this.shared,[n,r,i,a]=await Promise.all([`fassaden`,`relief`,`stoff`,`strassen`].map(t=>e(wv(`hd/${t}.webp`))));t.uHd.value=this.facadeArray(n,1024),t.uRelief.value=this.facadeArray(r,1024),t.uStoff.value=this.facadeArray(i,1024,8);let s=a.width*a.height,l=new Uint8Array(s*2);for(let e=0;e<s;e++)l[e*2]=a.data[e*4],l[e*2+1]=a.data[e*4+1];let u=new ys(l,a.width,a.height,k);u.magFilter=o,u.minFilter=c,u.generateMipmaps=!0,u.anisotropy=8,u.unpackAlignment=1,u.needsUpdate=!0,t.uStreet.value=u;let[d,f,p,m]=this.world.core;t.uStreetRect.value.set(d,-m,1/(f-d),1/(m-p)),t.uSigns.value=this.signs()})()}setPro(e){e!==this.pro&&(this.pro=e,function(e){if(e!==uy){uy=e;for(let t of ly)e?t.defines.PRO=1:delete t.defines.PRO,t.needsUpdate=!0}}(e),this.trees.setPro(e))}signs(){let e=document.createElement(`canvas`);e.width=2048,e.height=2048;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`;let n=[`700 88px Georgia, serif`,`800 84px Arial, sans-serif`,`italic 700 88px Georgia, serif`,`700 92px "Trebuchet MS", sans-serif`,`900 84px "Arial Black", Impact, sans-serif`,`700 86px "Times New Roman", serif`];[...ey,...ty].forEach((e,r)=>{let i=r<ey.length;t.save(),t.translate(r%4*512+256,Math.floor(r/4)*128+64+4),t.font=n[r*5%n.length];let a=i?4/8.55:1,o=t.measureText(e).width*a,s=Math.min(1,512*(i?.8:.94)/o);t.scale(a*s,i?Math.max(s,.8):Math.max(s,.9)),t.fillText(e,0,0),t.restore()});let r=new dc(e);return r.flipY=!1,r.anisotropy=8,r}facadeArray(e,t=512,n=16){let r=new Uint8Array(t*t*4*n);for(let i=0;i<n;i++){let n=i%4*t,a=Math.floor(i/4)*t;for(let o=0;o<t;o++){let s=((a+o)*e.width+n)*4;r.set(e.data.subarray(s,s+t*4),(i*t+o)*t*4)}}let i=new er(r,t,t,n);return i.format=w,i.wrapS=i.wrapT=To,i.magFilter=o,i.minFilter=c,i.generateMipmaps=!0,i.anisotropy=/OculusBrowser/.test(navigator.userAgent)?2:8,i.needsUpdate=!0,i}setupLight(e){let t=e.arrays.data,n=new Uint16Array(t.length),r=new Uint16Array(65536);for(let e=0;e<65536;e++)r[e]=rd.toHalfFloat(e/64-10);for(let e=0;e<t.length;e++)n[e]=r[t[e]];let i=new ys(n,e.meta.w,e.meta.h,k,g);i.magFilter=i.minFilter=o,i.needsUpdate=!0;let[a,s,c,l]=this.world.core;this.shared.uLight.value=i,this.shared.uLightRect.value=new wn(a,-l,1/(s-a),1/(l-c))}setupWater(e){let t=e.width*e.height,n=new Uint8Array(t);for(let r=0;r<t;r++)n[r]=e.data[r*4];let r=new ys(n,e.width,e.height,D);r.unpackAlignment=1,r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0;let[i,a,s,l]=this.world.near,u=new wn(i,-l,1/(a-i),1/(l-s));this.water={uWater:{value:r},uWaterRect:{value:u}},this.collider.water=(t,r)=>{let a=Math.floor((t-i)*u.z*e.width),o=Math.floor((r+l)*u.w*e.height);return a>=0&&o>=0&&a<e.width&&o<e.height&&n[o*e.width+a]>127}}setupGround(e){let{core:t,near:n}=this.world,[r,i]=e.meta.core,a=(r-1)/rb+1,o=(i-1)/rb+1,s=e.arrays.core,c=new Uint16Array(a*o);for(let e=0;e<a;e++)for(let t=0;t<o;t++)c[e*o+t]=s[e*rb*i+t*rb];let l=ub(c,[a,o],t[0],-t[3],nb*rb,nb*rb),u=(e.meta.near[0]-1)/2+1,d=(e.meta.near[1]-1)/2+1,f=e.arrays.near,p=new Uint16Array(u*d);for(let t=0;t<u;t++)for(let n=0;n<d;n++)p[t*d+n]=f[t*2*e.meta.near[1]+n*2];let m=ub(p,[u,d],n[0],-n[3],ob,ob);this.collider.ground=(e,n)=>e>=t[0]&&e<=t[1]&&-n>=t[2]&&-n<=t[3]?l(e,n):m(e,n)}attach(e,t){let{h0:n,margin:r,cmargin:i}=this.world,a=e.size+2*r;for(let e of[`wpos`,`rpos`]){let n=t.arrays[e];if(n)for(let e=2;e<n.length;e+=4)n[e]=65535-n[e]}let o=new K(e.u-r,n,-(e.v-r+a)),s=t.arrays;return this.collider.blocks.push({x0:e.u-i,z0:-(e.v+e.size+i),cell:(e.size+2*i)/t.meta.cn,n:t.meta.cn,start:s.cstart,ref:s.cref,wallPos:s.wpos??null,wallIndex:s.windex??null,roofPos:s.rpos??null,roofIndex:s.rindex??null,origin:o,scale:a}),{origin:o,scale:a}}static bounds(e,t){let n=[65535,65535,65535],r=[0,0,0];for(let e=0;e<t.length;e+=4)for(let i=0;i<3;i++){let a=t[e+i];a<n[i]&&(n[i]=a),a>r[i]&&(r[i]=a)}let i=1/65535;e.boundingBox=new ta(new K(...n).multiplyScalar(i),new K(...r).multiplyScalar(i)),e.boundingSphere=e.boundingBox.getBoundingSphere(new Ea)}static widths(e,t,n){let r=e.length/2,i=new Int32Array(r).map((e,t)=>t),a=new Uint8Array(r*2),o=new Float32Array(r),s=e=>{for(;i[e]!==e;)e=i[e]=i[i[e]];return e};for(let e=0;e<n.length;e+=3){let t=s(n[e]);i[s(n[e+1])]=t,i[s(n[e+2])]=s(t)}for(let n=0;n<r;n++){let r=s(n);o[r]=Math.max(o[r],e[n*2]/64-t[n*4+2]%4)}for(let e=0;e<r;e++)a[e*2]=Math.min(255,Math.max(1,Math.round(o[s(e)]))),a[e*2+1]=s(e)*37%251;return a}static areas(e,t,n){let r=new Int32Array(e.length/4).map((e,t)=>t),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e},a=t.length/3,o=new Float32Array(a),s=new Float32Array(r.length),c=(n/65535)**2*.5;for(let n=0;n<a;n++){let a=t[n*3],s=t[n*3+1],l=t[n*3+2],u=e[s*4]-e[a*4],d=e[s*4+1]-e[a*4+1],f=e[s*4+2]-e[a*4+2],p=e[l*4]-e[a*4],m=e[l*4+1]-e[a*4+1],h=e[l*4+2]-e[a*4+2];o[n]=Math.hypot(d*h-f*m,f*p-u*h,u*m-d*p)*c;let g=i(a);r[i(s)]=g,r[i(l)]=i(g)}for(let e=0;e<a;e++)s[i(t[e*3])]+=o[e];for(let e=0;e<a;e++)o[e]=s[i(t[e*3])];return o}addLod(e,t,n,r,i,a){let o=e.geometry,s=[o];for(let[,e]of i){let t=0;for(let n=0;n<r.length;n++)r[n]>=e&&t++;let i=new o.index.array.constructor(t*3),a=0;for(let t=0;t<r.length;t++)r[t]<e||(i[a++]=n[t*3],i[a++]=n[t*3+1],i[a++]=n[t*3+2]);let c=new lo;for(let[e,t]of Object.entries(o.attributes))c.setAttribute(e,t);c.setIndex(new X(i,1)),c.boundingBox=o.boundingBox,c.boundingSphere=o.boundingSphere,s.push(c)}this.lods.push({mesh:e,levels:s,steps:i,level:0,x0:t.u,x1:t.u+t.size,z0:-(t.v+t.size),z1:-t.v,ground:a,walls:a?null:e.material,core:t.core})}buildClusters(){let e=new Map,[t,,n]=this.world.core,r=this.world.near;for(let i of this.lods){let[a,o,s]=i.core?[t,n,1e3]:[r[0],r[2],4e3],c=`${i.core}_${i.ground!==null}_${Math.floor((i.x0-a)/s)}_${Math.floor((-i.z1-o)/s)}`,l=e.get(c);l?l.push(i):e.set(c,[i])}for(let t of e.values()){if(t.length<2)continue;let e=d6(t,2);t[0].walls&&(e.mesh.material=this.farWalls),this.root.add(e.mesh),this.clusters.push({members:t,from:2,...e})}}updateLods(e){if(!(this.lodAt.distanceToSquared(e)<400)){this.lodAt.copy(e);for(let t of this.lods){let n=Math.max(t.x0-e.x,0,e.x-t.x1),r=Math.max(t.z0-e.z,0,e.z-t.z1),i=Math.hypot(n,r,Math.max(e.y-150,0));t.mesh.userData.d=i;let a=i/this.detailLevel,o=0;for(;o<t.steps.length&&a>t.steps[o][0]*(t.level>o?.92:1);)o++;t.ground?.detail.some(Boolean)&&(o=0),o!==t.level&&(t.level=o,t.mesh.geometry=t.levels[o],t.walls&&(t.mesh.material=o?this.farWalls:t.walls))}for(let e of this.clusters){let t=e.members.every(t=>t.level>=e.from);e.mesh.visible=t;for(let n of e.members)n.mesh.visible=!t;if(!t)continue;let n=e.members.reduce((e,t)=>e+t.level,0)/e.members.length;e.mesh.geometry=e.levels[Math.floor(n+.25)-e.from],e.mesh.userData.d=Math.min(...e.members.map(e=>e.mesh.userData.d))}}}wallMesh(t,n,r,i,a){let o=t.arrays,s=new lo,c=new uo(o.wpos,4);s.setAttribute(`position`,new mo(c,3,0,!0)),s.setAttribute(`wslope`,new mo(c,1,3,!0)),s.setAttribute(`wuv`,new X(o.wuv,2)),s.setAttribute(`wattr`,new X(o.wattr,4)),this.shared.uHd.value&&s.setAttribute(`wwide`,new X(e.widths(o.wuv,o.wattr,o.windex),2)),s.setAttribute(`wcol`,new mo(new uo(o.wcol,4),3,0,!0)),s.setIndex(new X(o.windex,1)),e.bounds(s,o.wpos);let l=new _s(s,n);return l.position.copy(i),l.scale.setScalar(a),this.root.add(l),this.addLod(l,r,o.windex,e.areas(o.wpos,o.windex,a),r.core?ib:ab,null),l}async addSkyline(e,t){let n=await Sv(`geo/${e.id}.bin`),{origin:r,scale:i}=this.attach(e,n);this.wallMesh(n,t,e,r,i)}async addCore(t,n,r){let i=t.empty?{meta:{groups:[],cn:60},arrays:{}}:await Sv(`geo/${t.id}.bin`),{h0:a,margin:o,core:s}=this.world,c=t.size+2*o,l=new K(t.u-o,a,-(t.v-o+c));t.empty||this.attach(t,i),i.arrays.wpos&&this.wallMesh(i,n,t,l,c);let u=i.arrays.rpos??new Uint16Array,d=i.arrays.rnrm??new Int8Array,f=i.arrays.rindex??new Uint16Array,p=nb*rb,m=t.size/p,h=u.length/4,g=(m+1)*(m+1),_=new Uint16Array((h+g)*4),v=new Int8Array((h+g)*4);_.set(u),v.set(d);let y=r.arrays.core,[b,x]=r.meta.core,S=Math.round((s[3]-t.v-t.size)/nb),C=Math.round((t.u-s[0])/nb),w=(e,t)=>y[Math.min(Math.max(e,0),b-1)*x+Math.min(Math.max(t,0),x-1)]/100;for(let e=0;e<=m;e++)for(let t=0;t<=m;t++){let n=(h+e*(m+1)+t)*4,r=S+e*rb,i=C+t*rb,s=w(r,i);_[n]=Math.round((o+t*p)/c*65535),_[n+1]=Math.round((s-a)/c*65535),_[n+2]=Math.round((o+e*p)/c*65535);let l=(w(r,i-1)-w(r,i+1))/(2*nb),u=(w(r-1,i)-w(r+1,i))/(2*nb),d=Math.hypot(l,1,u);v[n]=l/d*127,v[n+1]=127/d,v[n+2]=u/d*127}let T=new Uint32Array(m*m*6+f.length),E=[],D=0,O=0;for(let e=0;e<4;e++){let t=D,n=e<2?m/2:0,r=e%2?m/2:0;for(let e=n;e<n+m/2;e++)for(let t=r;t<r+m/2;t++){let n=h+e*(m+1)+t;T.set([n,n+m+1,n+m+2,n,n+m+2,n+1],D),D+=6}let a=(i.meta.groups[e]??0)*3;for(let e=0;e<a;e++)T[D++]=f[O++];E.push({start:t,count:D-t})}let k=this.layer(t)+1;for(let e=3;e<v.length;e+=4)v[e]=e<h*4?k:-k;let A=new lo;A.setAttribute(`position`,new mo(new uo(_,4),3,0,!0)),A.setAttribute(`rnrm`,new X(v,4,!0)),A.setIndex(new X(T,1)),e.bounds(A,_);let j=new _s(A,this.base);j.position.copy(l),j.scale.setScalar(c),j.renderOrder=sb.ground,this.root.add(j);let M={info:t,mesh:j,ranges:E,detail:[null,null,null,null]};this.core.push(M);let N=e.areas(_,T,c);for(let e=0;e<N.length;e++)T[e*3]>=h&&(N[e]=1/0);this.addLod(j,t,T,N,ib,M);let P=new Set(this.world.hires);for(let e=0;e<4;e++){let n=e%2,r=e>>1,i=`h_${t.i*2+n}_${t.j*2+r}`;P.has(i)&&this.hires.push({id:i,x:t.u+n*250+125,z:-(t.v+r*250+125),block:M,sub:e,state:`idle`,texture:null})}}spareDetail(){let e=new lo;for(let[t,n]of Object.entries(this.core[0].mesh.geometry.attributes))e.setAttribute(t,n);e.setIndex([0,0,0]);let t=new _s(e,_y(this.shared,this.water,null,new wn,!0));return t.frustumCulled=!1,t.renderOrder=sb.ground,t}layer(e){let[t,n,r]=this.world.core;return Math.round((e.v-r)/e.size)*Math.round((n-t)/e.size)+Math.round((e.u-t)/e.size)}async texture(e){let t=`${bv}tex/${e}.ktx2`,n;for(let e=0;;e++)try{n=await this.ktx.loadAsync(t);break}catch(t){if(e>=3)throw t;await new Promise(t=>setTimeout(t,400*2**e));let n=this.ktx;n.transcoderBinary||(n.transcoderPending=null)}return n.colorSpace=ut,n.wrapS=n.wrapT=Sc,n.anisotropy=4,n.needsUpdate=!0,n}optional(e){return this.texture(e).catch(t=>(console.warn(`Textur ${e} fehlt`,t),null))}async loadGroundTextures(e,t){let{near:n,far:r}=this.world,i=3500,a=e.arrays.near,s=e.meta.near[1],l=[],u=(e,t,n,r,i,a,o,s)=>{let c=new lo,l=new Float32Array((i+1)*(a+1)*3),u=new Float32Array((i+1)*(a+1)*4);for(let s=0;s<=a;s++)for(let c=0;c<=i;c++){let d=s*(i+1)+c;l.set([e+n*c/i,o(s,c),t+r*s/a],d*3),u[d*4+1]=1}let d=[];for(let o=0;o<a;o++)for(let c=0;c<i;c++){if(s?.(e+n*(c+.5)/i,t+r*(o+.5)/a))continue;let l=o*(i+1)+c;d.push(l,l+i+1,l+i+2,l,l+i+2,l+1)}return c.setAttribute(`position`,new X(l,3)),c.setAttribute(`rnrm`,new X(u,4)),c.setIndex(d),c};for(let e=0;e<5;e++)for(let r=0;r<3;r++){if(r===1&&e===2)continue;let o=n[0]+r*i,c=-(n[2]+(e+1)*4e3),d=Math.round((n[3]+c)/62.5),f=Math.round((o-n[0])/62.5),p=u(o,c,i,4e3,i/ob,4e3/ob,(e,t)=>a[(d+e*2)*s+f+t*2]/100),m=_y(this.shared,this.water,null,new wn(o,c,1/i,25e-5),!1),h=new _s(p,m);h.renderOrder=sb.ground,h.userData.d=3e3,this.root.add(h),l.push(t(this.optional(`n_${r}_${e}`)).then(e=>m.uniforms.uMap.value=e))}let d=e.arrays.far,f=e.meta.far[0]-1,p=ub(d,e.meta.far,-r,-r,2*r/f,2*r/f),m=_y(this.shared,this.water,null,new wn(-r,-r,.5/r,.5/r),!1),h=[[-r,-r,2*r,r-n[3]],[-r,-n[2],2*r,r+n[2]],[-r,-n[3],r+n[0],n[3]-n[2]],[n[1],-n[3],r-n[1],n[3]-n[2]]];for(let[e,t,n,r]of h){let i=Math.max(2,Math.round(n/800)),a=Math.max(2,Math.round(r/800)),o=new _s(u(e,t,n,r,i,a,(o,s)=>p(e+n*s/i,t+r*o/a)),m);o.renderOrder=sb.far,this.root.add(o)}l.push(t(this.optional(`far`)).then(e=>m.uniforms.uMap.value=e));let g=this.world.blocks.filter(e=>e.core),_=Array(g.length).fill(null);for(let e of g)l.push(t(this.optional(`b_${e.i}_${e.j}`)).then(t=>_[this.layer(e)]=t));await Promise.all(l),this.base.uniforms.uMap.value=function(e){let t=e.find(e=>e);if(!t)return null;let n=t.mipmaps.map((t,n)=>{let r=t.data.byteLength,i=new Uint8Array(r*e.length);return e.forEach((e,a)=>{let o=e?.mipmaps?.[n]??t;i.set(new Uint8Array(o.data.buffer,o.data.byteOffset,r),a*r)}),{data:i,width:t.width,height:t.height}}),r=new cc(n,n[0].width,n[0].height,e.length,t.format,t.type);return r.colorSpace=ut,r.wrapS=r.wrapT=Sc,r.magFilter=o,r.minFilter=n.length>1?c:o,r.anisotropy=4,r.needsUpdate=!0,r}(_)}setDetail(e){this.detailLevel=e,this.lodAt.x=1e9}distance(e,t){let n=Math.max(Math.abs(t.x-e.x)-125,0),r=Math.max(Math.abs(t.z-e.z)-125,0);return Math.hypot(n,r,Math.max(t.y-40,0)*.8)}regroup(e){let t=this.lods.find(t=>t.ground===e),n=t.levels[0];e.mesh.geometry=n,t.level=0,this.lodAt.x=1e9,n.clearGroups(),e.detail.every(e=>!e)?e.mesh.material=this.base:(e.mesh.material=[this.base,...e.detail.map(e=>e??this.base)],e.ranges.forEach((t,r)=>n.addGroup(t.start,t.count,e.detail[r]?r+1:0)))}update(e,t){if(this.shared.uTime.value=t,this.updateLods(e),this.pendingUpload){let e=this.pendingUpload;this.pendingUpload=null,this.renderer.initTexture(e.texture);let t=_y(this.shared,this.water,e.texture,new wn(e.x-125,e.z-125,.004,.004),!0);e.block.detail[e.sub]=t,e.state=`ready`,this.regroup(e.block),this.stats.hires++;return}if(this.loading)return;let n=cb*this.detailLevel,r=null,i=n,a=null,o=0;for(let t of this.hires){let n=this.distance(t,e);t.state===`idle`&&n<i?(r=t,i=n):t.state===`ready`&&n>o&&(a=t,o=n)}if(a&&(o>n*1.7||r&&this.stats.hires>=lb&&o>i+60)&&this.release(a),r&&this.stats.hires<lb){let e=r;e.state=`loading`,this.loading++,this.texture(e.id).then(t=>{e.texture=t,this.pendingUpload=e}).catch(()=>e.state=`idle`).finally(()=>this.loading--)}}release(e){e.block.detail[e.sub]?.dispose(),e.block.detail[e.sub]=null,e.texture?.dispose(),e.texture=null,e.state=`idle`,this.stats.hires--,this.regroup(e.block)}warmup(e){this.renderer.compile(this.scene,e),this.scene.traverse(e=>{let t=e.material;if(t&&!Array.isArray(t))for(let e of Object.values(t.uniforms??{}))e.value instanceof Cn&&this.renderer.initTexture(e.value)})}},fb=`modulepreload`,pb={},mb={},hb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},gb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return hb(pb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?mb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:fb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete mb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(mb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},_b=new URLSearchParams(location.search),vb=_b.has(`debug`),yb=/OculusBrowser/.test(navigator.userAgent),bb=!yb&&!_b.has(`emu`),xb=e=>document.getElementById(e),Sb={xr:`Linker Stick: Höhe und Drehung
Rechter Stick: vor, zurück, seitlich
Greiftaste: auf Luftballons schießen`,keys:`W S: Höhe, A D oder Maus ziehen: Drehung
Pfeiltasten: vor, zurück, seitlich
Leertaste: auf Luftballons schießen`,pad:`Linker Stick: Höhe und Drehung
Rechter Stick: vor, zurück, seitlich
Schultertaste: auf Luftballons schießen`,xrPlane:`Linker Stick: steigen, sinken, Kurve
Rechter Stick: schneller, langsamer
Greiftaste: auf Luftballons schießen`,keysPlane:`W S: steigen, sinken, A D: Kurve
Pfeil hoch, runter: schneller, langsamer
Leertaste: auf Luftballons schießen`,padPlane:`Linker Stick: steigen, sinken, Kurve
Rechter Stick: schneller, langsamer
Schultertaste: auf Luftballons schießen`,xrFree:`Linker Stick: Gas und Seitenruder
Rechter Stick: Nase und Rollen`,keysFree:`W S: Gas, A D: Seitenruder
Pfeiltasten: Nase und Rollen`,stick:`Knüppel: vor, zurück, seitlich, drehen
Schubregler oder Hütchen: steigen, sinken
Abzug: auf Luftballons schießen`,stickPlane:`Knüppel ziehen: steigen, drücken: sinken, seitlich: Kurve
Schubregler oder Hütchen: schneller, langsamer
Abzug: auf Luftballons schießen`,stickFree:`Knüppel: Nase und Rollen, drehen: Seitenruder
Schubregler oder Hütchen: Gas`,xrParked:`Zum Starten rechten Stick nach vorn halten,
dann mit dem linken Stick abheben`,keysParked:`Zum Starten Pfeil hoch halten,
dann mit W abheben`,stickParked:`Zum Starten Schubregler nach vorn,
dann den Knüppel ziehen`,xrParkedFree:`Zum Starten linken Stick nach vorn halten,
dann rechten Stick zurückziehen`,keysParkedFree:`Zum Starten W halten,
dann mit Pfeil runter abheben`,lost:`Pause: Bitte beide Controller
in die Hand nehmen`,away:`Pause: Bitte einmal ins Bild klicken,
dann geht es weiter`};async function Cb(){let[{XRDevice:e,metaQuest3:t},{default:n}]=await Promise.all([gb(()=>import(`./lib-DATnf3T8.js`),__vite__mapDeps([0,1]),import.meta.url),gb(()=>import(`./webxr-layers-polyfill.module-Wi1ic3ZG.js`).then(e=>e.n),[],import.meta.url)]),r=new e(t);r.installRuntime({forceInstall:!0}),new n,r.stereoEnabled=!0,window.__xr=r}var wb=class{renderer;camera=new fu(74,1,.25,45e3);rig=new ai;head=new ai;city;drone;settings=function(){let e={...x1};try{let t=JSON.parse(localStorage.getItem(S1)??`{}`);for(let n of Object.keys(x1))typeof t[n]==typeof x1[n]&&(e[n]=t[n])}catch{}return l_[e.craft]||(e.craft=x1.craft),e}();input=new c1(window,xb(`keys`),new r1(this.settings));report=new b1;sound=new o_;fade=new s_;menu;mode=`start`;spawn=0;fps=0;pro=null;fancy=!1;osd=xb(`osd`);osdCtx;osdTex;osdMesh;osdTimer=0;menuCanvas=xb(`menu`);menuCtx;menuTex;menuMesh;last=0;notice=``;noticeUntil=0;hintUntil=0;look={y:0,drag:!1};recenterIn=0;snapHeld=!1;wasCrashed=!1;told=!1;frames=[];slow=0;smooth=0;rough=0;busy=!1;qa=new cn;qb=new cn;va=new K;vb=new K;vc=new K;mat=new nr;trail=new K(0,0,-1);seat=new K;listen=0;still=new K;paused=!1;constructor(){this.renderer=new t_({canvas:xb(`view`),antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.92,this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType(`local`),this.renderer.xr.setFoveation(.7),this.renderer.info.autoReset=!0,this.city=new db(this.renderer),this.osd.width=w1,this.osd.height=640,this.osdCtx=this.osd.getContext(`2d`),this.menuCanvas.width=900,this.menuCanvas.height=c0,this.menuCtx=this.menuCanvas.getContext(`2d`);let e=(e,t,n)=>{let r=new dc(e);r.colorSpace=ut,r.generateMipmaps=!1,r.minFilter=o;let i=new _s(new yc(t,t*e.height/e.width),new Eo({map:r,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return i.renderOrder=n,i.visible=!1,[r,i]};[this.osdTex,this.osdMesh]=e(this.osd,1.75,95),this.osdMesh.position.set(0,-.02,-1.9),[this.menuTex,this.menuMesh]=e(this.menuCanvas,1.05,96),this.menuMesh.position.set(0,-.05,-1.6),this.camera.add(this.fade.mesh),this.head.add(this.camera),this.rig.add(this.head,this.osdMesh,this.menuMesh),this.city.scene.add(this.rig),addEventListener(`resize`,()=>this.resize()),document.addEventListener(`visibilitychange`,()=>{this.renderer.xr.isPresenting||this.hush(document.hidden)}),this.resize(),this.bindPointer()}hush(e){e?this.sound.suspend():this.mode===`flug`&&this.sound.start()}resize(){this.renderer.xr.isPresenting||(this.renderer.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix())}bindPointer(){let e=xb(`view`);e.addEventListener(`pointerdown`,t=>{this.mode===`flug`&&(this.look.drag=!0,e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,e=>{this.look.drag&&!this.menu.open&&this.drone.state===`flying`&&(this.drone.turn(-e.movementX*.004),this.look.y=sn.clamp(this.look.y-e.movementY*.004,-1.3,1.3))});let t=()=>this.look.drag=!1;e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t);let n=e=>{let t=this.menuCanvas.getBoundingClientRect();return[(e.clientX-t.left)/t.width*900,(e.clientY-t.top)/t.height*c0]};this.menuCanvas.addEventListener(`pointermove`,e=>this.menu?.pointer(...n(e),!1)),this.menuCanvas.addEventListener(`pointerdown`,e=>this.menu?.pointer(...n(e),!0))}async load(){let e=xb(`bar`),t=xb(`status`);await this.city.load((n,r)=>{e.style.transform=`scaleX(${n})`,t.textContent=n<1?`Lade ${r} … ${Math.round(n*100)} %`:``},this.wantFancy),bb&&(this.pro=new v1(this.renderer,this.city.scene,this.city.shared)),this.drone=new w_(this.city.collider,this.city.world.near),this.drone.roof=(e,t)=>this.city.life.sky.roofs.at(e,t),this.menu=new m0({settings:this.settings,spawns:this.city.world.spawns,spawn:0,stick:yb?null:this.input.stick,goTo:e=>this.goTo(e),craft:e=>this.nextCraft(e),resume:()=>this.closeMenu(),changed:()=>this.changed(),leave:()=>this.leave(),inVr:()=>this.renderer.xr.isPresenting});let n=this.city.life.fun;n.found=new Set(this.settings.finds.split(`,`).filter(Boolean)),n.onFound=e=>{this.settings.finds=[...e].join(),C1(this.settings)};let{shoot:r}=this.city.life,i=()=>this.renderer.xr.getSession();r.onShot=e=>{this.sound.shot(e!==`drohne`),this.input.rumble(i(),.18,25)},r.onPop=(e,t)=>{this.sound.pop(t,e>10),this.input.rumble(i(),.5,60),this.osdTimer=0,r.score>this.settings.best&&(this.settings.best=r.score)},r.onAttack=e=>this.say(`${e.split(`,`)[0]} schießt zurück!`,2.4),r.onLaunch=()=>this.sound.whoosh(),this.setCraft(this.settings.craft),this.place(0);let{places:a,theta:o,spawns:s}=this.city.world,c={drone:this.drone,settings:this.settings,places:a,theta:o,notice:``,hint:``,craft:``,score:0x499602d2,best:1,gain:0,danger:!1,restartKey:`A`,fps:72,stage:0};for(let e of s)s0(this.osdCtx,{...c,notice:e.name});for(let e of Object.values(Sb))s0(this.osdCtx,{...c,hint:e});s0(this.osdCtx,{...c,drone:Object.assign(Object.create(this.drone),{state:`crashed`})}),this.osdCtx.clearRect(0,0,w1,640),this.menu.draw(this.menuCtx);for(let e of[this.menuTex,this.osdTex])this.renderer.initTexture(e);this.attract(0),this.rig.updateMatrixWorld(!0),this.applyLevel(),this.city.warmup(this.camera),this.fancy&&this.pro.warmup(this.camera,this.movers),this.renderer.setAnimationLoop(e=>this.frame(e)),document.body.classList.add(`ready`)}changed(){C1(this.settings),this.applyLevel(),Tb(this)}get stage(){let{graphics:e,autoLevel:t}=this.settings;return e===1?0:e===2?3:t}get level(){return!this.renderer.xr.isPresenting&&this.mode===`flug`?0:this.stage}get wantFancy(){return bb&&this.settings.graphics!==2&&(this.settings.graphics===1||this.settings.pcLevel<2)}get movers(){let{life:e}=this.city;return[this.rig,e.group,e.ride.group,e.wreck.group]}applyLevel(){let e=this.level;this.pro&&!this.renderer.xr.isPresenting&&this.wantFancy?(this.city.shared.uHd.value?this.fancy=!0:this.city.loadFine().then(()=>this.applyLevel()),this.pro.level=this.settings.graphics===0&&this.settings.pcLevel===1?1:2,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.pro.level>1?1.5:1))):(this.fancy=!1,this.renderer.xr.isPresenting||this.renderer.setPixelRatio(Math.min(devicePixelRatio,2))),this.city.setPro(this.fancy),this.renderer.xr.setFoveation(e?1:.7);let t=this.fancy?this.pro.level>1?1.5:1:[1,1,.7,.5][e];this.city.setDetail(t),this.city.trees?.setDetail(t,this.fancy?1600:[1e3,1e3,700,400][e]),this.city.life?.setDetail(e,this.settings.life,!this.renderer.xr.isPresenting&&!yb,this.fancy)}setCraft(e){this.settings.craft=e,this.drone.choose(e),this.city.life.fun.reach=e===`drohne`?4.5:16,this.city.life.ride.prepare(e),this.city.life.wreck.prepare(e)}nextCraft(e){let t=u_.length;this.setCraft(u_[(u_.indexOf(this.settings.craft)+e+t)%t]),this.changed(),this.place(this.spawn)}get chase(){return this.drone.craft.plane?this.settings.chasePlane:this.settings.chaseDrone}place(e){let t=this.city.world.spawns[e];this.spawn=e,this.menu.host.spawn=e,this.drone.place(t.x,t.y,t.z,sn.degToRad(-t.heading)),this.look.y=0,this.trail.set(-Math.sin(this.drone.heading),0,-Math.cos(this.drone.heading)),this.city.life.wreck.clear(),this.city.life.sky.hurry(),this.city.life.shoot.clear()}say(e,t=2){this.notice=e,this.noticeUntil=performance.now()+t*1e3,this.osdTimer=0}async blink(e){this.busy||=(this.busy=!0,this.fade.target=1,await new Promise(e=>setTimeout(e,230)),e(),await new Promise(e=>setTimeout(e,90)),this.fade.target=0,!1)}goTo(e){this.blink(()=>{this.place(e),this.closeMenu(),this.say(this.city.world.spawns[e].name,2.6)})}openMenu(){this.menu.show(),this.input.clear(),this.input.menuOpen=!0}closeMenu(){this.menu.hide(),this.input.clear(),this.input.menuOpen=!1}leave(){this.closeMenu();let e=this.renderer.xr.getSession();e?e.end():this.toStart()}toStart(){this.closeMenu(),this.mode=`start`,this.sound.suspend(),this.fade.target=0,this.city.life.wreck.clear(),this.city.life.shoot.clear(),C1(this.settings),this.input.release(),this.setFov(74),document.body.classList.remove(`flying`),Tb(this)}fly(){this.sound.start(),this.input.clear(),this.place(this.spawn),this.mode=`flug`,this.city.life.shoot.begin(),this.applyLevel(),this.wasCrashed=!1,this.hintUntil=performance.now()+9e3,this.say(this.city.world.spawns[this.spawn].name,3),document.body.classList.add(`flying`),this.renderer.xr.isPresenting||this.input.grab()}async enterVr(){let e=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`,`bounded-floor`,`layers`]});this.renderer.xr.setFramebufferScaleFactor([1,1,.85,.75][this.level]),await this.renderer.xr.setSession(e);let t=e.supportedFrameRates;t&&Array.from(t).includes(72)&&e.updateTargetFrameRate?.(72),this.recenterIn=4,this.slow=this.smooth=this.rough=0,this.report.begin(),this.applyLevel(),this.renderer.xr.getReferenceSpace()?.addEventListener(`reset`,()=>this.recenterIn=2),e.addEventListener(`visibilitychange`,()=>{this.hush(e.visibilityState===`hidden`),this.last=performance.now()}),e.addEventListener(`end`,()=>{this.report.end(this.stage),xb(`status`).textContent=this.report.text,this.upgrade(),this.head.position.set(0,0,0),this.head.quaternion.identity(),this.camera.position.set(0,0,0),this.camera.quaternion.identity(),this.camera.fov=74,this.camera.near=.25,this.camera.far=45e3,this.resize(),this.toStart()}),this.fly()}act(e){if(e===`recenter`)this.recenterIn=1,this.look.y=0;else if(this.menu.open)this.menu.handle(e);else if(e===`menu`)this.openMenu();else if(e===`restart`)this.drone.state===`crashed`?this.blink(()=>{this.city.life.wreck.clear(),this.city.life.shoot.calm(),this.drone.recover(),this.trail.set(-Math.sin(this.drone.heading),0,-Math.cos(this.drone.heading))}):this.goTo(this.spawn);else if(e===`power`){let e=this.settings,t=this.drone.craft.plane;e.power=!e.power,this.changed(),this.say(t?e.power?`Vollgas: bis ${Math.round(t.burner*3.6)} km/h`:`Vollgas aus`:e.power?`Power-Modus: bis 250 km/h`:`Power-Modus aus`)}else if(e===`look`){let e=this.settings;this.drone.craft.plane?e.chasePlane=!e.chasePlane:e.chaseDrone=!e.chaseDrone,this.changed()}else if(e===`craft`)this.blink(()=>{this.nextCraft(1),this.hintUntil=performance.now()+7e3,this.say(this.drone.craft.name,2.6)});else if(e===`mode`){let e=()=>{this.settings.mode=this.settings.mode===`acro`?`einsteiger`:`acro`,this.changed(),this.say(this.settings.mode===`acro`?`Acro: freie Rotation`:`Einsteiger: stabilisiert`),this.drone.craft.plane&&(this.hintUntil=performance.now()+7e3)};this.renderer.xr.isPresenting?this.blink(e):e()}else e===`spawn`&&this.goTo((this.spawn+1)%this.city.world.spawns.length)}frame(e){let t=Math.min(Math.max((e-this.last)/1e3,1e-4),.05);this.measure(e-this.last),this.last=e;let n=this.renderer.xr.isPresenting,r=this.renderer.xr.getSession();this.mode===`start`?this.attract(e/1e3):(this.simulate(t,r),this.city.life.wreck.update(this.paused?0:t,this.city.collider),this.view(t,n)),this.city.life.ride.update(this.paused?0:t,this.drone,this.mode===`flug`&&this.drone.state!==`crashed`,this.chase),this.fade.update(t),this.panels(t,n),this.rig.updateMatrixWorld(!0),this.mode===`flug`?(this.city.update(this.drone.pos,e/1e3),this.city.trees.update(this.drone.pos),this.city.life.update(this.paused?0:t,this.drone.pos,this.drone.vel,this.drone.heading)):(this.city.update(this.rig.position,e/1e3),this.city.trees.update(this.rig.position),this.city.life.update(t,this.rig.position,this.still,this.rig.rotation.y)),this.fancy&&!n?this.pro.render(this.camera,this.movers):this.renderer.render(this.city.scene,this.camera),vb&&Math.floor(e/500)!==Math.floor((e-t*1e3)/500)&&this.debug()}simulate(e,t){this.input.yoke=this.drone.craft.plane!==null&&this.settings.mode===`einsteiger`,this.input.update(e,t);for(let e of this.input.take())this.act(e);let n=this.menu.open||this.busy||(t===null?this.input.away:t.visibilityState!==`visible`||this.input.alone>1);this.paused=n;let r=this.drone;if(r.calm=t!==null,!n){let n=this.input.sticks;this.settings.snapTurn&&this.settings.mode===`einsteiger`&&!r.craft.plane&&this.snap(n);let i=r.bump;r.update(e,n,this.settings),r.bump>i+.05&&(this.sound.hit(.25+r.bump*.3),this.input.rumble(t,.3+r.bump*.4,60))}if(!n&&this.city.life.on){let n=t!==null||!r.craft.plane;this.city.life.shoot.update(e,r,this.camera,this.input.fire,n,t?8:n?10:12)}r.grounded?!this.told&&r.speed<2&&(this.told=!0,this.say(`Gelandet`,1.8)):this.told=!1;let i=r.craft.plane;this.city.life.traffic.yield(i!==null&&r.state===`flying`&&r.altitude<45&&r.airspeed<i.touch,r.pos,r.heading);let a=r.state===`crashed`;if(a&&!this.wasCrashed){let{wreck:e}=this.city.life,{vel:n,normal:i}=r.impact,a=this.city.collider.water(r.pos.x,r.pos.z)&&i.y>.9;e.burst(r.craft.id,r.pos,r.quat,n,i,a),e.lookout(r.pos,n,i,this.city.collider,this.seat),this.sound.shatter(a,r.craft.plane!==null||/Rakete/.test(r.crashReason)),C1(this.settings),this.input.rumble(t,1,220),t&&(this.fade.value=1)}this.wasCrashed=a,this.busy||(this.fade.target=0);let o=!n&&!a&&this.city.life.shoot.danger?.16:this.settings.battery&&!n?r.state===`falling`?.3:r.state===`flying`&&r.battery<.12?1.3:0:0;this.sound.alarm(e,o),this.listen-=e;let s=null;this.listen<=0&&(this.listen=.12,s=this.settings.city>0?this.city.life.traffic.hear(this.rig.position,9):[]),this.va.set(0,0,-1).transformDirection(this.camera.matrixWorld),this.sound.update(e,{craft:r.craft.id,thrust:r.thrust,speed:r.craft.plane?r.speed*.35:Math.min(r.speed,30+r.speed*.25),altitude:r.altitude,volume:this.settings.volume,city:this.settings.city,running:!n&&!a,yaw:Math.atan2(-this.va.x,-this.va.z),cars:s})}snap(e){let t=Math.abs(e.yaw)>.6;t&&!this.snapHeld&&(this.drone.heading-=Math.sign(e.yaw)*Math.PI/6),this.snapHeld=t||this.snapHeld&&Math.abs(e.yaw)>.3,e.yaw=0}setFov(e){Math.abs(this.camera.fov-e)<.05||(this.camera.fov=e,this.camera.updateProjectionMatrix())}inside(e,t){let n=this.drone,r=this.settings.mode===`acro`,i=n.state===`falling`;this.rig.position.set(...n.craft.eye).applyQuaternion(n.quat).add(n.pos),this.qa.setFromAxisAngle(this.va.set(0,1,0),n.heading),t&&i?this.rig.quaternion.slerp(this.qa,1-Math.exp(-e*4)):r?(this.rig.quaternion.copy(n.quat),n.craft.plane||this.rig.quaternion.multiply(this.qb.setFromAxisAngle(this.va.set(1,0,0),sn.degToRad(this.settings.cameraTilt)))):(this.rig.quaternion.copy(this.qa),t||this.rig.quaternion.slerp(n.quat,n.craft.plane?1:i?.3+.7*Math.min(1,n.fallTime):.3))}behind(e,t){let n=this.drone,[r,i]=n.craft.chase;n.craft.plane&&n.state!==`falling`&&!n.grounded?this.va.set(0,0,-1).applyQuaternion(n.quat):this.va.set(-Math.sin(n.heading),0,-Math.cos(n.heading)),t&&(this.va.y*=.4),this.trail.lerp(this.va,1-Math.exp(-e*(n.state===`falling`?1:5))),this.trail.lengthSq()<1e-4&&this.trail.copy(this.va),this.trail.normalize();let a=this.vb.copy(this.trail).multiplyScalar(-r);a.y+=i;let o=1,s=[];for(let e=3;e<=12;e++)if(this.city.collider.sphere(this.vc.copy(n.pos).addScaledVector(a,e/12),Math.min(.4,n.craft.radius),s),s.length||this.vc.y<this.city.collider.ground(this.vc.x,this.vc.z)+.3){o=Math.max(.3,(e-1)/12);break}this.room+=(o-this.room)*(o<this.room?1:1-Math.exp(-e*2.5)),this.rig.position.copy(n.pos).addScaledVector(a,this.room),t?this.rig.quaternion.setFromAxisAngle(this.va.set(0,1,0),Math.atan2(-this.trail.x,-this.trail.z)):(this.vc.copy(n.pos).addScaledVector(this.trail,r*.9),this.vc.y+=i*.6,this.mat.lookAt(this.rig.position,this.vc,this.va.set(0,1,0)),this.rig.quaternion.setFromRotationMatrix(this.mat))}room=1;view(e,t){let n=this.drone;if(n.state===`crashed`){this.rig.position.copy(this.seat);let{centre:r}=this.city.life.wreck;t?n.crashTime<.05&&this.rig.quaternion.setFromAxisAngle(this.va.set(0,1,0),Math.atan2(this.seat.x-n.pos.x,this.seat.z-n.pos.z)):(this.mat.lookAt(this.seat,r,this.va.set(0,1,0)),this.qa.setFromRotationMatrix(this.mat),n.crashTime<.05?this.rig.quaternion.copy(this.qa):this.rig.quaternion.slerp(this.qa,1-Math.exp(-e*5)))}else this.chase?this.behind(e,t):this.inside(e,t);if(!t){let t=n.craft.plane,r=t?sn.smoothstep(n.airspeed,t.cruise,t.burner):sn.smoothstep(n.speed,24,66);this.setFov(this.camera.fov+(74+(n.state===`crashed`?-12:12*r)-this.camera.fov)*Math.min(1,e*3))}t?this.recenterIn>0&&--this.recenterIn===0&&this.recenter():(this.look.drag||(this.look.y*=Math.exp(-e*3)),this.head.position.set(0,0,0),this.head.rotation.set(0,0,0),this.camera.position.set(0,0,0),this.camera.rotation.set(this.look.y,0,0))}recenter(){let e=new fr().setFromQuaternion(this.camera.quaternion,`YXZ`).y;this.head.quaternion.setFromAxisAngle(this.va.set(0,1,0),-e),this.head.position.copy(this.camera.position).applyQuaternion(this.head.quaternion).negate()}attract(e){let t=.55+Math.sin(e*.03)*.55,n=this.va.set(100,170,150);this.rig.position.set(n.x+Math.sin(t)*1500,330,n.z+Math.cos(t)*1500),this.head.position.set(0,0,0),this.head.quaternion.identity(),this.camera.position.set(0,0,0),this.camera.quaternion.identity(),this.rig.lookAt(this.rig.position.x*2-n.x,this.rig.position.y*2-n.y,this.rig.position.z*2-n.z),innerWidth>900&&(this.head.rotation.y=.24)}panels(e,t){let n=this.mode===`flug`;if(this.osdMesh.visible=t&&n&&!this.menu.open,this.menuMesh.visible=t&&n&&this.menu.open,document.body.classList.toggle(`menu-open`,n&&this.menu.open),!n)return;if(this.menu.open){this.menu.dirty&&(this.menu.draw(this.menuCtx),this.menuTex.needsUpdate=!0);return}if(this.osdTimer-=e,this.osdTimer>0)return;this.osdTimer=.1;let r=performance.now(),i=this.input.source,{drone:a}=this,{shoot:o}=this.city.life,s=t&&this.input.alone>1,c=!t&&this.input.away,l=t||i===`gamepad`,u=!t&&i===`joystick`,d=this.settings.mode===`acro`,f=a.craft.plane!==null,p=(e,t,n)=>u?e:l?t:n,m=d&&(f||u)?p(Sb.stickFree,Sb.xrFree,Sb.keysFree):f?p(Sb.stickPlane,t?Sb.xrPlane:Sb.padPlane,Sb.keysPlane):p(Sb.stick,t?Sb.xr:Sb.pad,Sb.keys),h=f&&a.grounded&&a.speed<2,g=d?p(Sb.stickParked,Sb.xrParkedFree,Sb.keysParkedFree):p(Sb.stickParked,Sb.xrParked,Sb.keysParked),_=s?Sb.lost:c?Sb.away:r<this.noticeUntil?``:h?g:r>this.hintUntil?``:m;s0(this.osdCtx,{drone:this.drone,settings:this.settings,places:this.city.world.places,theta:this.city.world.theta,notice:r<this.noticeUntil?this.notice:``,hint:_,craft:this.city.life.caption,score:this.city.life.on?o.score:null,best:this.settings.best,gain:o.gainFor>0?o.gain:0,danger:o.danger,restartKey:u?`Taste 3`:l?`A`:`R`,fps:this.settings.showFps?this.fps:0,stage:t?this.level:-1}),t&&(this.osdTex.needsUpdate=!0)}measure(e){let t=this.renderer.xr.getSession();if(t&&t.visibilityState!==`visible`){this.frames.length=this.slow=0;return}if(t&&this.mode===`flug`&&!this.menu.open&&this.report.add(e,t.frameRate??72),e>0&&e<250&&this.frames.push(e),this.frames.length<72)return;this.fps=1e3/(this.frames.reduce((e,t)=>e+t,0)/this.frames.length),this.frames.length=0;let n=this.settings;this.fancy&&!this.renderer.xr.isPresenting&&this.mode===`flug`&&!this.menu.open&&n.graphics===0?(this.slow=this.fps<38?this.slow+1:0,this.slow>=4&&(this.slow=0,n.pcLevel++,C1(n),this.applyLevel())):this.renderer.xr.isPresenting&&this.mode===`flug`&&!this.menu.open&&n.graphics===0&&(this.fps<70?this.rough++:this.smooth++,this.slow=this.fps<67?this.slow+1:0,this.slow<3||n.autoLevel>=3||(this.slow=0,n.autoLevel++,n.autoFloor=n.autoLevel,C1(n),this.applyLevel()))}upgrade(){let e=this.settings;e.graphics!==0||e.autoLevel<=e.autoFloor||this.smooth<90||this.rough>this.smooth*.03||(e.autoLevel--,C1(e))}debug(){let e=this.renderer.info.render;xb(`debug`).textContent=`${this.fps.toFixed(0)} B/s  ${e.calls} Aufrufe  ${(e.triangles/1e3).toFixed(0)}k Dreiecke  ${this.city.stats.hires} Detailkacheln  ${this.renderer.info.memory.textures} Texturen`}};function Tb(e){for(let t of document.querySelectorAll(`[data-mode]`))t.setAttribute(`aria-pressed`,String(t.dataset.mode===e.settings.mode));for(let t of document.querySelectorAll(`[data-craft]`))t.setAttribute(`aria-pressed`,String(t.dataset.craft===e.settings.craft));for(let t of document.querySelectorAll(`[data-spawn]`))t.setAttribute(`aria-pressed`,String(Number(t.dataset.spawn)===e.spawn))}(async function(){_b.has(`emu`)&&await Cb();let e=new wb;(vb||_b.has(`emu`))&&(window.__app=e);let t=xb(`status`),n=xb(`vr`),r=xb(`flat`);(await navigator.xr?.isSessionSupported(`immersive-vr`).catch(()=>!1)??!1)||(n.hidden=!0,r.classList.add(`main`),xb(`vr-note`).textContent=isSecureContext?`Für VR diese Seite im Browser der Quest öffnen.`:`VR braucht eine sichere Verbindung: Adresse mit https:// öffnen.`);try{await e.load()}catch(e){console.error(e),t.textContent=`Laden fehlgeschlagen (${e instanceof Error?e.message:e}). Verbindung prüfen und Seite neu laden.`,document.body.classList.add(`failed`);return}t.textContent=e.report.text;let i=xb(`spawns`);e.city.world.spawns.forEach((t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.textContent=t.name,r.dataset.spawn=String(n),r.onclick=()=>{e.spawn=n,Tb(e)},i.append(r)});for(let t of u_){let n=document.createElement(`button`);n.type=`button`,n.textContent=l_[t].name,n.dataset.craft=t,n.onclick=()=>{e.setCraft(t),C1(e.settings),Tb(e)},xb(`crafts`).append(n)}for(let t of document.querySelectorAll(`[data-mode]`))t.onclick=()=>{e.settings.mode=t.dataset.mode,C1(e.settings),Tb(e)};Tb(e),function(e){xb(`version`).textContent=`Fassung vom 26.12.2026, 14:04`;let t=[...document.scripts].map(e=>e.src.split(`/`).pop()??``).find(e=>e.startsWith(`index-`));t&&document.addEventListener(`visibilitychange`,async()=>{if(document.hidden||e.mode!==`start`)return;let n=await fetch(`./`,{cache:`no-store`}).then(e=>e.ok?e.text():``,()=>``);n.includes(`assets/index-`)&&!n.includes(t)&&e.mode===`start`&&location.reload()})}(e),r.disabled=n.disabled=!1,r.onclick=()=>e.fly(),n.onclick=()=>{e.sound.start(),e.enterVr().catch(n=>{console.error(n),e.mode===`start`&&e.sound.suspend(),t.textContent=`VR ließ sich nicht starten. Brille aufsetzen und erneut versuchen.`})},xb(`menu-button`).onclick=()=>e.openMenu()})();