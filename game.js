(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vd=0,dh=1,Md=2;var ds=1,Sd=2,Ks=3,Hi=0,$e=1,_n=2,fs=0,$s=1,ca=2,fh=3,ph=4,bd=5;var ps=100,wd=101,Td=102,Ad=103,Ed=104,Rd=200,Cd=201,Pd=202,Id=203,mh=204,gh=205,zd=206,Ld=207,Dd=208,Nd=209,kd=210,Ud=211,Fd=212,Od=213,Bd=214,vo=0,Mo=1,So=2,Os=3,bo=4,wo=5,To=6,Ao=7,xh=0,Gd=1,Vd=2,li=0,yh=1,_h=2,vh=3,ha=4,Mh=5,Sh=6,bh=7;var wh=300,wi=301,Wi=302,ua=303,da=304,cs=1e3,ii=1001,Eo=1002,De=1003,el=1004;var Th=1005;var gn=1006,Hd=1007;var ms=1008;var Mn=1009,Ah=1010,Eh=1011,Qs=1012,nl=1013,Zn=1014,Pn=1015,In=1016,il=1017,sl=1018,gs=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,Jn=1023,ri=1026,ci=1027,rl=1028,al=1029,Xi=1030,ol=1031;var ll=1033,fa=33776,pa=33777,ma=33778,ga=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,xa=37490,yl=37491,_l=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,wl=37813,Tl=37814,Al=37815,El=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,zl=37821,Ll=36492,Dl=36494,Nl=36495,kl=36283,Ul=36284,ya=36285,Fl=36286;var Pr=2300,Ro=2301,yo=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Wd=3200;var Ol=0,Xd=1,Ti="",Ye="srgb",Ir="srgb-linear",zr="linear",Me="srgb";var _o=7680;var qd=519,jd=512,Yd=513,Zd=514,zh=515,Jd=516,Kd=517,Lh=518,Dh=519,$d=35044;var Nh="300 es",Nn=2e3,Bs=2001;function rm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(am.Float16Array=Float16Array);function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=Lr("canvas");return i.style.display="block",i}var Bu={},Gs=null;function kh(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function tf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=tf(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=tf(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,jt(...i))}function ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nf={[vo]:vo,[So]:To,[bo]:bo,[Os]:wo,[Mo]:Mo,[To]:So,[Ao]:Ao,[wo]:Os},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Co=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function lm(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function Bl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),S=Math.sin(M);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new V,Gu=new kn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],S=s[4],v=s[7],R=s[2],b=s[5],x=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*p+o*S+l*b,r[6]=a*m+o*v+l*x,r[1]=c*_+h*M+u*R,r[4]=c*p+h*S+u*b,r[7]=c*m+h*v+u*x,r[2]=d*_+f*M+g*R,r[5]=d*p+f*S+g*b,r[8]=d*m+f*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new Jt,Vu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var me=um();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ws,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Lr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lc(s[a].image)):r.push(Lc(s[a]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var fm=0,Dc=new V,xn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=gn,a=ms,o=Jn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=tr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=wh;xn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,R=(m+1)/2,b=(h+d)/4,x=(u+_)/4,w=(g+p)/4;return S>v&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=x/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(n,wn)),Li.normalize(),Ha.crossVectors(wn,Li),s[0]=Li.x,s[4]=Ha.x,s[8]=wn.x,s[1]=Li.y,s[5]=Ha.y,s[9]=wn.y,s[2]=Li.z,s[6]=Ha.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],S=n[7],v=n[11],R=n[15],b=s[0],x=s[4],w=s[8],D=s[12],I=s[1],L=s[5],F=s[9],k=s[13],y=s[2],E=s[6],C=s[10],P=s[14],U=s[3],N=s[7],B=s[11],q=s[15];return r[0]=a*b+o*I+l*y+c*U,r[4]=a*x+o*L+l*E+c*N,r[8]=a*w+o*F+l*C+c*B,r[12]=a*D+o*k+l*P+c*q,r[1]=h*b+u*I+d*y+f*U,r[5]=h*x+u*L+d*E+f*N,r[9]=h*w+u*F+d*C+f*B,r[13]=h*D+u*k+d*P+f*q,r[2]=g*b+_*I+p*y+m*U,r[6]=g*x+_*L+p*E+m*N,r[10]=g*w+_*F+p*C+m*B,r[14]=g*D+_*k+p*P+m*q,r[3]=M*b+S*I+v*y+R*U,r[7]=M*x+S*L+v*E+R*N,r[11]=M*w+S*F+v*C+R*B,r[15]=M*D+S*k+v*P+R*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],M=l*f-c*d,S=o*f-c*u,v=o*d-l*u,R=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(_*M-p*S+m*v)-n*(g*M-p*R+m*b)+s*(g*S-_*R+m*x)-r*(g*v-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=e*o-n*a,S=e*l-s*a,v=e*c-r*a,R=n*l-s*o,b=n*c-r*o,x=s*c-r*l,w=h*_-u*g,D=h*p-d*g,I=h*m-f*g,L=u*p-d*_,F=u*m-f*_,k=d*m-f*p,y=M*k-S*F+v*L+R*I-b*D+x*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/y;return t[0]=(o*k-l*F+c*L)*E,t[1]=(s*F-n*k-r*L)*E,t[2]=(_*x-p*b+m*R)*E,t[3]=(d*b-u*x-f*R)*E,t[4]=(l*I-a*k-c*D)*E,t[5]=(e*k-s*I+r*D)*E,t[6]=(p*v-g*x-m*S)*E,t[7]=(h*x-d*v+f*S)*E,t[8]=(a*F-o*I+c*w)*E,t[9]=(n*I-e*F-r*w)*E,t[10]=(g*b-_*v+m*M)*E,t[11]=(u*v-h*b-f*M)*E,t[12]=(o*D-a*L-l*w)*E,t[13]=(e*L-n*D+s*w)*E,t[14]=(_*S-g*R-p*M)*E,t[15]=(h*R-u*S+d*M)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,M=l*c,S=l*h,v=l*u,R=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+v)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+S)*x,s[9]=(p-M)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Nn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new V,Hn=new ge,pm=new V(0,0,0),mm=new V(1,1,1),Li=new V,Ha=new V,wn=new V,Wu=new ge,Xu=new kn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,qu=new V,As=new kn,pi=new ge,Wa=new V,Mr=new V,xm=new V,ym=new kn,ju=new V(1,0,0),Yu=new V(0,1,0),Zu=new V(0,0,1),Ju={type:"added"},_m={type:"removed"},Es={type:"childadded",child:null},Nc={type:"childremoved",child:null},kc=!0,Uc=!0,an=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new vi,n=new kn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Mr,Wa,this.up):pi.lookAt(Wa,Mr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(pi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Es.child=t,this.dispatchEvent(Es),Es.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};an.DEFAULT_UP=new V(0,1,0);var Pe=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},vm={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=lm(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return me.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ye){me.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(is),Wn.s===0&&(Wn.h=is.h),is.s===0&&(is.h=Wn.h);let n=Pc(Wn.h,is.h,e),s=Pc(Wn.s,is.s,e),r=Pc(Wn.l,is.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Vt;Vt.NAMES=sf;var kr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new V,mi=new V,Oc=new V,gi=new V,Rs=new V,Cs=new V,Ku=new V,Bc=new V,Gc=new V,Vc=new V,Hc=new ve,Wc=new ve,Xc=new ve,Ur=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Oc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Oc),c=mi.dot(mi),h=mi.dot(Oc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Bc.subVectors(t,n);let l=Rs.dot(Bc),c=Cs.dot(Bc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=Rs.dot(Gc),u=Cs.dot(Gc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);Vc.subVectors(t,r);let f=Rs.dot(Vc),g=Cs.dot(Vc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Cs,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ku.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ku,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),qa.subVectors(this.max,Sr),Ps.subVectors(t.a,Sr),Is.subVectors(t.b,Sr),zs.subVectors(t.c,Sr),!qc(Mm,Ps,Is,zs,qa)))return!1;Di.subVectors(Is,Ps),Ni.subVectors(zs,Is),ss.subVectors(Ps,zs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ss.z,ss.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ss.z,0,-ss.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ss.y,ss.x,0];return qc(e,Ps,Is,zs,qa)?(ja.crossVectors(Di,Ni),e=[ja.x,ja.y,ja.z],qc(e,Ps,Is,zs,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new V,new V,new V,new V,new V,new V,new V,new V],qn=new V,Xa=new oi,Ps=new V,Is=new V,zs=new V,Di=new V,Ni=new V,ss=new V,Sr=new V,qa=new V,ja=new V,rs=new V,Mm=[1,0,0,0,1,0,0,0,1];function qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new V,Ya=new ut,Sm=0,Yn=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hm(t,this.array)}};var Fr=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},bm=new oi,br=new V,jc=new V,Ui=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(jc)),this.expandByPoint(br.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wm=0,Dn=new ge,Yc=new an,Ls=new V,Tn=new oi,wr=new oi,ei=new V,Za=new V,Ja=new V,Ze=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Tn.min),Ja.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Tn.min,wr.min),Ja.addVectors(Tn.max,wr.max),Tn.expandByPoint(Za),Tn.expandByPoint(Ja)):(Tn.expandByPoint(wr.min),Tn.expandByPoint(wr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),ei.add(Ls)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new V,l[D]=new V;let h=new V,u=new V,d=new V,f=new ut,g=new ut,_=new ut,p=new V,m=new V;function M(D,I,L){c[D]=c[I]=c[L]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),o[D].add(p),o[I].add(p),o[L].add(p),l[D].add(m),l[I].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,I=S.length;D<I;++D){let L=S[D],F=L.start,k=L.count;for(let y=F,E=Math.min(t.count,F+k);y<E;y+=3)M(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let v=new V,R=new V,b=new V,x=new V;function w(D){b.fromBufferAttribute(s,D),x.copy(b);let I=o[D];v.copy(I),v.sub(b.multiplyScalar(b.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),R.crossVectors(x,I);let F=R.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,F)}for(let D=0,I=n.count;D<I;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Yn(d,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new V,Tm=new V,Am=new Jt,jn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(Tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Em=0,Fi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=$s,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new V,Jc=new V,Ka=new V,$a=new V,Lo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=$a.dot(this.direction),l=-$a.dot(Ka),c=$a.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(Ka,d),f}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,M=n.y-a.y,S=n.z-a.z,v=Math.abs(l),R=Math.abs(c),b=Math.abs(h),x,w,D,I,L,F,k,y,E,C,P,U;if(v>=R&&v>=b?(D=l,F=u,E=g,U=m,l>=0?(x=c,w=h,I=d,L=f,k=_,y=p,C=M,P=S):(x=h,w=c,I=f,L=d,k=p,y=_,C=S,P=M)):R>=b?(D=c,F=d,E=_,U=M,c>=0?(x=h,w=l,I=f,L=u,k=p,y=g,C=S,P=m):(x=l,w=h,I=u,L=f,k=g,y=p,C=m,P=S)):(D=h,F=f,E=p,U=S,h>=0?(x=l,w=c,I=u,L=d,k=g,y=_,C=m,P=M):(x=c,w=l,I=d,L=u,k=_,y=g,C=M,P=m)),D===0)return null;let N=x/D,B=w/D,q=1/D,X=I-N*F,it=L-B*F,W=k-N*E,K=y-B*E,ot=C-N*U,ft=P-B*U,at=ot*K-ft*W,dt=X*ft-it*ot,Gt=W*it-K*X;if(s){if(at<0||dt<0||Gt<0)return null}else if((at<0||dt<0||Gt<0)&&(at>0||dt>0||Gt>0))return null;let Ot=at+dt+Gt;if(Ot===0)return null;let Qt=q*(at*F+dt*E+Gt*U);return(Ot>0?Qt<0:Qt>0)?null:this.at(Qt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new ge,as=new Lo,Qa=new Ui,Qu=new V,to=new V,eo=new V,no=new V,td=new V,ed=new V,nd=new V,io=new ut,so=new ut,ro=new ut,Kc=new ve,ao=new ve,id=new V,oo=new V,Tt=class extends an{constructor(t=new Ze,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Kc.fromBufferAttribute(a[c],e),o?ao.addScaledVector(Kc,u):ao.addScaledVector(Kc.sub(n),u))}n.add(ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Qa.containsPoint(as.origin)===!1&&(as.intersectSphere(Qa,Qu)===null||as.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&($u.copy(r).invert(),as.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){let b=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=lo(this,m,t,n,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);s=lo(this,a,t,n,c,h,u,M,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,R=S;v<R;v+=3){let b=v,x=v+1,w=v+2;s=lo(this,m,t,n,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=p,S=p+1,v=p+2;s=lo(this,a,t,n,c,h,u,M,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rm(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function lo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,to),i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",c,no);let h=Rm(i,t,e,n,to,eo,no,id);if(h){let u=new V;Ur.getBarycoord(id,to,eo,no,u),s&&(i.getVertexAttribute("uv",o,io),i.getVertexAttribute("uv",l,so),i.getVertexAttribute("uv",c,ro),h.uv=new ut().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),r&&(i.getVertexAttribute("uv1",o,io),i.getVertexAttribute("uv1",l,so),i.getVertexAttribute("uv1",c,ro),h.uv1=new ut().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),a&&(i.getVertexAttribute("normal",o,td),i.getVertexAttribute("normal",l,ed),i.getVertexAttribute("normal",c,nd),h.normal=new V().addScaledVector(td,u.x).addScaledVector(ed,u.y).addScaledVector(nd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Ur.getNormal(to,eo,no,d.normal),h.face=d,h.barycoord=u}return h}var Br=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ge,sd=new ge,co=[],rd=new oi,Cm=new ge,Tr=new Tt,Ar=new Ui,Mi=class extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),rd.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ar.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),sd.multiplyMatrices(n,Ds),Tr.matrixWorld=sd,Tr.raycast(t,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,rl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Ui,Pm=new ut(.5,.5),ho=new V,Oi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],S=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-M).normalize(),s[1].setComponents(c+a,f+h,m+g,R+M).normalize(),s[2].setComponents(c+o,f+u,m+_,R+S).normalize(),s[3].setComponents(c-o,f-u,m-_,R-S).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,R-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,R-v).normalize(),e===Nn)s[5].setComponents(c+l,f+d,m+p,R+v).normalize();else if(e===Bs)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Pm.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new ge,Do=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vr=class extends xn{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends xn{constructor(t,e,n=Zn,s,r,a,o=De,l=De,c,h=ri,u=1){if(h!==ri&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends bi{constructor(t,e=Zn,n=wi,s,r,a=De,o=De,l,c=ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Se=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(_,p,m,M,S,v,R,b,x,w,D){let I=v/x,L=R/w,F=v/2,k=R/2,y=b/2,E=x+1,C=w+1,P=0,U=0,N=new V;for(let B=0;B<C;B++){let q=B*L-k;for(let X=0;X<E;X++){let it=X*I-F;N[_]=it*M,N[p]=q*S,N[m]=y,c.push(N.x,N.y,N.z),N[_]=0,N[p]=0,N[m]=b>0?1:-1,h.push(N.x,N.y,N.z),u.push(X/x),u.push(1-B/w),P+=1}}for(let B=0;B<w;B++)for(let q=0;q<x;q++){let X=d+q+E*B,it=d+q+E*(B+1),W=d+(q+1)+E*(B+1),K=d+(q+1)+E*B;l.push(X,it,K),l.push(it,W,K),U+=6}o.addGroup(f,U,D),f+=U,d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ws=class i extends Ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,_=s+1,p=new V,m=new V;for(let M=0;M<=g;M++){let S=0,v=0,R=0,b=0;if(M<=n){let D=M/n,I=D*Math.PI/2;v=-h-t*Math.cos(I),R=t*Math.sin(I),b=-t*Math.cos(I),S=D*u}else if(M<=n+r){let D=(M-n)/r;v=-h+D*e,R=t,b=0,S=u+D*d}else{let D=(M-n-r)/n,I=D*Math.PI/2;v=h+t*Math.sin(I),R=t*Math.cos(I),b=t*Math.sin(I),S=u+d+D*u}let x=Math.max(0,Math.min(1,S/f)),w=0;M===0?w=-.5/s:M===g&&(w=.5/s);for(let D=0;D<=s;D++){let I=D/s,L=I*Math.PI*2,F=Math.sin(L),k=Math.cos(L);m.x=-R*k,m.y=v,m.z=R*F,o.push(m.x,m.y,m.z),p.set(-R*k,b,R*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+w,x)}if(M>0){let D=(M-1)*_;for(let I=0;I<s;I++){let L=D+I,F=D+I+1,k=M*_+I,y=M*_+I+1;a.push(L,F,k),a.push(F,y,k)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},An=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function M(){let v=new V,R=new V,b=0,x=(e-t)/n;for(let w=0;w<=r;w++){let D=[],I=w/r,L=I*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,y=k*l+o,E=Math.sin(y),C=Math.cos(y);R.x=L*E,R.y=-I*n+p,R.z=L*C,u.push(R.x,R.y,R.z),v.set(E,x,C).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-I),D.push(g++)}_.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let I=_[D][w],L=_[D+1][w],F=_[D+1][w+1],k=_[D][w+1];(t>0||D!==0)&&(h.push(I,L,k),b+=3),(e>0||D!==r-1)&&(h.push(L,F,k),b+=3)}c.addGroup(m,b,0),m+=b}function S(v){let R=g,b=new ut,x=new V,w=0,D=v===!0?t:e,I=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let y=F/s*l+o,E=Math.cos(y),C=Math.sin(y);x.x=D*C,x.y=p*I,x.z=D*E,u.push(x.x,x.y,x.z),d.push(0,I,0),b.x=E*.5+.5,b.y=C*.5*I+.5,f.push(b.x,b.y),g++}for(let F=0;F<s;F++){let k=R+F,y=L+F;v===!0?h.push(y,y+1,k):h.push(y+1,y,k),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xr=class i extends on{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends Xs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var od=new V,ld=new V,$c=new Fh,Qc=new Fh,th=new Fh,qs=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),$c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),th.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($c.calc(l),Qc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Im(i,t){let e=1-i;return e*e*t}function zm(i,t){return 2*(1-i)*i*t}function Lm(i,t){return i*i*t}function Rr(i,t,e,n){return Im(i,t)+zm(i,e)+Lm(i,n)}function Dm(i,t){let e=1-i;return e*e*e*t}function Nm(i,t){let e=1-i;return 3*e*e*i*t}function km(i,t){return 3*(1-i)*i*i*t}function Um(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return Dm(i,t)+Nm(i,e)+km(i,n)+Um(i,s)}var qr=class extends En{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,s.x,r.x,a.x,o.x),Cr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends En{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,s.x,r.x,a.x,o.x),Cr(t,s.y,r.y,a.y,o.y),Cr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends En{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends En{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends En{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends En{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y),Rr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,l.x,c.x,h.x,u.x),cd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:qs,CubicBezierCurve:qr,CubicBezierCurve3:ko,EllipseCurve:Xs,LineCurve:jr,LineCurve3:Uo,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:Jr}),Oo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Xs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},js=class extends Kr{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}};function Fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $r(r,a,e,o,l,c,0),a}function rf(i,t,e,n,s){let r;if(s===tg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&Ys(r,r.next)&&(ta(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||Le(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ym(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bm(i,n,s,r):Om(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gm(hs(i),t),$r(i,t,e,n,s,r,2)):a===2&&Vm(i,t,e,n,s,r):$r(hs(i),t,e,n,s,r,1);break}}}function Om(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Er(s,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),m=ah(f,g,t,e,n),M=ah(_,p,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=m&&v&&v.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Er(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Er(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Er(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Er(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&of(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function Vm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Km(a,o)){let l=lf(a,o);a=hs(a,a.next),l=hs(l,l.next),$r(a,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jm(c))}s.sort(Wm);for(let r=0;r<s.length;r++)e=Xm(s[r],e);return e}function Wm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xm(i,t){let e=qm(i,t);if(!e)return t;let n=lf(e,i);return hs(n,n.next),hs(e,e.next)}function qm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&af(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&jm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function jm(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Ym(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zm(s)}function Zm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function af(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Er(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&af(i,t,e,n,s,r,a,o)}function Km(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$m(i,t)&&(Qr(i,t)&&Qr(t,i)&&Qm(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Ys(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function of(i,t,e,n){let s=fo(Le(i,t,e)),r=fo(Le(i,t,n)),a=fo(Le(e,n,i)),o=fo(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||a===0&&uo(e,i,n)||o===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function $m(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Qm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lf(i,t){let e=oh(i.i,i.x,i.y),n=oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lh=class{static triangulate(t,e,n=2){return Fm(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),dd(n,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(n,e[l]);let o=lh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ea=class i extends Ze{constructor(t=new js([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:eg,S,v=!1,R,b,x,w;if(m){S=m.getSpacedPoints(h),v=!0,d=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,rt),b=new V,x=new V,w=new V}d||(p=0,f=0,g=0,_=0);let D=o.extractPoints(c),I=D.shape,L=D.holes;!ls.isClockWise(I)&&(I=I.reverse());for(let rt=0,yt=L.length;rt<yt;rt++){let mt=L[rt];ls.isClockWise(mt)&&(L[rt]=mt.reverse())}function k(rt){let mt=10000000000000001e-36,zt=rt[0];for(let bt=1;bt<=rt.length;bt++){let te=bt%rt.length,Ft=rt[te],oe=Ft.x-zt.x,fe=Ft.y-zt.y,ye=oe*oe+fe*fe,H=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(zt.x),Math.abs(zt.y)),Fe=mt*H*H;if(ye<=Fe){rt.splice(te,1),bt--;continue}zt=Ft}}k(I),L.forEach(k);let y=L.length,E=I;for(let rt=0;rt<y;rt++){let yt=L[rt];I=I.concat(yt)}function C(rt,yt,mt){return yt||Xt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(yt,mt)}let P=I.length;function U(rt,yt,mt){let zt,bt,te,Ft=rt.x-yt.x,oe=rt.y-yt.y,fe=mt.x-rt.x,ye=mt.y-rt.y,H=Ft*Ft+oe*oe,Fe=Ft*ye-oe*fe;if(Math.abs(Fe)>Number.EPSILON){let le=Math.sqrt(H),Te=Math.sqrt(fe*fe+ye*ye),gt=yt.x-oe/le,Ne=yt.y+Ft/le,Ht=mt.x-ye/Te,Zt=mt.y+fe/Te,z=((Ht-gt)*ye-(Zt-Ne)*fe)/(Ft*ye-oe*fe);zt=gt+Ft*z-rt.x,bt=Ne+oe*z-rt.y;let T=zt*zt+bt*bt;if(T<=2)return new ut(zt,bt);te=Math.sqrt(T/2)}else{let le=!1;Ft>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Ft<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(oe)===Math.sign(ye)&&(le=!0),le?(zt=-oe,bt=Ft,te=Math.sqrt(H)):(zt=Ft,bt=oe,te=Math.sqrt(H/2))}return new ut(zt/te,bt/te)}let N=[];for(let rt=0,yt=E.length,mt=yt-1,zt=rt+1;rt<yt;rt++,mt++,zt++)mt===yt&&(mt=0),zt===yt&&(zt=0),N[rt]=U(E[rt],E[mt],E[zt]);let B=[],q,X=N.concat();for(let rt=0,yt=y;rt<yt;rt++){let mt=L[rt];q=[];for(let zt=0,bt=mt.length,te=bt-1,Ft=zt+1;zt<bt;zt++,te++,Ft++)te===bt&&(te=0),Ft===bt&&(Ft=0),q[zt]=U(mt[zt],mt[te],mt[Ft]);B.push(q),X=X.concat(q)}let it;if(p===0)it=ls.triangulateShape(E,L);else{let rt=[],yt=[];for(let mt=0;mt<p;mt++){let zt=mt/p,bt=f*Math.cos(zt*Math.PI/2),te=g*Math.sin(zt*Math.PI/2)+_;for(let Ft=0,oe=E.length;Ft<oe;Ft++){let fe=C(E[Ft],N[Ft],te);dt(fe.x,fe.y,-bt),zt===0&&rt.push(fe)}for(let Ft=0,oe=y;Ft<oe;Ft++){let fe=L[Ft];q=B[Ft];let ye=[];for(let H=0,Fe=fe.length;H<Fe;H++){let le=C(fe[H],q[H],te);dt(le.x,le.y,-bt),zt===0&&ye.push(le)}zt===0&&yt.push(ye)}}it=ls.triangulateShape(rt,yt)}let W=it.length,K=g+_;for(let rt=0;rt<P;rt++){let yt=d?C(I[rt],X[rt],K):I[rt];v?(x.copy(R.normals[0]).multiplyScalar(yt.x),b.copy(R.binormals[0]).multiplyScalar(yt.y),w.copy(S[0]).add(x).add(b),dt(w.x,w.y,w.z)):dt(yt.x,yt.y,0)}for(let rt=1;rt<=h;rt++)for(let yt=0;yt<P;yt++){let mt=d?C(I[yt],X[yt],K):I[yt];v?(x.copy(R.normals[rt]).multiplyScalar(mt.x),b.copy(R.binormals[rt]).multiplyScalar(mt.y),w.copy(S[rt]).add(x).add(b),dt(w.x,w.y,w.z)):dt(mt.x,mt.y,u/h*rt)}for(let rt=p-1;rt>=0;rt--){let yt=rt/p,mt=f*Math.cos(yt*Math.PI/2),zt=g*Math.sin(yt*Math.PI/2)+_;for(let bt=0,te=E.length;bt<te;bt++){let Ft=C(E[bt],N[bt],zt);dt(Ft.x,Ft.y,u+mt)}for(let bt=0,te=L.length;bt<te;bt++){let Ft=L[bt];q=B[bt];for(let oe=0,fe=Ft.length;oe<fe;oe++){let ye=C(Ft[oe],q[oe],zt);v?dt(ye.x,ye.y+S[h-1].y,S[h-1].x+mt):dt(ye.x,ye.y,u+mt)}}}ot(),ft();function ot(){let rt=s.length/3;if(d){let yt=0,mt=P*yt;for(let zt=0;zt<W;zt++){let bt=it[zt];Gt(bt[2]+mt,bt[1]+mt,bt[0]+mt)}yt=h+p*2,mt=P*yt;for(let zt=0;zt<W;zt++){let bt=it[zt];Gt(bt[0]+mt,bt[1]+mt,bt[2]+mt)}}else{for(let yt=0;yt<W;yt++){let mt=it[yt];Gt(mt[2],mt[1],mt[0])}for(let yt=0;yt<W;yt++){let mt=it[yt];Gt(mt[0]+P*h,mt[1]+P*h,mt[2]+P*h)}}n.addGroup(rt,s.length/3-rt,0)}function ft(){let rt=s.length/3,yt=0;at(E,yt),yt+=E.length;for(let mt=0,zt=L.length;mt<zt;mt++){let bt=L[mt];at(bt,yt),yt+=bt.length}n.addGroup(rt,s.length/3-rt,1)}function at(rt,yt){let mt=rt.length;for(;--mt>=0;){let zt=mt,bt=mt-1;bt<0&&(bt=rt.length-1);for(let te=0,Ft=h+p*2;te<Ft;te++){let oe=P*te,fe=P*(te+1),ye=yt+zt+oe,H=yt+bt+oe,Fe=yt+bt+fe,le=yt+zt+fe;Ot(ye,H,Fe,le)}}}function dt(rt,yt,mt){l.push(rt),l.push(yt),l.push(mt)}function Gt(rt,yt,mt){Qt(rt),Qt(yt),Qt(mt);let zt=s.length/3,bt=M.generateTopUV(n,s,zt-3,zt-2,zt-1);ie(bt[0]),ie(bt[1]),ie(bt[2])}function Ot(rt,yt,mt,zt){Qt(rt),Qt(yt),Qt(zt),Qt(yt),Qt(mt),Qt(zt);let bt=s.length/3,te=M.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ie(te[0]),ie(te[1]),ie(te[3]),ie(te[1]),ie(te[2]),ie(te[3])}function Qt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ie(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ng(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fo[s.type]().fromJSON(s)),new i(n,t.options)}},eg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-u),new ut(d,1-g),new ut(_,1-m)]:[new ut(o,1-l),new ut(h,1-u),new ut(f,1-g),new ut(p,1-m)]}};function ng(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var na=class i extends Ze{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new V,d=new ut,f=new V,g=new V,_=new V,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){let S=n+M*h*s,v=Math.sin(S),R=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*R,a.push(u.x,u.y,u.z),d.x=M/e,d.y=b/(t.length-1),o.push(d.x,d.y);let x=l[3*b+0]*v,w=l[3*b+1],D=l[3*b+0]*R;c.push(x,w,D)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let v=S+M*t.length,R=v,b=v+t.length,x=v+t.length+1,w=v+1;r.push(R,b,w),r.push(x,w,b)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ln=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*d-a;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-M,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let S=M+c*m,v=M+c*(m+1),R=M+1+c*(m+1),b=M+1+c*m;f.push(S,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ke=class i extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new V,g=new ut;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let M=m+p,S=M,v=M+n+1,R=M+n+2,b=M+1;o.push(S,v,b),o.push(v,R,b)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let M=[],S=m/n,v=a+S*o,R=t*Math.cos(v),b=Math.sqrt(t*t-R*R),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let D=w/e,I=s+D*r;u.x=-b*Math.cos(I),u.y=R,u.z=b*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(D+x,1-S),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let S=h[m][M+1],v=h[m][M],R=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(S,v,b),(m!==n-1||l<Math.PI)&&f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,f=new V,g=new V;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ia=class i extends Ze{constructor(t=new Zr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,l=new V,c=new ut,h=new V,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),M(),m()}function p(S){h=t.getPointAt(S/e,h);let v=a.normals[S],R=a.binormals[S];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);l.x=D*v.x+w*R.x,l.y=D*v.y+w*R.y,l.z=D*v.z+w*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),b=(s+1)*S+(v-1),x=(s+1)*S+v,w=(s+1)*(S-1)+v;g.push(R,b,w),g.push(b,x,w)}}function M(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ig(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var cf={clone:xs,merge:cn},sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zs=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Go=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,l=2*n-e;break;case rh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+S*a[l+R]+v*a[u+R];return r}},Wo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,M=u[m],S=u[m+1],v=t*d+g*2,R=h[v],b=h[v+1],x=og(n,e,M,R,s);r[g]=hf(x,_,S,b,p)}return r}};function hf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ag(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function og(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ag(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),po(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;po(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;po(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ro;var Gi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Pr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Yo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var Zo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Pr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Ko,$o=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new ge,gd=new V,xd=new V,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mo=new V,go=new kn,ni=new V,oa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new V,yd=new ut,_d=new ut,mn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var us=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends Qo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=-90,Us=1,Js=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(ks,Us,t,e);s.layers=this.layers,this.add(s);let r=new mn(ks,Us,t,e);r.layers=this.layers,this.add(r);let a=new mn(ks,Us,t,e);a.layers=this.layers,this.add(a);let o=new mn(ks,Us,t,e);o.layers=this.layers,this.add(o);let l=new mn(ks,Us,t,e);l.layers=this.layers,this.add(l);let c=new mn(ks,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",lg=new RegExp("["+Bh+"]","g"),Gh="[^"+Bh+"]",cg="[^"+Bh.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Gh),ug=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),pg=new RegExp("^"+hg+ug+dg+fg+"$"),mg=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],hh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(t){let e=pg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(e.objectIndex)||xo.includes(s)||xo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=hh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vh(i,t,e,n){let s=gg(n);switch(e){case Ph:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case xa:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(i){switch(i){case Mn:case Ah:return{byteLength:1,components:1};case Qs:case Eh:case In:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Zn:case nl:case Pn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Hg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ANISOTROPY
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,x0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:_g,alphahash_pars_fragment:vg,alphamap_fragment:Mg,alphamap_pars_fragment:Sg,alphatest_fragment:bg,alphatest_pars_fragment:wg,aomap_fragment:Tg,aomap_pars_fragment:Ag,batching_pars_vertex:Eg,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Pg,bsdfs:Ig,iridescence_fragment:zg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:Gg,common:Vg,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:jg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:$g,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:y0,lights_fragment_end:_0,lightprobes_pars_fragment:v0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:E0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:z0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:N0,normal_fragment_begin:k0,normal_fragment_maps:U0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:j0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:K0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:ex,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ax,skinnormal_vertex:ox,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:yx,background_frag:_x,backgroundCube_vert:vx,backgroundCube_frag:Mx,cube_vert:Sx,cube_frag:bx,depth_vert:wx,depth_frag:Tx,distance_vert:Ax,distance_frag:Ex,equirect_vert:Rx,equirect_frag:Cx,linedashed_vert:Px,linedashed_frag:Ix,meshbasic_vert:zx,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:kx,meshmatcap_frag:Ux,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:Gx,meshphysical_vert:Vx,meshphysical_frag:Hx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:jx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:Kx},Ma=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:fs});r.uniforms.tEquirect.value=e;let a=new Tt(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=gn),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Tt(new Se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Ma(i,{minFilter:ms,generateMipmaps:t,type:In,colorSpace:Ir,depthBuffer:e})}function nr(i,t,e){return new Un({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:$e,blending:fs,depthTest:!1,depthWrite:!1})}function df(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $x=256,pf=256,Qx=512,Xh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),$x),o=Math.min(2*a,pf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ty());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),pf),Qx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ty(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ui={basic:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:cn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:cn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:cn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:cn([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:cn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:cn([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:cn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:cn([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:cn([Rt.common,Rt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:cn([Rt.lights,Rt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ui.physical={uniforms:cn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Gl={r:0,b:0,g:0},ey=new ge,Df=new Jt;Df.set(-1,0,0,0,1,0,0,0,1);function ny(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let x=b.mapping;(x===wi||x===Wi||x===ua||x===da)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(R):b=t.get(b)}return b}function p(R){let b=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let w=R.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Xh(i)),x.renderTarget=g.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(R){let b=!1,x=_(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new Se(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:xs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new ln(2,2),new Un({name:"BackgroundMaterial",uniforms:xs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,b){R.getRGB(Gl,Oh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:m,addToRenderList:M,dispose:v}}function iy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,F,k,y,E){let C=!1,P=u(L,y,k,F);r!==P&&(r=P,c(r.object)),C=f(L,y,k,E),C&&g(L,y,k,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,v(L,F,k,y),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,F,k,y){let E=y.wireframe===!0,C=n[F.id];C===void 0&&(C={},n[F.id]=C);let P=L.isInstancedMesh===!0?L.id:0,U=C[P];U===void 0&&(U={},C[P]=U);let N=U[k.id];N===void 0&&(N={},U[k.id]=N);let B=N[E];return B===void 0&&(B=d(l()),N[E]=B),B}function d(L){let F=[],k=[],y=[];for(let E=0;E<e;E++)F[E]=0,k[E]=0,y[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:y,object:L,attributes:{},index:null}}function f(L,F,k,y){let E=r.attributes,C=F.attributes,P=0,U=k.getAttributes();for(let N in U)if(U[N].location>=0){let q=E[N],X=C[N];if(X===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;P++}return r.attributesNum!==P||r.index!==y}function g(L,F,k,y){let E={},C=F.attributes,P=0,U=k.getAttributes();for(let N in U)if(U[N].location>=0){let q=C[N];q===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let X={};X.attribute=q,q&&q.data&&(X.data=q.data),E[N]=X,P++}r.attributes=E,r.attributesNum=P,r.index=y}function _(){let L=r.newAttributes;for(let F=0,k=L.length;F<k;F++)L[F]=0}function p(L){m(L,0)}function m(L,F){let k=r.newAttributes,y=r.enabledAttributes,E=r.attributeDivisors;k[L]=1,y[L]===0&&(i.enableVertexAttribArray(L),y[L]=1),E[L]!==F&&(i.vertexAttribDivisor(L,F),E[L]=F)}function M(){let L=r.newAttributes,F=r.enabledAttributes;for(let k=0,y=F.length;k<y;k++)F[k]!==L[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function S(L,F,k,y,E,C,P){P===!0?i.vertexAttribIPointer(L,F,k,E,C):i.vertexAttribPointer(L,F,k,y,E,C)}function v(L,F,k,y){_();let E=y.attributes,C=k.getAttributes(),P=F.defaultAttributeValues;for(let U in C){let N=C[U];if(N.location>=0){let B=E[U];if(B===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let q=B.normalized,X=B.itemSize,it=t.get(B);if(it===void 0)continue;let W=it.buffer,K=it.type,ot=it.bytesPerElement,ft=K===i.INT||K===i.UNSIGNED_INT||B.gpuType===nl;if(B.isInterleavedBufferAttribute){let at=B.data,dt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Gt=B.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Ot=0;Ot<N.locationSize;Ot++)m(N.location+Ot,at.meshPerAttribute);L.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ot=0;Ot<N.locationSize;Ot++)p(N.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ot=0;Ot<N.locationSize;Ot++)S(N.location+Ot,X/N.locationSize,K,q,dt*ot,(Gt+X/N.locationSize*Ot)*ot,ft)}else{if(B.isInstancedBufferAttribute){for(let at=0;at<N.locationSize;at++)m(N.location+at,B.meshPerAttribute);L.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let at=0;at<N.locationSize;at++)p(N.location+at);i.bindBuffer(i.ARRAY_BUFFER,W);for(let at=0;at<N.locationSize;at++)S(N.location+at,X/N.locationSize,K,q,X*ot,X/N.locationSize*at*ot,ft)}}else if(P!==void 0){let q=P[U];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(N.location,q);break;case 3:i.vertexAttrib3fv(N.location,q);break;case 4:i.vertexAttrib4fv(N.location,q);break;default:i.vertexAttrib1fv(N.location,q)}}}}M()}function R(){D();for(let L in n){let F=n[L];for(let k in F){let y=F[k];for(let E in y){let C=y[E];for(let P in C)h(C[P].object),delete C[P];delete y[E]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let k in F){let y=F[k];for(let E in y){let C=y[E];for(let P in C)h(C[P].object),delete C[P];delete y[E]}}delete n[L.id]}function x(L){for(let F in n){let k=n[F];for(let y in k){let E=k[y];if(E[L.id]===void 0)continue;let C=E[L.id];for(let P in C)h(C[P].object),delete C[P];delete E[L.id]}}}function w(L){for(let F in n){let k=n[F],y=L.isInstancedMesh===!0?L.id:0,E=k[y];if(E!==void 0){for(let C in E){let P=E[C];for(let U in P)h(P[U].object),delete P[U];delete E[C]}delete k[y],Object.keys(k).length===0&&delete n[F]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function sy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ry(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Pn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:R,samples:b}}function ay(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,S=M*4,v=m.clippingState||null;l.value=v,v=h(g,d,S,f);for(let R=0;R!==S;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,v=f;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var mf=256,oy=3,ly=20,Nf=256,kf=16,cy=3,hy=new V,uy=new Vt,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=hy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(uy));let p=new Js(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mf,Bl(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Wi?this._setSize(t.image.length===0?mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-oy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=fy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function dy(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function fy(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function py(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function my(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ua||f===da)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Ma(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ua||f===da,_=f===wi||f===Wi;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Xl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ua?d.mapping=wi:f===da&&(d.mapping=Wi),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function gy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function xy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,S=p.count>=65535?Or:Fr,v=new S(Math.ceil(M/3)*6,1),R=v.array;if(_!==null){let x=_.array;m=_.version;for(let w=0,D=0;w<M;w+=3){let I=x[w+0],L=x[w+1],F=x[w+2];R[D++]=I,R[D++]=L,R[D++]=L,R[D++]=F,R[D++]=F,R[D++]=I}}else{m=p.version;for(let x=0,w=0;x<M;x+=3){let D=x+0,I=x+1,L=x+2;R[w++]=D,R[w++]=I,R[w++]=I,R[w++]=L,R[w++]=L,R[w++]=D}}v.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,v)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function yy(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vy(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*R*4*u),x=new Dr(b,v,R,u);x.type=Pn,x.needsUpdate=!0;let w=S*4;for(let I=0;I<u;I++){let L=p[I],F=m[I],k=M[I],y=v*R*4*I;for(let E=0;E<L.count;E++){let C=E*w;f===!0&&(s.fromBufferAttribute(L,E),b[y+C+0]=s.x,b[y+C+1]=s.y,b[y+C+2]=s.z,b[y+C+3]=0),g===!0&&(s.fromBufferAttribute(F,E),b[y+C+4]=s.x,b[y+C+5]=s.y,b[y+C+6]=s.z,b[y+C+7]=0),_===!0&&(s.fromBufferAttribute(k,E),b[y+C+8]=s.x,b[y+C+9]=s.y,b[y+C+10]=s.z,b[y+C+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ut(v,R)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function My(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Sy={[yh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function by(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Tt(h,u),f=new us(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,M=null,S=[],v=!1,R=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(b,x)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,w=a.height;S.length>0&&o===null&&(o=new yn(x,w,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,w,{type:In,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new bi(x,w),r===!0&&(c.format=ci,c.type=gs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<S.length;I++){let L=S[I];L.setSize&&L.setSize(x,w),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===li&&S.length===0)return!1;if(M=x,x!==null){let w=x.width,D=x.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=li,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),w=(x-R)/1e3;R=x;let D=a,I=o;for(let L=0;L<S.length;L++){let F=S[L];F.enabled!==!1&&(F.render(b,I,D,w),F.needsSwap!==!1&&(D=I,I=I===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,u.defines={},me.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let L=Sy[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Uf=new xn,Ff=new bi(1,1),Of=new Hr(1),Bf=new Dr,Gf=new zo,Vf=new Vr,gf=[],xf=[],yf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),We(e,n)}}function Cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),We(e,n)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),We(e,n)}}function Iy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Ff):r=Uf,e.setTexture2D(t||r,s)}function By(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gf,s)}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(Of):r=Vf,e.setTextureCube(t||r,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function Hy(i){switch(i){case 5126:return wy;case 35664:return Ty;case 35665:return Ay;case 35666:return Ey;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return zy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return ky;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Vy}}function Wy(i,t){i.uniform1fv(this.addr,t)}function Xy(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function qy(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function jy(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Yy(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zy(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jy(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ky(i,t){i.uniform1iv(this.addr,t)}function $y(i,t){i.uniform2iv(this.addr,t)}function Qy(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Ff):a=Uf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gf,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(Of):a=Vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function c_(i){switch(i){case 5126:return Wy;case 35664:return Xy;case 35665:return qy;case 35666:return jy;case 35674:return Yy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Qy;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hy(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mf(e,c===void 0?new qh(o,i,t):new jh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Yh(o),Mf(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,d_=0;function f_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bf=new Jt;function p_(i){me._getMatrix(bf,me.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+f_(i.getShaderSource(t),o)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[yh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[ha]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function x_(i,t){let e=g_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new V;function y_(){me.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function v_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function va(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(S_,b_)}function b_(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(w_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A_={[ds]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function E_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Wi]:"ENVMAP_MODE_REFRACTION"};function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=E_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C_(e),u=I_(e),d=__(e),f=v_(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),p.length>0&&(p+=`
`)):(_=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?re.tonemapping_pars_fragment:"",e.toneMapping!==li?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Zh(a),a=Tf(a,e),a=Af(a,e),o=Zh(o),o=Tf(o,e),o=Af(o,e),a=Ef(a),o=Ef(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+_+a,S=m+p+o,v=Sf(s,s.VERTEX_SHADER,M),R=Sf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(R)||"",y=L.trim(),E=F.trim(),C=k.trim(),P=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,R);else{let N=wf(s,v,"vertex"),B=wf(s,R,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+y+`
`+N+`
`+B)}else y!==""?jt("WebGLProgram: Program Info Log:",y):(E===""||C==="")&&(U=!1);U&&(I.diagnostics={runnable:P,programLog:y,vertexShader:{log:E,prefix:_},fragmentShader:{log:C,prefix:p}})}s.deleteShader(v),s.deleteShader(R),x=new er(s,g),w=M_(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,u_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}var L_=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(i){return i===Xi||i===xa||i===ya}function N_(i,t,e,n,s,r){let a=new Nr,o=new Jh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,D,I,L,F){let k=I.fog,y=L.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||E,C),U=d[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let B=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,q=B!==void 0?B.length:0,X=0;y.morphAttributes.position!==void 0&&(X=1),y.morphAttributes.normal!==void 0&&(X=2),y.morphAttributes.color!==void 0&&(X=3);let it,W,K,ot;if(U){let Et=ui[U];it=Et.vertexShader,W=Et.fragmentShader}else{it=x.vertexShader,W=x.fragmentShader;let Et=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,Et,se),K=Et.id,ot=se.id}let ft=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),dt=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,Ot=!!x.map,Qt=!!x.matcap,ie=!!P,rt=ie&&P.isPMREMTexture===!0,yt=!!x.aoMap,mt=!!x.lightMap,zt=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,te=!!x.displacementMap,Ft=!!x.emissiveMap,oe=!!x.metalnessMap,fe=!!x.roughnessMap,ye=x.anisotropy>0,H=x.clearcoat>0,Fe=x.diffuseRoughness>0,le=x.dispersion>0,Te=x.retroreflectivity>0,gt=x.iridescence>0,Ne=x.sheen>0,Ht=x.transmission>0,Zt=ye&&!!x.anisotropyMap,z=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,j=H&&!!x.clearcoatRoughnessMap,lt=Fe&&!!x.diffuseRoughnessMap,nt=gt&&!!x.iridescenceMap,xt=gt&&!!x.iridescenceThicknessMap,vt=Ne&&!!x.sheenColorMap,tt=Ne&&!!x.sheenRoughnessMap,et=!!x.specularMap,_t=!!x.specularColorMap,Lt=!!x.specularIntensityMap,O=Ht&&!!x.transmissionMap,Q=Ht&&!!x.thicknessMap,ct=!!x.gradientMap,pt=!!x.alphaMap,wt=x.alphaTest>0,At=!!x.alphaHash,qt=!!x.extensions,ht=li;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ne=rt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ut={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:W,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:Qt,envMap:ie,envMapMode:ie&&P.mapping,envMapPMREM:rt,envMapMaxLod:rt?ne.length-1:null,envMapSize:rt?ne[0].width:null,aoMap:yt,lightMap:mt,bumpMap:zt,normalMap:bt,displacementMap:te,emissiveMap:Ft,normalMapObjectSpace:bt&&x.normalMapType===Xd,normalMapTangentSpace:bt&&x.normalMapType===Ol,packedNormalMap:bt&&x.normalMapType===Ol&&D_(x.normalMap.format),metalnessMap:oe,roughnessMap:fe,anisotropy:ye,anisotropyMap:Zt,clearcoat:H,clearcoatMap:z,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Fe,diffuseRoughnessMap:lt,dispersion:le,retroreflection:Te,iridescence:gt,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:Ne,sheenColorMap:vt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:Lt,transmission:Ht,transmissionMap:O,thicknessMap:Q,gradientMap:ct,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:wt,alphaHash:At,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:yt&&f(x.aoMap.channel),lightMapUv:mt&&f(x.lightMap.channel),bumpMapUv:zt&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:te&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:oe&&f(x.metalnessMap.channel),roughnessMapUv:fe&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:z&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:et&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:Lt&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(bt||ye),vertexNormals:!!y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!y.attributes.uv&&(Ot||pt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||y.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let w=d[x.type],D;if(w){let I=ui[w];D=cf.clone(I.uniforms)}else D=x.uniforms;return D}function S(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new z_(i,w,x,s),c.push(D),h.set(w,D)),D}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:b}}function k_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=g,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=p,M.group=m),t++,M}function l(d,f,g,_,p,m,M){M.reversedDepth===!0&&(p=-p);let S=o(d,f,g,_,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(d,f,g,_,p,m){let M=o(d,f,g,_,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||U_),n.length>1&&n.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G_=0;function V_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H_(i){let t=new O_,e=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,M=0,S=0,v=0,R=0,b=0,x=0,w=0,D=0;c.sort(V_);for(let L=0,F=c.length;L<F;L++){let k=c[L],y=k.color,E=k.intensity,C=k.distance,P=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Xi?P=k.shadow.map.texture:P=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=y.r*E,u+=y.g*E,d+=y.b*E;else if(k.isSunLight){let U=t.get(k);if(U.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,B=e.get(k);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=P;let q=N.getViewportCount();for(let X=0;X<q;X++)n.sunShadowMatrix[_+X]=N.getMatrix(X),n.sunShadowCascade[_+X]=N._cascadeData[X];_+=q,g++}n.sun[f]=U,f++}else if(k.isDirectionalLight){let U=t.get(k);if(U.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,B=e.get(k);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=k.shadow.matrix,R++}n.directional[p]=U,p++}else if(k.isSpotLight){let U=t.get(k);U.position.setFromMatrixPosition(k.matrixWorld),U.color.copy(y).multiplyScalar(E),U.distance=C,U.coneCos=Math.cos(k.angle),U.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),U.decay=k.decay,n.spot[M]=U;let N=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,N.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[M]=N.matrix,k.castShadow){let B=e.get(k);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.spotShadow[M]=B,n.spotShadowMap[M]=P,x++}M++}else if(k.isRectAreaLight){let U=t.get(k);U.color.copy(y).multiplyScalar(E),U.halfWidth.set(k.width*.5,0,0),U.halfHeight.set(0,k.height*.5,0),n.rectArea[S]=U,S++}else if(k.isPointLight){let U=t.get(k);if(U.color.copy(k.color).multiplyScalar(k.intensity),U.distance=k.distance,U.decay=k.decay,k.castShadow){let N=k.shadow,B=e.get(k);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=k.shadow.matrix,b++}n.point[m]=U,m++}else if(k.isHemisphereLight){let U=t.get(k);U.skyColor.copy(k.color).multiplyScalar(E),U.groundColor.copy(k.groundColor).multiplyScalar(E),n.hemi[v]=U,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==S||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=S,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=S,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=w,n.version=G_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function If(i){let t=new H_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new If(i),t.set(s,[o])):r>=a.length?(o=new If(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,j_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Y_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],zf=new ge,_a=new V,Wh=new V;function Z_(i,t,e){let n=new Oi,s=new ut,r=new ut,a=new ve,o=new Go,l=new Vo,c={},h=e.maxTextureSize,u={[Hi]:$e,[$e]:Hi,[_n]:_n},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Sd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(fs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(E=>E.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,E=b.length;y<E;y++){let C=b[y],P=C.shadow;if(P===void 0){jt("WebGLShadowMap:",C,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let U=P.getFrameExtents();s.multiply(U),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,P.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=N,P.map===null||k===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ks){if(C.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new yn(s.x,s.y,{format:Xi,type:In,minFilter:gn,magFilter:gn,generateMipmaps:!1}),P.map.texture.name=C.name+".shadowMap",P.map.depthTexture=new bi(s.x,s.y,Pn),P.map.depthTexture.name=C.name+".shadowMapDepth",P.map.depthTexture.format=ri,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De}else C.isPointLight?(P.map=new Ma(s.x),P.map.depthTexture=new Hr(s.x,Zn)):(P.map=new yn(s.x,s.y),P.map.depthTexture=new bi(s.x,s.y,Zn)),P.map.depthTexture.name=C.name+".shadowMap",P.map.depthTexture.format=ri,this.type===ds?(P.map.depthTexture.compareFunction=N?Lh:zh,P.map.depthTexture.minFilter=gn,P.map.depthTexture.magFilter=gn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let B=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();C.isPointLight!==!0&&P.updateMatrices(C,w);let q=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let X=0;X<B;X++){let it=P.getCamera(X);if(C.isPointLight){let W=P.camera,K=P.matrix,ot=C.distance||W.far;ot!==W.far&&(W.far=ot,W.updateProjectionMatrix()),_a.setFromMatrixPosition(C.matrixWorld),W.position.copy(_a),Wh.copy(W.position),Wh.add(j_[X]),W.up.copy(Y_[X]),W.lookAt(Wh),W.updateMatrixWorld(),K.makeTranslation(-_a.x,-_a.y,-_a.z),zf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),P._frustum.setFromProjectionMatrix(zf,W.coordinateSystem,W.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,X),i.clear();else{X===0&&(i.setRenderTarget(P.map),i.clear());let W=P.getViewport(X);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}n=P.getFrustum(X),v(x,w,it,C,q,this.type)}P.isPointLightShadow!==!0&&this.type===Ks&&M(P,w),P.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,I,L)};function M(b,x){let w=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new yn(s.x,s.y,{format:Xi,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function S(b,x,w,D){let I=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)I=L;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=I.uuid,k=x.uuid,y=c[F];y===void 0&&(y={},c[F]=y);let E=y[k];E===void 0&&(E=I.clone(),y[k]=E,x.addEventListener("dispose",R)),I=E}if(I.visible=x.visible,I.wireframe=x.wireframe,D===Ks?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=i.properties.get(I);F.light=w}return I}function v(b,x,w,D,I,L){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let y=t.update(b),E=b.material;if(Array.isArray(E)){let C=y.groups;for(let P=0,U=C.length;P<U;P++){let N=C[P],B=E[N.materialIndex];if(B&&B.visible){let q=S(b,B,D,L);b.onBeforeShadow(i,b,x,w,y,q,N),i.renderBufferDirect(w,null,y,q,b,N),b.onAfterShadow(i,b,x,w,y,q,N)}}}else if(E.visible){let C=S(b,E,D,L);b.onBeforeShadow(i,b,x,w,y,C,null),i.renderBufferDirect(w,null,y,C,b,null),b.onAfterShadow(i,b,x,w,y,C,null)}}let k=b.children;for(let y=0,E=k.length;y<E;y++)v(k[y],x,w,D,I,L)}function R(b){b.target.removeEventListener("dispose",R);for(let w in c){let D=c[w],I=b.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function J_(i,t){function e(){let O=!1,Q=new ve,ct=null,pt=new ve(0,0,0,0);return{setMask:function(wt){ct!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){O=wt},setClear:function(wt,At,qt,ht,ne){ne===!0&&(wt*=ht,At*=ht,qt*=ht),Q.set(wt,At,qt,ht),pt.equals(Q)===!1&&(i.clearColor(wt,At,qt,ht),pt.copy(Q))},reset:function(){O=!1,ct=null,pt.set(-1,0,0,0)}}}function n(){let O=!1,Q=!1,ct=null,pt=null,wt=null;return{setReversed:function(At){if(Q!==At){let qt=t.get("EXT_clip_control");At?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Q=At;let ht=wt;wt=null,this.setClear(ht)}},getReversed:function(){return Q},setTest:function(At){At?at(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(At){ct!==At&&!O&&(i.depthMask(At),ct=At)},setFunc:function(At){if(Q&&(At=nf[At]),pt!==At){switch(At){case vo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=At}},setLocked:function(At){O=At},setClear:function(At){wt!==At&&(wt=At,Q&&(At=1-At),i.clearDepth(At))},reset:function(){O=!1,ct=null,pt=null,wt=null,Q=!1}}}function s(){let O=!1,Q=null,ct=null,pt=null,wt=null,At=null,qt=null,ht=null,ne=null;return{setTest:function(Ut){O||(Ut?at(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Ut){Q!==Ut&&!O&&(i.stencilMask(Ut),Q=Ut)},setFunc:function(Ut,Et,se){(ct!==Ut||pt!==Et||wt!==se)&&(i.stencilFunc(Ut,Et,se),ct=Ut,pt=Et,wt=se)},setOp:function(Ut,Et,se){(At!==Ut||qt!==Et||ht!==se)&&(i.stencilOp(Ut,Et,se),At=Ut,qt=Et,ht=se)},setLocked:function(Ut){O=Ut},setClear:function(Ut){ne!==Ut&&(i.clearStencil(Ut),ne=Ut)},reset:function(){O=!1,Q=null,ct=null,pt=null,wt=null,At=null,qt=null,ht=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,S=null,v=null,R=null,b=null,x=null,w=new Vt(0,0,0),D=0,I=!1,L=null,F=null,k=null,y=null,E=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,U=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=U>=2);let B=null,q={},X=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),W=new ve().fromArray(X),K=new ve().fromArray(it);function ot(O,Q,ct,pt){let wt=new Uint8Array(4),At=i.createTexture();i.bindTexture(O,At),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<ct;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Q+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return At}let ft={};ft[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Os),bt(!1),te(dh),at(i.CULL_FACE),mt(fs);function at(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function dt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Gt(O,Q){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[O]===Q?!1:(i.bindFramebuffer(O,Q),d[O]=Q,!0)}function Ot(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function Qt(O,Q){let ct=g,pt=!1;if(O){ct=f.get(Q),ct===void 0&&(ct=[],f.set(Q,ct));let wt=O.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let At=0,qt=wt.length;At<qt;At++)ct[At]=i.COLOR_ATTACHMENT0+At;ct.length=wt.length,pt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ct)}function ie(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let rt={[ps]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};rt[Ad]=i.MIN,rt[Ed]=i.MAX;let yt={[Rd]:i.ZERO,[Cd]:i.ONE,[Pd]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(O,Q,ct,pt,wt,At,qt,ht,ne,Ut){if(O===fs){p===!0&&(dt(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),O!==bd){if(O!==m||Ut!==I){if((M!==ps||R!==ps)&&(i.blendEquation(i.FUNC_ADD),M=ps,R=ps),Ut)switch(O){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}S=null,v=null,b=null,x=null,w.set(0,0,0),D=0,m=O,I=Ut}return}wt=wt||Q,At=At||ct,qt=qt||pt,(Q!==M||wt!==R)&&(i.blendEquationSeparate(rt[Q],rt[wt]),M=Q,R=wt),(ct!==S||pt!==v||At!==b||qt!==x)&&(i.blendFuncSeparate(yt[ct],yt[pt],yt[At],yt[qt]),S=ct,v=pt,b=At,x=qt),(ht.equals(w)===!1||ne!==D)&&(i.blendColor(ht.r,ht.g,ht.b,ne),w.copy(ht),D=ne),m=O,I=!1}function zt(O,Q){O.side===_n?dt(i.CULL_FACE):at(i.CULL_FACE);let ct=O.side===$e;Q&&(ct=!ct),bt(ct),O.blending===$s&&O.transparent===!1?mt(fs):mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let pt=O.stencilWrite;o.setTest(pt),pt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),oe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function te(O){O!==vd?(at(i.CULL_FACE),O!==F&&(O===dh?i.cullFace(i.BACK):O===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),F=O}function Ft(O){O!==k&&(P&&i.lineWidth(O),k=O)}function oe(O,Q,ct){O?(at(i.POLYGON_OFFSET_FILL),(y!==Q||E!==ct)&&(y=Q,E=ct,a.getReversed()&&(Q=-Q,ct=-ct),i.polygonOffset(Q,ct))):dt(i.POLYGON_OFFSET_FILL)}function fe(O){O?at(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ye(O){O===void 0&&(O=i.TEXTURE0+C-1),B!==O&&(i.activeTexture(O),B=O)}function H(O,Q,ct){ct===void 0&&(B===null?ct=i.TEXTURE0+C-1:ct=B);let pt=q[ct];pt===void 0&&(pt={type:void 0,texture:void 0},q[ct]=pt),(pt.type!==O||pt.texture!==Q)&&(B!==ct&&(i.activeTexture(ct),B=ct),i.bindTexture(O,Q||ft[O]),pt.type=O,pt.texture=Q)}function Fe(){let O=q[B];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function gt(){try{i.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function z(){try{i.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function j(){try{i.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function nt(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function xt(O,Q){u[O]!==Q&&(i.pixelStorei(O,Q),u[O]=Q)}function vt(O){W.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function tt(O){K.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function et(O,Q){let ct=c.get(Q);ct===void 0&&(ct=new WeakMap,c.set(Q,ct));let pt=ct.get(O);pt===void 0&&(pt=i.getUniformBlockIndex(Q,O.name),i.uniformBlockBinding(Q,pt,pt),ct.set(O,pt))}function _t(O,Q,ct){let wt=c.get(Q).get(O);l[wt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ct),l[wt]=ct)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,q={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,S=null,v=null,R=null,b=null,x=null,w=new Vt(0,0,0),D=0,I=!1,L=null,F=null,k=null,y=null,E=null,W.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:dt,bindFramebuffer:Gt,getBoundFramebuffer:Ot,drawBuffers:Qt,useProgram:ie,setBlending:mt,setMaterial:zt,setFlipSided:bt,setCullFace:te,setLineWidth:Ft,setPolygonOffset:oe,setScissorTest:fe,activeTexture:ye,bindTexture:H,unbindTexture:Fe,compressedTexImage2D:le,compressedTexImage3D:Te,texImage2D:j,texImage3D:lt,pixelStorei:xt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:_t,texStorage2D:z,texStorage3D:T,texSubImage2D:gt,texSubImage3D:Ne,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:vt,viewport:tt,reset:Lt}}function K_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(z=>g.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,T){return p?new OffscreenCanvas(z,T):Lr("canvas")}function M(z,T,j){let lt=1,nt=Zt(z);if((nt.width>j||nt.height>j)&&(lt=j/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let xt=Math.floor(lt*nt.width),vt=Math.floor(lt*nt.height);d===void 0&&(d=m(xt,vt));let tt=T?m(xt,vt):d;return tt.width=xt,tt.height=vt,tt.getContext("2d").drawImage(z,0,0,xt,vt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+vt+")."),tt}else return"data"in z&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),z;return z}function S(z){return z.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function v(z){i.generateMipmap(z)}function R(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,T,j,lt,nt,xt=!1){if(z!==null){if(i[z]!==void 0)return i[z];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let vt;lt&&(vt=t.get("EXT_texture_norm16"),vt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===i.RED&&(j===i.FLOAT&&(tt=i.R32F),j===i.HALF_FLOAT&&(tt=i.R16F),j===i.UNSIGNED_BYTE&&(tt=i.R8),j===i.UNSIGNED_SHORT&&vt&&(tt=vt.R16_EXT),j===i.SHORT&&vt&&(tt=vt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(tt=i.R8UI),j===i.UNSIGNED_SHORT&&(tt=i.R16UI),j===i.UNSIGNED_INT&&(tt=i.R32UI),j===i.BYTE&&(tt=i.R8I),j===i.SHORT&&(tt=i.R16I),j===i.INT&&(tt=i.R32I)),T===i.RG&&(j===i.FLOAT&&(tt=i.RG32F),j===i.HALF_FLOAT&&(tt=i.RG16F),j===i.UNSIGNED_BYTE&&(tt=i.RG8),j===i.UNSIGNED_SHORT&&vt&&(tt=vt.RG16_EXT),j===i.SHORT&&vt&&(tt=vt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(tt=i.RG8UI),j===i.UNSIGNED_SHORT&&(tt=i.RG16UI),j===i.UNSIGNED_INT&&(tt=i.RG32UI),j===i.BYTE&&(tt=i.RG8I),j===i.SHORT&&(tt=i.RG16I),j===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),j===i.UNSIGNED_INT&&(tt=i.RGB32UI),j===i.BYTE&&(tt=i.RGB8I),j===i.SHORT&&(tt=i.RGB16I),j===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),j===i.UNSIGNED_INT&&(tt=i.RGBA32UI),j===i.BYTE&&(tt=i.RGBA8I),j===i.SHORT&&(tt=i.RGBA16I),j===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGB16_EXT),j===i.SHORT&&vt&&(tt=vt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){let et=xt?zr:me.getTransfer(nt);j===i.FLOAT&&(tt=i.RGBA32F),j===i.HALF_FLOAT&&(tt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(tt=et===Me?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&vt&&(tt=vt.RGBA16_EXT),j===i.SHORT&&vt&&(tt=vt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(z,T){let j;return z?T===null||T===Zn||T===gs?j=i.DEPTH24_STENCIL8:T===Pn?j=i.DEPTH32F_STENCIL8:T===Qs&&(j=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zn||T===gs?j=i.DEPTH_COMPONENT24:T===Pn?j=i.DEPTH_COMPONENT32F:T===Qs&&(j=i.DEPTH_COMPONENT16),j}function w(z,T){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==De&&z.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function D(z){let T=new WeakRef(z);n.get(z).__ref=T,g.add(T),_.register(z,T,T)}function I(z){let T=n.get(z).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function L(z){k(z.target)}function F(z){y(z.target)}function k(z){z.removeEventListener("dispose",L),I(z),C(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&u.delete(z)}function y(z){z.removeEventListener("dispose",F),I(z),U(z)}function E(){for(let z of g){let T=z.deref();T!==void 0&&(T.isRenderTarget===!0?y(T):k(T))}g.clear(),u.clear()}function C(z){let T=n.get(z);if(T.__webglInit===void 0)return;let j=z.source,lt=f.get(j);if(lt){let nt=lt[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&P(z),Object.keys(lt).length===0&&f.delete(j)}n.remove(z)}function P(z){let T=n.get(z);i.deleteTexture(T.__webglTexture);let j=z.source,lt=f.get(j);delete lt[T.__cacheKey],a.memory.textures--}function U(z){let T=n.get(z);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=z.depthTexture;if(j&&j.renderTarget===z&&k(j),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let xt=0;xt<T.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(T.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=z.textures;for(let nt=0,xt=lt.length;nt<xt;nt++){let vt=n.get(lt[nt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(lt[nt])}n.remove(z)}let N=0;function B(){N=0}function q(){return N}function X(z){N=z}function it(){let z=N;return z>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,z}function W(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.mipmapsAutoUpdate),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function K(z,T){let j=n.get(z);if(z.isVideoTexture&&Ne(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let lt=z.image;if(lt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(j,z,T);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function ot(z,T){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){mt(j,z,T);return}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function ft(z,T){let j=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){mt(j,z,T);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function at(z,T){let j=n.get(z);if(z.version>0&&j.__version!==z.version){zt(j,z,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let dt={[cs]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Gt={[De]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[Th]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Hd]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Ot={[jd]:i.NEVER,[Dh]:i.ALWAYS,[Yd]:i.LESS,[zh]:i.LEQUAL,[Zd]:i.EQUAL,[Lh]:i.GEQUAL,[Jd]:i.GREATER,[Kd]:i.NOTEQUAL};function Qt(z,T){let j=T.magFilter,lt=T.minFilter;if(T.type===Pn&&T.format!==ri&&T.format!==ci&&t.has("OES_texture_float_linear")===!1&&((j!==De||lt!==De&&lt!==el)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=De,lt=lt!==De&&lt!==gn&&T.mipmaps.length>0?el:De),i.texParameteri(z,i.TEXTURE_WRAP_S,dt[T.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,dt[T.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,dt[T.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Gt[j]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Gt[lt]),T.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==Th&&T.minFilter!==ms||T.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(z,T){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",L),D(T));let lt=T.source,nt=f.get(lt);nt===void 0&&(nt={},f.set(lt,nt));let xt=W(T);if(xt!==z.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),nt[xt].usedTimes++;let vt=nt[z.__cacheKey];vt!==void 0&&(nt[z.__cacheKey].usedTimes--,vt.usedTimes===0&&P(T)),z.__cacheKey=xt,z.__webglTexture=nt[xt].texture}return j}function rt(z,T,j){return Math.floor(Math.floor(z/j)/T)}function yt(z,T,j,lt){let xt=z.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,lt,T.data);else{xt.sort((Lt,O)=>Lt.start-O.start);let vt=0;for(let Lt=1;Lt<xt.length;Lt++){let O=xt[vt],Q=xt[Lt],ct=O.start+O.count,pt=rt(Q.start,T.width,4),wt=rt(O.start,T.width,4);Q.start<=ct+1&&pt===wt&&rt(Q.start+Q.count-1,T.width,4)===pt?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++vt,xt[vt]=Q)}xt.length=vt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,O=xt.length;Lt<O;Lt++){let Q=xt[Lt],ct=Math.floor(Q.start/4),pt=Math.ceil(Q.count/4),wt=ct%T.width,At=Math.floor(ct/T.width),qt=pt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,wt,At,qt,ht,j,lt,T.data)}z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function mt(z,T,j){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=ie(z,T),xt=T.source;e.bindTexture(lt,z.__webglTexture,i.TEXTURE0+j);let vt=n.get(xt);if(xt.version!==vt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=me.getPrimaries(me.workingColorSpace),ne=T.colorSpace===Ti?null:me.getPrimaries(T.colorSpace),Ut=T.colorSpace===Ti||ht===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let et=M(T.image,!1,s.maxTextureSize);et=Ht(T,et);let _t=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),O=b(T.internalFormat,_t,Lt,T.normalized,T.colorSpace,T.isVideoTexture);Qt(lt,T);let Q,ct=T.mipmaps,pt=T.isVideoTexture!==!0,wt=vt.__version===void 0||nt===!0,At=xt.dataReady,qt=w(T,et);if(T.isDepthTexture)O=x(T.format===ci,T.type),wt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,O,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,O,et.width,et.height,0,_t,Lt,null));else if(T.isDataTexture)if(ct.length>0){pt&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,O,ct[0].width,ct[0].height);for(let ht=0,ne=ct.length;ht<ne;ht++)Q=ct[ht],pt?At&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(i.TEXTURE_2D,ht,O,Q.width,Q.height,0,_t,Lt,Q.data);T.generateMipmaps=!1}else pt?(wt&&e.texStorage2D(i.TEXTURE_2D,qt,O,et.width,et.height),At&&yt(T,et,_t,Lt)):e.texImage2D(i.TEXTURE_2D,0,O,et.width,et.height,0,_t,Lt,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,O,ct[0].width,ct[0].height,et.depth);for(let ht=0,ne=ct.length;ht<ne;ht++)if(Q=ct[ht],T.format!==Jn)if(_t!==null)if(pt){if(At)if(T.layerUpdates.size>0){let Ut=Vh(Q.width,Q.height,T.format,T.type);for(let Et of T.layerUpdates){let se=Q.data.subarray(Et*Ut/Q.data.BYTES_PER_ELEMENT,(Et+1)*Ut/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Et,Q.width,Q.height,1,_t,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,et.depth,_t,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,O,Q.width,Q.height,et.depth,0,Q.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,et.depth,_t,Lt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,O,Q.width,Q.height,et.depth,0,_t,Lt,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pt&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,O,ct[0].width,ct[0].height);for(let ht=0,ne=ct.length;ht<ne;ht++)Q=ct[ht],T.format!==Jn?_t!==null?pt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,O,Q.width,Q.height,0,Q.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?At&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(i.TEXTURE_2D,ht,O,Q.width,Q.height,0,_t,Lt,Q.data)}else if(T.isDataArrayTexture)if(pt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,O,et.width,et.height,et.depth),At)if(T.layerUpdates.size>0){let ht=Vh(et.width,et.height,T.format,T.type);for(let ne of T.layerUpdates){let Ut=et.data.subarray(ne*ht/et.data.BYTES_PER_ELEMENT,(ne+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,et.width,et.height,1,_t,Lt,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(T.isData3DTexture)pt?(wt&&e.texStorage3D(i.TEXTURE_3D,qt,O,et.width,et.height,et.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)):e.texImage3D(i.TEXTURE_3D,0,O,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(T.isFramebufferTexture){if(wt)if(pt)e.texStorage2D(i.TEXTURE_2D,qt,O,et.width,et.height);else{let ht=et.width,ne=et.height;for(let Ut=0;Ut<qt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,O,ht,ne,0,_t,Lt,null),ht>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ht){ht.appendChild(et),u.add(T),ht.onpaint=se=>{let Oe=se.changedElements;for(let Gn of u)Oe.includes(Gn.image)&&(Gn.needsUpdate=!0)},ht.requestPaint();return}let ne;try{ne=ht.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;ht.requestPaint();return}let Ut=Math.ceil(ne.width),Et=Math.ceil(ne.height);if(Ut===0||Et===0)return;(wt||z.__width!==Ut||z.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=Ut,z.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ut,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(pt&&wt){let ht=Zt(ct[0]);e.texStorage2D(i.TEXTURE_2D,qt,O,ht.width,ht.height)}for(let ht=0,ne=ct.length;ht<ne;ht++)Q=ct[ht],pt?At&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,_t,Lt,Q):e.texImage2D(i.TEXTURE_2D,ht,O,_t,Lt,Q);T.generateMipmaps=!1}else if(pt){if(wt){let ht=Zt(et);e.texStorage2D(i.TEXTURE_2D,qt,O,ht.width,ht.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Lt,et)}else e.texImage2D(i.TEXTURE_2D,0,O,_t,Lt,et);S(T)&&T.mipmapsAutoUpdate===!0&&v(lt),vt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function zt(z,T,j){if(T.image.length!==6)return;let lt=ie(z,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+j);let xt=n.get(nt);if(nt.version!==xt.__version||lt===!0){e.activeTexture(i.TEXTURE0+j);let vt=me.getPrimaries(me.workingColorSpace),tt=T.colorSpace===Ti?null:me.getPrimaries(T.colorSpace),et=T.colorSpace===Ti||vt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Et=0;Et<6;Et++)!_t&&!Lt?O[Et]=M(T.image[Et],!0,s.maxCubemapSize):O[Et]=Lt?T.image[Et].image:T.image[Et],O[Et]=Ht(T,O[Et]);let Q=O[0],ct=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),wt=b(T.internalFormat,ct,pt,T.normalized,T.colorSpace),At=T.isVideoTexture!==!0,qt=xt.__version===void 0||lt===!0,ht=nt.dataReady,ne=w(T,Q);Qt(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(wt=x(T.format===ci,T.type),qt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Q.width,Q.height,0,ct,pt,null)}else if(_t){At&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Ut=O[Et].mipmaps;for(let se=0;se<Ut.length;se++){let Oe=Ut[se];T.format!==Jn?ct!==null?At?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,0,0,Oe.width,Oe.height,ct,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,wt,Oe.width,Oe.height,0,Oe.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,0,0,Oe.width,Oe.height,ct,pt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se,wt,Oe.width,Oe.height,0,ct,pt,Oe.data)}}}else{if(Ut=T.mipmaps,At&&qt){Ut.length>0&&ne++;let Et=Zt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Lt){At?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,O[Et].width,O[Et].height,ct,pt,O[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,O[Et].width,O[Et].height,0,ct,pt,O[Et].data);for(let se=0;se<Ut.length;se++){let Gn=Ut[se].image[Et].image;At?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,0,0,Gn.width,Gn.height,ct,pt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,wt,Gn.width,Gn.height,0,ct,pt,Gn.data)}}else{At?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ct,pt,O[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,ct,pt,O[Et]);for(let se=0;se<Ut.length;se++){let Oe=Ut[se];At?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,0,0,ct,pt,Oe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,se+1,wt,ct,pt,Oe.image[Et])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function bt(z,T,j,lt,nt,xt){let vt=r.convert(j.format,j.colorSpace),tt=r.convert(j.type),et=b(j.internalFormat,vt,tt,j.normalized,j.colorSpace),_t=n.get(T),Lt=n.get(j);if(Lt.__renderTarget=T,!_t.__hasExternalTextures){let O=Math.max(1,T.width>>xt),Q=Math.max(1,T.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,et,O,Q,T.depth,0,vt,tt,null):e.texImage2D(nt,xt,et,O,Q,0,vt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,Lt.__webglTexture,0,Te(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,Lt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(z,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,z),T.depthBuffer){let lt=T.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,xt=x(T.stencilBuffer,nt),vt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),xt,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,z)}else{let lt=T.textures;for(let nt=0;nt<lt.length;nt++){let xt=lt[nt],vt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=b(xt.internalFormat,vt,tt,xt.normalized,xt.colorSpace);gt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),et,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,et,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(z,T,j){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let xt=lt?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||xt.width!==T.width||xt.height!==T.height)&&(xt.width=T.width,xt.height=T.height,T.depthTexture.needsUpdate=!0),lt?at(T.depthTexture,0):K(T.depthTexture,0);let vt=nt.__webglTexture,tt=Te(T),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,_t=T.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ri)gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,vt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,vt,0);else if(T.depthTexture.format===ci)gt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,vt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(z){let T=n.get(z),j=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let lt=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=lt}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let lt=0;lt<6;lt++)Ft(T.__webglFramebuffer[lt],z,lt);else z.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],z,0):Ft(T.__webglFramebuffer,z,0);else if(j){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),te(T.__webglDepthbuffer[lt],z,!1);else{let nt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),te(T.__webglDepthbuffer,z,!1);else{let nt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(z,T,j){let lt=n.get(z);T!==void 0&&bt(lt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&oe(z)}function ye(z){let T=z.texture,j=n.get(z),lt=n.get(T);z.addEventListener("dispose",F),D(z);let nt=z.textures,xt=z.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,a.memory.textures++),xt){j.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){j.__webglFramebuffer[tt]=[];for(let et=0;et<T.mipmaps.length;et++)j.__webglFramebuffer[tt][et]=i.createFramebuffer()}else j.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)j.__webglFramebuffer[tt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(vt)for(let tt=0,et=nt.length;tt<et;tt++){let _t=n.get(nt[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&gt(z)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];j.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),O=b(et.internalFormat,_t,Lt,et.normalized,et.colorSpace,z.isXRRenderTarget===!0),Q=Te(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,O,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,j.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),te(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)bt(j.__webglFramebuffer[tt][et],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else bt(j.__webglFramebuffer[tt],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let tt=0,et=nt.length;tt<et;tt++){let _t=nt[tt],Lt=n.get(_t),O=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(O=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Lt.__webglTexture),Qt(O,_t),bt(j.__webglFramebuffer,z,_t,i.COLOR_ATTACHMENT0+tt,O,0),S(_t)&&v(O)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(tt=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),Qt(tt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)bt(j.__webglFramebuffer[et],z,T,i.COLOR_ATTACHMENT0,tt,et);else bt(j.__webglFramebuffer,z,T,i.COLOR_ATTACHMENT0,tt,0);S(T)?v(tt):T.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}z.depthBuffer&&oe(z)}function H(z){let T=z.textures;for(let j=0,lt=T.length;j<lt;j++){let nt=T[j];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let xt=R(z),vt=n.get(nt).__webglTexture;e.bindTexture(xt,vt),v(xt),e.unbindTexture()}}}let Fe=[];function le(z){if(z.samples>0){if(gt(z)===!1){let T=z.textures,j=z.width,lt=z.height,nt=i.COLOR_BUFFER_BIT,xt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(z),tt=T.length>1;if(tt)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=n.get(T[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,j,lt,0,0,j,lt,nt,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+_t),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Fe.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Lt=n.get(T[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let T=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(z){return Math.min(s.maxSamples,z.samples)}function gt(z){let T=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(z){let T=a.render.frame;h.get(z)!==T&&(h.set(z,T),z.update())}function Ht(z,T){let j=z.colorSpace,lt=z.format,nt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==Ir&&j!==Ti&&(me.getTransfer(j)===Me?(lt!==Jn||nt!==Mn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",j)),T}function Zt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=ot,this.setTexture3D=ft,this.setTextureCube=at,this.rebindTextures=fe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=gt,this.dispose=E}function $_(i,t){function e(n,s=Ti){let r,a=me.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Jn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===xa||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Ul||n===ya||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:Q_,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new $h,m={},M=e.getContextAttributes(),S=null,v=null,R=[],b=[],x=new ut,w=null,D=null,I=new mn;I.viewport=new ve;let L=new mn;L.viewport=new ve;let F=[I,L],k=new tl,y=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=R[W];return K===void 0&&(K=new Hs,R[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=R[W];return K===void 0&&(K=new Hs,R[W]=K),K.getGripSpace()},this.getHand=function(W){let K=R[W];return K===void 0&&(K=new Hs,R[W]=K),K.getHandSpace()};function C(W){let K=b.indexOf(W.inputSource);if(K===-1)return;let ot=R[K];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||a),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",U);for(let W=0;W<R.length;W++){let K=b[W];K!==null&&(b[W]=null,R[W].disconnect(K))}y=null,E=null,p.reset();for(let W in m)delete m[W];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),D!==null){let W=D.camera;W.fov=D.fov,W.zoom=D.zoom,W.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ft=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=M.stencil?ci:ri,ft=M.stencil?gs:Zn);let dt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new yn(d.textureWidth,d.textureHeight,{format:Jn,type:Mn,depthTexture:new bi(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new yn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(W){for(let K=0;K<W.removed.length;K++){let ot=W.removed[K],ft=b.indexOf(ot);ft>=0&&(b[ft]=null,R[ft].disconnect(ot))}for(let K=0;K<W.added.length;K++){let ot=W.added[K],ft=b.indexOf(ot);if(ft===-1){for(let dt=0;dt<R.length;dt++)if(dt>=b.length){b.push(ot),ft=dt;break}else if(b[dt]===null){b[dt]=ot,ft=dt;break}if(ft===-1)break}let at=R[ft];at&&at.connect(ot)}}function N(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,ot=W.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),k.near=L.near=I.near=K,k.far=L.far=I.far=ot,(y!==k.near||E!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),y=k.near,E=k.far),k.layers.mask=W.layers.mask|6,I.layers.mask=k.layers.mask&-5,L.layers.mask=k.layers.mask&-3;let ft=W.parent,at=k.cameras;N(k,ft);for(let dt=0;dt<at.length;dt++)N(at[dt],ft);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&W.isPerspectiveCamera&&(D={camera:W,fov:W.fov,zoom:W.zoom}),B(W,k,ft)};function B(W,K,ot){ot===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Co*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(W){return m[W]};let q=null;function X(W,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ft=!1;ot.length!==k.cameras.length&&(k.cameras.length=0,ft=!0);for(let Ot=0;Ot<ot.length;Ot++){let Qt=ot[Ot],ie=null;if(f!==null)ie=f.getViewport(Qt);else{let yt=u.getViewSubImage(d,Qt);ie=yt.viewport,Ot===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let rt=F[Ot];rt===void 0&&(rt=new mn,rt.layers.enable(Ot),rt.viewport=new ve,F[Ot]=rt),rt.matrix.fromArray(Qt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Qt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ot===0&&(k.matrix.copy(rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ft===!0&&k.cameras.push(rt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ot=u.getDepthInformation(ot[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<ot.length;Ot++){let Qt=ot[Ot].camera;if(Qt){let ie=m[Qt];ie||(ie=new Wr,m[Qt]=ie);let rt=u.getCameraImage(Qt);ie.sourceTexture=rt}}}}for(let ot=0;ot<R.length;ot++){let ft=b[ot],at=R[ot];ft!==null&&at!==void 0&&at.update(ft,K,c||a)}q&&q(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let it=new Lf;it.setAnimationLoop(X),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},ev=new ge,Hf=new Jt;Hf.set(-1,0,0,0,1,0,0,0,1);function nv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Oh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,v=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,t,e,n){let s={},r={};function a(M,S){let v=S.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,S){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",p));let R=S.program;n.updateUBOMapping(M,R);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let S=i.createBuffer(),v=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],v=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,x=v.length;b<x;b++){let w=v[b];if(Array.isArray(w))for(let D=0,I=w.length;D<I;D++)h(w[D],b,D,R);else h(w,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,S,v,R){if(d(M,S,v,R)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let I=x[D],L=_(I,!0);u(I,M.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function d(M,S,v,R){let b=M.value,x=S+"_"+v;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let w=R[x],D=!1;for(let I=0;I<b.length;I++)f(b[I],w,I)===!0&&(D=!0);return D}return f(b,R,x)}function f(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let R=S[v];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let S=M.uniforms,v=0,R=16;for(let x=0,w=S.length;x<w;x++){let D=Array.isArray(S[x])?S[x]:[S[x]];for(let I=0,L=D.length;I<L;I++){let F=D[I],k=Array.isArray(F.value)?F.value:[F.value],y=Array.isArray(S[x])||Array.isArray(F.value),E=v;for(let P=0,U=k.length;P<U;P++){let N=k[P],B=_(N,y),q=v%R,X=q%B.boundary,it=q+X;v+=X,it!==0&&R-it<B.storage&&(v+=R-it),P===0&&(E=v),v+=B.storage}let C=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new C((v-E)/Float32Array.BYTES_PER_ELEMENT),F.__offset=E}}let b=v%R;return b>0&&(v+=R-b),M.__size=v,M.__cache={},this}function _(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(M){let S=M.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function rv(){return hi===null&&(hi=new Br(sv,16,16,Xi,In),hi.name="DFG_LUT",hi.minFilter=gn,hi.magFilter=gn,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var ql=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([ll,ol,al]),m=new Set([Mn,Zn,Qs,gs,il,sl]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,x=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,F=null,k=null,y=null,E=null;this._outputColorSpace=Ye;let C=0,P=0,U=null,N=-1,B=null,q=new ve,X=new ve,it=null,W=new Vt(0),K=0,ot=e.width,ft=e.height,at=1,dt=null,Gt=null,Ot=new ve(0,0,ot,ft),Qt=new ve(0,0,ot,ft),ie=!1,rt=new Oi,yt=new Do,mt=!1,zt=!1,bt=new ge,te=new V,Ft=new ve,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ye(){return U===null?at:1}let H=n;function Fe(A,G){return e.getContext(A,G)}let le,Te,gt,Ne,Ht,Zt,z,T,j,lt,nt,xt,vt,tt,et,_t,Lt,O,Q,ct,pt,wt,At;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Et,!1),H===null){let G="webgl2";if(H=Fe(G,A),H===null)throw Fe(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Xt("WebGLRenderer: "+A.message),A}function qt(){le=new gy(H),le.init(),pt=new $_(H,le),Te=new ry(H,le,t,pt),gt=new J_(H,le),Te.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),k=H.createFramebuffer(),y=H.createFramebuffer(),E=H.createFramebuffer(),Ne=new _y(H),Ht=new k_,Zt=new K_(H,le,gt,Ht,Te,pt,Ne),z=new my(I),T=new yg(H),wt=new iy(H,T),j=new xy(H,T,Ne,wt),lt=new My(H,j,T,wt,Ne),O=new vy(H,Te,Zt),et=new ay(Ht),nt=new N_(I,z,le,Te,wt,et),xt=new nv(I,Ht),vt=new F_,tt=new W_(le),Lt=new ny(I,z,gt,lt,g,l),_t=new Z_(I,lt,Te),At=new iv(H,Ne,Te,gt),Q=new sy(H,le,Ne),ct=new yy(H,le,Ne),Ne.programs=nt.programs,I.capabilities=Te,I.extensions=le,I.properties=Ht,I.renderLists=vt,I.shadowMap=_t,I.state=gt,I.info=Ne}_!==Mn&&(D=new by(_,e.width,e.height,o,s,r));let ht=new Qh(I,H);this.xr=ht,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(A){A===void 0||A===at||(at=A,this.setSize(ot,ft,!1))},this.getSize=function(A){return A.set(ot,ft)},this.setSize=function(A,G,J=!0){if(ht.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=A,ft=G,e.width=Math.floor(A*at),e.height=Math.floor(G*at),J===!0&&(e.style.width=A+"px",e.style.height=G+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ot*at,ft*at).floor()},this.setDrawingBufferSize=function(A,G,J){ot=A,ft=G,at=J,e.width=Math.floor(A*J),e.height=Math.floor(G*J),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(_===Mn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,G,J,Y){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,G,J,Y),gt.viewport(q.copy(Ot).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,G,J,Y){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,G,J,Y),gt.scissor(X.copy(Qt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){gt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){dt=A},this.setTransparentSort=function(A){Gt=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,J=!0){let Y=0;if(A){let Z=!1;if(U!==null){let Mt=U.texture.format;Z=p.has(Mt)}if(Z){let Mt=U.texture.type,Dt=m.has(Mt),St=Lt.getClearColor(),Ct=Lt.getClearAlpha(),Bt=St.r,Yt=St.g,pe=St.b;Dt?(M[0]=Bt,M[1]=Yt,M[2]=pe,M[3]=Ct,H.clearBufferuiv(H.COLOR,0,M)):(S[0]=Bt,S[1]=Yt,S[2]=pe,S[3]=Ct,H.clearBufferiv(H.COLOR,0,S))}else Y|=H.COLOR_BUFFER_BIT}G&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),D!==null&&D.dispose(),Lt.dispose(),vt.dispose(),tt.dispose(),Zt.dispose(),Ht.dispose(),z.dispose(),lt.dispose(),j.dispose(),wt.dispose(),At.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Pu),ht.removeEventListener("sessionend",Iu),ts.stop()};function ne(A){A.preventDefault(),kh("WebGLRenderer: Context Lost."),L=!0}function Ut(){kh("WebGLRenderer: Context Restored."),L=!1;let A=Ne.autoReset,G=_t.enabled,J=_t.autoUpdate,Y=_t.needsUpdate,Z=_t.type;qt(),Ne.autoReset=A,_t.enabled=G,_t.autoUpdate=J,_t.needsUpdate=Y,_t.type=Z}function Et(A){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){let G=A.target;G.removeEventListener("dispose",se),Oe(G)}function Oe(A){Gn(A),Ht.remove(A)}function Gn(A){let G=Ht.get(A).programs;G!==void 0&&(G.forEach(function(J){nt.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,J,Y,Z,Mt){G===null&&(G=oe);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=nm(A,G,J,Y,Z);gt.setMaterial(Y,Dt);let Ct=J.index,Bt=1;if(Y.wireframe===!0){if(Ct=j.getWireframeAttribute(J),Ct===void 0)return;Bt=2}let Yt=J.drawRange,pe=J.attributes.position,kt=Yt.start*Bt,ce=(Yt.start+Yt.count)*Bt;Mt!==null&&(kt=Math.max(kt,Mt.start*Bt),ce=Math.min(ce,(Mt.start+Mt.count)*Bt)),Ct!==null?(kt=Math.max(kt,0),ce=Math.min(ce,Ct.count)):pe!=null&&(kt=Math.max(kt,0),ce=Math.min(ce,pe.count));let ke=ce-kt;if(ke<0||ke===1/0)return;wt.setup(Z,Y,St,J,Ct);let Ce,Ae=Q;if(Ct!==null&&(Ce=T.get(Ct),Ae=ct,Ae.setIndex(Ce)),Z.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*ye()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if(Z.isLine){let en=Y.linewidth;en===void 0&&(en=1),gt.setLineWidth(en*ye()),Z.isLineSegments?Ae.setMode(H.LINES):Z.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else Z.isPoints?Ae.setMode(H.POINTS):Z.isSprite&&Ae.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,Nt=Z._multiDrawCounts,pn=Z._multiDrawCount,_e=Ct?T.get(Ct).bytesPerElement:1,es=Ht.get(Y).currentProgram.getUniforms();for(let nn=0;nn<pn;nn++)es.setValue(H,"_gl_DrawID",nn),Ae.render(en[nn]/_e,Nt[nn])}else if(Z.isInstancedMesh)Ae.renderInstances(kt,ke,Z.count);else if(J.isInstancedBufferGeometry){let en=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,en);Ae.renderInstances(kt,ke,Nt)}else Ae.render(kt,ke)};function Cu(A,G,J,Y){F!==null&&A.isNodeMaterial&&F.setObject(Y,A),mt===!0&&et.setState(A,J,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,vr(A,G,Y),A.side=Hi,A.needsUpdate=!0,vr(A,G,Y),A.side=_n):vr(A,G,Y)}this.compile=function(A,G,J=null){J===null&&(J=A),F!==null&&F.renderStart(A,G,J),b=tt.get(J),b.init(G),w.push(b),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),zt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,zt),mt===!0&&et.setGlobalState(this.clippingPlanes,G),F!==null&&_t.render(b.state.shadowsArray,J,G);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let St=Mt[Dt];Cu(St,J,G,Z),Y.add(St)}else Cu(Mt,J,G,Z),Y.add(Mt)}),b=w.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(A,G,J=null){let Y=this.compile(A,G,J);return new Promise(Z=>{function Mt(){if(Y.forEach(function(Dt){let Ct=Ht.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&Y.delete(Dt)}),Y.size===0){Z(A);return}setTimeout(Mt,10)}le.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ec=null;function tm(A){Ec&&Ec(A)}function Pu(){ts.stop()}function Iu(){ts.start()}let ts=new Lf;ts.setAnimationLoop(tm),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(A){Ec=A,ht.setAnimationLoop(A),A===null?ts.stop():ts.start()},ht.addEventListener("sessionstart",Pu),ht.addEventListener("sessionend",Iu),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,G);let J=ht.enabled===!0&&ht.isPresenting===!0,Y=D!==null&&(U===null||J)&&D.begin(I,U);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(G),G=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,G,U),b=tt.get(A,w.length),b.init(G),b.state.textureUnits=Zt.getTextureUnits(),w.push(b),bt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?yt.setFromArrayCamera(G):rt.setFromProjectionMatrix(bt,Nn,G.reversedDepth),zt=this.localClippingEnabled,mt=et.init(this.clippingPlanes,zt),R=vt.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Dt=I.xr.getDepthSensingMesh();Dt!==null&&Rc(Dt,G,-1/0,I.sortObjects)}Rc(A,G,0,I.sortObjects),R.finish(),F!==null&&F.updateLights(b.state.lightsArray),I.sortObjects===!0&&R.sort(dt,Gt),fe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,fe&&Lt.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&et.beginShadows();let Z=b.state.shadowsArray;if(_t.render(Z,A,G),mt===!0&&et.endShadows(),(Y&&D.hasRenderPass())===!1){let Dt=R.opaque,St=R.transmissive;if(b.setupLights(),G.isArrayCamera){let Ct=G.cameras;if(St.length>0)for(let Bt=0,Yt=Ct.length;Bt<Yt;Bt++){let pe=Ct[Bt];Lu(Dt,St,A,pe)}fe&&Lt.render(A);for(let Bt=0,Yt=Ct.length;Bt<Yt;Bt++){let pe=Ct[Bt];zu(R,A,pe,pe.viewport)}}else St.length>0&&Lu(Dt,St,A,G),fe&&Lt.render(A),zu(R,A,G)}U!==null&&P===0&&(Zt.updateMultisampleRenderTarget(U),Zt.updateRenderTargetMipmap(U)),Y&&D.end(I),A.isScene===!0&&A.onAfterRender(I,A,G),wt.resetDefaultState(),N=-1,B=null,w.pop(),w.length>0?(b=w[w.length-1],Zt.setTextureUnits(b.state.textureUnits),mt===!0&&et.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,F!==null&&F.renderEnd()};function Rc(A,G,J,Y){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Dt=G.isArrayCamera?yt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){Y&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let St=lt.update(A),Ct=A.material;Ct.visible&&R.push(A,St,Ct,J,Ft.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=G.isArrayCamera?yt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let St=lt.update(A),Ct=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ft.copy(St.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){let Bt=St.groups;for(let Yt=0,pe=Bt.length;Yt<pe;Yt++){let kt=Bt[Yt],ce=Ct[kt.materialIndex];ce&&ce.visible&&R.push(A,St,ce,J,Ft.z,kt,G)}}else Ct.visible&&R.push(A,St,Ct,J,Ft.z,null,G)}}}let Mt=A.children;for(let Dt=0,St=Mt.length;Dt<St;Dt++)Rc(Mt[Dt],G,J,Y)}function zu(A,G,J,Y){let{opaque:Z,transmissive:Mt,transparent:Dt}=A;b.setupLightsView(J),mt===!0&&et.setGlobalState(I.clippingPlanes,J),Y&&gt.viewport(q.copy(Y)),Z.length>0&&Ga(Z,G,J),Mt.length>0&&Ga(Mt,G,J),Dt.length>0&&Ga(Dt,G,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Lu(A,G,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let kt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new yn(1,1,{generateMipmaps:!0,type:kt?In:Mn,minFilter:ms,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||q;Mt.setSize(Dt.z*I.transmissionResolutionScale,Dt.w*I.transmissionResolutionScale);let St=I.getRenderTarget(),Ct=I.getActiveCubeFace(),Bt=I.getActiveMipmapLevel();I.setRenderTarget(Mt),I.getClearColor(W),K=I.getClearAlpha(),K<1&&I.setClearColor(16777215,.5),I.clear(),fe&&Lt.render(J);let Yt=I.toneMapping;I.toneMapping=li;let pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),mt===!0&&et.setGlobalState(I.clippingPlanes,Y),Ga(A,J,Y),Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ce=0,ke=G.length;ce<ke;ce++){let Ce=G[ce],{object:Ae,geometry:en,material:Nt,group:pn}=Ce;if(Nt.side===_n&&Ae.layers.test(Y.layers)){let _e=Nt.side;Nt.side=$e,Nt.needsUpdate=!0,Du(Ae,J,Y,en,Nt,pn),Nt.side=_e,Nt.needsUpdate=!0,kt=!0}}kt===!0&&(Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt))}I.setRenderTarget(St,Ct,Bt),I.setClearColor(W,K),pe!==void 0&&(Y.viewport=pe),I.toneMapping=Yt}function Ga(A,G,J){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Mt=A.length;Z<Mt;Z++){let Dt=A[Z],{object:St,geometry:Ct,group:Bt}=Dt,Yt=Dt.material;Yt.allowOverride===!0&&Y!==null&&(Yt=Y),St.layers.test(J.layers)&&Du(St,G,J,Ct,Yt,Bt)}}function Du(A,G,J,Y,Z,Mt){F!==null&&Z.isNodeMaterial&&F.setObject(A,Z),A.onBeforeRender(I,G,J,Y,Z,Mt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(I,G,J,Y,A,Mt),Z.transparent===!0&&Z.side===_n&&Z.forceSinglePass===!1?(Z.side=$e,Z.needsUpdate=!0,I.renderBufferDirect(J,G,Y,Z,A,Mt),Z.side=Hi,Z.needsUpdate=!0,I.renderBufferDirect(J,G,Y,Z,A,Mt),Z.side=_n):I.renderBufferDirect(J,G,Y,Z,A,Mt),A.onAfterRender(I,G,J,Y,Z,Mt)}function Nu(A){let G=0;for(let J of A)J.texture!==null&&G++;return G}function vr(A,G,J){G.isScene!==!0&&(G=oe);let Y=Ht.get(A),Z=b.state.lights,Mt=b.state.shadowsArray,Dt=Z.state.version,St=nt.getParameters(A,Z.state,Mt,G,J,b.state.lightProbeGridArray),Ct=nt.getProgramCacheKey(St),Bt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=z.get(A.envMap||Y.environment,Yt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",se),Bt=new Map,Y.programs=Bt,Y.programVariants=new Map);let pe=Bt.get(Ct);if(pe!==void 0){if(Y.currentProgram===pe&&Y.lightsStateVersion===Dt)return Uu(A,St),pe}else St.uniforms=nt.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,J,St),A.onBeforeCompile(St,I),pe=nt.acquireProgram(St,Ct),Bt.set(Ct,pe),Y.uniforms=St.uniforms;let kt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=et.uniform),Uu(A,St),Y.needsLights=sm(A),Y.lightsStateVersion=Dt,Y.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.sunLights.value=Z.state.sun,kt.sunLightShadows.value=Z.state.sunShadow,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.sunShadowMatrix.value=Z.state.sunShadowMatrix,kt.sunShadowCascade.value=Z.state.sunShadowCascade,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Nu(b.state.lightProbeGridArray),Y.currentProgram=pe,Y.uniformsList=null,pe}function em(A,G,J,Y,Z){let Mt=Ht.get(A),Dt=Mt.currentProgram.id+","+Y+","+Z,St=Mt.programVariants.get(Dt);return St===void 0?(St=vr(A,G,J),Mt.programVariants.set(Dt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=Z),St}function ku(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Uu(A,G){let J=Ht.get(A);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function nm(A,G,J,Y,Z){G.isScene!==!0&&(G=oe),Zt.resetTextureUnits();let Mt=G.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,St=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:me.workingColorSpace,Ct=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=z.get(Y.envMap||Dt,Ct),Yt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,ke=!!J.morphAttributes.color,Ce=li;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ce=I.toneMapping);let Ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,en=Ae!==void 0?Ae.length:0,Nt=Ht.get(Y),pn=b.state.lights;if(mt===!0&&(zt===!0||A!==B)){let Ie=A===B&&Y.id===N;et.setState(Y,A,Ie)}let _e=!1,es=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==pn.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Bt||Y.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==Yt||Nt.vertexTangents!==pe||Nt.morphTargets!==kt||Nt.morphNormals!==ce||Nt.morphColors!==ke||Nt.morphTargetsCount!==en||Nt.numLightProbeGrids!==Nu(b.state.lightProbeGridArray)?_e=!0:(Nt.outputColorSpace!==St||Nt.toneMapping!==Ce)&&(es=!0):(_e=!0,Nt.__version=Y.version);let nn=Nt.currentProgram;(_e===!0||es===!0)&&(nn=es===!0?em(Y,G,Z,St,Ce):vr(Y,G,Z),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,nn,Nt));let Va=!1,zi=!1,ns=!1,xe=nn.getUniforms(),Xe=Nt.uniforms;if(gt.useProgram(nn.program)&&(Va=!0,zi=!0,ns=!0),Y.id!==N&&(N=Y.id,zi=!0),Va||B!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(H,"projectionMatrix",A.projectionMatrix),xe.setValue(H,"viewMatrix",A.matrixWorldInverse);let Ve=xe.map.cameraPosition;Ve!==void 0&&Ve.setValue(H,te.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&xe.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,zi=!0,ns=!0)}if(Nt.needsLights&&(pn.state.sunShadowMap.length>0&&xe.setValue(H,"sunShadowMap",pn.state.sunShadowMap,Zt),pn.state.directionalShadowMap.length>0&&xe.setValue(H,"directionalShadowMap",pn.state.directionalShadowMap,Zt),pn.state.spotShadowMap.length>0&&xe.setValue(H,"spotShadowMap",pn.state.spotShadowMap,Zt),pn.state.pointShadowMap.length>0&&xe.setValue(H,"pointShadowMap",pn.state.pointShadowMap,Zt)),Z.isSkinnedMesh){xe.setOptional(H,Z,"bindMatrix"),xe.setOptional(H,Z,"bindMatrixInverse");let Ie=Z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),xe.setValue(H,"boneTexture",Ie.boneTexture,Zt))}Z.isBatchedMesh&&(xe.setOptional(H,Z,"batchingTexture"),xe.setValue(H,"batchingTexture",Z._matricesTexture,Zt),xe.setOptional(H,Z,"batchingIdTexture"),xe.setValue(H,"batchingIdTexture",Z._indirectTexture,Zt),xe.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(H,"batchingColorTexture",Z._colorsTexture,Zt));let Vn=J.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&O.update(Z,J,nn),(zi||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,xe.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Xe.envMapIntensity.value=G.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=rv()),zi){if(xe.setValue(H,"toneMappingExposure",I.toneMappingExposure),Nt.needsLights&&im(Xe,ns),Mt&&Y.fog===!0&&xt.refreshFogUniforms(Xe,Mt),xt.refreshMaterialUniforms(Xe,Y,at,ft,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ie=v,Ve=0;for(let ti of b.state.lightProbeGridArray)ti.texture!==null&&(Ie.textures[Ve]=ti.texture,Ie.min[Ve]=ti.boundingBox.min,Ie.max[Ve]=ti.boundingBox.max,Ie.resolution[Ve]=ti.resolution,Ie.intensity[Ve]=ti.intensity,Ve++);for(let ti in Ie)Ie[ti].length=Ve;Xe.probesSH.value=Ie.textures,Xe.probesMin.value=Ie.min,Xe.probesMax.value=Ie.max,Xe.probesResolution.value=Ie.resolution,Xe.probesIntensity.value=Ie.intensity}er.upload(H,ku(Nt),Xe,Zt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(er.upload(H,ku(Nt),Xe,Zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(H,"center",Z.center),xe.setValue(H,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(H,"normalMatrix",Z.normalMatrix),xe.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ie=Y.uniformsGroups;for(let Ve=0,ti=Ie.length;Ve<ti;Ve++){let Ou=Ie[Ve];At.update(Ou,nn),At.bind(Ou,nn)}}return nn}function im(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function sm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,G,J){let Y=Ht.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=G,Ht.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let J=Ht.get(A);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,J=0){U=A,C=G,P=J;let Y=null,Z=!1,Mt=!1;if(A){let St=Ht.get(A);if(St.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),q.copy(A.viewport),X.copy(A.scissor),it=A.scissorTest,gt.viewport(q),gt.scissor(X),gt.setScissorTest(it),N=-1;return}else if(St.__webglFramebuffer===void 0)Zt.setupRenderTarget(A);else if(St.__hasExternalTextures)Zt.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(St.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Bt=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[G])?Y=Bt[G][J]:Y=Bt[G],Z=!0):A.samples>0&&Zt.useMultisampledRTT(A)===!1?Y=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[J]:Y=Bt,q.copy(A.viewport),X.copy(A.scissor),it=A.scissorTest}else q.copy(Ot).multiplyScalar(at).round(),X.copy(Qt).multiplyScalar(at).round(),it=ie;if(J!==0&&(Y=k),gt.bindFramebuffer(H.FRAMEBUFFER,Y)&&gt.drawBuffers(A,Y),gt.viewport(q),gt.scissor(X),gt.setScissorTest(it),Z){let St=Ht.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,St.__webglTexture,J)}else if(Mt){let St=G;for(let Ct=0;Ct<A.textures.length;Ct++){let Bt=Ht.get(A.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Bt.__webglTexture,J,St)}}else if(A!==null&&J!==0){let St=Ht.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,J)}N=-1};function Fu(A){let G=Ht.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Te.textureFormatReadable(A.format),G.__typeReadable=Te.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,J,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Bt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);try{let Yt=A.textures[St],pe=Yt.format,kt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let ce=Fu(Yt);if(ce.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Y&&J>=0&&J<=A.height-Z&&H.readPixels(G,J,Y,Z,pt.convert(pe),pt.convert(kt),Mt)}finally{gt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,G,J,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(G>=0&&G<=A.width-Y&&J>=0&&J<=A.height-Z){let Bt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);let Yt=A.textures[St],pe=Yt.format,kt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let ce=Fu(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ke),H.bufferData(H.PIXEL_PACK_BUFFER,Mt.byteLength,H.STREAM_READ),H.readPixels(G,J,Y,Z,pt.convert(pe),pt.convert(kt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);let Ce=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ef(H,Ce,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ke),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ke),H.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(A.image.width*Y),Mt=Math.floor(A.image.height*Y),Dt=G!==null?G.x:0,St=G!==null?G.y:0;Zt.setTexture2D(A,0),gt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Dt,St,Z,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(A,G,J=null,Y=null,Z=0,Mt=0){let Dt,St,Ct,Bt,Yt,pe,kt,ce,ke,Ce=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(J!==null)Dt=J.max.x-J.min.x,St=J.max.y-J.min.y,Ct=J.isBox3?J.max.z-J.min.z:1,Bt=J.min.x,Yt=J.min.y,pe=J.isBox3?J.min.z:0;else{let xe=Math.pow(2,-Z);Dt=Math.floor(A.width*xe),St=Math.floor(A.height*xe),A.isDataArrayTexture?Ct=Ce.depth:A.isData3DTexture?Ct=Math.floor(Ce.depth*xe):Ct=1,Bt=0,Yt=0,pe=0}Y!==null?(kt=Y.x,ce=Y.y,ke=Y.z):(kt=0,ce=0,ke=0);let Ae=pt.convert(G.format),en=pt.convert(G.type),Nt;G.isData3DTexture?(Zt.setTexture3D(G,0),Nt=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Zt.setTexture2DArray(G,0),Nt=H.TEXTURE_2D_ARRAY):(Zt.setTexture2D(G,0),Nt=H.TEXTURE_2D),gt.activeTexture(H.TEXTURE0),gt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),gt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),gt.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let pn=gt.getParameter(H.UNPACK_ROW_LENGTH),_e=gt.getParameter(H.UNPACK_IMAGE_HEIGHT),es=gt.getParameter(H.UNPACK_SKIP_PIXELS),nn=gt.getParameter(H.UNPACK_SKIP_ROWS),Va=gt.getParameter(H.UNPACK_SKIP_IMAGES);gt.pixelStorei(H.UNPACK_ROW_LENGTH,Ce.width),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ce.height),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Bt),gt.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,pe);let zi=A.isDataArrayTexture||A.isData3DTexture,ns=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let xe=Ht.get(A),Xe=Ht.get(G),Vn=Ht.get(xe.__renderTarget),Ie=Ht.get(Xe.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ve=0;Ve<Ct;Ve++)zi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,Z,pe+Ve),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.get(G).__webglTexture,Mt,ke+Ve)),H.blitFramebuffer(Bt,Yt,Bt+Dt,Yt+St,kt,ce,kt+Dt,ce+St,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ht.has(A)){let xe=Ht.get(A),Xe=Ht.get(G);gt.bindFramebuffer(H.READ_FRAMEBUFFER,y),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,E);for(let Vn=0;Vn<Ct;Vn++)zi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.__webglTexture,Z,pe+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xe.__webglTexture,Z),ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.__webglTexture,Mt,ke+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xe.__webglTexture,Mt),Z!==0?H.blitFramebuffer(Bt,Yt,Bt+Dt,Yt+St,kt,ce,kt+Dt,ce+St,H.COLOR_BUFFER_BIT,H.NEAREST):ns?H.copyTexSubImage3D(Nt,Mt,kt,ce,ke+Vn,Bt,Yt,Dt,St):H.copyTexSubImage2D(Nt,Mt,kt,ce,Bt,Yt,Dt,St);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Nt,Mt,kt,ce,ke,Dt,St,Ct,Ae,en,Ce.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Nt,Mt,kt,ce,ke,Ce.width,Ce.height,Ct,Ae,Ce.data):H.texSubImage3D(Nt,Mt,kt,ce,ke,Dt,St,Ct,Ae,en,Ce):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Mt,kt,ce,Dt,St,Ae,en,Ce.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Mt,kt,ce,Ce.width,Ce.height,Ae,Ce.data):H.texSubImage2D(H.TEXTURE_2D,Mt,kt,ce,Dt,St,Ae,en,Ce);gt.pixelStorei(H.UNPACK_ROW_LENGTH,pn),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,es),gt.pixelStorei(H.UNPACK_SKIP_ROWS,nn),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,Va),Mt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Nt),gt.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&Zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Zt.setTextureCube(A,0):A.isData3DTexture?Zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Zt.setTexture2DArray(A,0):Zt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){C=0,P=0,U=null,gt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var ee=[{nazwa:"Rozpęd",masa:8,napisy:[[.4,20.7,"Płyń w górę"],[-1.4,18.2,"Rozbij z rozpędu"]],mapa:["#########","#..MMM..#","#.......#","#.......#","#.......#","         ","         ","         ","#..ooo..#","#..^^^..#","#.......#","###...###","#.......#","#.......#","#..###..#","#.......#","#####XX##","#....^^.#","#....^^.#","#.......#","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Podział",masa:8,napisy:[[-.9,22,"Strzel kawałkiem w dzwon"],[-1.5,8,"Tylko mała"]],mapa:["#########","#..MMM..#","#.......#","#.......#","#.......#","###AAA###","#.......#","#....####","#....#..#","#....=.a#","#....#..#","#.m..####","#.......#","####DDD##","#11#....#","#..#....#","#  #....#","#  #....#","#..#....#","#^^#....#","#^^#....#","#.......#","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Flipper",masa:8,napisy:[[0,17.9,"Turbo"],[0,9,"Dzwon jest za dziurą"]],mapa:["###########","#...MMM...#","#.........#","#..O...O..#","#....O....#","#.........#","####DDD####","#1  ...  1#","#1  ...  1#","#.........#","#..O...O..#","#....O....#","#..O...O..#","#.........#","#^^.....^^#","###.....###","#.........#","#....t....#","#.........#","#..O...O..#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Młot i magnes",masa:8,napisy:[[0,25.6,"Młot rozbija wszystko"],[-1.6,15.6,"Rzuć w dzwon"],[.4,11.9,"Magnes zbiera krople"]],mapa:["###########","#...MMM...#","#.........#","#.........#","     o     ","    ...    ","           ","           ","#...ooo...#","#...^^^...#","####EEE####","####....m.#","2.  ......#","####DDD####","#.....  .1#","#.....#####","#.........#","#.........#","###XX#XX###","#...###...#","#...###...#","#...###...#","#XX.....XX#","#####X#####","#.........#","#....h....#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Rykoszet",masa:8,cale:!0,napisy:[],mapa:["#############","#####1####MM#","#         #.#","#         #.#","#         #.#","#  #####  #.#","#         #.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Ślizgawka",masa:8,napisy:[[0,18.1,"Lód: skręcaj wcześniej"],[0,7,"Bramy na czas"]],mapa:["###########","#...MMM...#","#.........#","####UUU####","#~~~~~~~~~#","#~~~~~~~~~#","####TTT####","#.........#","#ccccccccc#","#~~~~~~~~~#","#~~     ~~#","#~~     ~~#","#~~~~~~~~~#","#####~~~~~#","#~~~~~~~~~#","#~~~~~#####","#~~~~~~~~~#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Wiatr",masa:4,napisy:[[0,21,"Wiatr spycha małe krople"],[0,12,"Zbierz kropelki"],[0,6,"Waga 7"]],mapa:["###########","#...MMM...#","#.........#","###WWWWW###","#....w....#","#.........#","#.........#","###kkkkk###","###kkkkk###","###kkkkk###","#ccccccccc#","#.*.....*.#","#.........#","####...####","#ccccccccc#","   .jjj.   ","   .jjj.   ","   .jjj.   ","#.........#","#.*.....*.#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Poczta powietrzna",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###AAA#####","#.....###a#","#.....###i#","#.....###i#","#.....###i#","#.....=lli#","#.....#####","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Portale",masa:8,napisy:[[-1.4,19,"Strzel w portal"],[-1,9,"Trójstrzał"]],mapa:["#############","#33#444#55#M#","#         #M#","#         #.#","#.........#.#","#.........#.#","#....y....#.#","#.........G.#","#.........G.#","#.........###","#.).......###","#############","#####(#####1#","#####.##### #","#####D#####.#","#.........#]#","#..[......###","#.........###","#.........###","#.........###","#.....S...###","#.........###","#############"]},{nazwa:"Przeciśnij się",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###WWWWW###","#....w....#","#.........#","#.........#","#####=#####","#.........#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Promy",masa:8,promy:[[2,18,3,4,4,0,5],[4,14,3,2,0,-2,4]],napisy:[[0,23,"Wsiądź na prom"],[0,11,"Lot: masz 5 sekund"]],mapa:["###########","#...MMM...#","#.........#","           ","           ","    ###    ","           ","           ","           ","#....f....#","#ccccccccc#","#.........#","           ","           ","           ","           ","   .....   ","   .....   ","           ","           ","           ","           ","#.........#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Labirynt",masa:8,napisy:[[0,33.6,"Labirynt"]],mapa:["#############","#....MMM....#","#...........#","####AAAAA####","#...........#","#...#####...#","#...#...#...#","#...=.a.=...#","#...#...#...#","#...#####...#","#.....c.....#","#...........#","#...........#","             ","             ","             ","#....ooo....#","#..m.^^^....#","###..####.###","#1#..#..#.#.#","#.#..#..#...#","#.#..#..###.#","# #.##......#","# #..####.###","#.#...h.#...#","#^#.###.###.#","#^#.#.....#.#","#.#D#.#XX.#.#","#...#.#...#.#","#...#.####..#","#.........#.#","#.#####.#...#","#...S...#...#","#.......#...#","#############"]},{nazwa:"Wszystko naraz",masa:8,napisy:[[0,34,"Wszystko naraz"],[1.6,14,"Strzel w lewo"]],mapa:["#############","#....MMM....#","#...........#","             ","  ##     ##  ","             ","      O      ","             ","#.....f.....#","#ccccccccccc#","####DDDDD####","#1   .......#","#1   .......#","#1   .......#","#...........#","###TTT#UUU###","#~~~~~~~~~~~#","#~~O~~~~~O~~#","#~~~~~O~~~~~#","#~~~~~~~~~~~#","#ccccccccccc#","####kkkkk####","####kkkkk####","#...........#","#.....t.....#","#...........#","#...........#","             ","             ","#....ooo....#","#....^^^....#","#...........#","######X######","#.....h.....#","#...........#","#.....S.....#","#...........#","#############"]},{nazwa:"Zwierciadło",masa:8,cale:!0,napisy:[],mapa:["#############","#         #M#","# /      1#M#","#   #######.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Krucha podłoga",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Zygzak",masa:8,cale:!0,napisy:[],mapa:["#############","######1####M#","#         #.#","#         #.#","# /   /   #.#","#  ########.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Komplet",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","###WWWWW###","#....w..m.#","#.........#","###BBBBB###","#.........#","###AAAAA###","#  .....  #","#a  ...  b#","#   ...   #","#....S....#","#.........#","###########"]},{nazwa:"Lekko, ciężko",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###kkkkk###","###kkkkk###","###kkkkk###","#.........#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Przesyłka",masa:8,cale:!0,napisy:[],mapa:["###########","#MMM#######","#...#ajjjj#","#...#####i#","#AAA#####i#","#...#####i#","#...#####]#","#...#######","#...     ##","#...  [  ##","#...     ##","#....S...##","#........##","###########"]},{nazwa:"Trzy dzwony",masa:8,cale:!0,napisy:[],mapa:["#############","#####4##5#MM#","#         #.#","# /       3.#","#         #.#","#  #####  #.#","#         #.#","#         #.#","#.........G.#","#.........G.#","#....S....###","#.........###","#############"]},{nazwa:"Maraton",masa:8,promy:[[3,23,5,2,0,-2,4]],napisy:[],mapa:["###########","#...MMM...#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#ccccccccc#","####DD#####","#.....#####","#.....#1 \\#","#.....### #","#.....### #","#.........#","#.........#","#~~~~~~~~~#","#~~O~~~O~~#","#~~~~~~~~~#","###TTTTT###","#.........#","#ccccccccc#","           ","           ","           ","           ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Wąskie gardło",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,napisy:[],mapa:["#########","#..MMM..#","#.......#","#.......#","####=####","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Szczelina",masa:8,komora:!0,cale:!0,wagi:{a:5},napisy:[],mapa:["###########","#...MMM...#","#.........#","####AAA####","#.........#","#....S....#","#.........#","#.........#","###=#######","#.....#...#","#.....#.a.#","#.........#","###########"]},{nazwa:"Trzy kłódki",masa:8,komora:!0,cale:!0,wagi:{b:4,d:2},napisy:[],mapa:["###########","##5C....#b#","####......#","####...####","#   %%%   #","#   %%%   #","#   %%%   #","#......####","#..S...GMM#","#......GMM#","#......####","####......#","##3B......#","####......#","######=####","#.........#","#.d....w..#","#......####","#......W4##","#......####","###########"]},{nazwa:"Cztery pokoje",masa:8,komora:!0,linie:!0,kadry:[[8,6,9,14],[0,3,9,12],[16,1,9,15],[8,0,9,7]],wagi:{a:3,b:4,d:5},napisy:[],mapa:["        #########        ","        #.......#########","        #.w.....##4C....#","#########.......####....#","#.b..##3#.......####%%%##","#.......#.......#   %%% #","#kkkkkkk####=#v##   %%% #","#kkkkkkk#.......#   %%% #","#kkkkkkk#.......#.......#","#.......#.......#.......#","#.......>.......<.......#","#.......#.......#.....d.#","#.......A...S...B.......#","#.......#.......#.......#","#########.a.....#########","        ###.....#        ","        #5W.....#        ","        ###GGG###        ","        #..MMM..#        ","        #########        "]},{nazwa:"Kopalnia",masa:8,tempo:!0,napisy:[],promy:[[3,33,5,3,0,-4,5]],pokoje:[[0,0,{},["#############","#....MMM....#","#...........#","#           #","#           #","#           #","#....ooo....#","#....^^^....#","#....^^^....#","####XXXXX####","#....^^^....#","#....^^^....#","#...........#","#####WWW#####"]],[0,26,{},["####DDDDD####","#...........#","#...........#","#           #","#           #","#         ###","#           1","#         ###","#           #","#           #","#...........#","#..ccccccc..#","#...........#","#########...#"]],[0,13,{},["#####WWW#####","#.....w.....#","#...........#","####kkkkk####","####kkkkk####","####kkkkk####","#...........#","#...........#","#   %%%%%   #","#   %%%%%   #","#   %%%%%   #","#...........#","#..ccccccc..#"]],[0,39,{},["#########...#","#...........#","#...........#","#%%%        #","#%%%        #","#%%%%%%%%%%%#","#        %%%#","#        %%%#","#...........#","#ccccccccccc#","#...........#","#########XX##"]],[0,50,{},["#########XX##","#....X......#","#....X......#","#XXXX########","#...........#","#.....h.....#","#...........#","#.....S.....#","#...........#","#############"]]]},{nazwa:"Lodowiec",masa:8,tempo:!0,napisy:[],pokoje:[[0,0,{},["#############","#....MMM....#","#...........#","#           #","#   O       #","#        O  #","#  ##       #","#       O   #","#   O       #","#           #","#.....f.....#","#ccccccccccc#","#~~~~~~~~~~~#","#~~~~~~~~~~~#","##DDD########"]],[0,40,{},["#...#########","#~~~~~~~~~~~#","#~~~~~~~~~~~#","#########~~~#","#~~~~~~~~~~~#","#~~~O~~~O~~~#","#~~~~~~~~~~~#","#~~~#########","#...........#","#.....S.....#","#...........#","#############"]],[0,27,{},["#########...#","#...........#","#...........#","####UUUUU####","#  ~~~~~~~  #","#  ~~~~~~~  #","#  ~~~~~~~  #","####TTTTT####","#  ~~~~~~~  #","#  ~~~~~~~  #","#  ~~~~~~~  #","#ccccccccccc#","#...........#","#...#########"]],[0,14,{},["##DDD########","#...........#","#...........#","#.....#######","#.....#     #","#.....#     #","#.....#1  \\ #","#.....####  #","#.....####  #","#~~~~~~~~   #","#~~~~~~~~~~~#","#~~~~~~~~~~~#","#..ccccccccc#","#########...#"]]]},{nazwa:"Miód",masa:8,pietra:!0,cale:!0,pietro:3,wagi:{a:4},napisy:[],mapa:["#####","#.M.#","#AAA#","#.S.#","#...#","#.a.#","#...#","#.R.#","#####"],wys:["#####","#111#","#111#","#111#","#111#","#000#","#000#","#000#","#####"]},{nazwa:"Kaskada",masa:8,pietra:!0,cale:!0,pietro:1.9,wagi:{a:3,b:3},napisy:[],mapa:["#####","#.M.#","#AAA#","#BBB#","#.S.#","#...#","#.a.#","#.b.#","#...#","#.R.#","#####"],wys:["#####","#333#","#333#","#333#","#333#","#333#","#222#","#111#","#000#","#000#","#####"]},{nazwa:"Misa",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:5},napisy:[],mapa:["#########","###.MMM.#","###.....#","#a##AAA##","#.......#","#....S..#","#.......#","#########"]},{nazwa:"Drugi raz",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:6},napisy:[],mapa:["#########","###.MMM.#","#b##BBB##","#.......#","###.....#","#a##DDD##","#.....###","#.....A1#","#..S..###","#.......#","#########"]},{nazwa:"Na raty",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","###.MMM.#","####AAA##","#.......#","#....S..#","#.......#","##=######","#..######","#..###a##","#.......#","#########"]},{nazwa:"Za ciężka",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{d:4},napisy:[],mapa:["#########","#MM.W.#w#","#MM.W...#","#####D###","#d###.###","#.......#","#....S..#","# %%#####","# %%#####","#...#####","#.##...1#","#.....###","#########"]},{nazwa:"Okno",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6},napisy:[],mapa:["#########","###.MMM.#","###.....#","#a##DDD##","#.......#","#....S..#","#.......#","#####A###","#1   /  #","#########"]},{nazwa:"Trzy zamki",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:5,b:5},napisy:[],mapa:["###########","#3..#MMM.##","###%#....##","#a#%#GGG#b#","#.........#","#.........#","#....S....#","#.........#","#.........#","##A#####=##","# \\ 4###.##","######5B.##","###########"]},{nazwa:"Start",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","#####...#","#.......#","#.......#","#.S.....#","#########"]},{nazwa:"Kłódka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","##DDD####","#.......#","#.......#","#.S....1#","#.......#","#########"]},{nazwa:"Na dwoje",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#.n.....#","#.......#","#...S...#","#.......#","#.....M.#","#########"]},{nazwa:"Szpara",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","##DDD####","#....#..#","#....=..#","#.S..#.1#","#....#..#","#########"]},{nazwa:"Gniazdo",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","##AAA##=#","#.......#","#...S...#","#.......#","#.a.....#","#.......#","#########"]},{nazwa:"Dwie drogi",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","##A###=##","#...##..#","#...##..#","#.S..=..#","#...##a.#","#...##..#","#########"]},{nazwa:"Zamiana",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","#b......#","#......##","##A###B##","#.......#","#...S...#","#.......#","#a......#","#.......#","#########"]},{nazwa:"Hopka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#a..MMM.#","#.......#","#uuu#AAA#","#...#...#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Rzut",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2},napisy:[],mapa:["#########","#b..=MMM#","#...##..#","#   ##..#","#   ##B##","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Przekładaniec",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#...MMM..d#","#.........#","#.........#","##A####C###","#...==....#","#...##..a.#","#....B....#","#.S.##....#","#...#######","#%%%#######","#%%%#######","#...#######","#.b.#######","#...#######","###########"]},{nazwa:"Odźwierny",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#a..=MMM#","#...#...#","#uuu#...#","#QQQ#AAA#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Odbojnia",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2},napisy:[],mapa:["##########","#MM=b.  \\#","#MM#..   #","#..####  #","#..####  #","#BB####..#","#........#","#...S....#","#........#","##########"]},{nazwa:"Ciężar",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["#########","#b..=MMM#","#...#...#","#uuu#...#","#AAA#BBB#","#.......#","#...S...#","#a......#","#########"]},{nazwa:"Pod wiatr",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6},napisy:[],mapa:["#########","#..MMM..#","#.......#","###kkk###","###kkk###","###DDD###","#.......#","#.....###","#.a...A1#","#..S..###","#.......#","#########"]},{nazwa:"Pinball",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},rynny:[[[4,6],[3,6.3],[1.8,5.5],[1.3,4.2],[1.9,3],[2.8,3.6],[2.7,5],[2.4,7],[2,9]],[[4,1],[2.4,1],[.8,1.7],[.3,4],[.3,8],[.7,11.4],[2,13]]],napisy:[],mapa:["###########","####r.a  \\#","########  #","########  #","####b \\#  #","####.  #  #","####r  #  #","#####  #  #","#......B..#","#.S....B..#","#......=..#","########=A#","#....MM...#","#.........#","###########"]},{nazwa:"Każdemu kłódka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["############","##4#MMM#..5#","##k#...#...#","##k#GGG#=# #","##k....#k# #","#..........#","#....S.....#","#..........#","####QQQ#####","####uuu#####","####......3#","############"]},{nazwa:"Kruche piętra",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....#....#","#....#.MM.#","#....#....#","#%%%%#AAAA#","#....u....#","#....u....#","#....u....#","#....#BBBB#","#a........#","#.........#","#.........#","#%%%%#AAAA#","#.........#","#.S.......#","#...b.....#","###########"]},{nazwa:"Zegar",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2,d:2},napisy:[],mapa:["#############","#########...#","#########.MM#","#########...#","#########CCC#","#...l.......#","#...l......b#","#...l.......#","#BBB#%%%#####","#......d#####","#.......#####","#.......#####","#iii###=#####","#...C...#####","#...C.S.#####","#...C...#####","#############"]},{nazwa:"Zamek z powietrza",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#...dj....#","#....j.MM.#","#ii..j.ii.#","#CC####AA##","#....j....#","#....j....#","#....j....#","#....######","#a...j....#","#....j....#","#....j....#","#BB=####=##","#...  ....#","#.S.  ....#","#...  ...b#","###########"]},{nazwa:"Ratusz",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....G4...#","#....G.MM.#","#....G....#","#BBBB##=###","#....G...a#","#.S..G....#","#....G....#","#....#....#","#....Qu...#","#....Qu...#","#....Qu3..#","#AA=###   #","#5#..##   #","#k#..j....#","#....j...b#","###########"]},{nazwa:"Strych",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#4........#","#......MM.#","#........5#","#GGGG#    #","#a....    #","#.........#","#3..b.....#","#....#uuuu#","#....B....#","#....B....#","#....B....#","#uuuu#AAAA#","#....u....#","#....u.S..#","#....u....#","###########"]},{nazwa:"Przesiadka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2,d:2},napisy:[],mapa:["###########","#....Q....#","#....Q.MM.#","#....Q....#","#QQQQ#CCCC#","#...  ....#","#...  ....#","#...  ....#","##=###....#","#...d#....#","#....#....#","#....#....#","#    #BBB=#","#    #....#","#....=.S..#","#...b#....#","###########"]},{nazwa:"Podnośnik",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....A....#","#....A.MM.#","#....A....#","#BBBB#kkkk#","#....#....#","#....#....#","#....#....#","#kkkk#BBB=#","#a...u....#","#....u....#","#....u...b#","#AAAA#....#","#....u....#","#.S..u....#","#....u....#","###########"]},{nazwa:"Dwa szyby",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#....C....#","#....C.MM.#","#....C....#","#BBBB#BBBB#","#....#...d#","#....#....#","#....#...b#","#CCCC#AAAA#","#a...#....#","#.S..#....#","#    #....#","#    #....#","#.........#","#.........#","#.........#","###########"]},{nazwa:"Sejf",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2},napisy:[],mapa:["###########","######....#","######.MM.#","######....#","######BBBB#","#4...%....#","#....%....#","#...b%....#","#AAAA#QQQQ#","#....G....#","#.S..G....#","#....G...5#","#kkkk#AAAA#","#a...j....#","#....j....#","#....j3...#","###########"]},{nazwa:"Śluza",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....A....#","#....A.MM.#","#....A....#","#BBBB#QQQQ#","#....#....#","#....#....#","#k...#....#","#=AAA####=#","#...bua...#","#....u.S..#","#....u....#","#=BBB#BBB=#","#i...A...i#","#....A....#","#....A....#","###########"]}];for(let i of ee)if(i.pokoje){let t=Math.max(...i.pokoje.map(([s,,,r])=>s+r[0].length)),e=Math.max(...i.pokoje.map(([,s,,r])=>s+r.length)),n=Array.from({length:e},()=>Array(t).fill(" "));i.strefa=n.map(s=>s.map(()=>"")),i.pokoje.forEach(([s,r,,a],o)=>a.forEach((l,c)=>[...l].forEach((h,u)=>{n[r+c][s+u]=h,i.strefa[r+c][s+u]=String(o+1)}))),i.mapa=n.map(s=>s.join(""))}var hn=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),sr=class{constructor(t){Object.assign(this,{id:t,t:0,q:0,pek:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),x:0,y:0,z:0,wraca:!0})}ustaw(t,e){this.p=t,this.k=e}krok(t){this.t+=t,this.pek>0?this.pek+=t:this.q=Math.min(1,this.q+t*4);let{p:e,k:n}=this,s=Math.hypot(n[0]-e[0],n[2]-e[2]),r=hn(this.pek/.3);for(let a=0;a<Ee;a++){let o=a/(Ee-1),l=(r+(1-r)*o)*this.q,c=this.nic[a],h=(.1-.05*Math.sin(l*Math.PI)+.035*Math.exp(-(((o-this.t*3%1.3)*5)**2)))*(1-.8*r);c[0]=e[0]+(n[0]-e[0])*l,c[2]=e[2]+(n[2]-e[2])*l,c[1]=e[1]+(n[1]-e[1])*l+Math.sin(l*Math.PI)*(.26+s*.15),c[3]=Math.max(.01,h),c[4]=Math.max(.01,h*1.15)}[this.x,this.y,this.z]=e}get q1(){return this.q>=1}get koniec(){return this.pek>.3}},rr=class{constructor(t){Object.assign(this,{id:t,t:0,pek:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),x:0,y:0,z:0})}ustaw(t,e,n,s,r,a,o){Object.assign(this,{gx:t,gz:e,dx:n,dz:s,od:r,d:a,u:o,x:t,z:e}),this.rys()}rys(){let t=Math.min(1,this.pek/.2);for(let e=0;e<Ee;e++){let n=e/(Ee-1),s=Math.sin(n*Math.PI),r=n<.5?n*(1-hn(t)):1-(1-n)*(1-hn(t)),a=this.od+(this.d-this.od)*r,o=Math.max(.034,.15*Math.pow(1-this.u,.55)*(1-.3*s)+.05*this.u*(1-s))*Math.min(1,this.u*12)*(1-.9*t),l=this.nic[e];l[0]=this.gx+this.dx*a,l[2]=this.gz+this.dz*a,l[1]=Math.max(.02,o*.95),l[3]=Math.max(.006,o),l[4]=Math.max(.006,o)}}krok(t){this.pek+=t,this.rys()}get koniec(){return this.pek>.2}};var Wt=60,ji=2,Ql=1/Wt/ji,Ee=9,Qe=8,ec=Ee*5+7,Ta=8,di=[[0,0,.33,.4,210],[.17,0,.37,.28,250],[.02,.23,.19,.25,125],[.02,-.23,.19,.25,125],[-.2,0,.24,.3,95],[-.42,.1,.15,.2,58],[-.5,-.1,.12,.16,44],[.24,.1,.13,.19,140],[-.74,0,.08,.11,30]],av=[[4,0,.95],[5,4,.9],[6,4,.9],[8,6,.85]],ys=(i,t,e)=>i<t?t:i>e?e:i,tc=(i,t,e)=>i+(t-i)*e,Ue=i=>Math.sqrt(Math.max(.05,i)/Ta),zn=i=>.33*Math.cbrt(Math.max(.05,i)/Ta),ar=2,ov=.9,lv=3,eu=i=>5.4*(1+.6*(1-Math.min(i,Ta)/Ta)),nu=Math.PI/6,Wf=.85,tu=8,cv=.9,Xf=12.5,hv=8.2,uv=7,dv=28,qf={m:2.6,h:9,t:6,f:5,y:10},jf=3.2,Jl={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},ba={"(":")",")":"(","[":"]","]":"["},fv=i=>ba[i[0]]+i.slice(1),Yf=4,Kl={"/":{strona:(i,t)=>i+t,odbij:(i,t)=>[-t,-i]},"\\":{strona:(i,t)=>i-t,odbij:(i,t)=>[t,i]}},Sa={a:"A",b:"B",d:"C",1:"D",2:"E",w:"W"},pv="abdw12ABCDEW()",$l=i=>"abdw".includes(i[0]),Zf={"^":[0,-1],v:[0,1],"<":[-1,0],">":[1,0]},wa=0,Jf=(i,t)=>Math.min(i.id,t.id)+","+Math.max(i.id,t.id),un=class{constructor(t,e,n,s=-Math.PI/2){Object.assign(this,{id:++wa,x:t,z:e,y:0,vx:0,vz:0,vy:0,a:s,t:wa*1.3,m:n,w:n,znika:0,spada:!1,lot:0,zal:0,wiek:0,wraca:!1,tp:!1,bar:0}),this.p=di.map(r=>({x:t+r[0]*.4,z:e+r[1]*.4,b:0,vx:0,vz:0,vb:0,q:0,g:0}))}},qi=class{constructor(t=0){let e=ee[t];this.tor=t,this.bliska=!!e.bliska,this.strugi=[],this.pz=this.szyjka=null,this.H=e.mapa.length,this.W=e.mapa[0].length,this.map=e.mapa.map((n,s)=>[...n].map((r,a)=>e.strefa&&pv.includes(r)?r+e.strefa[s][a]:r)),this.x0=-(this.W-1)/2,this.k=0,this.osobno=new Map,this.duchy=[],this.rzeczy=[],this.meta=!1,this.moc={m:0,h:0,t:0,f:0,y:0},this.bramy={G:0,T:0,U:1},this.trzyma={},this.dzwony={},this.wlane={},this.wolne={},this.poj={},this.prog={};for(let n of this.map)for(let s of n)/^[ABCDEW]/.test(s)&&(this.bramy[s]=0),$l(s)&&(this.trzyma[s]=!1,this.prog[s]=(e.wagi||e.pokoje?.[s.slice(1)-1]?.[2])?.[s[0]]||(s[0]==="w"?uv:1),this.wlane[s]=0),/^[1-5]/.test(s)&&(this.dzwony[s]=!1);if(this.podzialy=0,this.upadki=0,this.martwa=0,this.pX={},this.map.forEach((n,s)=>n.forEach((r,a)=>{r==="S"&&(this.pkt={x:this.x0+a,z:s,m:e.masa},n[a]="."),"*mhtfy".includes(r)&&(this.rzeczy.push({co:r,x:this.x0+a,z:s,brak:0}),n[a]=".")})),this.promy=(e.promy||[]).map(([n,s,r,a,o,l,c])=>({i:n,j:s,w:r,h:a,dx:o,dz:l,okr:c,x:0,z:0,vx:0,vz:0})),this.prom(),this.portale={},this.map.forEach((n,s)=>n.forEach((r,a)=>{ba[r[0]]&&(this.portale[r]=[this.x0+a,s]),$l(r)&&(this.poj[r]={x:this.x0+a,z:s,y:-.25,vx:0,vz:0})})),this.kruche=[],this.map.forEach((n,s)=>n.forEach((r,a)=>{r==="%"&&this.kruche.push({i:a,j:s,t:0,brak:0})})),this.szczeliny=[],this.map.forEach((n,s)=>n.forEach((r,a)=>{if(r==="="){let o=c=>/[#A-GWQ=]/.test(c[0]),l=(c,h)=>this.znak(a+c,s+h);this.szczeliny.push([a,s,l(0,-1)==="#"||o(l(0,-1))&&l(-1,0)!=="#"&&l(1,0)!=="#"&&!(o(l(-1,0))||o(l(1,0)))])}})),this.rowki={},this.bliska)for(let n in this.poj){let s=this.droga2(n);s&&(this.rowki[n]={pkt:s,ile:0})}if(this.map.some(n=>n.length!==this.W))throw new Error("nierówna mapa: "+e.nazwa);this.grunt={x:this.pkt.x,z:this.pkt.z},this.kr=[new un(this.pkt.x,this.pkt.z,this.pkt.m)],this.wyb=this.kr[0]}znak(t,e){return e<0||e>=this.H||t<0||t>=this.W?" ":this.map[e][t]}pole(t,e){let n=this.znak(Math.round(t-this.x0),Math.round(e));return n===" "&&this.naPromie(t,e)?"_":n}prom(){for(let t of this.promy){let e=r=>.5-.5*Math.cos(r/Wt/t.okr*Math.PI*2),n=e(this.k),s=e(this.k+1);t.x=this.x0+t.i+(t.w-1)/2+t.dx*n,t.z=t.j+(t.h-1)/2+t.dz*n,t.vx=t.dx*(s-n)*Wt,t.vz=t.dz*(s-n)*Wt}}naPromie(t,e){return this.promy.find(n=>Math.abs(t-n.x)<n.w/2&&Math.abs(e-n.z)<n.h/2)}twarde(t,e){return t==="#"||t==="X"||t in this.dzwony||t==="="&&e>ar||t in this.bramy&&this.bramy[t]<.6}zderz(t,e,n,s,r){let a=Math.round(t.x-this.x0),o=Math.round(t.z);for(let[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let h=a+l,u=o+c,d=this.znak(h,u);if(!this.twarde(d,n)||l&&c&&(this.twarde(this.znak(a+l,o),n)||this.twarde(this.znak(a,o+c),n)))continue;let f=this.x0+h,g=t.x-f,_=t.z-u,p,m,M;if(!l&&!c)Math.abs(g)>Math.abs(_)?(p=Math.sign(g)||1,m=0,M=.5+e-Math.abs(g)):(p=0,m=Math.sign(_)||1,M=.5+e-Math.abs(_));else{let v=ys(t.x,f-.5,f+.5),R=ys(t.z,u-.5,u+.5),b=t.x-v,x=t.z-R,w=Math.hypot(b,x);if(w>=e||w<1e-7)continue;p=b/w,m=x/w,M=e-w}let S=-(t.vx*p+t.vz*m);if(!(r&&r(d,h,u,S))&&(t.x+=p*M,t.z+=m*M,S>0)){let v=" /\\u".includes(d)?0:s;t.vx+=p*S*(1+v),t.vz+=m*S*(1+v)}}}krok(t,e,n){let s=Ql,r=t===this.wyb,a=Math.min(1,Math.hypot(e.x,e.z)),o=t.y>.06||t.spada,l=eu(t.m)*(r&&this.moc.t>0?1.7:1);t.t+=s,t.w+=(t.m-(t.ubytek||0)-t.w)*(1-Math.exp(-s*(t.ubytek?40:10)));let c=Math.hypot(t.vx,t.vz),h=this.pole(t.x,t.z),u=h==="~"&&!o;if(r&&a>.06){let L=Math.hypot(e.x,e.z),F=e.x/L,k=e.z/L,y=t.vx*F+t.vz*k,E=t.vz*F-t.vx*k,C=h in Jl,P=o?1.2:u?1.3:y>l*1.08?2:tu,U=o?1.2:u?1.3:C?tu:18,N=y+(l*a-y)*(1-Math.exp(-s*P)),B=E*Math.exp(-s*U);t.vx=F*N-k*B,t.vz=k*N+F*B}else if(!o){let L=Math.exp(-s*(r&&this.celuje?u?2:6:u?.15:r?h==="_"?7:5.5:"abdw".includes(h[0])?14:t.odb?5:.5));t.vx*=L,t.vz*=L,c<.12&&(t.vx=t.vz=0)}if(!o&&Zf[h]){let[L,F]=Zf[h],k=t.vx*L+t.vz*F;if(k<Xf){let y=Math.min(Xf-k,75*s);t.vx+=L*y,t.vz+=F*y}L?t.vz*=1-3*s:t.vx*=1-3*s,t.pad!==h&&n.push("pad"),t.pad=h}else t.pad=null;if(Jl[h]&&!t.leci){let[L,F]=Jl[h],k=(r?dv/t.m*tu:22)*s;if(t.vx+=L*k,t.vz+=F*k,!r){let y=Math.exp(-s*2.5),E=Math.exp(-s*16);t.vx*=L?y:E,t.vz*=L?E:y}}let d=!o&&h==="_"&&this.naPromie(t.x,t.z);if(d)for(let L of[t,...t.p])L.x+=d.vx*s,L.z+=d.vz*s;if(!ba[h[0]])t.tp=!1;else if(!t.tp&&!t.leci&&t.y<.5){let[L,F]=this.portale[h],[k,y]=this.portale[fv(h)];if(Math.hypot(t.x-L,t.z-F)<.42){for(let P of t.p)P.x+=k-t.x,P.z+=y-t.z;t.x=k,t.z=y,t.tp=!0,t.id=++wa,t.szyna=null;let E=Math.hypot(t.vx,t.vz)||1,C=Math.max(E,6)/E;t.vx*=C,t.vz*=C,n.push("portal")}}if(h==="o"&&t.y<.05&&!t.spada&&t.lot<=0&&(t.vy=5.9,t.y=.06,t.lot=.3,n.push("skok")),t.lot-=s,(this.moc.m>0||t.wraca)&&!r){let L=this.wyb,F=L.x-t.x,k=L.z-t.z,y=Math.hypot(F,k)||1;t.vx+=(F/y*13-t.vx)*s*9,t.vz+=(k/y*13-t.vz)*s*9,t.vy=(Math.min(1.25,y*.6)+L.y-t.y)*7,t.spada=!1,t.leci=!0}else t.leci=!1;if(!t.leci&&t.y>-.4&&t.y<.7){let L=Math.round(t.x-this.x0),F=Math.round(t.z),k=zn(t.m)+.42;for(let y=-1;y<2;y++)for(let E=-1;E<2;E++)if(this.znak(L+y,F+E)==="O"){let C=t.x-this.x0-L-y,P=t.z-F-E,U=Math.hypot(C,P)||1;if(U<k){let N=C/U,B=P/U,q=t.vx*N+t.vz*B;t.x+=N*(k-U),t.z+=B*(k-U),t.vx+=N*(10.5-q),t.vz+=B*(10.5-q),n.push({bum:[L+y,F+E]})}}}if(!r&&!t.zal&&Math.hypot(this.wyb.x-t.x,this.wyb.z-t.z)>(Ue(this.wyb.m)+Ue(t.m))*.42+.2&&(t.zal=1),t.m<=2&&!t.leci)for(let[L,F,k]of this.szczeliny){let y=this.x0+L-t.x,E=F-t.z,C=k?y:E,P=k?E:y;Math.abs(C)<2&&Math.abs(P)<.95&&Math.abs(k?t.vx:t.vz)>.8&&(k?t.vz+=(P*9-t.vz)*s*14:t.vx+=(P*9-t.vx)*s*14)}if(t.szyna){let[L,F]=t.szyna[0],k=Math.hypot(L-t.x,F-t.z);if(k<.12){{let[y,E]=[Math.round(L-this.x0),Math.round(F)];Kl[this.znak(y,E)]&&n.push({odboj:[y,E]})}t.szyna.shift(),t.szyna.length?([L,F]=t.szyna[0],k=Math.hypot(L-t.x,F-t.z),n.push("odbicie")):(t.szyna=null,$l(h)&&(t.vx=t.vz=0))}if(t.szyna&&t.wiek>3&&(t.szyna=null),t.szyna){let y=t.szV||10;t.vx=(L-t.x)/k*y,t.vz=(F-t.z)/k*y}}let f=!t.szyna&&!t.leci&&Kl[h],g=Math.round(t.x-this.x0),_=Math.round(t.z),p=f&&f.strona(t.x-this.x0-g,t.z-_);if(t.x+=t.vx*s,t.z+=t.vz*s,f){let L=f.strona(t.x-this.x0-g,t.z-_);p*L<0&&([t.vx,t.vz]=f.odbij(t.vx,t.vz),n.push({odboj:[g,_]}),t.x+=t.vx*s*2,t.z+=t.vz*s*2,n.push("odbicie"))}t.leci||this.zderz(t,zn(t.m),t.m,r?.55:t.odb?.1:.5,(L,F,k,y)=>L==="X"&&(y>hv*.8||r&&this.moc.h>0)&&t.y>-.4?(this.rozbij(F,k,t,n),t.vx*=.82,t.vz*=.82,!0):(L in this.dzwony&&t.y>(r?-.02:-1.6)&&y>.3&&!this.dzwony[L]&&(this.dzwony[L]=!0,n.push("dzwon",{otwarta:Sa[L[0]]?Sa[L[0]]+L.slice(1):[3,4,5].every(E=>this.dzwony[E])?"G":null})),y>2&&!r&&(t.odb=(t.odb||0)+1),y>4&&n.push("odbicie"),!1)),!t.leci&&t.y<.1&&(t.m>Yf||t.zapad)&&!(r&&this.moc.f>0)&&this.zarwij(t,n);let m=this.pole(t.x,t.z),M=m in Kl?" ":m,S=r&&this.moc.f>0,v=t.zapad||M===" "&&!S&&!(!r&&t.wiek<2.4&&c>3&&t.y>-.02)?-99:0;t.leci||(!r&&M===" "&&t.wiek<2.4&&c>3&&t.y>-.02&&t.vy<=0?(t.y=0,t.vy=0):t.vy-=17*s),t.y+=t.vy*s,S&&t.y<.3&&(t.vy+=(.3-t.y)*60*s+17*s,t.vy*=1-6*s,t.spada=!1),t.y<v&&(t.y>-.42||!t.spada)&&(t.vy<-3&&n.push("plask"),t.y=0,t.vy=0,t.spada=!1),v<0&&t.y<-.02&&(t.spada=!0),t.spada&&v===0&&t.y>-.42&&(t.y=0,t.vy=0,t.spada=!1),c=Math.hypot(t.vx,t.vz);let R=r&&a>.06?e.x:t.vx,b=r&&a>.06?e.z:t.vz;if(c>(r?.4:2)||r&&a>.06){let L=Math.atan2(b,R)-t.a;t.a+=Math.atan2(Math.sin(L),Math.cos(L))*(1-Math.exp(-s*11))}let x=Math.cos(t.a),w=Math.sin(t.a),D=Ue(t.w),I=1+Math.min(.55,c*.035);for(let L=0;L<Ee;L++){let F=t.p[L],k=di[L],y=t.nac&&(L===1||L===7),E=k[0]*D*I,C=k[1]*D/Math.sqrt(I)*(1+.05*Math.sin(t.t*2.1+L*1.7)),P=k[4],U=1.15*Math.sqrt(P),N=t.x+x*E-w*C,B=t.z+w*E+x*C;if(t.nac){let{gx:W,gz:K,dx:ot,dz:ft,e:at}=t.nac,dt=.03*Math.sin(t.t*38)*at;if(y){let Gt=-.62+.22*at+dt;N+=(W+ot*Gt-N)*at,B+=(K+ft*Gt-B)*at}else{let Gt=(N-t.x)*ot+(B-t.z)*ft,Ot=N-t.x-Gt*ot,Qt=B-t.z-Gt*ft,ie=1+.35*at;N=t.x+ot*(Gt*(1-.22*at)+dt)+Ot*ie,B=t.z+ft*(Gt*(1-.22*at)+dt)+Qt*ie}}if(t.podmuch?.e>.01){let{a:W,b:K,e:ot,mala:ft}=t.podmuch,at=(N-t.x)*W+(B-t.z)*K,dt=N-t.x-at*W,Gt=B-t.z-at*K,Ot=Math.sin(t.t*(ft?47:31)+L*2.3)*ot,Qt=ft?at*(1-.68*ot)+.05*ot+.04*Ot:at*(1+(at>0?.6:-.22)*ot)+(at>0?.06:.015)*Ot,ie=1+(ft?.85:-.1*(at>0))*ot;N=t.x+W*Qt+dt*ie,B=t.z+K*Qt+Gt*ie}let q=Math.min(1,.45+c*.035);F.vx+=(P*(N-F.x)-U*(F.vx-t.vx*q))*s,F.vz+=(P*(B-F.z)-U*(F.vz-t.vz*q))*s,F.x+=F.vx*s,F.z+=F.vz*s,!t.leci&&t.y>-.5&&this.zderz(F,Math.min(k[3]*D,.2)*.8,y?1:t.m,0),F.vb+=(P*(t.y-F.b)-U*(F.vb-t.vy*.8))*s,F.b+=F.vb*s,F.b<0&&t.y>-.02&&(F.b=0,F.vb=0);let X=this.pole(F.x,F.z)==="=";F.g+=((X?1:0)-F.g)*(1-Math.exp(-s*(X?24:8)));let it=t.y<.05&&t.vy===0?0:t.y>.1?.001:0;F.q+=(it-F.q)*s*9}for(let[L,F,k]of av){let y=t.p[L],E=t.p[F],C=(di[L][3]+di[F][3])*D*k,P=y.x-E.x,U=y.z-E.z,N=Math.hypot(P,U);N>C&&(y.x=E.x+P/N*C,y.z=E.z+U/N*C,y.vx=E.vx,y.vz=E.vz)}}zarwij(t,e){let n=Math.round(t.x-this.x0),s=Math.round(t.z),r=this.kruche.find(a=>a.i===n&&a.j===s&&a.brak<=0);if(r&&(r.brak=3,this.map[s][n]=" ",t.zapad=!0,e.push("trzask",{gruz:[this.x0+n,s],vx:t.vx*.3,vz:t.vz*.3})),t.zapad){t.spada=!0;let a=Math.exp(-Ql*9);t.vx*=a,t.vz*=a}}rozbij(t,e,n,s){let r=[[t,e]];for(;r.length;){let[a,o]=r.pop();if(this.znak(a,o)==="X"){this.map[o][a]=".",s.push({gruz:[this.x0+a,o],vx:n.vx,vz:n.vz});for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]])r.push([a+l,o+c])}}}takt(t,e=!1){let n=[];if(this.meta)return n;if(this.k++,this.martwa>0)return this.martwa-=1/Wt,this.martwa<=0&&this.wroc(),n;for(let l in this.moc)this.moc[l]=Math.max(0,this.moc[l]-1/Wt);this.kr.length===1&&(this.moc.m=0),this.prom(),this.razem=this.suma,this.celuje=e,e&&(t={x:0,z:0}),this.przecisnij(t)&&n.push("przecisk"),this.pz?.u>0?t={x:0,z:0}:this.wlot&&(t=this.wlot),this.k%5===0&&this.namierz();for(let l of this.kr)for(let c=0;c<ji;c++)this.krok(l,l===this.wyb?t:{x:0,z:0},n);for(let l of this.duchy)if(!l.nic&&l!==this.pz?.przod){l.znika-=1/Wt,l.x+=(l.do.x-l.x)*.35,l.z+=(l.do.z-l.z)*.35,l.y=l.do.y,l.vx=l.do.vx,l.vz=l.do.vz;for(let c of l.p)c.x+=(l.do.x-c.x)*.3,c.z+=(l.do.z-c.z)*.3,c.b+=(l.do.y-c.b)*.3}this.duchy=this.duchy.filter(l=>l.znika>0||this.strugi.includes(l)||l===this.pz?.przod||l===this.szyjka&&!l.koniec),this.szyjka?.pek&&this.szyjka.krok(1/Wt);for(let l of this.kr){let c=l===this.wyb||l.wraca?0:1;l.bar+=Math.max(-1/Wt/.3,Math.min(1/Wt/.3,c-l.bar))}for(let l=0;l<this.kr.length;l++)for(let c=l+1;c<this.kr.length;c++){let h=this.kr[l],u=this.kr[c],d=(Ue(h.m)+Ue(u.m))*.42,f=Math.hypot(h.x-u.x,h.z-u.z),g=Jf(h,u),_=this.osobno.get(g);if(_!==void 0)if(this.k-_>cv*Wt||this.k-_>22&&f>d+.15||this.moc.m>0||h.wraca||u.wraca)this.osobno.delete(g);else continue;f<d&&[h,u].every(p=>p===this.wyb||p.zal&&Math.hypot(p.vx,p.vz)<lv||p.wraca||this.moc.m>0||h!==this.wyb&&u!==this.wyb)&&this.pole(this.wyb.x,this.wyb.z)!=="="&&Math.abs(h.y-u.y)<.7&&!h.spada&&!u.spada&&(this.sklej(h,u),n.push("sklejone"),c=this.kr.length)}for(let l of this.kruche){if(l.brak>0){l.brak-=1/Wt,l.brak<=0&&(l.t=0,this.map[l.j][l.i]="%");continue}let c=this.wyb,h=c.m>Yf&&!c.spada?Math.hypot(Math.max(0,Math.abs(c.x-this.x0-l.i)-.5),Math.max(0,Math.abs(c.z-l.j)-.5)):9;l.t+=(ys(1.25-h/1.3,0,1)-l.t)*.16}let s=this.wyb;for(let l of this.kr)l!==s&&(l.wiek+=1/Wt,l.y<-3&&(l.wraca=!0,l.zapad=!1));if(s.y<-5)return n.push("spadla"),this.upadki++,this.kr.splice(this.kr.indexOf(s),1),this.martwa=.45,n;let r=l=>Sa[l[0]]+l.slice(1);for(let l in this.poj){let c=this.poj[l];if(this.wolne[l]&&Math.hypot(s.x-c.x,s.z-c.z)>1&&(this.wolne[l]=!1),!this.oo)for(let u of[...this.kr]){let d=Math.min(this.prog[l]-this.wlane[l],u===s?u.m-1:u.m);if(this.bliska&&u===s&&d<=0&&this.wlane[l]&&!this.wolne[l]&&!u.spada&&u.y<.1&&Math.hypot(u.x-c.x,u.z-c.z)<=.5&&(u.m+=this.wlane[l],this.wlane[l]=0,this.wolne[l]=!0,this.chlust(c,!1),n.push("plyta")),d<=0||u.leci||u.wraca||u.spada||u.y>.1||u===s&&this.wolne[l]||Math.hypot(u.x-c.x,u.z-c.z)>.5)continue;if(this.wlane[l]+=d,u.m-=d,n.push("plyta"),this.bliska&&u===s){this.wolne[l]=!0,this.chlust(c,!0);continue}let f=new un(u.x,u.z,d,u.a);f.p.forEach((g,_)=>Object.assign(g,u.p[_])),f.znika=.25,f.do=c,this.duchy.push(f),u.m||this.kr.splice(this.kr.indexOf(u),1)}this.trzyma[l]=this.wlane[l]>=this.prog[l];let h=this.rowki[l];h&&(h.ile=ys(h.ile+(this.trzyma[l]?11:-16)/Wt/(h.pkt.length-1),0,1)),this.brama(r(l),h?h.ile===1:this.trzyma[l])}this.lejStrugi();for(let l in this.dzwony)Sa[l[0]]&&this.brama(r(l),this.dzwony[l]);this.brama("G",!!(this.dzwony[3]&&this.dzwony[4]&&this.dzwony[5]));let a=this.k/Wt%jf<jf/2;this.brama("T",a),this.brama("U",!a);for(let l of this.rzeczy){if(l.brak>0){l.brak-=1/Wt;continue}for(let c of this.kr)if(Math.hypot(c.x-l.x,c.z-l.z)<.38+zn(c.m)&&c.y<1&&(l.co==="*"?this.suma<Ta:c===this.wyb&&(l.co!=="m"||this.kr.length>1||Object.values(this.wlane).some(h=>h)))){if(l.brak=l.co==="*"?1e9:qf[l.co]+1,l.co==="*"?c.m++:this.moc[l.co]=qf[l.co],l.co==="m")for(let h in this.poj)this.oproznij(h);n.push(l.co==="*"?"kropelka":"moc");break}}let o=this.pole(s.x,s.z);if(o==="."&&s.y>-.01&&(this.grunt={x:Math.round(s.x-this.x0)+this.x0,z:Math.round(s.z)}),o==="c"&&s.y<.6&&this.pkt.z!==s.z){let l=Math.round(s.z);Math.hypot(s.x-this.pkt.x,l-this.pkt.z)>3&&(this.pkt={x:Math.round(s.x-this.x0)+this.x0,z:l},n.push("punkt"))}return o==="M"&&s.y<.6&&(this.meta=!0,n.push("meta")),n}chlust(t,e){let n=new sr(++wa);Object.assign(n,{o:t,wlewa:e,zostalo:.3,y:-.5}),this.strugi.push(n),this.duchy.push(n)}lejStrugi(){let t=this.wyb;for(let e of this.strugi){let n=[e.o.x,-.3,e.o.z],s=[t.x,.25*Ue(t.m),t.z];e.wlewa?e.ustaw(s,n):e.ustaw(n,s),e.zostalo-=1/Wt,e.zostalo<=0&&!e.pek&&(e.pek=.001),e.krok(1/Wt)}this.strugi=this.strugi.filter(e=>!e.koniec)}droga2(t){let e=Sa[t[0]]+t.slice(1),n=this.poj[t],s=Math.round(n.x-this.x0);if(!(e in this.bramy))return null;let r=[[0,s,n.z,-1,null]],a=new Set;for(;r.length;){r.sort((f,g)=>f[0]-g[0]);let o=r.shift(),[l,c,h,u]=o,d=[c,h,u].join();if(!a.has(d)){if(a.add(d),this.znak(c,h)===e){let f=[];for(let g=o;g;g=g[4])f.unshift([g[1],g[2]]);return f}[[0,1],[1,0],[0,-1],[-1,0]].forEach(([f,g],_)=>{let p=this.znak(c+f,h+g);(p===e||".=c".includes(p))&&r.push([l+1+(u>=0&&u!==_?.4:0),c+f,h+g,_,o])})}}return null}get suma(){return this.kr.reduce((t,e)=>t+e.m,0)+Object.values(this.wlane).reduce((t,e)=>t+e,0)}brama(t,e){if(!(t in this.bramy))return;let n=this.bramy[t];this.bramy[t]=ys(n+(e?3:-2)/Wt,0,1),!e&&n>=.6&&this.kr.some(s=>this.pole(s.x,s.z)===t)&&(this.bramy[t]=n)}wroc(){let t=ee[this.tor].komora?this.grunt:this.pkt;this.wyb=new un(t.x,t.z,this.wyb.m),this.kr.unshift(this.wyb);for(let e in this.moc)this.moc[e]=0;this.wyb.w=.3,this.osobno.clear(),this.martwa=0}sklej(t,e){let n=t===this.wyb||e!==this.wyb&&t.m>=e.m,[s,r]=n?[t,e]:[e,t],a=s.m+r.m,o=r.m/a;s.vx=tc(s.vx,r.vx,o),s.vz=tc(s.vz,r.vz,o),s.m=a,s!==this.wyb&&(s.zal=Math.min(s.zal,r.zal),s.wraca=s.wraca&&r.wraca),r.znika=.25,r.do=s,this.kr.splice(this.kr.indexOf(r),1),this.duchy.push(r)}podziel(t={x:0,z:0},e=null,n=null){let s=this.wyb;if(this.meta||this.martwa>0||!this.kr.length||s.spada||this.pz?.u>0)return"nie";if(s.m<2)return"mala";let r=Math.hypot(t.x,t.z),a=Math.hypot(s.vx,s.vz),o=e!==null?e:r>.15?Math.atan2(t.z,t.x):a>.8?Math.atan2(s.vz,s.vx):s.a,l=this.strzaly();if(this.kr.length+l.n>Qe)return"duzo";let c=s.vx,h=s.vz;for(let u=0;u<l.n;u++){let d=o+(u?(u===1?-1:1)*nu:0),f=e!==null&&!u?d:this.celuj(d,l.m),g=f??d,_=Math.cos(g),p=Math.sin(g),m=l.m,M=f===null?null:n&&!u?n.slice():this.droga(g,m).pkt.slice(1),S=new un(s.x+_*.1,s.z+p*.1,m,g);S.szyna=M,S.y=s.y,S.vy=s.vy,S.w=m*.3,S.p.forEach((b,x)=>{b.x=s.p[x].x,b.z=s.p[x].z,b.b=s.p[x].b});let v=Math.max(9.5,c*_+h*p+6.5);S.vx=f===null?c+_*6.5:_*v,S.vz=f===null?h+p*6.5:p*v,s.m-=m;let R=Math.min(5,5*m/s.m);s.vx-=_*R,s.vz-=p*R,this.kr.push(S);for(let b of this.kr)b!==S&&Math.hypot(b.x-s.x,b.z-s.z)<1.2&&this.osobno.set(Jf(b,S),this.k)}return this.podzialy++,null}droga(t,e){let n=this.wyb,s=zn(e),r=.1,a=n.x,o=n.z,l=Math.cos(t),c=Math.sin(t),h=0,u=0,d=!1,f=[[a,o]],g=p=>(f.push([a,o]),{pkt:f,cel:p||(d?"=":!1),szcz:d,odb:h+u}),_=(p,m)=>{let M=this.pole(p,m);return this.twarde(M,e)?M:null};for(let p=0;p<28;p+=r){let m=_(a+l*r+Math.sign(l)*s,o),M=_(a,o+c*r+Math.sign(c)*s),S=m||M;if(S){if(S in this.dzwony&&!this.dzwony[S])return g(S);if(h++)return g(!1);f.push([a,o]),m&&(l*=-Wf),M&&(c*=-Wf);let I=Math.hypot(l,c);l/=I,c/=I}let v=Math.round(a-this.x0),R=Math.round(o),b=Kl[this.znak(v,R)],x=b&&b.strona(a-this.x0-v,o-R);if(a+=l*r,o+=c*r,b&&x*b.strona(a-this.x0-v,o-R)<0&&([l,c]=b.odbij(l,c),f.push([a,o]),a+=l*r,o+=c*r,++u>5))return g(!1);let w=this.pole(a,o),D=Math.hypot(a-this.x0-Math.round(a-this.x0),o-Math.round(o))<.25;if(p>.8&&D&&(ba[w[0]]&&w!==this.pole(n.x,n.z)||$l(w)))return g(w);if(p>.8&&D&&w==="="&&e<=2&&(d=!0),w==="O"||Jl[w])return g(!1)}return g(!1)}celuj(t,e){let n=this.wyb,s=[Math.round(t*40),e,Math.round(n.x*20),Math.round(n.z*20),this.k>>3].join();if(this.pam?.kl===s)return this.pam.a;let r=l=>(this.pam={kl:s,a:l},l),a=null;for(let l=0;l<=30;l++)for(let c of l?[1,-1]:[1]){let h=t+c*l*.02,u=this.droga(h,e);u.cel&&(!a||!u.odb&&a.odb)&&(u.odb||l<16)&&(a={a:h,odb:u.odb})}if(!a)return r(null);let o=l=>{let c=a.a;for(let h=1;h<12;h++){let u=a.a+l*h*.02,d=this.droga(u,e);if(!d.cel||d.odb!==a.odb)break;c=u}return c};return r((o(1)+o(-1))/2)}przecisnij(t){let e=this.wyb,n=Math.hypot(t.x,t.z),s=null;if(e.m>ar&&e.y>-.05&&!e.leci&&this.kr.length<Qe)for(let[b,x,w]of this.szczeliny){let D=this.x0+b,I=w?Math.sign(D-e.x):0,L=w?0:Math.sign(x-e.z),F=Math.abs(w?e.x-D:e.z-x),k=w?x-e.z:D-e.x;Math.abs(k)<.75&&F<1.05+zn(e.m)&&n>.15&&t.x*I+t.z*L>.5*n&&(s={gx:D,gz:x,dx:I,dz:L,odl:F,bok:k,os:w})}this.wlot=s&&{x:s.dx*n,z:s.dz*n};let r=this.pz,a=()=>{this.duchy=this.duchy.filter(b=>b!==this.szyjka&&b!==r?.przod),this.szyjka=null,r&&(r.przod=null)};r&&e!==r.tyl&&(a(),r.tyl.nac=null,r.tyl.ubytek=0,r=this.pz=null);let o=s&&s.odl<=.64+zn(e.m)&&Math.abs(s.bok)<.2;if(s&&!(r?.u>0)&&(s.os?e.vz=s.bok*9:e.vx=s.bok*9),!r){if(e.nac=null,e.ubytek=0,!o)return!1;r=this.pz={...s,tyl:e,t:0,u:0}}let l=s&&s.gx===r.gx&&s.gz===r.gz&&(o||r.u>0);if(r.t=ys(r.t+(l?.35+.65*Math.min(1,n):-2)/Wt/ov,0,1),!r.t)return a(),this.pz=null,e.nac=null,e.ubytek=0,!1;let{gx:c,gz:h,dx:u,dz:d}=r,f=Math.max(0,(r.t-.15)/.85),g=r.u=.5*f+.5*hn(f);if(e.nac={gx:c,gz:h,dx:u,dz:d,e:hn(r.t/.15)*(1-hn((g-.3)/.7))},e.ubytek=ar*g,!g)return r.przod&&a(),r.byl=!1,!1;r.przod||(r.przod=new un(c,h,ar,Math.atan2(d,u)),this.szyjka=new rr(++wa),this.duchy.push(r.przod,this.szyjka));{let b=.62+zn(e.m),x=c-u*b,w=h-d*b;e.vx=(x-e.x)*9,e.vz=(w-e.z)*9,e.a+=Math.atan2(Math.sin(r.przod.a-e.a),Math.cos(r.przod.a-e.a))*.15}let _=r.przod,p=-.34+1.28*Math.pow(g,.8),m=c+u*p,M=h+d*p,S=r.byl?(m-_.x)*Wt:0,v=r.byl?(M-_.z)*Wt:0;r.byl=!0,_.x=m,_.z=M,_.t+=1/Wt,_.w=Math.max(.02,ar*g);let R=Ue(_.w);return _.p.forEach((b,x)=>{let w=di[x],D=w[0]*R,I=w[1]*R*(1+.05*Math.sin(_.t*2.1+x*1.7));b.x=m+u*D-d*I,b.z=M+d*D+u*I,b.vx=S,b.vz=v,b.b=b.vb=0,b.g=1-hn((Math.abs(p+D)-.42)/.3)}),this.szyjka.ustaw(c,h,u,d,-.54,Math.max(-.5,p-.68*R),g),r.t<1?!1:(this.duchy.splice(this.duchy.indexOf(_),1),this.szyjka.pek=.001,this.pz=null,e.nac=null,e.ubytek=0,e.m-=ar,e.zal=0,e.odb=1,e.wiek=9,e.vx=-u*1.3,e.vz=-d*1.3,_.vx=u*1.8,_.vz=d*1.8,this.kr.push(_),this.wyb=_,this.podzialy++,!0)}namierz(){let t=this.wyb;if(!t||t.m<2||t.spada){this.cel=null;return}let e=Math.hypot(t.vx,t.vz),n=e>.8?Math.atan2(t.vz,t.vx):t.a,s=this.pole(t.x,t.z),r=[],a=(c,h)=>{if(!h.cel||h.cel==="="||h.cel in this.poj&&(this.bliska||this.trzyma[h.cel]||h.cel===s))return;let u=h.pkt.at(-1),d=Math.abs(Math.atan2(Math.sin(c-n),Math.cos(c-n))),f=h.cel+Math.round(u[0])+","+Math.round(u[1]);r.push({a:c,kl:f,...h,x:u[0],z:u[1],o:d+Math.hypot(u[0]-t.x,u[1]-t.z)*.06+h.odb*.7-(this.cel?.kl===f?.2:0)})};this.katy||=new Map,this.map.forEach((c,h)=>c.forEach((u,d)=>{if(u in this.poj&&!this.trzyma[u]||u in this.dzwony&&!this.dzwony[u]||ba[u[0]]&&u!==s){let f=Math.atan2(h-t.z,this.x0+d-t.x),g=this.droga(f,1);g.odb||a(f,g)}}));for(let c=0;c<10;c++){this.nKat=((this.nKat||0)+1)%120;let h=this.nKat*Math.PI/60,u=this.droga(h,1);u.cel&&u.odb?this.katy.set(this.nKat,h):this.katy.delete(this.nKat)}let o=r.length;for(let c of this.katy.values())if(!o||Math.abs(Math.atan2(Math.sin(c-n),Math.cos(c-n)))<.6){let h=this.droga(c,1);h.odb&&a(c,h)}let l=this.cel;if(!r.length&&l?.odb)for(let c=0;c<24&&!r.length;c++)for(let h of[1,-1]){let u=l.a+h*c*.02,d=this.droga(u,1);if(d.cel===l.cel){a(u,d);break}}if(this.cel=r.sort((c,h)=>c.o-h.o)[0]||null,this.cel?.odb){let c=this.celuj(this.cel.a,1),h=c!==null&&this.droga(c,1);h&&h.cel===this.cel.cel&&Object.assign(this.cel,{a:c,pkt:h.pkt,x:h.pkt.at(-1)[0],z:h.pkt.at(-1)[1]})}this.cel&&(this.ostCel={cel:this.cel,k:this.k})}strzel(t){this.namierz();let e=this.ostCel,n=this.wyb;return!this.cel&&e&&this.k-e.k<40&&!this.dzwony[e.cel.cel]&&!this.trzyma[e.cel.cel]&&Math.hypot(n.x-e.cel.pkt[0][0],n.z-e.cel.pkt[0][1])<.4?this.podziel(t,e.cel.a,e.cel.pkt):this.cel?this.podziel(t,this.cel.a):this.podziel(t)}odloz(t=1){let e=this.wyb;if(this.meta||this.martwa>0||!this.kr.length||e.spada||this.pz?.u>0)return"nie";if(e.m<2)return"mala";let n=ys(Math.round(t),1,e.m-1),s=new un(e.x,e.z,n,e.a);return s.y=e.y,s.w=n*.5,s.wiek=9,s.p.forEach((r,a)=>{r.x=e.p[a].x,r.z=e.p[a].z,r.b=e.p[a].b}),e.m-=n,this.kr.push(s),this.podzialy++,null}oproznij(t){let e=this.wlane[t];if(!e||this.bliska&&!(this.moc.m>0))return!1;let n=this.poj[t],s=new un(n.x,n.z,e);return s.w=e*.4,s.zal=1,s.wraca=!0,this.wlane[t]=0,this.wolne[t]=!0,this.kr.push(s),!0}wolaj(t){return!this.bliska&&t!==this.wyb&&!t.wraca?(t.wraca=!0,t.szyna=null,!0):!1}strzaly(){let t=this.wyb.m;return{n:this.moc.y>0?Math.min(3,t-1):1,m:1}}},Kf=(i,t)=>1+Math.floor(Math.max(0,i-.1)/.42)%Math.max(1,t);function $f(i,t=new Float32Array(ec)){if(i.nic)return i.nic.forEach((s,r)=>t.set(s,r*5)),t.set([i.x,i.y,i.z,0,0,i.id,0],Ee*5),t;let e=Ue(i.w)*Math.cbrt(i.znika>0?i.znika/.25:1);for(let s=0;s<Ee;s++){let r=i.p[s],a=di[s],o=s*5,l=a[3]*e,c=tc(l,Math.min(l,.13),r.g);t[o]=r.x,t[o+1]=r.b+tc(a[2]*e,Math.min(a[2]*e,.13),r.g),t[o+2]=r.z,t[o+3]=Math.max(.004,c),t[o+4]=Math.max(.004,c*(1-Math.min(.18,Math.hypot(r.vx,r.vz)*.016)))}let n=Ee*5;return t[n]=i.x,t[n+1]=i.y,t[n+2]=i.z,t[n+3]=i.a,t[n+4]=e,t[n+5]=i.id,t[n+6]=i.bar,t}var we=2,mv=.62,gv=.85,Qf=" /\\",iu=Qf+"u",nc={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},Aa="ikjl",xv=i=>{let t=[];for(let e=0;e<i.length-1;e++){let n=i[e-1]||i[e],s=i[e],r=i[e+1],a=i[e+2]||r;for(let o=0;o<8;o++){let l=o/8;t.push([0,1].map(c=>.5*(2*s[c]+(r[c]-n[c])*l+(2*n[c]-5*s[c]+4*r[c]-a[c])*l*l+(3*s[c]-n[c]-3*r[c]+a[c])*l*l*l)))}}return t.push(i.at(-1)),t},ic=class extends qi{constructor(t){super(t),this.oo=!0,this.bliska=!0,this.lapie={},this.naMecie={duza:!1,mala:!1},this.klapy={},this.finisz=null,this.pomin={};{let n=a=>{let o=this.map.flatMap((l,c)=>l.flatMap((h,u)=>h===a?[[u,c]]:[]));return o.length?[0,1].map(l=>(Math.min(...o.map(c=>c[l]))+Math.max(...o.map(c=>c[l])))/2):null},s=n("M")||[-99,-99],r=n("n");this.osobne=!!r,this.pierscien={duza:{x:this.x0+s[0]-(r?0:.45),z:s[1]},mala:{x:this.x0+(r?r[0]:s[0]+.55),z:(r||s)[1]}}}this.odcinki={};let e=new Set;this.map.forEach((n,s)=>n.forEach((r,a)=>{if(!/^[A-GW]$/.test(r)||e.has(a+","+s))return;let o=this.odcinki[r]||=[],l=o.length?r+(o.length+1):r,c=[[a,s]];o.push(l),e.add(a+","+s);for(let[h,u]of c)for(let[d,f]of[[1,0],[-1,0],[0,1],[0,-1]])this.znak(h+d,u+f)===r&&!e.has(h+d+","+(u+f))&&(e.add(h+d+","+(u+f)),c.push([h+d,u+f]));for(let[h,u]of c)this.map[u][h]=l;this.bramy[l]=0})),this.dociska={},this.otwarta=Object.fromEntries(Object.values(this.odcinki).flat().map(n=>[n,!1])),this.rynny=(ee[t].rynny||[]).map(n=>({wlot:n[0],pkt:xv(n).map(([s,r])=>[this.x0+s,r])})),this.map.forEach((n,s)=>n.forEach((r,a)=>{if(r!=="Q")return;let o=this.znak(a,s+1)==="Q",l="Q"+Object.keys(this.klapy).length,c=0;for(;this.znak(a+(o?0:c),s+(o?c:0))==="Q";)this.map[s+(o?c:0)][a+(o?0:c)]=l,c++;this.klapy[l]={os:o,dl:c,x:this.x0+a+(o?0:(c-1)/2),z:s+(o?(c-1)/2:0),kat:0,vk:0,kier:1,otw:!1,trzyma:!1}}))}get suma(){return this.kr.reduce((t,e)=>t+e.m,0)}namierz(){this.cel=this.kr.length===1&&!this.pz&&this.martwa<=0?this.rzut():null}pusto(t,e){return Qf.includes(this.znak(t,e))&&!this.kruche.some(n=>n.i===t&&n.j===e)}rzut(t=this.wyb.a){let e=this.wyb,n=Math.round(e.x-this.x0),s=Math.round(e.z),r=Math.cos(t),a=Math.sin(t);if(e.spada||e.m<=we||Aa.includes(this.znak(n,s)))return null;for(let[o,l]of Math.abs(r)>Math.abs(a)?[[Math.sign(r),0],[0,Math.sign(a)]]:[[0,Math.sign(a)],[Math.sign(r),0]]){if(r*o+a*l<.5||!this.pusto(n+o,s+l)||(o?(n+o/2-e.x+this.x0)*o:(s+l/2-e.z)*l)>.75)continue;let c=[[e.x,e.z]],h=Math.atan2(l,o),u=n+o,d=s+l;for(let g=0;g<40&&this.pusto(u,d);g++){let _=this.znak(u,d);_!==" "&&(c.push([this.x0+u,d]),[o,l]=_==="/"?[-l,-o]:[l,o]),u+=o,d+=l}let f=this.znak(u,d);if(!(f===" "||f==="="||Aa.includes(f)||f==="r"||f[0]==="Q"||this.twarde(f,we)))return c.push([this.x0+u,d]),{x:this.x0+u,z:d,pkt:c,kat:h}}return null}twarde(t,e){return super.twarde(t,e)||this.otwarta?.[t]===!1||!this.wPowietrzu&&!!t&&iu.includes(t)||t==="r"&&e>we||t in(this.klapy||{})&&e<=we&&!this.klapy[t].otw}zderz(t,e,n,s,r){if(this.wRynnie)return;if(r&&!t.szyna&&!t.spada&&this.kruche.some(o=>o.brak>0&&o.i===Math.round(t.x-this.x0)&&o.j===Math.round(t.z))){t.zapad=t.spada=!0;return}let a=this.wPowietrzu;this.wPowietrzu||=!r,super.zderz(t,e,n,s,r),this.wPowietrzu=a}powiew(t){let e=this.pole(t.x,t.z),n=nc[e]?1:0,s=t.m<=we;if(!n&&s)for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=this.pole(t.x+a*.45,t.z+o*.45),c=nc[l];c&&c[0]===-a&&c[1]===-o&&(e=l,n=.7)}(t.szyna||t.spada)&&(n=0);let r=t.podmuch||={a:0,b:0,e:0};n&&([r.a,r.b]=nc[e]),r.mala=s,r.e+=(n-r.e)*(1-Math.exp(-(n>r.e?14:6)/Wt/ji)),r.sila=n}krok(t,e,n){this.powiew(t),this.wPowietrzu=!!t.szyna||t.spada||t.wraca||t.y>.1;let s=t.szyna;this.wRynnie=!!(t.rynna||t.zsuw),super.krok(t,s?{x:0,z:0}:e,n),this.wPowietrzu=this.wRynnie=!1;{let r=t.podmuch,a=-(e.x*r.a+e.z*r.b);if(r.sila&&!r.mala&&!s&&t===this.wyb&&!this.pz&&a>.1){let o=(-Math.min(1,a)*3.4-(t.vx*r.a+t.vz*r.b))*(1-Math.exp(-70/Wt/ji));t.vx+=o*r.a,t.vz+=o*r.b}}if(s)if(t.spada=t.zapad=!1,t.vy=0,t.szyna)t.droga+=Math.hypot(t.vx,t.vz)/Wt/ji,t.y=t.zsuw?0:t.rynna?gv*Math.max(0,Math.min(1,t.droga/.8,(t.daleko-t.droga)/.8)):(t.hop?.42:.8)*Math.sin(Math.PI*Math.min(1,t.droga/t.daleko));else{t.wiek=9,t.y=0;let r=t.hop?.8:.12,a=t.zsuw;t.vx*=r,t.vz*=r,t.hop=t.rynna=t.zsuw=!1,t.szV=0,a||n.push("przecisk")}}hopka(t){let e=this.wyb,n=Math.hypot(t.x,t.z);if(e.m>we||e.szyna||e.wraca||e.spada||this.pz||n<.3)return;let s=Math.abs(t.x)>Math.abs(t.z),r=s?Math.sign(t.x):0,a=s?0:Math.sign(t.z),o=Math.round(e.x-this.x0),l=Math.round(e.z);if(this.znak(o+r,l+a)!=="u"||.5-(s?(e.x-this.x0-o)*r:(e.z-l)*a)>zn(e.m)+.06)return;let c=this.znak(o+2*r,l+2*a),[h,u]=nc[c]||[0,0];if(this.twarde(c,e.m)||h*r+u*a<0)return;let d=_=>Math.max(-.3,Math.min(.3,_)),f=this.x0+o+(s?1.9*r:d(e.x-this.x0-o)),g=l+(s?d(e.z-l):1.9*a);Object.assign(e,{szyna:[[f,g]],szV:5.5,hop:!0,wiek:0,droga:0,daleko:Math.hypot(f-e.x,g-e.z)})}rynna(){let t=this.wyb;if(t.m>we||t.szyna||t.wraca||t.spada||this.pz)return;let e=this.rynny.find(s=>Math.hypot(t.x-this.x0-s.wlot[0],t.z-s.wlot[1])<.42);if(!e)return;let n=[[t.x,t.z],...e.pkt.slice(1)];Object.assign(t,{szyna:n.slice(1),szV:9,rynna:!0,wiek:0,droga:0,daleko:n.slice(1).reduce((s,r,a)=>s+Math.hypot(r[0]-n[a][0],r[1]-n[a][1]),0)}),this.zdarz="rynna"}brama(t,e){for(let n of this.odcinki?.[t]||[]){let s=this.kr.filter(o=>o.y>-.1&&!o.spada&&this.pole(o.x,o.z)===n),r=this.dociska[n]=!e&&this.otwarta[n]&&s.some(o=>o.m>we),a=this.bramy[n];if(this.bramy[n]=r?Math.max(.86+.014*Math.sin(this.k*.85),a-2/Wt):Math.max(0,Math.min(1,a+(e?3:-2)/Wt)),this.otwarta[n]=e?this.otwarta[n]||this.bramy[n]>=.97:r,!this.otwarta[n])for(let o of s)o.m<=we&&!o.szyna&&this.zsun(o,n)}}zsun(t,e){let n=Math.round(t.x-this.x0),s=Math.round(t.z),r=t.x-this.x0-n,a=t.z-s,o=[[1,0],[-1,0],[0,1],[0,-1]].filter(([u,d])=>{let f=this.znak(n+u,s+d);return f!==e&&!iu.includes(f)&&!this.twarde(f,we)}).sort((u,d)=>d[0]*r+d[1]*a-u[0]*r-u[1]*a);if(!o.length)return;let[l,c]=o[0],h=u=>Math.max(-.2,Math.min(.2,u));Object.assign(t,{szyna:[[this.x0+n+(l?l*.86:h(r)),s+(c?c*.86:h(a))]],szV:6,zsuw:!0,wiek:0,droga:0,daleko:1})}sprezyny(){for(let t in this.klapy){let e=this.klapy[t],n=a=>{let o=e.os?a.x-e.x:a.z-e.z,l=e.os?a.z-e.z:a.x-e.x;return Math.abs(l)<e.dl/2+.3?o:9},s=0;e.otw=!1,e.trzyma=!1;for(let a of this.kr){let o=n(a);if(!(a.spada||a.wraca))if(a.m>we){if(Math.abs(o)>.9&&o*e.kier<0||Math.abs(o)>1.45)continue;Math.abs(e.kat)<.25&&Math.abs(o)>.2&&(e.kier=o>0?-1:1),Math.abs(o)<=.5||o*e.kier>0&&e.kat>.9?(e.otw=!0,s=1.38,a!==this.wyb&&(e.trzyma=!0)):o*e.kier<0&&(s=Math.max(s,1.38*(.9-Math.abs(o))/.4))}else Math.abs(o)<.8&&Math.hypot(a.vx,a.vz)>.5&&!a.szyna&&e.kat<.1&&(e.kier=o>0?-1:1,s=Math.max(s,.05+.05*Math.sin(this.k*.8)))}if(!e.otw){for(let a of this.kr)if(a.m<=we&&!a.szyna&&this.znak(Math.round(a.x-this.x0),Math.round(a.z))===t){e.otw=!0,s=Math.max(s,.7);let o=Math.round(a.x-this.x0),l=Math.round(a.z),c=d=>!this.twarde(this.znak(o+(e.os?d:0),l+(e.os?0:d)),a.m),h=Math.sign(e.os?a.x-e.x:a.z-e.z)||1,u=c(h)?h:-h;e.os?(a.vx=u*4.5,a.vz=0):(a.vz=u*4.5,a.vx=0)}}let r=1/Wt;e.vk+=((s-e.kat)*(s?420:160)-e.vk*(s?34:9))*r,e.kat+=e.vk*r,e.kat<0&&(e.kat=-e.kat*.5,e.vk*=-.45)}}wroc(){this.grunt=this.wyb.grunt||this.grunt,super.wroc()}get stan(){return this.kr.length<2?"cala":this.wyb.m>we?"duza":"mala"}guzik(t={x:0,z:0}){let e=this.wyb;if(this.pz&&"gx"in this.pz&&!(this.pz.u>0)&&(this.pz=null,e.nac=null),this.meta||this.finisz||this.martwa>0||e.spada||this.pz)return"nie";if(this.kr.length>1){let a=this.kr.find(o=>o!==e);return a.wraca||a.spada||e.szyna?"nie":(e.odb=a.odb=1,this.wyb=a,this.pole(a.x,a.z)==="."&&(this.grunt={x:Math.round(a.x-this.x0)+this.x0,z:Math.round(a.z)}),null)}if(Aa.includes(this.pole(e.x,e.z)))return"nie";let n=this.rzut(Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a);if(n)return this.pz={tyl:e,t:0,u:0,kat:n.kat,przod:null,lot:n},this.cel=null,null;let s=Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a,r=null;for(let a=0;a<=12&&r===null;a++)for(let o of[1,-1])r===null&&this.miejsce(s+o*a*Math.PI/12)&&(r=s+o*a*Math.PI/12);return r===null?"nie":(this.pz={tyl:e,t:0,u:0,kat:r,przod:null},null)}miejsce(t,e=we,n=this.wyb){let s=Math.cos(t),r=Math.sin(t);return[.5,.85,1.2,1.5].every(a=>[-.2,0,.2].every(o=>{let l=this.pole(n.x+s*a-r*o,n.z+r*a+s*o);return!iu.includes(l)&&l!=="="&&l!=="r"&&!Aa.includes(l)&&!this.twarde(l,e)&&!(e>we&&l==="%")}))}przecisnij(t){if(this.wlot=null,this.kr.length===1&&!this.finisz&&("gx"in(this.pz||{})||!this.pz&&!Aa.includes(this.pole(this.wyb.x,this.wyb.z))))return super.przecisnij(t);let e=this.wyb,n=this.pz;for(let _ of this.kr)_.ubytek=0;if(!n)return!1;if(e!==n.tyl||e.spada)return this.duchy=this.duchy.filter(_=>_!==n.przod&&_!==this.szyjka),this.pz=null,!1;n.t=Math.min(1,n.t+1/Wt/mv);let s=n.u=.5*n.t+.5*hn(n.t),r=n.przod||=new un(e.x,e.z,we,n.kat);this.duchy.includes(r)||(this.szyjka=new rr(r.id+.5),this.duchy.push(r,this.szyjka));let a=n.kot;e.ubytek=we*s,a?.duza?(e.vx=(a.x-e.x)*8,e.vz=(a.z-e.z)*8):a||(e.vx*=.75,e.vz*=.75),e.a+=Math.atan2(Math.sin(n.kat-e.a),Math.cos(n.kat-e.a))*.12;let o=Math.cos(n.kat),l=Math.sin(n.kat),c=.3+.92*Math.pow(s,.85),h=e.x+o*c,u=e.z+l*c;if(a&&!a.duza){let _=1-hn(Math.min(1,n.t*2.5));h=a.x+(n.x0-a.x)*_,u=a.z+(n.z0-a.z)*_,e.vx=(h-o*c-e.x)*22,e.vz=(u-l*c-e.z)*22;let p=Math.hypot(h-e.x,u-e.z);p>.15&&(o=(h-e.x)/p,l=(u-e.z)/p),c=Math.max(.3,p)}let d=n.byl?(h-r.x)*Wt:0,f=n.byl?(u-r.z)*Wt:0;n.byl=!0,r.x=h,r.z=u,r.t+=1/Wt,r.w=Math.max(.02,we*s);let g=Ue(r.w);if(r.p.forEach((_,p)=>{let m=di[p],M=m[0]*g,S=m[1]*g*(1+.05*Math.sin(r.t*2.1+p*1.7));Object.assign(_,{x:h+o*M-l*S,z:u+l*M+o*S,vx:d,vz:f,b:0,vb:0,g:0})}),this.szyjka.ustaw(e.x,e.z,o,l,.34,Math.max(.36,c-.68*g),s),n.t<1)return!1;if(this.duchy.splice(this.duchy.indexOf(r),1),this.szyjka.pek=.001,this.pz=null,r.wiek=n.lot?0:9,n.lot){let _=[[r.x,r.z],...n.lot.pkt.slice(1)];r.szyna=_.slice(1),r.droga=0,r.daleko=_.slice(1).reduce((p,m,M)=>p+Math.hypot(m[0]-_[M][0],m[1]-_[M][1]),0)}return e.ubytek=0,e.m-=we,e.zal=0,e.odb=1,e.wiek=9,e.vx=-o*1.5,e.vz=-l*1.5,r.vx=o*2.2,r.vz=l*2.2,this.kr.push(r),this.podzialy++,a&&!a.duza?(e.wiek=0,r.vx=r.vz=0,e.vx=-o*2.5,e.vz=-l*2.5):this.wyb=r,!0}napelnij(t){let e=this.wyb;for(let n in this.poj){let s=this.poj[n];this.pomin[n]&&(this.kr.length>1||Math.hypot(e.x-s.x,e.z-s.z)>1.1)&&(this.pomin[n]=!1)}if(!(this.kr.length>1||e.m<we*2||this.finisz||e.spada||e.y>.05||this.pz&&(!("gx"in this.pz)||this.pz.u>0)))for(let n in this.poj){let s=this.poj[n];if(this.pomin[n]||Math.hypot(e.x-s.x,e.z-s.z)>.34)continue;let r=this.prog[n]>we,a=Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a,o=null;for(let l=0;l<=12&&o===null;l++)for(let c of[1,-1])o===null&&this.miejsce(a+c*l*Math.PI/12,r?we:e.m-we,s)&&(o=a+c*l*Math.PI/12);if(o===null)return;e.nac=null,this.pz={tyl:e,t:0,u:0,kat:r?o:o+Math.PI,przod:null,kot:{x:s.x,z:s.z,duza:r},x0:e.x,z0:e.z};return}}sklej(t,e){for(let n in this.poj){let s=this.poj[n];Math.min(Math.hypot(t.x-s.x,t.z-s.z),Math.hypot(e.x-s.x,e.z-s.z))<1.1&&(this.pomin[n]=!0)}(t===this.wyb||e===this.wyb)&&(this.wyb=t.m>=e.m?t:e,this.wyb.wraca=!1),super.sklej(t,e)}pasuje(t,e){let n=this.poj[e];return(this.prog[e]>we?t.m>=this.prog[e]:t.m<=we)&&!t.leci&&!t.wraca&&!t.spada&&!t.szyna&&t.y<.1&&Math.hypot(t.x-n.x,t.z-n.z)<.42}ulozSie(){let t=this.finisz;t.t+=1/Wt,this.kr.length>1&&this.osobno.set(this.kr.map(n=>n.id).sort((n,s)=>n-s).join(),this.k);let e=!this.pz;for(let n of this.kr){if(this.pz)break;this.doPierscienia(n,6,4)>.07&&(e=!1)}return e&&this.kr.length===1&&!t.podzial&&(t.podzial=!0,e=!1,this.finisz=null,this.miejsce(0)&&(this.guzik({x:1,z:0}),t.spokoj=0),this.finisz=t),t.spokoj=e?t.spokoj+1/Wt:0,t.spokoj>.5||t.t>4}doPierscienia(t,e,n){let s=this.pierscien[t.m>we?"duza":"mala"],r=s.x-t.x,a=s.z-t.z,o=Math.hypot(r,a)||1e-6,l=Math.min(n,o*e);return t.vx=r/o*l,t.vz=a/o*l,o}takt(t,e){let n=!1;this.finisz&&!this.meta&&(t={x:0,z:0},n=this.ulozSie());let s=Math.hypot(t.x,t.z)<.12;for(let o in this.poj){let l=this.poj[o],c=this.kr.find(h=>this.pasuje(h,o));this.wlane[o]=c?this.prog[o]:0,this.lapie[o]=c,c&&(c!==this.wyb||s)&&(c.vx=(l.x-c.x)*7,c.vz=(l.z-c.z)*7)}for(let o of this.kr)if(!o.spada&&!o.szyna&&o.y>-.01&&this.pole(o.x,o.z)==="."&&(o.grunt={x:Math.round(o.x-this.x0)+this.x0,z:Math.round(o.z)}),o!==this.wyb&&o.y<-2){let l=new un((o.grunt||this.grunt).x,(o.grunt||this.grunt).z,o.m,o.a);l.w=.3,l.grunt=o.grunt,l.bar=1,l.wiek=9,this.kr[this.kr.indexOf(o)]=l}this.martwa||(this.napelnij(t),this.hopka(t),this.rynna(),this.sprezyny());let r=super.takt(t,e);this.zdarz&&(r.push(this.zdarz),this.zdarz=null);for(let o in this.poj){let l=this.lapie[o];l&&!this.pz&&this.kr.includes(l)&&(l.ubytek=l.m*.4)}let a=o=>this.pole(o.x,o.z)===(this.osobne&&o.m<=we?"n":"M")&&o.y<.6&&!(this.osobne&&o.m>=8);if(this.naMecie={duza:this.kr.some(o=>o.m>we&&a(o)),mala:this.kr.some(o=>(o.m<=we||o.m>=8)&&a(o))},this.meta=n,r=r.filter(o=>o!=="meta"),n)r.push("meta");else if(!this.finisz){if(this.naMecie.duza&&this.naMecie.mala&&!this.martwa&&!this.pz)this.finisz={t:0,spokoj:0},r.push("plyta");else if(!this.pz)for(let o of this.kr)a(o)&&(o!==this.wyb||s)&&this.doPierscienia(o,4,2)}return r}};var or=i=>Math.round(i*Wt),_s={x:0,z:0};function*Kt(i){for(let t=0;t<or(i);t++)yield{we:_s}}function*ue(i,t,e,n=.62){yield*su("joy",.22);let s=i.wyb;for(let r=0;r<or(4);r++){let a=i.x0+t-s.x,o=e-s.z,l=Math.hypot(a,o);if(l<.16||i.wyb!==s)break;let c=Math.min(n,l*1.1+.12)/l;yield{we:{x:a*c,z:o*c},cel:"joy",dotyk:!0,na:[i.x0+t,e]}}yield{we:_s,cel:"joy"}}function*qe(i,t,e,n=()=>!1,s=.75){yield*su("joy",.22);for(let r=0;r<or(e)&&!n();r++)yield{we:{x:i*s,z:t*s},cel:"joy",dotyk:!0};yield{we:_s,cel:"joy"}}function*su(i,t){for(let e=0;e<or(t);e++)yield{we:_s,cel:i}}function*je(i,t=.45){yield*su("oo",.42),i.guzik(_s);for(let e=0;e<or(.2);e++)yield{we:_s,cel:"oo",dotyk:!0};for(let e=0;e<or(t);e++)yield{we:_s,cel:"oo"}}var Kn=i=>i.kr.find(t=>t.m>2),Fn=i=>i.kr.find(t=>t.m<=2),tp=(i,t,e,n)=>!!t&&Math.abs(t.x-i.x0-e)<.8&&Math.abs(t.z-n)<.8;function yv(i,t,e,n,s){let r=(l,c,h)=>{for(let u of l.p)u.x+=c-l.x,u.z+=h-l.z;l.x=c,l.z=h},a=i.wyb,o=new un(i.x0+n,s,2);a.m=a.w=6,o.wiek=9,i.kr.push(o),r(a,i.x0+t,e),i.wyb=a}var sc=[{id:"ruch",plansza:"Start",klawisze:!0,mapa:["#######","#.....#","#.....#","#.....#","#.....#","#S....#","#######"],*graj(i){yield*Kt(.4),i.klaw=!0,yield*qe(1,0,2,()=>i.wyb.x-i.x0>4.6),yield*Kt(.3),yield*qe(0,-1,1.2,()=>i.wyb.z<3.2),yield*Kt(.4),i.klaw=!1,yield*ue(i,1,3),yield*Kt(.3),yield*ue(i,4,1),yield*Kt(.7)},po:i=>i.wyb.m===8&&tp(i,i.wyb,4,1)},{id:"zamek",plansza:"Kłódka",mapa:["#######","#.....#","#.....#","##DDD##","#.....#","#..S.1#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,.8),yield*ue(i,3,5),yield*qe(1,0,1.5,()=>i.dzwony[1]),yield*Kt(.7),yield*ue(i,3,5),yield*ue(i,3,1),yield*Kt(.7)},po:i=>i.dzwony[1]&&i.wyb.z<2},{id:"podzial",plansza:"Na dwoje",klawisze:!0,mapa:["#########","#.......#","#.......#","#.S.....#","#.......#","#.......#","#########"],*graj(i){yield*Kt(.4),yield*ue(i,4,3),yield*je(i,.5),yield*ue(i,6,1),yield*je(i,.3),yield*ue(i,3,5),yield*ue(i,6,1.1),yield*Kt(.7)},po:(i,t)=>t.dwie&&i.kr.length===1},{id:"gniazdo",plansza:"Gniazdo",wagi:{a:2},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#..S..#","#a....#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,.9),yield*ue(i,2,5),yield*qe(-.7,.7,1.2,()=>i.pz),yield*Kt(1.1),yield*ue(i,3,4.6),yield*ue(i,3,1),yield*Kt(.7)},po:i=>tp(i,Kn(i),3,1)&&i.trzyma.a},{id:"szczelina",plansza:"Szpara",mapa:["#######","#.....#","#.....#","###=###","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,3,()=>i.kr.length>1),yield*ue(i,4,1),yield*je(i,.2),yield*qe(0,-1,1.1),yield*Kt(.5)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>3.4},{id:"rozmiar",plansza:"Zamiana",wagi:{a:6},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#a..S.#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*je(i,.4),yield*ue(i,1,5),yield*Kt(.7),yield*ue(i,2,6),yield*ue(i,4,6,.5),yield*je(i,.2),yield*ue(i,1,5),yield*Kt(.7),yield*je(i,.2),yield*ue(i,4,4.4),yield*ue(i,4,1),yield*Kt(.6)},po:i=>Fn(i)?.z<2&&i.trzyma.a},{id:"hopka",plansza:"Hopka",mapa:["#######","#.....#","#.....#","#uuuuu#","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,1),yield*je(i,.4),yield*qe(0,-1,2,()=>Fn(i)?.z<1.8),yield*Kt(.9)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>3.4},{id:"rzut",plansza:"Rzut",mapa:["#######","#.....#","#.....#","#     #","#     #","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,1.3),yield*Kt(.5),yield*je(i,.9),yield*ue(i,4,1),yield*Kt(.6)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>4.4},{id:"krucha",plansza:"Przekładaniec",mapa:["#######","#.....#","#%%%%%#","#%%%%%#","#.....#","#..S..#","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,1.4,()=>i.wyb.spada,.6),yield*Kt(1.4),yield*je(i,.4),yield*ue(i,5,4),yield*ue(i,5,1),yield*Kt(.7)},po:(i,t)=>t.upadek&&Fn(i)?.z<1.5&&Kn(i).z>3.4},{id:"drzwi",plansza:"Odźwierny",mapa:["#######","#.....#","#.....#","##QQQ##","#.....#","#.S...#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*je(i,.4),yield*ue(i,4,4.6),yield*qe(0,-1,.8),yield*je(i,.1),yield*ue(i,2,3),yield*je(i,.1),yield*ue(i,4,1),yield*Kt(.7)},po:i=>Fn(i)?.z<2&&Math.abs(Kn(i).z-3)<.6},{id:"odbojnia",plansza:"Odbojnia",mapa:["#######","#/  ..#","# ##..#","# #####","#..####","#..####","#S.####","#######"],*graj(i){yield*Kt(.3),yield*qe(0,-1,1.2),yield*Kt(.5),yield*je(i,1.1),yield*ue(i,5,2),yield*Kt(.5)},po:i=>Fn(i)?.x-i.x0>3.4&&Kn(i).z>3.4},{id:"docisk",plansza:"Ciężar",wagi:{a:2},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#.....#","#S...a#","#######"],*graj(i){yv(i,2,4.9,5,6),yield*Kt(.7),yield*ue(i,2,3,.5),yield*Kt(.4),yield*je(i,.3),yield*ue(i,4,5,.5),yield*Kt(.6),yield*ue(i,4,1),yield*Kt(.3),yield*je(i,.2),yield*ue(i,2,1),yield*Kt(.7)},po:(i,t)=>t.brama&&Fn(i)?.z<2&&Kn(i).z<2&&i.bramy.A<.1},{id:"wiatr",plansza:"Pod wiatr",mapa:["#######","#.....#","#.....#","#kkkkk#","#kkkkk#","#.....#","#..S..#","#######"],*graj(i){yield*Kt(.4),yield*je(i,.3),yield*ue(i,5,5.6),yield*qe(0,-1,1.5),yield*je(i,.1),yield*ue(i,2,5.4),yield*qe(0,-1,3,()=>Kn(i).z<1.6,.9),yield*Kt(.7)},po:i=>Kn(i).z<2.5&&Fn(i)?.z>4},{id:"rynna",plansza:"Pinball",rynny:[[[5,5],[5,4],[5,3],[4,2],[2,2]]],mapa:["#######","#.....#","#.....#","#######","#######","#....r#","#.S...#","#.....#","#######"],*graj(i){yield*Kt(.3),yield*je(i,.4),yield*ue(i,4,5),yield*qe(1,0,1.2,()=>Fn(i)?.szyna),yield*Kt(1.6),yield*ue(i,3,1),yield*Kt(.5)},po:i=>Fn(i)?.z<2.6&&Kn(i).z>4},{id:"klodki",plansza:"Każdemu kłódka",mapa:["#######","#.....#","##GGG##","#.....#","#3...5#","#..S..#","#..4..#","#######"],*graj(i){let t=function*(e,n,s){yield*qe(e,n,1.6,()=>i.dzwony[s]),yield*Kt(.35)};yield*Kt(.3),yield*ue(i,3,4),yield*t(-1,0,3),yield*t(1,0,5),yield*ue(i,3,4),yield*t(0,1,4),yield*Kt(.3),yield*ue(i,3,1),yield*Kt(.6)},po:i=>i.wyb.z<1.6}];sc.forEach((i,t)=>{i.nr=-1-t,ee[i.nr]={nazwa:"scenka "+i.id,oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,scenka:!0,wagi:i.wagi||{},rynny:i.rynny,napisy:[],mapa:i.mapa}});var ru=i=>sc.filter(t=>t.plansza===ee[i]?.nazwa),_v={"=":"szczelina",a:"gniazdo",b:"gniazdo",d:"gniazdo",u:"hopka"," ":"rzut","%":"krucha",Q:"drzwi","/":"odbojnia","\\":"odbojnia",i:"wiatr",j:"wiatr",k:"wiatr",l:"wiatr",1:"zamek",3:"klodki",r:"rynna"};function ep(i){let t=ee[i],e=ru(i),n=new Set([...t.mapa.join("")].map(o=>_v[o])),s=ee.filter(o=>o.oo),r=o=>s.indexOf(t)>=s.findIndex(l=>l.nazwa===o);Object.values(t.wagi||{}).some(o=>o>2)&&n.add("rozmiar"),n.has("gniazdo")&&r("Ciężar")&&n.add("docisk");let a=sc.filter(o=>n.has(o.id));return e.length?e:a.length?a:[sc[0]]}var ip="rtec-uwagi",vv=15e4,np=i=>Math.round(i*100)/100,ou=i=>({x:Math.round(i.x*20)/20,z:Math.round(i.z*20)/20}),Ea=class{constructor(t,e){this.tor=t,this.proba=e,this.kroki=[],this.dl=0}krok(t){let e=this.kroki.at(-1);e&&e[0]!=="o"&&e[1]===t.x&&e[2]===t.z?e[0]++:this.dodaj([1,t.x,t.z])}przycisk(t){this.dodaj(["o",t.x,t.z])}dodaj(t){if(this.dl>vv){this.uciety=!0;return}this.kroki.push(t),this.dl+=14}};function sp(i,t,e){let n=ee[i.tor],s=r=>[Math.round(r.x-i.x0),Math.round(r.z)];return{tekst:e,plansza:n.nazwa,kiedy:new Date().toISOString(),sekunda:Math.round(i.k/60),proba:t.proba,ukonczona:!!i.meta,krople:i.kr.map(r=>({masa:r.m,pole:s(r).join(","),znak:i.znak(...s(r)),x:np(r.x-i.x0),z:np(r.z),sterowana:r===i.wyb})),bramy:Object.fromEntries(Object.entries(i.otwarta||{}).map(([r,a])=>[r,a?i.dociska?.[r]?"trzyma duża":"otwarta":"zamknięta"])),gniazda:Object.keys(i.trzyma).filter(r=>i.trzyma[r]).join(","),zamki:Object.keys(i.dzwony).filter(r=>i.dzwony[r]).join(","),upadki:i.upadki||0,mapa:n.mapa.join(`
`),kroki:JSON.stringify(t.kroki),uciety:!!t.uciety,ekran:`${innerWidth}x${innerHeight}`}}var ac=null,L1=(async()=>{try{ac=await window.claude?.use?.("db")||null}catch{ac=null}Sv()})(),au=()=>{try{return JSON.parse(localStorage.getItem(ip))||[]}catch{return rp}},rp=[],Mv=i=>{rp=i;try{localStorage.setItem(ip,JSON.stringify(i))}catch{}},rc=null;function Sv(){if(rc)return rc;let i=(async()=>{try{for(let t of au()){if(!ac)break;await ac.doc("uwagi/"+t.id).set(t.dane),Mv(au().filter(e=>e.id!==t.id))}}catch{}return au().length})();return rc=i,i.then(()=>{rc=null}),i}var bv="testy-4",wv=240,Tv=6,op="oo-testy-",Av=45e3*4,Ai=(i,t)=>{try{return JSON.parse(localStorage.getItem(op+i))??t}catch{return lp[i]??t}},Yi=(i,t)=>{lp[i]=t;try{localStorage.setItem(op+i,JSON.stringify(t))}catch{}},lp={},oc=()=>Math.random().toString(36).slice(2,8),Ev=Date.now().toString(36)+oc(),lu=()=>window.OO_ADRES||"",Ms=Ai("tester",null);Ms||Yi("tester",Ms={id:oc()+oc(),pseudonim:""});var cp=()=>Ms.pseudonim,hp=i=>{Ms.pseudonim=i.trim().slice(0,30),Yi("tester",Ms)},cu=()=>!Ai("start",0),up=()=>Yi("start",1),hu=Ai("licz",{}),cc=i=>hu[i]||={czas:0,proby:0,meta:!1},dp=(i,t)=>{let e=cc(i);return!e.meta&&(e.czas+t>=wv||e.proby>=Tv)},Ra=0,lc=0,uu=0,fp=i=>{Ra++,lc+=i,i>.034&&uu++},Rv=()=>matchMedia("(pointer:coarse)").matches?"telefon":"komputer";async function Cv(i){try{let t=new Response(new Blob([i]).stream().pipeThrough(new CompressionStream("deflate-raw"))),e=new Uint8Array(await t.arrayBuffer()),n="";for(let s=0;s<e.length;s+=8192)n+=String.fromCharCode(...e.subarray(s,s+8192));return"d:"+btoa(n)}catch{return"j:"+i}}var On=null;function pp(i,t){On&&!On.koniec&&du(On.g.tor===i.tor?"restart":"porzucona");let e=cc(ee[i.tor].nazwa);e.proby++,Yi("licz",hu),Ra=lc=uu=0,On={g:i,zapis:t,koniec:!1}}function du(i){if(!On||On.koniec)return;let{g:t}=On,e=cc(ee[t.tor].nazwa);e.czas+=Math.round(t.k/60),i==="meta"&&(e.meta=!0),On.koniec=!0,Yi("licz",hu),(t.k>60||i!=="porzucona")&&hc(i,{},!0)}function mp(){if(!On||On.koniec||On.g.k<60){vs(!0);return}hc("przerwa",{},!0)}function gp(i,t){hc("ocena",{plansza:i,...t})}function xp(i){return hc("uwaga",{tekst:i.slice(0,4e3)},!0),vs()}function hc(i,t,e=!1){let n=On,s=n?.g,r=s?ee[s.tor].nazwa:"",a=cc(r),o={id:Date.now().toString(36)+oc(),kiedy:new Date().toISOString(),wersja:bv,tester:Ms.id,pseudonim:Ms.pseudonim,sesja:Ev,co:i,plansza:r,sekundy:s?Math.round(s.k/60):0,razem:a.czas+(n&&!n.koniec?Math.round(s.k/60):0),proba:a.proby,podzialy:s?.podzialy||0,upadki:s?.upadki||0,klatki:lc?Math.round(Ra/lc):0,wolne:Ra?Math.round(uu/Ra*100):0,urzadzenie:Rv(),ekran:`${innerWidth}x${innerHeight}`,...t},l=Ai("kolejka",[]);if(l.push(o),Yi("kolejka",l),!e||!n){vs(document.hidden);return}let{krople:c,bramy:h,gniazda:u,zamki:d,kroki:f,uciety:g}=sp(s,n.zapis,"");document.hidden&&vs(!0),Cv(JSON.stringify({krople:c,bramy:h,gniazda:u,zamki:d,uciety:g,kroki:f})).then(_=>{if(_.length<=Av){let p=Ai("kolejka",[]),m=p.find(M=>M.id===o.id);m?m.przebieg=_:p.push({...o,przebieg:_}),Yi("kolejka",p)}vs(document.hidden)})}var ap=null;function vs(i=!1){if(!lu())return Promise.resolve(!1);if(i){let t=Ai("kolejka",[]).map(({przebieg:e,...n})=>n).slice(0,20);t.length&&navigator.sendBeacon?.(lu(),JSON.stringify(t))}return ap||=(async()=>{try{for(let t=0;t<40;t++){let e=Ai("kolejka",[]),n=[],s=0;for(let l of e){if(s+=JSON.stringify(l).length,n.length&&(s>18e4||n.length>=20))break;n.push(l)}if(!n.length)return!0;if(!(await(await fetch(lu(),{method:"POST",body:JSON.stringify(n),credentials:"omit"})).json()).ok)return!1;let o=new Map(n.map(l=>[l.id,!!l.przebieg]));Yi("kolejka",Ai("kolejka",[]).filter(l=>!o.has(l.id)||l.przebieg&&!o.get(l.id)))}return!1}catch{return!1}finally{setTimeout(()=>{ap=null})}})()}var fu=()=>Ai("kolejka",[]);var Ca=48,Iv="varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",zv=`
varying vec3 vW; uniform mat4 uVP; uniform vec3 bMin, bMax; uniform int uN; uniform vec4 uP[${Ca}]; uniform vec2 uH[${Ca}];
uniform vec3 uTint[${Qe}]; uniform vec3 uGlow[${Qe}]; uniform vec4 uE[${Qe}]; uniform vec4 uD[${Qe}]; uniform int uNE;
uniform sampler2D uFloor; uniform vec4 uFB; uniform float uPx; uniform float uDno;
const float K = 15.;
float ell(vec3 p, int i){ vec3 e = vec3(uP[i].w, uH[i].x, uP[i].w), q = p - uP[i].xyz; float a = length(q/e), b = length(q/(e*e)); return a*(a-1.)/max(b,1e-3); }
float map(vec3 p){ float s = 0.; for(int i=0;i<uN;i++) s += exp(-K*ell(p,i)); return -log(max(s,1e-20))/K; }
vec3 nor(vec3 p){ const vec2 k = vec2(1,-1); const float e = .004; return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e)); }
// odbijany świat: okno z księżycem, lampy, ściany ze złotą listwą
float box2(vec2 p, vec2 b, float s){ vec2 d = smoothstep(b+s, b-s, abs(p)); return d.x*d.y; }
vec3 niebo(vec3 r){
  vec3 c = mix(vec3(.16,.21,.36), vec3(.035,.05,.10), smoothstep(-.05,.75,r.y));
  c += vec3(.55,.36,.14)*smoothstep(.07,.0,abs(r.y-.18))*.28;
  vec3 w = normalize(vec3(-.62,.70,-.36)), u = normalize(cross(vec3(0,1,0),w)), v = cross(w,u); float d = dot(r,w);
  if(d>0.){ vec2 q = vec2(dot(r,u),dot(r,v))/d; float o = box2(q,vec2(.40,.52),.02); o *= smoothstep(.018,.034,abs(q.x))*smoothstep(.018,.034,abs(abs(q.y)-.18)); c += vec3(.62,.80,1.15)*3.4*o; }
  w = normalize(vec3(.72,.55,.42)); c += vec3(1.25,.72,.34)*(2.6*smoothstep(.972,.985,dot(r,w)) + .22*smoothstep(.7,1.,dot(r,w)));
  w = normalize(vec3(.15,.62,.80)); u = vec3(1,0,0); v = cross(w,u); d = dot(r,w); if(d>0.) c += vec3(.55,.68,1.)*1.1*box2(vec2(dot(r,u),dot(r,v))/d, vec2(.75,.07), .05);
  return c; }
vec3 swiat(vec3 p, vec3 r){
  vec3 s = niebo(r); if(r.y > -.015) return s;
  float t = max(p.y-uDno,0.) / -r.y; vec2 h = p.xz + r.xz*t, q = (h - uFB.xy)/uFB.zw; vec3 f = texture2D(uFloor, vec2(q.x, 1.-q.y)).rgb;
  float in1 = box2(q-.5, vec2(.5), .01); f = mix(vec3(.03,.05,.12), f, in1); return mix(f, niebo(vec3(r.x,.05,r.z)), smoothstep(3.,14.,t)) ; }
void main(){
  vec3 ro = cameraPosition, rd = normalize(vW - ro), iv = 1./rd, a = (bMin-ro)*iv, b = (bMax-ro)*iv, mn = min(a,b), mx = max(a,b);
  float t = max(max(mn.x,mn.y),mn.z), t1 = min(min(mx.x,mx.y),mx.z); bool hit = false; if(t1 < t) discard; float dm = 1e9, tm = t;
  for(int i=0;i<84;i++){ float d = map(ro+rd*t); if(d < .0018){ hit = true; break; } if(d < dm){ dm = d; tm = t; } t += max(d*.8,.0016); if(t > t1) break; }
  // piksel tuż obok krawędzi dostaje część krycia, więc brzeg jest gładki
  float al = 1.; if(!hit){ al = 1. - dm/(uPx*tm*1.3); if(al < .02) discard; t = tm; }
  vec3 p = ro+rd*t; if(p.y < bMin.y) discard; vec3 n = nor(p), r = reflect(rd,n);
  // czyja to ciecz: barwy mieszają się przy szyjce, gdy kopia się odrywa
  vec3 tint = vec3(0), glow = vec3(0); float s = 0.; for(int i=0;i<uN;i++){ float w = exp(-9.*ell(p,i)); int o = int(uH[i].y); s += w; tint += w*uTint[o]; glow += w*uGlow[o]; } tint /= s; glow /= s;
  float f = pow(1.-max(dot(-rd,n),0.),4.), ao = clamp(map(p+r*.22)/.20,0.,1.), ziemia = p.y < uDno ? 1. : smoothstep(0.,.16,p.y-uDno);
  vec3 c = swiat(p,r)*mix(tint,vec3(1.),f)*mix(.35,1.,ao)*mix(.45,1.,ziemia);
  c += glow*(.012+.40*f);
  for(int i=0;i<uNE;i++){ // oko: pierścień i źrenica zatopione w powierzchni
    vec3 q = (p-uE[i].xyz)/vec3(1.,uD[i].w,1.); float l = length(q); if(l < uE[i].w*1.9){ float an = acos(clamp(dot(q/l,normalize(uD[i].xyz)),-1.,1.)); vec3 g = uGlow[i];
      float cz = smoothstep(.56,.50,an), pi = smoothstep(.055,0.,abs(an-.52)), zr = smoothstep(.15,.11,an); c = mix(c, niebo(r)*.18+vec3(.002,.004,.008), cz); c += g*(6.5*pi+7.*zr+.55*exp(-6.*abs(an-.52))); } }
  gl_FragColor = vec4(c,al);
  vec4 cp = uVP*vec4(p,1.); gl_FragDepth = clamp(cp.z/cp.w*.5+.5,0.,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ss=[{t:new Vt(1.12,1.16,1.2),g:new Vt(.05,.75,1)},{t:new Vt(.8,.58,1.25),g:new Vt(.34,.12,1)}],uc=class{constructor(t,e){let n=this.fb=new ve(0,0,1,1);this.box=[];let s=new Se(1,1,1);for(let r=0;r<Qe;r++){let a={uVP:{value:new ge},bMin:{value:new V},bMax:{value:new V},uN:{value:0},uP:{value:Array.from({length:Ca},()=>new ve)},uH:{value:Array.from({length:Ca},()=>new ut)},uTint:{value:Array.from({length:Qe},()=>new Vt)},uGlow:{value:Array.from({length:Qe},()=>new Vt)},uE:{value:Array.from({length:Qe},()=>new ve)},uD:{value:Array.from({length:Qe},()=>new ve)},uNE:{value:0},uFloor:{value:e},uFB:{value:n},uPx:{value:.001},uDno:{value:0}},o=new Tt(s,new Un({uniforms:a,vertexShader:Iv,fragmentShader:zv,side:$e,transparent:!0}));o.frustumCulled=!1,o.visible=!1,t.add(o);let l=Array.from({length:Ee},()=>{let c=new Tt(Lv,Dv);return c.castShadow=!0,t.add(c),c});this.box.push({m:o,u:a,cien:l})}}ustaw(t,e,n,s){let r=new ge().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a=Ee*5;this.box.forEach((o,l)=>{let c=t[l];if(o.m.visible=!!c,o.cien.forEach(p=>{p.visible=!!c}),!c)return;let h=o.u,u=h.bMin.value.set(1e9,1e9,1e9),d=h.bMax.value.set(-1e9,-1e9,-1e9),f=.13;h.uVP.value.copy(r),h.uPx.value=n;for(let p=0;p<Ee;p++){let m=p*5,M=c[m+3]+f,S=c[m+4]+f;u.x=Math.min(u.x,c[m]-M),u.y=Math.min(u.y,c[m+1]-S),u.z=Math.min(u.z,c[m+2]-M),d.x=Math.max(d.x,c[m]+M),d.y=Math.max(d.y,c[m+1]+S),d.z=Math.max(d.z,c[m+2]+M),o.cien[p].position.set(c[m],c[m+1],c[m+2]),o.cien[p].scale.set(c[m+3],c[m+4],c[m+3])}s?h.uDno.value=s(c):(h.uDno.value=0,c[a+1]>-.02&&(u.y=Math.max(u.y,0))),o.m.position.addVectors(u,d).multiplyScalar(.5),o.m.scale.subVectors(d,u);let g=0,_=new Set;for(let p of[l,...t.keys()]){if(_.has(p)&&p===l)continue;let m=t[p];for(let M=0;M<Ee&&g<Ca;M++){let S=M*5,v=m[S+3]+.25;m[S]+v<u.x||m[S]-v>d.x||m[S+2]+v<u.z||m[S+2]-v>d.z||(h.uP.value[g].set(m[S],m[S+1],m[S+2],m[S+3]),h.uH.value[g].set(m[S+4],p),g++,_.add(p))}}h.uN.value=g,h.uNE.value=t.length,t.forEach((p,m)=>{let M=p[a+6];h.uTint.value[m].lerpColors(Ss[0].t,Ss[1].t,M),h.uGlow.value[m].lerpColors(Ss[0].g,Ss[1].g,M);let S=p[a+3];h.uE.value[m].set((p[0]+p[5])/2,(p[1]+p[6])/2,(p[2]+p[7])/2,_.has(m)?.48*p[a+4]*(1-M):0),h.uD.value[m].set(Math.cos(S)*.62,.8,Math.sin(S)*.62,Math.max(Math.min(1,p[4]/p[3]),.38))})})}},Lv=new vn(1,14,10),Dv=new Je({colorWrite:!1,depthWrite:!1});var pu={m:16738936,h:16758087,t:16742958,f:9433343,y:12033023},lr={"/":Math.PI/4,"\\":-Math.PI/4},dn=.52,Ri={A:3532464,B:16740264,C:16747100,D:16758087,E:13037134,G:12033023,W:16769126,T:16743004,U:6080767},Pa={a:"A",b:"B",d:"C",1:"D",2:"E",3:"G",4:"G",5:"G",w:"W"};function Zi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Si(n);return s.colorSpace=Ye,s.anisotropy=8,s}var yp=i=>"#"+i.toString(16).padStart(6,"0"),Ei=(i,t=i)=>new ln(i,t).rotateX(-Math.PI/2),_p=new ge,vp=new kn,Mp=new V(0,1,0),Sp=new V,bp=new V,$t=(i,t={})=>new Zs({color:i,roughness:.55,...t}),Ge=(i,t={})=>new Je({color:i,transparent:!0,depthWrite:!1,...t}),Nv=()=>{let i=Zi(128,128,t=>{t.lineWidth=17,t.lineJoin="round",t.lineCap="round";for(let e of[16,80])t.strokeStyle="#fff",t.beginPath(),t.moveTo(26,e+34),t.lineTo(64,e),t.lineTo(102,e+34),t.stroke()});return i.wrapT=cs,i};function wp(i){let t=new Pe,e=new Tt(new Se(.56,.2,.44),i),n=new Tt(new Rn(.18,.055,10,20,Math.PI),i),s=new Tt(new An(.07,16).rotateX(-Math.PI/2),new Je({color:1708096}));return e.position.set(0,.12,.12),n.rotation.x=-Math.PI/2,n.position.set(0,.12,-.08),s.position.set(0,.225,.12),e.castShadow=!0,t.add(e,n,s),t.userData.palak=n,t}var kv=()=>Zi(128,128,(i,t)=>{let e=i.createLinearGradient(0,0,40,t);e.addColorStop(0,"#f3f8ff"),e.addColorStop(.35,"#a9bad8"),e.addColorStop(.6,"#5d6d92"),e.addColorStop(1,"#cfdcf5"),i.fillStyle=e,i.fillRect(0,0,t,t),i.fillStyle="#ffffff";for(let[s,r]of[[34,30],[52,30],[34,46],[52,46]])i.fillRect(s,r,15,13);let n=i.createRadialGradient(64,64,46,64,64,64);n.addColorStop(0,"rgba(10,16,40,0)"),n.addColorStop(1,"rgba(10,16,40,.75)"),i.fillStyle=n,i.fillRect(0,0,t,t)}),Tp=i=>.47*Math.pow(i/8,.35),Ia=.55,Ap=(i,t)=>i*Math.pow(Math.max(0,1+t/Ia),.35),dc=class{constructor(t,e){this.g=e,this.o=new Pe,t.add(this.o),this.cz=0;let{W:n,H:s,x0:r}=e,a=Math.min(72,Math.floor(4096/Math.max(n,s))),o=(y,E)=>e.znak(y,E),l=[];for(let y=0;y<s;y++)for(let E=0;E<n;E++)l.push([o(E,y),E,y]);let c=77+e.tor,h=()=>(c=c*16807%2147483647)/2147483647,u=(y,E,C,P=!1)=>{if(!C.length)return null;let U=new Mi(y,E,C.length);return C.forEach(([N,B,q,X=0],it)=>U.setMatrixAt(it,_p.compose(Sp.set(N,B,q),vp.setFromAxisAngle(Mp,X),bp.set(1,1,1)))),U.castShadow=P,U.receiveShadow=!0,U.frustumCulled=!1,this.o.add(U),U},d=(y,E)=>[[0,-1],[0,1]].every(([C,P])=>!"#u".includes(o(y+C,E+P)[0]))?[0,.2,1,.6]:[.2,0,.6,1],f=Zi(n*a,s*a,y=>{for(let[C,P,U]of l){if(C===" "||C==="%"||C in lr)continue;let N=P*a,B=U*a,q=(P+U)%2;y.save(),y.beginPath(),y.rect(N,B,a,a),y.clip(),y.fillStyle=q?`hsl(220 22% ${34+h()*3}%)`:`hsl(222 28% ${27+h()*3}%)`,y.fillRect(N,B,a,a),y.strokeStyle="#8ea6d8";for(let X=0;X<3;X++){y.globalAlpha=.05+h()*.1,y.lineWidth=1+h()*1.6;let it=h()*6.3,W=N+h()*a,K=B+h()*a;y.beginPath(),y.moveTo(W,K);for(let ot=0;ot<9;ot++)it+=(h()-.5)*1.2,W+=Math.cos(it)*11,K+=Math.sin(it)*11,y.lineTo(W,K);y.stroke()}if(y.globalAlpha=1,(C==="M"||C==="n")&&e.oo)y.fillStyle="#0d2b2b",y.fillRect(N,B,a,a);else if(C==="M")for(let X=0;X<4;X++)for(let it=0;it<4;it++)y.fillStyle=(X+it)%2?"#f2f6ff":"#101a35",y.fillRect(N+X*a/4,B+it*a/4,a/4+1,a/4+1);if("^v<>".includes(C)&&(y.fillStyle="#063a52",y.fillRect(N,B,a,a)),C==="~"){y.fillStyle=q?"#a9dcf2":"#97cfea",y.fillRect(N,B,a,a),y.strokeStyle="#fff",y.globalAlpha=.55,y.lineWidth=3;for(let X=0;X<2;X++){let it=h()*a,W=h()*a;y.beginPath(),y.moveTo(N+it,B+W),y.lineTo(N+it+22,B+W-22),y.stroke()}y.globalAlpha=1}"ikjl".includes(C)&&(y.fillStyle="#2b4a68",y.fillRect(N,B,a,a)),C==="c"&&(y.fillStyle="#1b6a55",y.fillRect(N,B,a,a)),C==="="&&(y.fillStyle="#5a3a0a",y.fillRect(N,B,a,a)),y.restore(),y.strokeStyle="#0a1330",y.lineWidth=2,y.strokeRect(N,B,a,a)}let E=([C,P])=>[(C+.5)*a,(P+.5)*a];for(let C in e.rowki)for(let[P,U]of[["#a9bdea",.2],["#040713",.13]])y.strokeStyle=P,y.lineWidth=U*a,y.lineJoin="round",y.beginPath(),e.rowki[C].pkt.forEach((N,B)=>y[B?"lineTo":"moveTo"](...E(N))),y.stroke();for(let[C,P,U]of l)if(C==="u"){let[N,B,q,X]=d(P,U);y.fillStyle="#bcd6ff",y.fillRect((P+N-.05*(q<1))*a,(U+B-.05*(X<1))*a,(q+.1*(q<1))*a,(X+.1*(X<1))*a)}y.globalCompositeOperation="destination-out";for(let[C,P,U]of l)if(C==="u"){let[N,B,q,X]=d(P,U);y.fillRect((P+N)*a,(U+B)*a,q*a,X*a)}for(let[C,P,U]of l)"abdw".includes(C[0])&&(y.beginPath(),y.arc(...E([P,U]),Tp(e.prog[C])*a,0,7),y.fill());y.globalCompositeOperation="source-over",y.textAlign="center",y.textBaseline="middle",y.fillStyle="#dfe9ff",y.globalAlpha=.82;for(let[C,P,U]of ee[e.tor].napisy){let N=.56*a;do y.font=`700 ${N}px "Bricolage Grotesque", system-ui, sans-serif`,N-=1;while(y.measureText(U).width>(n-2.6)*a*(C?.62:1)&&N>18);y.lineWidth=7,y.lineJoin="round",y.strokeStyle="#101c40",y.strokeText(U,(C-r+.5)*a,(P+.5)*a),y.fillText(U,(C-r+.5)*a,(P+.5)*a)}}),g=new Tt(Ei(n,s),new Zs({map:f,roughness:.5,alphaTest:.5}));g.position.set(0,0,(s-1)/2),g.receiveShadow=!0,this.o.add(g);let _=[],p=[],m=[],M=y=>y===" "||y==="%"||y in lr;for(let[y,E,C]of l)if(!(y===" "||y==="%"||y in lr)){for(let[P,U]of[[1,0],[-1,0],[0,1],[0,-1]]){let N=o(E+P,C+U);M(N)&&_.push([r+E+P*.47,-.36,C+U*.47,P?Math.PI/2:0]),y==="#"&&N!=="#"&&m.push([r+E+P*.48,dn,C+U*.48,P?Math.PI/2:0])}y==="#"&&p.push([r+E,dn/2,C])}u(new Se(1,.7,.06),$t(2900598,{emissive:923704}),_),u(new Se(1,dn,1),$t(1847139,{roughness:.7}),p,!0),u(new Se(1,.05,.07),$t(9280708,{roughness:.5}),m);for(let[y,E,C]of l)if(y==="u"){let[P,U,N,B]=d(E,C),q=new Tt(Ei(N,B),Ge(330527,{transparent:!1}));q.position.set(r+E,-.5,C),this.o.add(q);let X=new Tt(new Se(N,.5,.04),$t(6128329,{emissive:1454175}));if(N<1){X.geometry=new Se(.04,.5,B),X.position.set(r+E-.3,-.26,C);let it=X.clone();it.position.x+=.6,this.o.add(it)}else X.position.set(r+E,-.26,C-.3);this.o.add(X)}this.drzwi=Object.values(e.klapy||{}).map(y=>{let E=y.dl/2,C=$t(14279410,{roughness:.3,metalness:.35,emissive:2766160}),P=$t(16747068,{emissive:9057536,emissiveIntensity:.7}),U=[-1,1].map(B=>{let q=new Pe,X=new Tt(new Se(E-.06,dn*.92,.24),C),it=new Tt(new Se(E-.06,.05,.1),P);X.position.set(-B*E/2,dn*.47,0),it.position.set(-B*E/2,dn*.95,0),X.castShadow=!0,q.add(X,it);for(let K=0;K<4;K++){let ot=new Tt(new Rn(.13,.035,8,20).rotateX(Math.PI/2),P);ot.position.y=.1+K*.15,q.add(ot)}let W=new Pe;return W.position.set(B*(E-.02),0,0),W.add(q),[B,q,W]}),N=new Pe;return U.forEach(B=>N.add(B[2])),y.os&&(N.rotation.y=Math.PI/2),N.position.set(y.x,0,y.z),this.o.add(N),[y,U,P]}),this.met=Ge(8257456,{opacity:.5});let S=l.filter(y=>y[0]==="M");for(let y of[l.filter(E=>E[0]==="M"),e.osobne?l.filter(E=>E[0]==="n"):[]]){let E=y.map(q=>q[1]),C=y.map(q=>q[2]),P=Math.min(...E),U=Math.max(...E),N=Math.min(...C),B=Math.max(...C);if(y.length)for(let[q,X,it,W]of[[U-P+1.16,.12,(P+U)/2,N-.5],[U-P+1.16,.12,(P+U)/2,B+.5],[.12,B-N+1,P-.52,(N+B)/2],[.12,B-N+1,U+.52,(N+B)/2]]){let K=new Tt(Ei(q,X),this.met);K.position.set(r+it,.02,W),this.o.add(K)}}this.pier=e.oo&&S.length?[["duza",.4],["mala",.2]].map(([y,E])=>{let C=Ge(5214080),P=new Tt(new Ke(E-.02,E+.075,48).rotateX(-Math.PI/2),C);return P.position.set(e.pierscien[y].x,.022,e.pierscien[y].z),this.o.add(P),[y,P,C]}):[];let v=Nv();this.st=v;let R={"^":0,"<":Math.PI/2,v:Math.PI,">":-Math.PI/2};u(Ei(.94),Ge(3528447,{map:v}),l.filter(y=>y[0]in R&&y[0]!==" ").map(([y,E,C])=>[r+E,.012,C,R[y]]));let b=l.filter(y=>y[0]==="o").map(([,y,E])=>[r+y,.02,E]);u(new on(.42,.46,.05,28),$t(8011248,{emissive:4855496}),b),this.skm=Ge(14271231),u(new Ke(.2,.3,32).rotateX(-Math.PI/2),this.skm,b.map(([y,,E])=>[y,.052,E]));let x={i:0,j:Math.PI/2,k:Math.PI,l:-Math.PI/2};this.wt=Zi(128,128,y=>{y.fillStyle="#fff";for(let[E,C,P]of[[18,10,60],[52,62,54],[84,4,44],[108,58,62]])y.globalAlpha=.85,y.beginPath(),y.roundRect(E,C,6,P,3),y.fill()}),this.wt.wrapT=cs,u(Ei(1),Ge(13496063,{map:this.wt,opacity:.6}),l.filter(y=>y[0]in x).map(([y,E,C])=>[r+E,.012,C,x[y]])),this.smugi=null;let w=e.oo?l.filter(y=>y[0]in x):[];if(w.length){let y={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},E=[];for(let[U,N,B]of w){let[q,X]=y[U];if(o(N-q,B-X)===U)continue;let it=1;for(;o(N+q*it,B+X*it)===U;)it++;for(let W=0;W<2+it*2;W++)E.push({x:r+N-q*.5,z:B-X*.5,a:q,b:X,dl:it,bok:((W*.618+N*.37+B*.53)%1-.5)*.92,f:(W*.381+N*.71+B*.29)%1,y:.1+.4*(W*.73%1),v:3.4+1.8*(W*.47%1)})}let C=new Se(1,.02,.045),P=new Mi(C,Ge(15399167,{opacity:.8}),E.length);P.frustumCulled=!1,this.o.add(P),this.smugi={l:E,siatka:P,d:new an}}this.odb=l.filter(y=>y[0]==="O").map(([,y,E])=>{let C=new Pe,P=new Tt(new on(.4,.44,.4,32),$t(16727930,{roughness:.3,emissive:9047864})),U=new Tt(new Rn(.4,.07,10,36).rotateX(Math.PI/2),$t(16773878,{emissive:6965845})),N=new Tt(new on(.22,.22,.05,28),$t(16773878,{emissive:6965845}));return P.position.y=.2,U.position.y=.3,N.position.y=.42,P.castShadow=!0,C.add(P,U,N),C.position.set(r+y,0,E),this.o.add(C),{i:y,j:E,q:C,t:0}}),this.por=Object.entries(e.portale).map(([y,[E,C]])=>{let P="()".includes(y[0])?16751164:5082623,U=new Pe;for(let[B,q]of[[.44,.07],[.28,.05]]){let X=new Tt(new Ke(B-q,B,6+30*(B>.3)).rotateX(-Math.PI/2),Ge(P));X.position.y=.02,U.add(X)}let N=new Tt(new An(.4,32).rotateX(-Math.PI/2),Ge(329492,{opacity:.85}));return N.position.y=.014,U.add(N),U.position.set(E,0,C),this.o.add(U),U}),this.odbojnie=[];for(let[y,E,C]of l)if(y in lr){let P=(dt,Gt)=>+(o(E+dt,C+Gt)==="#"),U=y==="/"?[[-1,-1],[1,1]]:[[1,-1],[-1,1]],N=U.map(([dt,Gt])=>P(dt,0)+P(0,Gt)),B=N[0]===N[1],[q,X]=U[N[1]>N[0]?1:0],it=new Pe,W=new js([[q,X],[-q,X],[q,-X]].map(([dt,Gt])=>new ut(dt*.46,-Gt*.46))),K=new ea(W,{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).rotateX(-Math.PI/2),ot=$t(16727930,{roughness:.3,emissive:9047864}),ft=$t(16774096,{roughness:.4,emissive:16760906,emissiveIntensity:.35});if(B){let dt=new Tt(new Se(1.15,.62,.16),ot);dt.position.y=.31,dt.rotation.y=lr[y],it.add(dt)}else{let dt=new Tt(K,ot);dt.castShadow=!0,it.add(dt)}let at=new Pe;at.rotation.y=lr[y];for(let dt of[.2,.46]){let Gt=new Tt(new Ws(.075,1.1,6,14).rotateZ(Math.PI/2),ft);Gt.position.y=dt,at.add(Gt)}for(let dt of[-.6,.6]){let Gt=new Tt(new on(.11,.11,.72,16),$t(16054271,{emissive:5593702}));Gt.position.set(dt,.32,0),at.add(Gt)}it.add(at),it.position.set(r+E,0,C),this.o.add(it),this.odbojnie.push({i:E,j:C,q:it,guma:at,gm:ft,m:ot,t:9,nx:-q*.707,nz:-X*.707})}this.rynny=(e.rynny||[]).map(y=>{let E=0,C=y.pkt.map((W,K)=>(K&&(E+=Math.hypot(W[0]-y.pkt[K-1][0],W[1]-y.pkt[K-1][1])),E)),P=y.pkt.map(([W,K],ot)=>new V(W,.04+.85*Math.max(0,Math.min(1,C[ot]/.8,(E-C[ot])/.8)),K)),U=$t(15265532,{roughness:.2,metalness:.5,emissive:3820144}),N=W=>new ia(new qs(P.map((K,ot)=>{let ft=P[Math.max(0,ot-1)],at=P[Math.min(P.length-1,ot+1)],dt=Math.hypot(at.x-ft.x,at.z-ft.z)||1;return new V(K.x-(at.z-ft.z)/dt*.2*W,K.y,K.z+(at.x-ft.x)/dt*.2*W)})),P.length*3,.032,8);for(let W of[-1,1]){let K=new Tt(N(W),U);K.castShadow=!0,this.o.add(K)}for(let W=4;W<P.length-3;W+=5){let K=P[W],ot=P[W-1],ft=P[W+1],at=new Tt(new Rn(.2,.026,8,18,Math.PI).rotateZ(Math.PI),U);at.position.copy(K),at.rotation.y=-Math.atan2(ft.z-ot.z,ft.x-ot.x)+Math.PI/2;let dt=new Tt(new on(.03,.03,K.y,8),U);dt.position.set(K.x,(K.y-.2)/2,K.z),this.o.add(at,dt)}let B=Ge(16754237,{opacity:.95}),q=new Tt(new Ke(.3,.43,36).rotateX(-Math.PI/2),B),X=P.at(-1),it=new Tt(new Ke(.22,.27,32).rotateX(-Math.PI/2),Ge(16754237,{opacity:.45}));return q.position.set(P[0].x,.025,P[0].z),it.position.set(X.x,.02,X.z),this.o.add(q,it),{szm:U,wm:B}});let D=Zi(128,128,y=>{y.lineCap="round",y.lineJoin="round";for(let[E,C]of[["#ff6a3c",11],["#1a0703",6]]){y.strokeStyle=E,y.lineWidth=C;for(let P of[[62,66,40,40,44,18,26,0],[62,66,92,48,100,22,128,14],[62,66,84,90,78,112,92,128],[62,66,34,82,22,106,0,112],[92,48,128,62],[34,82,0,66]]){y.beginPath(),y.moveTo(P[0],P[1]);for(let U=2;U<P.length;U+=2)y.lineTo(P[U],P[U+1]);y.stroke()}}}),I=$t(16777215,{roughness:.85,map:Zi(96,96,y=>{y.fillStyle="#d8b98a",y.fillRect(0,0,96,96),y.strokeStyle="#7a5530",y.lineWidth=3,y.strokeRect(2,2,92,92),y.beginPath();for(let E of[[10,0,34,30,28,58,50,96],[34,30,66,22,96,36],[28,58,0,70],[66,22,72,0],[46,80,78,66,96,78]]){y.moveTo(E[0],E[1]);for(let C=2;C<E.length;C+=2)y.lineTo(E[C],E[C+1])}y.stroke()})});this.kru=e.kruche.map(y=>{let E=new Tt(new Se(.96,.12,.96),I);E.position.set(r+y.i,-.06,y.j),E.receiveShadow=!0;let C=new Tt(Ei(.96),Ge(16777215,{map:D}));return C.position.y=.063,C.rotation.y=(y.i*3+y.j)%4*Math.PI/2,E.add(C),this.o.add(E),[y,E,C]}),this.pr=e.promy.map(y=>{let E=new Pe,C=new Tt(new Se(y.w,.3,y.h),$t(3116934)),P=new Tt(Ei(y.w-.3,y.h-.3),$t(5753272,{roughness:.4}));return C.position.y=-.155,P.position.y=.004,C.receiveShadow=P.receiveShadow=!0,E.add(C,P),this.o.add(E),[y,E]});for(let[y,E,C]of e.szczeliny){let P=new Pe;P.position.set(r+y,0,E),C||(P.rotation.y=Math.PI/2);let U=$t(2770329),N=$t(16758087,{emissive:10115584,emissiveIntensity:.8});for(let B of[-1,1]){let q=new Tt(new Se(1,dn,.28),U);q.position.set(0,dn/2,B*.36);let X=new Tt(new Ws(.05,.92,6,12).rotateZ(Math.PI/2),N);X.position.set(0,dn,B*.235),q.castShadow=X.castShadow=!0,P.add(q,X)}this.o.add(P)}this.bramy={},this.klucze=[];for(let[y,E,C]of l){if(y[0]in Ri){let U=Ri[y[0]],N=this.bramy[y]||={m:$t(U,{roughness:.3,emissive:U,emissiveIntensity:.35}),l:[]},B=new Tt(new Se(1,dn+.06,.3),N.m);if(([-1,1].some(X=>o(E,C+X)==="#")&&![-1,1].some(X=>o(E+X,C)==="#"||o(E+X,C)===y)||o(E,C-1)===y||o(E,C+1)===y)&&(B.rotation.y=Math.PI/2),B.position.set(r+E,dn/2,C),B.castShadow=!0,this.o.add(B),N.l.push(B),e.dociska){let X=new Tt(Ei(1,.8),N.p||=Ge(U,{opacity:.3})),it=[-1,1].map(W=>{let K=new Tt(Ei(1,.07),N.pb||=Ge(U,{opacity:.95}));return K.position.set(0,.003,W*.4),K});X.add(...it),X.rotation.y=B.rotation.y,X.position.set(r+E,.013,C),this.o.add(X)}}let P=y[0];if(P in Pa){let U="abd".includes(P)&&!(Pa[P]+y.slice(1)in e.bramy)?10465484:Ri[Pa[P]],N=$t(U,{emissive:U,emissiveIntensity:.3,roughness:.35}),B=new Pe;if(B.position.set(r+E,0,C),"abdw".includes(P)){let q=Tp(e.prog[y]),X=new Vt(U).lerp(new Vt(16777215),.45),it=[new ut(.001,-Ia)];for(let ft=1;ft<=12;ft++)it.push(new ut(Ap(q,-Ia*(1-ft/12)),-Ia*(1-ft/12)));let W=new Tt(new na(it,44),new Je({side:_n,map:Zi(4,64,(ft,at,dt)=>{let Gt=ft.createLinearGradient(0,0,0,dt);Gt.addColorStop(0,yp(new Vt(U).multiplyScalar(.42).getHex())),Gt.addColorStop(.3,yp(new Vt(U).multiplyScalar(.1).getHex())),Gt.addColorStop(.6,"#02030a"),Gt.addColorStop(1,"#010207"),ft.fillStyle=Gt,ft.fillRect(0,0,at,dt)})})),K=new Tt(new Rn(q+.055,.085,14,48).rotateX(Math.PI/2).scale(1,.9,1),N);N.color.copy(X),K.position.y=.03,K.castShadow=!0;let ot=new Tt(new vn(1,40,10,0,6.3,0,Math.PI/2).scale(1,.09,1),new Je({map:kv()}));{let ft=ot.geometry.attributes.position,at=ot.geometry.attributes.uv;for(let dt=0;dt<ft.count;dt++)at.setXY(dt,.5+ft.getX(dt)*.5,.5-ft.getZ(dt)*.5)}ot.userData={R:q,ile:0},B.add(W,K,ot),B.userData.plyn=ot}else if("345".includes(P)){let q=new Tt(new Se(.98,.2,.98),$t(1715298));q.position.y=.1,q.castShadow=!0;let X=wp(N);X.position.y=.2,B.add(q,X),B.userData.palak=X.userData.palak}else{let q=new Tt(new Se(.98,.3,.98),$t(1715298));q.position.y=.15,q.castShadow=!0;let X=new Tt(new vn(.38,28,16,0,6.3,0,Math.PI/2).scale(1,1.15,1),N);X.position.y=.3,X.castShadow=!0,B.add(q,X)}this.o.add(B),this.klucze.push({z:y,m:N,q:B,bl:0})}}if(this.linie=[],ee[e.tor].linie)for(let[y,E,C]of l){if(!"abdw".includes(y[0]))continue;let P=Pa[y[0]]+y.slice(1),U=new Map([[E+","+C,null]]),N=[[E,C]],B=null;for(let[X,it]of N){if(o(X,it)===P){B=X+","+it;break}for(let[W,K]of[[1,0],[-1,0],[0,1],[0,-1]]){let ot=o(X+W,it+K),ft=X+W+","+(it+K);!U.has(ft)&&!" #%345".includes(ot)&&(U.set(ft,[X,it]),N.push([X+W,it+K]))}}let q=[];for(let X=B;X;){let[it,W]=X.split(",").map(Number),K=U.get(X);K&&!(K[0]===E&&K[1]===C)&&q.push([r+(it+K[0])/2,.016,(W+K[1])/2,K[0]===it?Math.PI/2:0]),X=K&&K.join()}if(q.length){let X=Ge(Ri[Pa[y[0]]],{opacity:.4}),it=u(new ln(1.07,.07).rotateX(-Math.PI/2),X,q);it.receiveShadow=!1,this.linie.push([y,X])}}this.row=Object.entries(e.rowki).map(([y,E])=>{let C=new Je({color:14411515}),P=E.pkt.slice(1).map((N,B)=>{let q=E.pkt[B],X=new Tt(new ln(1,.115).rotateX(-Math.PI/2).translate(.5,0,0),C),it=new Tt(new An(.0575,16).rotateX(-Math.PI/2),C);return X.position.set(r+q[0],.012,q[1]),X.rotation.y=-Math.atan2(N[1]-q[1],N[0]-q[0]),it.position.set(r+q[0],.012,q[1]),this.o.add(X,it),[X,it,q,N]}),U=new Tt(new vn(.1,16,10).scale(1,.6,1),C);return this.o.add(U),[E,P,U]}),this.wiszace=[];let L=this.bramy.G?.l;if(L&&[3,4,5].every(y=>y in e.dzwony)){let y=L[0].position,E=L.at(-1).position,C=Math.abs(y.z-E.z)>.1;[3,4,5].forEach((P,U)=>{let N=wp($t(12033023,{roughness:.3,emissive:5912016})),B=U-1,q=C?.62:.8;N.scale.setScalar(.72),N.position.set((y.x+E.x)/2+(C?0:B*q),dn+.1,(y.z+E.z)/2+(C?B*q:0)),this.o.add(N),this.wiszace.push([P,N])})}let F=Zi(128,128,y=>{y.fillStyle="#a9775a",y.fillRect(0,0,128,128),y.strokeStyle="#2b120c",y.lineWidth=6,y.lineCap="round";for(let E of[[60,0,70,38,48,66,74,96,60,128],[70,38,104,28,128,44],[48,66,18,58,0,74],[74,96,104,104,118,128]]){y.beginPath(),y.moveTo(E[0],E[1]);for(let C=2;C<E.length;C+=2)y.lineTo(E[C],E[C+1]);y.stroke()}}),k=$t(16777215,{map:F,roughness:.8});this.pek=[];for(let[y,E,C]of l)if(y==="X"){let P=new Tt(new Se(.98,dn,.98),k);P.position.set(r+E,dn/2,C),P.castShadow=!0,this.o.add(P),this.pek.push([E,C,P])}this.gr=new Mi(new Se(.2,.16,.22),$t(11698017,{roughness:.8}),72),this.gr.castShadow=!0,this.gr.frustumCulled=!1,this.o.add(this.gr),this.ka=Array.from({length:72},()=>({s:0,x:0,y:-9,z:0,vx:0,vy:0,vz:0,a:0})),this.nk=0,this.rz=e.rzeczy.map(y=>{let E=new Pe,C=(P,U,N=0,B=0,q=0)=>{let X=new Tt(P,U);return X.position.set(N,B,q),X.castShadow=!0,E.add(X),X};if(y.co==="*"&&C(new vn(.15,20,14),$t(14677247,{roughness:.15,emissive:2789560,emissiveIntensity:.8})),y.co==="m"){let P=$t(16726862,{roughness:.35,emissive:7997976}),U=$t(16054271,{emissive:5593702});C(new Rn(.24,.085,12,24,Math.PI),P).rotation.z=Math.PI;for(let N of[-.24,.24])C(new on(.085,.085,.14,14),P,N,.07),C(new on(.087,.087,.1,14),U,N,.19)}if(y.co==="h"&&(C(new on(.045,.045,.56,10),$t(10115628)),C(new Se(.5,.24,.24),$t(16758087,{roughness:.3,emissive:8012544}),0,.27),E.children.forEach(P=>{P.position.y-=.1})),y.co==="t"){let P=$t(16742958,{roughness:.3,emissive:9055232});for(let U of[-.12,.12])C(new Xr(.2,.28,20),P,0,U)}if(y.co==="f"){let P=$t(15268863,{roughness:.3,emissive:4165532});for(let U of[-1,1])for(let N of[0,1,2]){let B=C(new vn(.1,14,10).scale(1.9-N*.35,.5,.7),P,U*(.2+.02*N),.12-N*.11);B.rotation.z=U*.5}}if(y.co==="y"){let P=$t(12033023,{roughness:.2,emissive:4860592});for(let[U,N]of[[0,.17],[-.17,-.1],[.17,-.1]])C(new vn(.14,18,12),P,U,N)}return E.userData.krag=new Tt(new Ke(.36,.42,36).rotateX(-Math.PI/2),Ge(pu[y.co]??9430783,{opacity:y.co==="*"?0:.8})),E.userData.krag.position.set(y.x,.014,y.z),this.o.add(E,E.userData.krag),[y,E]}),this.fb=[r-.5,-.5,n,s]}bum([t,e]){let n=this.odb.find(s=>s.i===t&&s.j===e);n&&(n.t=1)}gruz([t,e],n,s){for(let r=0;r<12;r++){let a=this.ka[this.nk++%72];Object.assign(a,{s:1,x:t+Math.random()*.8-.4,y:.1+Math.random()*.4,z:e+Math.random()*.8-.4,vx:n*(.3+Math.random()*.6)+Math.random()*3-1.5,vz:s*(.3+Math.random()*.6)+Math.random()*3-1.5,vy:2+Math.random()*3.5,a:Math.random()*6})}}odboj([t,e]){let n=this.odbojnie.find(s=>s.i===t&&s.j===e);n&&(n.t=0)}rusz(t){for(let s of this.odbojnie){s.t+=t;let r=Math.exp(-s.t*7),a=r*Math.sin(s.t*38)*.3;s.guma.position.set(s.nx*a,0,s.nz*a),s.q.scale.setScalar(1+.12*r),s.gm.emissiveIntensity=.35+3*r,s.m.emissiveIntensity=1+2*r}for(let s of this.rynny)s.wm.opacity=.6+.35*Math.sin(this.cz*5),s.szm.emissiveIntensity=this.g.kr.some(r=>r.rynna)?2.2:1;for(let[s,r,a]of this.drzwi){let o=s.trzyma?.035*Math.sin(this.cz*31):0;for(let[l,c]of r)c.rotation.y=l*s.kier*(s.kat+o);a.emissiveIntensity=.7+1.6*Math.min(1,s.kat)}let e=this.g,n=this.cz+=t;if(this.st.offset.y=-(n*1.5)%1,this.wt.offset.y=-(n*2.2)%1,this.smugi){let{l:s,siatka:r,d:a}=this.smugi;s.forEach((o,l)=>{let c=o.dl+.5,h=(o.f+n*o.v/c)%1,u=h*c,d=o.bok,f=Math.min(1,h*6,(1-h)*4),g=o.x+o.a*u,_=o.z+o.b*u,p=o.y;for(let m of e.kr){let M=g-o.b*d-m.x,S=_+o.a*d-m.z,v=m.m>2?.62:.4,R=Math.hypot(M,S);if(R<v){let b=-M*o.b+S*o.a;d+=(b<0?-1:1)*(v-R)*.8,p+=(v-R)*.5}}a.position.set(g-o.b*d,p,_+o.a*d),a.rotation.y=o.a?0:Math.PI/2,a.scale.set(Math.max(.01,(.34+o.v*.06)*f),1,Math.max(.01,f)),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),r.instanceMatrix.needsUpdate=!0}for(let s of this.odb)s.t=Math.max(0,s.t-t*4),s.q.scale.set(1+.22*s.t,1-.2*s.t,1+.22*s.t);this.por.forEach(s=>{s.children[1].rotation.y=n*3,s.children[0].scale.setScalar(1+.06*Math.sin(n*5))});for(let[s,r]of this.pr)r.position.set(s.x,0,s.z);for(let[s,r,a]of this.kru){let o=s.brak>0?0:s.t;r.visible=s.brak<=0||s.brak>2.3,r.position.y=-.06-(s.brak>0?9*(3-s.brak)**2:0)-.1*o+.018*o*Math.sin(n*70+s.i*2+s.j),r.rotation.z=.05*o*Math.sin(n*43+s.j),a.material.opacity=o,a.visible=o>.02}this.met.opacity=.65+.35*Math.sin(n*3.2),this.skm.opacity=.6+.4*Math.sin(n*6);for(let s in this.bramy)for(let[r,a]of this.bramy[s].l.entries()){let o=e.bramy[s];e.dociska&&(a.rotation.z=e.dociska[s]?.012*Math.sin(this.cz*47+r*2):0),this.bramy[s].p&&(this.bramy[s].p.opacity=e.dociska[s]?.5+.15*Math.sin(this.cz*30):.2+.22*o),this.bramy[s].m.emissiveIntensity=e.dociska?.[s]?1.1+.5*Math.sin(this.cz*30):.35,a.position.y=dn/2-o*(dn+.1),a.visible=o<.99}for(let s of this.klucze){let r=e.trzyma[s.z]||e.dzwony[s.z];if(s.q.userData.plyn){let a=s.q.userData.plyn,o=a.userData,l=e.wlane[s.z]/e.prog[s.z];o.ile+=(l-o.ile)*Math.min(1,t*7);let c=-Ia*.92*(1-o.ile)+.02*o.ile,h=Ap(o.R,Math.min(0,c))+.02*o.ile;a.visible=o.ile>.02,a.position.y=c,a.scale.set(h,.4+.9*o.ile,h)}s.bl+=((r?1:0)-s.bl)*Math.min(1,t*8),s.m.emissiveIntensity=.3+1.1*s.bl+.12*Math.sin(n*4)*(1-s.bl),s.q.userData.palak?(s.q.userData.palak.position.z=-.08-.16*s.bl,s.q.userData.palak.rotation.z=.5*s.bl,s.m.emissive.setHex(r?3532410:12033023),s.m.color.setHex(r?3532410:12033023)):s.q.userData.plyn||(s.q.rotation.z=r?Math.sin(n*18)*.1*Math.max(0,1-(s.t=(s.t||0)+t)):0)}for(let[s,r,a]of this.row){let o=s.ile*r.length;r.forEach(([d,f],g)=>{let _=Math.min(1,o-g);d.visible=f.visible=_>.01,d.visible&&(d.scale.x=_)});let l=Math.min(r.length-1,Math.floor(o)),[,,c,h]=r[l],u=Math.min(1,o-l);a.visible=o>.02&&s.ile<1,a.position.set(this.g.x0+c[0]+(h[0]-c[0])*u,.02,c[1]+(h[1]-c[1])*u)}for(let[s,r,a]of this.pier){let o=e.naMecie[s];a.color.setHex(o?10354640:5214080),r.scale.setScalar(o?1.12:1+.05*Math.sin(n*3))}for(let[s,r]of this.linie)r.opacity+=((e.trzyma[s]?1:.4)-r.opacity)*Math.min(1,t*8);for(let[s,r]of this.wiszace)e.dzwony[s]&&r.scale.multiplyScalar(Math.max(0,1-t*5));for(let[s,r,a]of this.pek)a.visible=e.map[r][s]==="X";this.ka.forEach((s,r)=>{s.s>0&&(s.vy-=17*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.a+=t*6,s.y<.08&&e.pole(s.x,s.z)!==" "&&(s.y=.08,s.vy*=-.3,s.vx*=.7,s.vz*=.7),s.s-=t*.8),this.gr.setMatrixAt(r,_p.compose(Sp.set(s.x,s.y,s.z),vp.setFromAxisAngle(Mp,s.a),bp.setScalar(Math.max(1e-4,Math.min(1,s.s*2)))))}),this.gr.instanceMatrix.needsUpdate=!0,this.rz.forEach(([s,r],a)=>{r.visible=s.brak<=0,r.userData.krag.visible=r.visible,r.position.set(s.x,(s.co==="*"?.22:.5)+.05*Math.sin(n*3+a),s.z),s.co!=="*"&&(r.rotation.y=Math.sin(n*1.6)*.7,r.rotation.x=-.5)})}usun(){this.o.removeFromParent(),this.o.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose()),t.dispose?.()})}};var Ji=.34,Ep=(i,t,e)=>i<t?t:i>e?e:i,Uv=.72,Rp=.06,Fv=.3,fc=.4,Ov=.16,cr=[0,.035,.09,.18,.31,.47,.65,.83,1],pc=3,mc=class{constructor(t){Object.assign(this,{id:t,t:0,q:.02,v:0,pek:0,ziemia:!1,polyk:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),dol:null,x:0,y:0,z:0,wraca:!0})}ustaw(t,e,n,s,r){Object.assign(this,{p:t,k:e,dx:n,dz:s,mur:r,L:t[1]-e[1],dal:(e[0]-t[0])*n+(e[2]-t[2])*s})}get q1(){return this.ziemia}krok(t){this.t+=t,this.pek>0&&(this.pek+=t);let e=Math.min(.95,this.L*.55);this.ziemia?this.tz+=t:(this.v=this.q<e?.45+1.3*this.q/e:this.v+15*t,this.pek>0&&this.q<e*.6||(this.q=Math.min(this.L,this.q+this.v*t)),this.q>=this.L&&(this.ziemia=!0,this.tz=0)),this.pek>0&&!this.dol&&(this.dol=cr.map(r=>({d:r*this.q,v:this.v*r})),this.cofa=this.q<e*.6);let n=hn((this.q-e*.8)/(this.L*.35)),s=this.pek/.5;for(let r=0;r<Ee;r++){let a=cr[r]*this.q,o=cr[r],l=(cr[Math.min(Ee-1,r+1)]-cr[Math.max(0,r-1)])/2*this.q,c=(.19-.15*Math.pow(o,.4))*(this.ziemia?1-.25*Math.min(1,this.tz*1.5):1);r===Ee-1&&(c=this.ziemia?.1+.05*Math.max(0,1-this.tz*5):.09+.13*Math.min(1,this.q/e)),r===Ee-2&&!this.ziemia&&(c=Math.max(c,.11*Math.min(1,this.q/e)));let h=Math.max(c,l*.92);if(this.ziemia){let _=Math.abs(o-this.polyk);c+=.05*Math.exp(-_*_*60)}if(this.dol){let _=this.dol[r];if(this.cofa||r<=pc){let p=Math.exp(-s*5)*Math.cos(s*7);_.d=cr[r]*this.q0()*p,a=Math.max(-.02,_.d),c*=r===pc&&!this.cofa?.55+.6*Math.min(1,s*3):1,c*=1-hn((s-.55)/.45),h=Math.max(c,Math.min(h,.1+a*.3,c*2.5))}else{_.v+=17*t,_.d=Math.min(this.L,_.d+_.v*t),a=_.d;let p=Math.min(1,this.pek/.16);c=r===pc+1?.03+.03*p:c*(1+.25*p),h=Math.max(c,h*(1-.45*p)),a>=this.L-.01&&(c*=Math.max(.1,1-(_.t=(_.t||0)+t)*6),h=c*.7)}}let u=hn(a/.22),d=-.12+(this.mur+.12)*u+(this.dal-this.mur)*n*hn((a-.25)/Math.max(.3,this.L-.25)),f=n*.018*Math.sin(this.t*4+o*5)*o,g=this.nic[r];g[0]=this.p[0]+this.dx*d+this.dz*f,g[1]=this.p[1]-a+.05*(1-u),g[2]=this.p[2]+this.dz*d+this.dx*f,g[3]=Math.max(.008,c),g[4]=Math.max(.008,h)}[this.x,this.y,this.z]=this.p}q0(){return this.q}get doszla(){return this.dol&&!this.cofa&&this.dol[Ee-1].d>=this.L-.01}get koniec(){return this.pek>.5&&(this.cofa||this.dol?.every((t,e)=>e<=pc||(t.t||0)>.15))}},gc=class extends qi{constructor(t){super(t),this.pietra=!0,this.wys=ee[t].wys.map(e=>[...e].map(n=>n==="#"?99:+n*ee[t].pietro)),this.spada=[],this.nitki=[],this.nrN=1e6,this.kr[0].y=this.h(this.pkt.x,this.pkt.z);for(let e of this.kr[0].p)e.b=this.kr[0].y;for(let e in this.poj)this.poj[e].y=this.h(this.poj[e].x,this.poj[e].z);this.rura=null,this.map.forEach((e,n)=>e.forEach((s,r)=>{s==="R"&&(this.rura={x:this.x0+r,z:n})})),this.start={...this.pkt},this.wsyp=0,this.zerkaj=0}hij(t,e){return this.znak(t,e)==="#"?99:this.wys[e]?.[t]??99}h(t,e){return this.hij(Math.round(t-this.x0),Math.round(e))}namierz(){this.cel=null}mur(t,e,n){let s=this.znak(t,e);return this.hij(t,e)>n+.2||s in this.bramy&&this.bramy[s]<.6}zderz3(t,e,n){let s=Math.round(t.x-this.x0),r=Math.round(t.z);for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let l=s+a,c=r+o;if(!this.mur(l,c,n)||a&&o&&(this.mur(l,r,n)||this.mur(s,c,n)))continue;let h=this.x0+l,u=Ep(t.x,h-.5,h+.5),d=Ep(t.z,c-.5,c+.5),f=t.x-u,g=t.z-d,_=Math.hypot(f,g);if(_>=e||_<1e-7)continue;let p=f/_,m=g/_,M=-(t.vx*p+t.vz*m);t.x+=p*(e-_),t.z+=m*(e-_),M>0&&(t.vx+=p*M,t.vz+=m*M)}}doKrawedzi(){let t=this.wyb,e=Math.round(t.x-this.x0),n=Math.round(t.z),s=this.hij(e,n),r=9;if(t.y>s+.3)return 0;for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]])for(let l=1;l<3;l++){let c=this.hij(e+a*l,n+o*l);if(c>50)break;if(c<s-.5){r=Math.min(r,l-.5-((t.x-this.x0-e)*a+(t.z-n)*o));break}}return r}krawedz(t){let e=Math.round(t.x-this.x0),n=Math.round(t.z),s=this.hij(e,n),r=null;for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){if(this.znak(e+a,n+o)==="#"||this.hij(e+a,n+o)>s-.5)continue;let l=.5-((t.x-this.x0-e)*a+(t.z-n)*o);l<Uv&&(!r||l<r.d)&&(r={d:l,dx:a,dz:o,h:s,hd:this.hij(e+a,n+o),i:e+a,j:n+o})}return r}krok3(t,e,n){let s=Ql,r=t===this.wyb,a=Math.min(1,Math.hypot(e.x,e.z)),o=this.h(t.x,t.z),l=t.y<=o+.02&&t.vy<=0;if(t.t+=s,t.w+=(t.m-t.w)*(1-Math.exp(-s*7)),t.lip=null,t.leci||t.wraca){let S=this.wyb,v=S.x-t.x,R=S.z-t.z,b=Math.hypot(v,R)||1;t.leci=!0,t.vx+=(v/b*11-t.vx)*s*9,t.vz+=(R/b*11-t.vz)*s*9,t.vy=(Math.min(1.1,b*.6)+S.y-t.y)*8}else if(r&&a>.12){let S=e.x/a,v=e.z/a,R=l?9:5,b=eu(t.m)*(l?1:.32);t.vx+=(S*b*a-t.vx)*(1-Math.exp(-s*R)),t.vz+=(v*b*a-t.vz)*(1-Math.exp(-s*R)),t.wlasny=!0}else if(l){let S=r&&this.krawedz(t);if(S){let v=(S.d-Rp)*7,R=Math.exp(-s*10);t.vx=S.dx?S.dx*v:t.vx*R,t.vz=S.dz?S.dz*v:t.vz*R,S.d<Rp+.09&&(t.lip=S)}else{let v=Math.exp(-s*6);t.vx*=v,t.vz*=v}}if(t.x+=t.vx*s,t.z+=t.vz*s,!t.leci){this.zderz3(t,zn(t.m),t.y);for(let S in this.poj){let v=this.poj[S],R=this.promienMisy(S)+zn(t.m)*.8,b=t.x-v.x,x=t.z-v.z,w=Math.hypot(b,x)||.01;if(w<R&&t.y<v.y+Ji){t.spadal&&r&&this.wlej(S,t,n),t.x=v.x+b/w*R,t.z=v.z+x/w*R;let D=t.vx*b/w+t.vz*x/w;D<0&&(t.vx-=D*b/w,t.vz-=D*x/w)}}}let c=this.h(t.x,t.z);if(t.leci||(t.vy-=19*s),t.y+=t.vy*s,!t.leci&&t.y>c+.25&&(t.spadal=!0),!t.leci&&t.y<=c){if(t.vy<-3){n.push("plask");for(let S of t.p)S.vb=-2;t.plask=.35}t.y=c,t.vy=0,t.spadal=!1}let h=Math.hypot(t.vx,t.vz),u=r&&a>.12?e.x:t.lip?t.lip.dx:t.vx,d=r&&a>.12?e.z:t.lip?t.lip.dz:t.vz;if(h>.4||t.lip||r&&a>.12){let S=Math.atan2(d,u)-t.a;t.a+=Math.atan2(Math.sin(S),Math.cos(S))*(1-Math.exp(-s*11))}t.plask=Math.max(0,(t.plask||0)-s),t.drga=Math.max(0,(t.drga||0)-s);let f=t.drga*.5*Math.sin(t.drga*34),g=Math.cos(t.a),_=Math.sin(t.a),p=Ue(t.w),m=(1+Math.min(.55,h*.035))*(1+t.plask*1.4*Math.cos(t.plask*9-3.6))*(1+f),M=t.lip?Math.min(1,this.wsyp/.3):0;for(let S=0;S<Ee;S++){let v=t.p[S],R=di[S],b=R[0]*p*m+(R[0]>.1?.16*M:0),x=R[1]*p*(1+t.plask*.9)*(1-f)*(1+.05*Math.sin(t.t*2.1+S*1.7)),w=R[4],D=1.15*Math.sqrt(w),I=t.x+g*b-_*x,L=t.z+_*b+g*x,F=Math.min(1,.45+h*.035);v.vx+=(w*(I-v.x)-D*(v.vx-t.vx*F))*s,v.vz+=(w*(L-v.z)-D*(v.vz-t.vz*F))*s,v.x+=v.vx*s,v.z+=v.vz*s,t.leci||this.zderz3(v,Math.min(R[3]*p,.2)*.7,t.y);let k=this.h(v.x,v.z),y=k<t.y-.3,E=t.y-(y&&t.lip?.16*M*(S===7?1.7:1):0);v.vb+=(w*(E-v.b)-D*(v.vb-t.vy*.8))*s,v.b+=v.vb*s;let C=y||k>50?t.lip?E-.1:t.y-.3:Math.min(k,t.y);v.b<C&&(v.b=C,v.vb=0),v.g=0,v.q=0}}get suma(){return super.suma+(this.nitki||[]).reduce((t,e)=>t+(e.niesie||0),0)}promienMisy(t){return Math.max(.24,.5*Ue(this.prog[t]))}wlej(t,e,n){let s=Math.min(this.prog[t]-this.wlane[t],e.m-1);s>0&&(this.wlane[t]+=s,e.m-=s,this.wolne[t]=!0,n.push("plyta"))}lej(t,e,n,s,r,a=0){let o=this.znak(t,e),l=this.x0+t,c=e,h=this.hij(t,e),u=t+n.dx,d=e+n.dz;if(o in this.poj){if(this.wlane[o]<this.prog[o])return this.wlane[o]+=s,s&&(r.push("plyta"),this.wolne[o]=!0),[];if(a<4&&this.znak(u,d)!=="#"&&this.hij(u,d)<h-.5)return[{x:l,z:c,i:u,j:d,h,hd:this.hij(u,d),dx:n.dx,dz:n.dz,misa:o},...this.lej(u,d,n,s,r,a+1)]}let f=l-n.dx*.12+(o in this.poj?n.dx*.8:0),g=c-n.dz*.12+(o in this.poj?n.dz*.8:0);if(s){let _=this.kr.find(p=>p!==this.wyb&&!p.wraca&&Math.abs(p.y-h)<.3&&Math.hypot(p.x-f,p.z-g)<.8);if(_)_.m+=s;else{let p=new un(f,g,s,Math.atan2(n.dz,n.dx));p.y=h,p.w=.1,p.zal=1;for(let m of p.p)m.b=h;this.kr.push(p)}}return[]}nitka(t,e,...n){let s=this.nitki.find(r=>r.klucz===t&&!r.pek);return s||(s=new e(this.nrN++),s.klucz=t,this.nitki.push(s)),s.zywa=!0,s.ustaw(...n),s.krok(1/Wt),s}plusk(t,e){let n=this.x0+t,s=this.kr.find(r=>r!==this.wyb&&Math.hypot(r.x-n,r.z-e)<.9);if(s){s.plask=.4;for(let r of s.p)r.vb=-1.2}}odplyw(t){let e=this.wyb;e.m=this.suma,this.kr=[e];for(let a of this.nitki)a.niesie=0;for(let a in this.wlane)this.wlane[a]=0;for(let a of this.nitki)a.pek||=.01;let n=this.start.x-e.x,s=this.h(this.start.x,this.start.z)+2.2,r=this.start.z-e.z;for(let a of e.p)a.x+=n,a.z+=r,a.b+=s-e.y,a.vb=a.vx=a.vz=0;e.x+=n,e.z+=r,e.y=s,e.vx=e.vz=e.vy=0,e.w=.6,e.id=this.nrN++,t.push("portal")}oproznij(t){let e=this.kr.length;if(!super.oproznij(t))return!1;let n=this.kr[e];n.y=this.poj[t].y+Ji;for(let s of n.p)s.b=n.y;return!0}takt(t){let e=[];if(this.meta)return e;this.k++;let n=this.wyb,s=Math.hypot(t.x,t.z);for(let a of[...this.kr])for(let o=0;o<ji;o++)this.krok3(a,a===n?t:{x:0,z:0},e);for(let a of this.nitki)a.zywa=!1;let r=s<=.12&&n.lip;if(r&&n.m>1){if(this.wsyp+=1/Wt,this.wsyp>Fv){let a=this.znak(r.i,r.j)in this.poj,o=[r.dx?this.x0+r.i-r.dx*.1:n.x,r.hd+(a?.12:.04),r.dz?r.j-r.dz*.1:n.z],l=this.nitka("g",mc,[n.x+r.dx*r.d,r.h+.02,n.z+r.dz*r.d],o,r.dx,r.dz,.13);if(l.gdzie=r,l.q1){let u=(Math.abs(r.dx?n.z-r.j:n.x-this.x0-r.i)<(a?.5:9)?this.lej(r.i,r.j,r,0,e):[]).map((d,f)=>{let g=this.promienMisy(d.misa);return this.nitka("k"+f,mc,[d.x+d.dx*g,d.h+Ji,d.z+d.dz*g],[this.x0+d.i-d.dx*.1,d.hd+(this.znak(d.i,d.j)in this.poj?.12:.04),d.j-d.dz*.1],d.dx,d.dz,.5-g+.13)});if(u.every(d=>d.q1)){this.porcja===void 0&&(this.porcja=fc),this.porcja+=1/Wt,l.por=this.porcja;for(let d of[l,...u])d.polyk=this.porcja/fc*1.2-.1;this.porcja>=fc&&(this.porcja=l.por=0,l.dala=!0,n.m--,this.lej(r.i,r.j,r,1,e),this.plusk(r.i,r.j),e.push("kap"))}}}}else this.wsyp=0,this.porcja=void 0;if(s<=.12&&!r)for(let a in this.poj){let o=this.poj[a],l=Math.hypot(n.x-o.x,n.z-o.z);if(this.wlane[a]&&Math.abs(n.y-o.y)<.3&&l<this.promienMisy(a)+zn(n.m)+.45){this.bierz=(this.bierz||0)+1/Wt,this.bierz>.35&&this.nitka("m"+a,sr,[o.x,o.y+Ji*.7,o.z],[n.x,n.y+.25*Ue(n.m),n.z]).q1&&this.k%Math.round(Ov*Wt)===0&&(this.wlane[a]--,n.m++,e.push("kap"));break}else this.bierz=0}else this.bierz=0;for(let a of this.nitki)if(!a.zywa){if(a.pek)a.krok(1/Wt);else{if(a.pek=.001,a.klucz==="g"){for(let o of n.p)o.vx-=a.dx*2.6,o.vz-=a.dz*2.6,o.vb+=.8;n.drga=.5}a.krok(1/Wt),a.klucz==="g"&&!a.cofa&&(!a.dala||a.por>fc/2)&&n.m>1&&(n.m--,a.niesie=1)}a.niesie&&a.doszla&&(this.lej(a.gdzie.i,a.gdzie.j,a.gdzie,a.niesie,e),a.niesie=0,this.plusk(a.gdzie.i,a.gdzie.j),e.push("kap"))}this.nitki=this.nitki.filter(a=>!a.koniec||a.niesie);for(let a of[...this.kr])a!==n&&Math.hypot(a.x-n.x,a.z-n.z)<(Ue(a.m)+Ue(n.m))*.42+(a.leci?.15:0)&&Math.abs(a.y-n.y)<.6&&(this.sklej(n,a),e.push("sklejone"));for(let a of this.duchy.filter(o=>!o.nic)){a.znika-=1/Wt;for(let o of a.p)o.x+=(a.do.x-o.x)*.3,o.z+=(a.do.z-o.z)*.3,o.b+=(a.do.y-o.b)*.3;a.x+=(a.do.x-a.x)*.35,a.z+=(a.do.z-a.z)*.35,a.y=a.do.y}this.duchy=[...this.duchy.filter(a=>!a.nic&&a.znika>0),...this.nitki];for(let a in this.poj)this.trzyma[a]=this.wlane[a]>=this.prog[a],this.brama({a:"A",b:"B",d:"C"}[a[0]],this.trzyma[a]);return this.rura&&n.y<this.h(this.rura.x,this.rura.z)+.1&&Math.hypot(n.x-this.rura.x,n.z-this.rura.z)<.45&&this.odplyw(e),this.pole(n.x,n.z)==="M"&&(this.meta=!0,e.push("meta")),e}};var Cp=[2767464,5007020,7112908,8823522],Bv=[2765652,3753326,4609157,5398938],Gv=1451087,xc=class{constructor(t,e){this.mury=[],this.g=e,this.o=new Pe,t.add(this.o),this.cz=0;let{W:n,H:s,x0:r}=e,a=new Se(1,1,1),o=new ge,l=(M,S,v,R,b,x,w)=>{let D=new Tt(a,w);return D.position.set(M,S,v),D.scale.set(R,b,x),D.castShadow=D.receiveShadow=!0,this.o.add(D),D},c=[[],[],[],[]];for(let M=0;M<s;M++)for(let S=0;S<n;S++){let v=e.hij(S,M);v<50&&c[Math.round(v/ee[e.tor].pietro)].push([S,M,v])}c.forEach((M,S)=>{if(!M.length)return;let v=$t(Bv[S],{roughness:.8}),R=$t(16777215,{roughness:.6}),b=new Mi(a,[v,v,R,v,v,v],M.length),x=new Vt;M.forEach(([w,D,I],L)=>{b.setMatrixAt(L,o.makeScale(1,I+.8,1).setPosition(r+w,(I-.8)/2,D)),b.setColorAt(L,x.setHex(((w+D)%2,Cp[S])).multiplyScalar((w+D)%2?1:.9))}),b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,this.o.add(b)});let h=$t(Gv,{roughness:.8}),u=(M,S)=>{let v=0;for(let R=-1;R<2;R++)for(let b=-1;b<2;b++){let x=M+R<0||M+R>=n||S+b<0||S+b>=s?99:e.hij(M+R,S+b);x<50&&(v=Math.max(v,x))}return v};for(let M=0;M<s;M++)for(let S=0;S<n;S++)if(e.hij(S,M)>50){let v=u(S,M)+.32,R=l(r+S,(v-.8)/2,M,1,v+.8,1,h);this.mury.push([R,S===0?-1:S===n-1?1:0,M===0?-1:M===s-1?1:0])}let d=Ge(15332095,{opacity:.9}),f=(M,S,v,R,b=1)=>{let x=new Tt(new ln(b,.075).rotateX(-Math.PI/2),d);x.position.set(M,S,v),x.rotation.y=R,this.o.add(x)};for(let M of c)for(let[S,v,R]of M)for(let[b,x]of[[1,0],[-1,0],[0,1],[0,-1]])e.hij(S+b,v+x)<R-.5&&f(r+S+b*.46,R+.012,v+x*.46,b?Math.PI/2:0);let g=document.createElement("canvas");g.width=g.height=64;let _=g.getContext("2d");for(let M=0;M<4;M++)for(let S=0;S<4;S++)_.fillStyle=(M+S)%2?"#ffffff":"#0d1630",_.fillRect(M*16,S*16,16,16);let p=new Si(g);p.colorSpace=Ye;let m=$t(16777215,{map:p});if(this.bramy={},this.misy=[],e.map.forEach((M,S)=>M.forEach((v,R)=>{let b=r+R,x=e.hij(R,S);if(v==="M"){let w=new Tt(new ln(1,1).rotateX(-Math.PI/2),m);w.position.set(b,x+.008,S),w.receiveShadow=!0,this.o.add(w);let D=this.flaga=new Pe;D.position.set(b+.9,x,S);let I=new Tt(new on(.045,.045,1.9,10),$t(14674175));I.position.y=.95,I.castShadow=!0;let L=new Tt(new ln(.95,.6),new Je({map:p,side:_n}));L.position.set(.5,1.58,0),D.add(I,L),this.o.add(D)}if(v in e.bramy&&v in Ri){let w=this.bramy[v]||={m:$t(Ri[v],{roughness:.3,emissive:Ri[v],emissiveIntensity:.35}),l:[]};w.l.push([l(b,x+.5,S,e.znak(R,S-1)===v||e.znak(R,S+1)===v?.3:1,1,e.znak(R,S-1)===v||e.znak(R,S+1)===v?1:.3,w.m),x])}if(v in e.poj){let w=Ri[{a:"A",b:"B",d:"C"}[v[0]]],D=e.promienMisy(v),I=$t(w,{emissive:w,emissiveIntensity:.3,roughness:.35,side:_n}),L=new Pe;L.position.set(b,x,S);let F=new Tt(new on(D+.05,D*.8,Ji,40,1,!0),I),k=new Tt(new Rn(D+.05,.045,12,44).rotateX(Math.PI/2),I),y=new Tt(new An(D*.82,36).rotateX(-Math.PI/2),$t(461596)),E=new Tt(new vn(1,36,14,0,6.3,0,Math.PI/2),$t(14871547,{metalness:1,roughness:.14,emissive:w,emissiveIntensity:.12}));k.position.y=Ji,y.position.y=.015,F.castShadow=k.castShadow=!0,L.add(F,k,y,E),this.o.add(L),this.misy.push({z:v,m:I,pl:E,R:D,v:0})}if(v==="R"){let w=this.rura=new Pe;w.position.set(b,x,S);let D=new Tt(new An(.42,36).rotateX(-Math.PI/2),new Je({color:197901})),I=new Tt(new Rn(.44,.06,12,40).rotateX(Math.PI/2),$t(6283519,{emissive:1740992}));D.position.y=.012,I.position.y=.04,w.add(D,I);for(let L=0;L<3;L++){let F=new Tt(new Ke(.26,.32,24,1,0,1.5).rotateX(-Math.PI/2),Ge(6283519));F.position.y=.02,F.rotation.y=L*2.1,w.add(F)}this.o.add(w)}})),e.rura){let M=e.h(e.start.x,e.start.z),S=new Tt(new Ke(.46,.53,40).rotateX(-Math.PI/2),Ge(6283519,{opacity:.7}));S.position.set(e.start.x,M+.015,e.start.z),this.o.add(S)}this.fb=[r-.5,-.5,n,s]}patrz(t){let e=Math.sin(t),n=Math.cos(t);for(let[s,r,a]of this.mury)s.visible=r*e<.3&&a*n<.3;this.flaga&&(this.flaga.rotation.y=t)}bum(){}gruz(){}rusz(t){let e=this.g,n=this.cz+=t;for(let s in this.bramy)for(let[r,a]of this.bramy[s].l){let o=e.bramy[s];r.position.y=a+.5-o*1.06,r.visible=o<.99}for(let s of this.misy){let r=e.wlane[s.z]/e.prog[s.z];s.v+=(r-s.v)*Math.min(1,t*7);let a=s.R*(.8+.2*s.v);s.pl.visible=s.v>.02,s.pl.position.y=.02+(Ji-.05)*s.v,s.pl.scale.set(a,.05+.05*s.v,a),s.m.emissiveIntensity=r>=1?1.1:.25+.1*Math.sin(n*4)}if(this.rura)for(let s of this.rura.children.slice(2))s.rotation.y-=t*4}usun(){this.o.removeFromParent(),this.o.traverse(t=>{if(t.geometry?.dispose(),t.material)for(let e of[t.material].flat())e.map?.dispose(),e.dispose();t.dispose?.()})}};var st=i=>document.getElementById(i),be=Ee*5,Ki=(i,t,e)=>i<t?t:i>e?e:i,gr=document.body.classList,Qn=new ql({canvas:st("gl"),antialias:!0,powerPreference:"high-performance"});Qn.shadowMap.enabled=!0;Qn.shadowMap.type=ds;Qn.toneMapping=ha;Qn.toneMappingExposure=1.15;var Ii=new kr;Ii.background=new Vt(461596);var tn=new mn(36,1,2,70);Ii.add(new aa(11059455,2760760,1.5));var fi=new la(14674175,2.6);fi.castShadow=!0;fi.shadow.mapSize.set(1024,1024);Object.assign(fi.shadow.camera,{left:-9,right:9,top:11,bottom:-11,near:1,far:30});fi.shadow.radius=3;fi.shadow.bias=-.001;Ii.add(fi,fi.target);var Ip=new yn(384,1024,{type:In}),fr=new us(-1,1,1,-1,.1,30);fr.up.set(0,0,-1);var Mu=new uc(Ii,Ip.texture),bs=(i,t,e={})=>{let n=new Tt(i,new Je({color:t,transparent:!0,depthWrite:!1,...e}));return n.visible=!1,Ii.add(n),n},Vv=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(34,64,4,60,64,60);return e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.45,"rgba(255,255,255,.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Si(i)})(),zp=Array.from({length:Qe},()=>bs(new ln(1.9,1.35).rotateX(-Math.PI/2),16777215,{map:Vv,blending:ca})),pr=bs(new An(1,40).rotateX(-Math.PI/2),10847999,{depthTest:!1,opacity:.8}),Na=bs(new Ke(.52,.62,44).rotateX(-Math.PI/2),16758087,{depthTest:!1}),Lp=Array.from({length:3},()=>[bs(new An(1,32).rotateX(-Math.PI/2),10124287,{opacity:.75}),...Array.from({length:7},()=>bs(new ln(1,.07).translate(.5,0,0).rotateX(-Math.PI/2),12166399,{opacity:.8}))]),Dp=["h","t","f","y"].map(i=>[i,bs(new Ke(.62,.72,40).rotateX(-Math.PI/2),pu[i])]);pr.renderOrder=Na.renderOrder=5;var gu=0,$,fn,Su=new Map,Ua=new Map,ka=0,Re="menu",Np=0;var mr=0,xu=0,$n=new V,Bn=new V,Mc=()=>{Su=Ua,Ua=new Map([...$.kr,...$.duchy].map(i=>[i.id,$f(i)]))},_r={czytaj(i){try{return+localStorage.getItem("rtec-tor-"+i)||0}catch{return 0}},pisz(i,t){try{localStorage.setItem("rtec-tor-"+i,t)}catch{}}},Sn=i=>{if(Re!=="scenka")try{navigator.vibrate?.(i)}catch{}},Pp=()=>{};function bu(i){fn?.usun();let t=ee[i].pietra;$=t?new gc(i):ee[i].oo?new ic(i):new qi(i),gu=0,fn=t?new xc(Ii,$):new dc(Ii,$),kp()}function kp(){let i=!!$.pietra;st("film").hidden=!$.oo,st("akcje").hidden=!!i,st("dziel").hidden=$.bliska,st("strzal").hidden=!!$.oo,st("oo").hidden=!$.oo,i&&(dr.set(0,2,($.H-1)/2),ur=0,vc=!1),Xp(Qi),ka=Np=0,Su=new Map,Ua=new Map,Mc(),Mc(),Ac(),$n.set($.wyb.x*.5,0,$.wyb.z-2),Mu.fb.set(...fn.fb);let[t,e,n,s]=fn.fb;Object.assign(fr,{left:-n/2,right:n/2,top:s/2,bottom:-s/2}),fr.updateProjectionMatrix(),fr.position.set(t+n/2,12,e+s/2),fr.lookAt(t+n/2,0,e+s/2),mr=1}var $i=new Ea(0,1);function xr(i){$i=new Ea(i,$i.tor===i?$i.proba+1:1),bu(i),pp($,$i),st("pomin").hidden=!0,bn("gra")}var It=null,Sc=matchMedia("(hover:hover) and (pointer:fine)"),Up=new Set;function bc(i){let t=ru(i).filter(e=>!Up.has(e.id));t.length?Fp(t,()=>xr(i)):xr(i)}function Fp(i,t){It={lista:i,koniec:t,n:-1},st("pBary").replaceChildren(...i.map(()=>{let e=document.createElement("i");return e.append(document.createElement("b")),e})),st("palec").hidden=Sc.matches,st("kursor").hidden=!Sc.matches,bn("scenka"),wc()}function Hv(){let i={g:$,sw:fn,zapis:$i};fn.o.visible=!1,fn=null,Fp(ep(i.g.tor),()=>{fn.usun(),{g:$,sw:fn,zapis:$i}=i,fn.o.visible=!0,kp(),bn("gra")})}function wc(i=!1){if(It.n++,It.n>=It.lista.length){if(!i)return wu();It.n=0,It.raz=!0}st("pGraj").classList.toggle("gotowe",!!It.raz||It.lista.length===1);let t=It.lista[It.n];bu(t.nr),st("klawisze").hidden=!Sc.matches||!t.klawisze,It.na=null,Object.assign(It,{gen:t.graj($),k:0,dl:t.dl||480,cel:"joy",dotyk:!1,we:{x:0,z:0}})}function wu(){for(let t of It.lista)Up.add(t.id);let i=It.koniec;It=null,st("joy").hidden=!0,i()}function Wv(){let i=It.gen.next();if(i.done)return It.lista[It.n].dl=It.k,null;It.k++;let t=i.value;return It.we=t.we,It.dotyk=!!t.dotyk,t.cel&&(It.cel=t.cel),t.na?It.na=t.na:t.dotyk&&It.cel==="joy"&&(It.na=[$.wyb.x+t.we.x*2,$.wyb.z+t.we.z*2]),t.we}function Xv(i){[...st("pBary").children].forEach((u,d)=>{u.firstChild.style.transform=`scaleX(${d<It.n?1:d>It.n?0:Math.min(1,It.k/It.dl)})`});let t=It.cel==="oo",{x:e,z:n}=It.we;if(st("oo").classList.toggle("on",t&&It.dotyk),Sc.matches){let u={g:n<-.2,d:n>.2,l:e<-.2,p:e>.2};for(let f in u)st("k"+f).classList.toggle("on",!!$.klaw&&It.dotyk&&!t&&u[f]);st("ks").classList.toggle("on",t&&It.dotyk);let d=st("kursor");if(d.classList.toggle("l",It.dotyk&&!t&&!$.klaw),d.classList.toggle("p",It.dotyk&&t),!$.klaw){let[f,g]=Oa(...It.na?[It.na[0],0,It.na[1]]:[$.wyb.x+1,0,$.wyb.z+.6]),_=1-Math.exp(-i*12);It.mx=It.mx===void 0?f:It.mx+(f-It.mx)*_,It.my=It.my===void 0?g:It.my+(g-It.my)*_}d.style.opacity=$.klaw?0:1,d.style.transform=`translate(${It.mx??0}px,${It.my??0}px)`;return}let s=st("oo").getBoundingClientRect(),r=gr.contains("prawa")?innerWidth*.3:innerWidth*.68,a=innerHeight-150,o=t?s.x+s.width/2:r+e*yr,l=t?s.y+s.height/2:a+n*yr,c=1-Math.exp(-i*(It.dotyk&&!t?26:11));It.px=It.px===void 0?o:It.px+(o-It.px)*c,It.py=It.py===void 0?l:It.py+(l-It.py)*c,It.ps=(It.ps??1.12)+((It.dotyk?.94:1.12)-(It.ps??1.12))*(1-Math.exp(-i*22)),st("palec").style.transform=`translate(${It.px}px,${It.py}px) scale(${It.ps})`;let h=It.dotyk&&!t;st("joy").hidden=!h,h&&(st("joy").style.transform=`translate(${r}px,${a}px)`,st("galka").style.transform=`translate(${It.px-r}px,${It.py-a}px)`)}function bn(i){Re==="wynik"&&i!=="wynik"&&i!=="uwagi"&&Gp(),Re=i,gr.remove("menu","gra","wynik","uwagi","scenka","witaj"),st("oo").classList.remove("on"),gr.add(i),Ac(),i==="menu"&&jv()}function Op(i){gr.toggle("prawa",i),st("strona").textContent=`Przyciski: po ${i?"prawej":"lewej"}`,_r.pisz("strona",i?1:0)}var qv='<svg viewBox="0 0 32 36"><path class="p" d="M9 17v-6a7 7 0 0 1 14 0v6" fill="none" stroke="currentColor" stroke-width="4"/><rect x="4" y="16" width="24" height="18" rx="4" fill="currentColor"/><circle cx="16" cy="25" r="3" fill="#070b1c"/></svg>';function jv(){st("wroc").hidden=!$||$.meta||!$.k;let i=(e,n,s)=>{let r=document.createElement("button"),a=_r.czytaj(ee[n].nazwa);return r.textContent=`${s}. ${e.nazwa}`,a&&(r.className="ok",r.setAttribute("aria-label",r.textContent+", przejechany")),r.onclick=()=>bc(n),r},t=(e,n)=>st(e).replaceChildren(...ee.filter(n).map((s,r)=>i(s,ee.indexOf(s),r+1)));t("proba",e=>e.oo),st("menu").scrollTop=0}var Bp=-1,Ci={};function Yv(i){Ci={plansza:ee[$.tor].nazwa},st("wTytul").textContent=i?"Pominięta":"Meta!";for(let t of document.querySelectorAll("#ocena button"))t.setAttribute("aria-pressed",!1)}function Gp(){(Ci.trudnosc||Ci.fajna)&&gp(Ci.plansza,{trudnosc:Ci.trudnosc||"",fajna:Ci.fajna||""}),Ci={}}function Vp(i=!1){i||_r.pisz(ee[$.tor].nazwa,1),du(i?"pominieta":"meta"),Yv(i);let t=s=>s.oo?5:s.seria?4:s.pietra?3:s.komora?1:s.tempo?2:0,e=ee.filter(s=>t(s)===t(ee[$.tor])),n=e[e.indexOf(ee[$.tor])+1];Bp=ee.indexOf(n),st("wOpis").textContent=n?`Dalej: ${n.nazwa}`:"To była ostatnia plansza. Dzięki za testy!",st("dalej").hidden=!n,bn("wynik")}var Hp=0;function Zv(i){st("dymek").textContent=i,st("dymek").classList.add("on"),Hp=1.2}var yc={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Tc=new Set,yr=54,Pt={id:null,x:0,y:0,dx:0,dy:0,ruch:!1},de={r:"dziel",id:null,t:0,on:!1};function Ac(){Tc.clear(),Pt.id=de.id=null,Pt.mysz=!1,Pt.cel=null,Pt.dx=Pt.dy=0,de.on=!1,st("joy").hidden=!0;for(let i of["dziel","strzal"])st(i).classList.remove("on")}var Ln=Math.PI/180,Wp=-90*Ln,Qi=_r.czytaj("widok"),_c=-45*Ln,Pi=-45*Ln,hr=Wp,za=13*Ln,ur=0,vc=!1,dr=new V,La=22;function Xp(i){Qi=i,_r.pisz("widok",i),[0,1,2].forEach(t=>{st("w"+t).classList.toggle("on",t===i),st("w"+t).setAttribute("aria-pressed",t===i)}),st("obrot").hidden=i!==1||!$?.pietra,st("widoki").hidden=!$?.pietra}function Jv(i,t){if(Math.hypot(i,t)<.13)return{x:0,z:0};if(Qi===1)return{x:Math.cos(Pi)*i+Math.sin(Pi)*t,z:-Math.sin(Pi)*i+Math.cos(Pi)*t};if(Qi===2)return{x:-t,z:i};if(Math.abs(i)<.13)return{x:0,z:0};let e=$.wyb,n=0;for(let s in $.poj){let r=$.poj[s];Math.abs(r.y-e.y)<.3&&Math.abs(r.z-e.z)<1.15&&(r.z-e.z)*i>-.4&&(n=-.95)}return{x:Math.max(-1,Math.min(1,(n-e.x)*2.5)),z:n&&Math.abs(n-e.x)>.35?i*.35:i}}function Kv(i,t,e,n){let s=Math.max(...$.wys.flat().filter(g=>g<50)),r=($.H-1)/2,a=(s+3.4)/e,o=Math.max(.2,($.H-7)/2),l=Math.max(7.3/(e*t),a),c=s/2+.35,h=Wp,u=13*Ln,d=r+Math.max(-o,Math.min(o,(n.z-r)*.8));Qi===1?(_c+=(Pi-_c)*(1-Math.exp(-i*9)),h=_c,u=36*Ln,l=Math.max(9.6/(e*t),a),d=r):Qi===2&&(vc=$.doKrawedzi()<(vc?1.75:1.35)||$.nitki.length>0,ur+=((vc?1:0)-ur)*(1-Math.exp(-i*4)),u=(68-55*(ur*ur*(3-2*ur)))*Ln);let f=1-Math.exp(-i*7);hr=Qi===1?h:hr+(h-hr)*f,za+=(u-za)*(Qi===2?1:f),La+=(l-La)*f,dr.lerp(Bn.set(0,c,d),1-Math.exp(-i*5)),fn.patrz(hr),tn.position.set(dr.x+La*Math.cos(za)*Math.sin(hr),dr.y+La*Math.sin(za),dr.z+La*Math.cos(za)*Math.cos(hr)),tn.lookAt(dr),tn.updateMatrixWorld(),$n.set(0,0,r)}var Fa=()=>{let i=Qv();return $?.pietra?Jv(i.x,i.z):i};function Tu(i,t){if(Bn.set(i/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(tn).sub(tn.position),Bn.y>-.001)return null;let e=-tn.position.y/Bn.y;return{X:tn.position.x+Bn.x*e,Z:tn.position.z+Bn.z*e}}function $v(){let i=Pt.mysz?Tu(Pt.x,Pt.y):Pt.cel;if(!i)return{x:0,z:0};let t=$.wyb,e=i.X-t.x,n=i.Z-t.z,s=Math.hypot(e,n),r=s<.12?0:Math.min(1,s/1.2)/s;if(Pt.kto!==t&&(Pt.kto=t,$.kr.length>1&&(Pt.guzik||$.kr.some(a=>a!==t&&Math.hypot(a.x-i.X,a.z-i.Z)<1.5))&&(Pt.cel=null,Object.assign(Pt,{czeka:!0,cx:Pt.x,cy:Pt.y}))),Pt.guzik=!1,Pt.mysz){if(Pt.czeka&&Math.hypot(Pt.x-Pt.cx,Pt.y-Pt.cy)<24)return{x:0,z:0};Pt.czeka=!1}else{if(!Pt.cel)return{x:0,z:0};if((Math.hypot(t.vx,t.vz)>.25||$.pz||t.szyna||t.leci)&&(Pt.stoi=$.k),!r||$.k-Pt.stoi>40)return Pt.cel=null,{x:0,z:0}}return{x:e*r,z:n*r}}function Qv(){let i=0,t=0;for(let n of Tc)yc[n]&&(i+=yc[n][0],t+=yc[n][1]);return i||t?(Pt.cel=null,{x:i,z:t}):Pt.mysz||Pt.cel?$v():Math.hypot(Pt.dx,Pt.dy)>7?{x:Pt.dx/yr,z:Pt.dy/yr}:{x:0,z:0}}var qp=()=>{let i=Fa();return de.on&&de.palec?de.kier??i:i};for(let i of[0,1,2])st("w"+i).addEventListener("click",t=>{Xp(i),t.currentTarget.blur()});{let i=st("obrot"),t=null,e=0,n=!1;i.addEventListener("pointerdown",r=>{t=r.clientX,e=Pi,n=!1,i.setPointerCapture(r.pointerId)}),i.addEventListener("pointermove",r=>{if(t===null)return;let a=r.clientX-t;Math.abs(a)>10&&(n=!0),n&&(Pi=e-a*.9*Ln)});let s=()=>{t!==null&&(t=null,Pi=n?Math.round((Pi-45*Ln)/(90*Ln))*90*Ln+45*Ln:e-90*Ln)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}var Au=["dziel","strzal"],tM=i=>i==="strzal"?1:$.wyb.m-1,jp=()=>Kf(((de.stop||performance.now())-de.t)/1e3,tM(de.r));function yu(){de.on=!1;for(let i of Au)st(i).classList.remove("on")}function _u(i,t){Re!=="gra"||de.on||(Object.assign(de,{r:i,id:t,t:performance.now(),on:!0,kier:null,stop:0,palec:!1}),st(i).classList.add("on"))}function Yp(){if(!de.on)return;let i=jp(),t=qp(),e=st(de.r),n=de.r==="strzal"?de.kier&&de.palec?$.podziel(t):$.strzel(Fa()):$.odloz(i);yu(),n?(e.classList.remove("nie"),e.offsetWidth,e.classList.add("nie")):Sn(18)}function Eu(){st("joy").hidden=Pt.id===null||!Pt.ruch||Pt.mysz,st("joy").style.transform=`translate(${Pt.x}px,${Pt.y}px)`,st("galka").style.transform=`translate(${Pt.dx}px,${Pt.dy}px)`}st("gl").addEventListener("pointerdown",i=>{if(Re==="gra"){if($.oo&&i.pointerType==="mouse"&&i.button){i.button===2&&Ba(i);return}Pt.id===null&&(Object.assign(Pt,{id:i.pointerId,x:i.clientX,y:i.clientY,dx:0,dy:0,ruch:!0,t:performance.now(),dal:!1,mysz:!!$.oo&&i.pointerType==="mouse",kto:$.wyb,guzik:!1,cx:i.clientX,cy:i.clientY,czeka:!1,cel:null}),st("gl").setPointerCapture(i.pointerId),Eu())}});st("gl").addEventListener("contextmenu",i=>i.preventDefault());st("gl").addEventListener("pointermove",i=>{if(i.pointerId!==Pt.id)return;if(Pt.mysz){i.buttons&2&&i.button===2&&Ba(i),Math.hypot(i.clientX-Pt.cx,i.clientY-Pt.cy)>14&&(Pt.dal=!0),Pt.x=i.clientX,Pt.y=i.clientY;return}let t=i.clientX-Pt.x,e=i.clientY-Pt.y,n=Math.hypot(t,e);if(n>yr){let s=1-yr/n;Pt.x+=t*s,Pt.y+=e*s,t-=t*s,e-=e*s}Pt.dx=t,Pt.dy=e,n>14&&(Pt.dal=!0),Eu()});var Oa=(i,t,e)=>(Bn.set(i,t,e).project(tn),[(Bn.x+1)/2*innerWidth,(1-Bn.y)/2*innerHeight]),eM=i=>{let t=i&&$.kr.length===1&&Tu(i.clientX,i.clientY),e=t?Math.hypot(t.X-$.wyb.x,t.Z-$.wyb.z):0;return e>.4?{x:(t.X-$.wyb.x)/e,z:(t.Z-$.wyb.z)/e}:Fa()},Ba=i=>{if(Re!=="gra"||!$.oo)return;let t=st("oo"),e=ou(eM(i));Pt.cel=null,$i.przycisk(e),Pt.guzik=!0,$.guzik(e)?(t.classList.remove("nie"),t.offsetWidth,t.classList.add("nie")):Sn(18)};st("oo").addEventListener("pointerdown",i=>{i.preventDefault(),Ba()});var Zp=i=>{i&&$.wolaj(i)&&Sn(10)},nM=i=>{if(i.pointerId===Pt.id){if(Pt.mysz)i.type==="pointerup"&&performance.now()-Pt.t<280&&!Pt.czeka&&(Pt.cel=Tu(i.clientX,i.clientY),Pt.stoi=$.k);else if(i.type==="pointerup"&&performance.now()-Pt.t<280&&!Pt.dal){let t=null,e=40;for(let s of $.kr)if(s!==$.wyb){let[r,a]=Oa(s.x,s.y+.1,s.z),o=Math.hypot(r-i.clientX,a-i.clientY);o<e&&(e=o,t=s)}let n=null;for(let s in $.poj)if($.wlane[s]){let[r,a]=Oa($.poj[s].x,Math.max(0,$.poj[s].y)+.1,$.poj[s].z),o=Math.hypot(r-i.clientX,a-i.clientY);o<e&&(e=o,n=s)}$.oo?t&&Ba():n?$.oproznij(n)&&Sn(10):Zp(t)}Pt.id=null,Pt.mysz=!1,Pt.dx=Pt.dy=0,Eu()}};for(let i of["pointerup","pointercancel"])st("gl").addEventListener(i,nM);for(let i of Au){let t=st(i);t.addEventListener("pointerdown",e=>{e.preventDefault(),_u(i,e.pointerId),de.x=e.clientX,de.y=e.clientY,t.setPointerCapture(e.pointerId)}),t.addEventListener("pointerup",e=>{if(e.pointerId!==de.id)return;let n=t.getBoundingClientRect(),s=Math.hypot(e.clientX-n.x-n.width/2,e.clientY-n.y-n.height/2);(i==="strzal"?de.stop&&!de.kier:s>n.width)?yu():Yp()}),i==="strzal"&&t.addEventListener("pointermove",e=>{if(e.pointerId!==de.id||!de.on)return;let n=t.getBoundingClientRect(),s=e.clientX-n.x-n.width/2,r=e.clientY-n.y-n.height/2,a=Math.hypot(s,r);!de.stop&&Math.hypot(e.clientX-de.x,e.clientY-de.y)<22||(de.stop||=performance.now(),de.palec=!0,de.kier=a<26?null:{x:s/a,z:r/a})}),t.addEventListener("pointercancel",yu)}addEventListener("keydown",i=>{if(Re==="scenka"&&!i.repeat&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&i.code!=="Tab"){i.preventDefault(),i.code==="Escape"?wu():wc();return}if(Re==="gra"&&((i.code in yc||i.code==="Space")&&i.preventDefault(),!i.repeat)){if(Tc.add(i.code),i.code==="Space"&&($.oo?Ba():_u("dziel","Space")),i.code==="KeyF"&&!$.oo&&_u("strzal","KeyF"),i.code==="KeyE"){$.kr.forEach(t=>$.wolaj(t));for(let t in $.poj)$.oproznij(t)}i.code==="KeyR"&&xr($.tor),i.code==="Escape"&&bn("menu")}});addEventListener("keyup",i=>{Tc.delete(i.code),i.code===de.id&&Yp()});addEventListener("blur",Ac);document.addEventListener("visibilitychange",()=>{document.hidden&&(Gp(),mp(),Ac(),Re==="gra"&&$.k&&bn("menu"))});addEventListener("contextmenu",i=>{i.target!==st("uTekst")&&i.preventDefault()});Op(!!_r.czytaj("strona"));st("strona").onclick=()=>Op(!gr.contains("prawa"));st("pauza").onclick=()=>bn("menu");st("restart").onclick=()=>{xr($.tor),Sn(12),st("restart").blur()};st("wroc").onclick=()=>bn("gra");st("znow").onclick=()=>xr($.tor);st("dalej").onclick=()=>bc(Bp);st("film").onclick=Hv;st("pokaz").onclick=()=>wc();st("pGraj").onclick=i=>{i.stopPropagation(),wu()};st("spis").onclick=()=>bn("menu");{let i="gra",t=()=>{st("uTekst").blur(),bn(i)},e=()=>{i=Re,st("uTytul").textContent=`Uwaga: ${ee[$.tor].nazwa}`,st("uStan").textContent="",st("uWyslij").disabled=!1,st("uKopiuj").hidden=!fu().length,bn("uwagi"),st("uTekst").focus()};st("uwaga").onclick=e,st("uwaga2").onclick=e,st("uWroc").onclick=t,st("uTekst").addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Escape"&&t(),n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&st("uForm").requestSubmit()}),st("uForm").addEventListener("submit",async n=>{n.preventDefault();let s=st("uTekst").value.trim();if(!s){st("uTekst").focus();return}if(st("uWyslij").disabled)return;st("uWyslij").disabled=!0,st("uStan").textContent="Zapisuję…";let r=null;st("uTekst").value="";let a=await Promise.race([xp(s),new Promise(o=>setTimeout(o,8e3,!1))]);Re==="uwagi"&&(st("uWyslij").disabled=!1,a?(st("uStan").textContent="Zapisane.",setTimeout(()=>{Re==="uwagi"&&!st("uTekst").value&&t()},700)):(st("uStan").textContent="Zapisane na tym urządzeniu, ale jeszcze nie wysłane. Wyślę przy następnym otwarciu gry albo skopiuj i wklej w czacie.",st("uKopiuj").hidden=!1))}),st("uKopiuj").onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(fu())),st("uStan").textContent="Skopiowane."}catch{st("uStan").textContent="Przeglądarka nie pozwoliła skopiować."}}}var Jp=Array.from({length:Qe},()=>bs(new Ke(.86,1,40).rotateX(-Math.PI/2),12033023,{opacity:.85})),iM=Array.from({length:7},()=>{let i=document.createElement("button");return i.className="brzeg",i.hidden=!0,st("brzegi").append(i),i}),vu=1;function Ru(){Qn.setPixelRatio(Math.min(devicePixelRatio||1,1.75)*vu),Qn.setSize(innerWidth,innerHeight,!1),tn.aspect=innerWidth/innerHeight,tn.updateProjectionMatrix()}addEventListener("resize",Ru);Ru();var sM=Array.from({length:Qe},()=>new Float32Array(ec));function rM(){let i=[],t=[...Mu.box.map(e=>e.m),...zp,pr,Na,...Jp,...Lp.flat(),...Dp.map(e=>e[1])];for(let e of t)i.push(e.visible),e.visible=!1;Qn.setRenderTarget(Ip),Qn.render(Ii,fr),Qn.setRenderTarget(null),t.forEach((e,n)=>{e.visible=i[n]})}function Kp(i){Re==="scenka"&&Xv(i),fn.rusz(i);let t=Ki(ka*Wt,0,1),e=[...Ua.keys()].slice(0,Qe),n=e.map((y,E)=>{let C=Ua.get(y),P=Su.get(y)||C,U=sM[E];for(let B=0;B<ec;B++)U[B]=P[B]+(C[B]-P[B])*t;let N=C[be+3]-P[be+3];return U[be+3]=P[be+3]+Math.atan2(Math.sin(N),Math.cos(N))*t,U}),s=Math.max(0,e.indexOf($.wyb.id)),r=n[s],a=$.wyb,o=innerWidth/innerHeight,l=2*Math.tan(Math.PI/10),c=ee[$.tor],h=c.cale,u=h?Math.max(($.W-.4)/(l*o),($.H+(o<1?7:2))/l):o<1?Ki((c.kadry?9.3:8.4)/(l*o),14,31):17,d=l/2*u*o,f=Math.max(0,$.W/2-d+.6);if(h)$n.set(0,0,$.H/2+(o<1?1.6:0));else if(r&&c.kadry){let y=a.x-$.x0,E=c.kadry.findIndex(([X,it,W,K])=>y>X+.6&&y<X+W-1.6&&a.z>it+.6&&a.z<it+K-1.6);E>=0&&(gu=E);let[C,P,U,N]=c.kadry[gu],B=$.x0+C+(U-1)/2,q=P+(N-1)/2;$n.lerp(Bn.set(B+Ki((a.x-B)*.1,-.5,.5),0,q+(o<1?1.6:0)+Ki((a.z-q)*.12,-.8,.8)),1-Math.exp(-i*3.2))}else r&&$n.lerp(Bn.set(Ki(r[be]+a.vx*.12,-f,f),0,r[be+2]-(o<1?1.6:.8)+Ki(a.vz*.22,-2.6,2.2)),1-Math.exp(-i*4.2));xu*=Math.exp(-i*9);let g=Math.sin(performance.now()*.07)*xu;$.pietra?Kv(i,o,l,r?{x:r[be],z:r[be+2]}:a):(tn.position.set($n.x+g,u*.88,$n.z+u*.475),tn.lookAt($n.x+g,0,$n.z),tn.updateMatrixWorld()),fi.target.position.set(Math.round($n.x),0,Math.round($n.z)),fi.position.copy(fi.target.position).add(Bn.set(-5,13,-4)),mr>0&&(mr-=i,rM()),zp.forEach((y,E)=>{let C=n[E];if(y.visible=!!C&&C[be+4]>0&&C[be+1]>-.05&&!($.pietra&&$.h(C[5]+Math.cos(C[be+3])*.5,C[7]+Math.sin(C[be+3])*.5)!==C[be+1]),!y.visible)return;let P=C[be+3],U=C[be+4];y.scale.setScalar(Math.max(.01,U)),y.position.set(C[5]+Math.cos(P)*.78*U,.03+($.pietra?Math.max(0,C[be+1]):0)+E*.001,C[7]+Math.sin(P)*.78*U),y.rotation.y=-P,y.material.color.lerpColors(Ss[0].g,Ss[1].g,C[be+6]).multiplyScalar(.7-.3*C[be+6])});let _=qp(),p=Math.hypot(_.x,_.z),m=Math.hypot(a.vx,a.vz),M=p>.15?Math.atan2(_.z,_.x):m>.8?Math.atan2(a.vz,a.vx):a.a,S=de.on&&Re==="gra"&&r&&!$.meta&&$.martwa<=0,v=S?jp():0,R=de.r==="strzal",b=R?$.strzaly():{n:1,m:v},x=b.n*b.m;pr.visible=!!S&&!R&&a.m>1,pr.visible&&(pr.position.set(r[be],.5,r[be+2]),pr.scale.setScalar(.45*Ue(v)));let w=R&&de.kier,D=!(S&&R&&w)&&(Re==="gra"||Re==="scenka")&&r&&!$.meta&&a.m>1?$.cel:null;Na.visible=!!D,D&&(Na.position.set(D.x,$.oo?.06:.56,D.z),Na.scale.setScalar(($.oo?.6:1)+.1*Math.sin(performance.now()/150))),Lp.forEach(([y,...E],C)=>{if(y.visible=D?!C:!!S&&R&&!!w&&a.m>1&&C<b.n,E.forEach(q=>{q.visible=!1}),!y.visible)return;let P=M+(C?(C===1?-1:1)*nu:0),U=D?{...D,pkt:[[r[be],r[be+2]],...D.pkt.slice(1)]}:$.droga($.celuj(P,1)??P,1),N=U.cel?99:7,B=U.pkt[0];E.forEach((q,X)=>{let it=U.pkt[X],W=U.pkt[X+1];if(!W||N<=0)return;let K=Math.min(N,Math.hypot(W[0]-it[0],W[1]-it[1])),ot=Math.atan2(W[1]-it[1],W[0]-it[0]);N-=K,q.visible=!0,q.material.color.setHex(D?16758087:12166399),q.material.opacity=D?.3:.8,q.position.set(it[0],.04,it[1]),q.rotation.y=-ot,q.scale.x=Math.max(.01,K),B=[it[0]+Math.cos(ot)*K,it[1]+Math.sin(ot)*K]}),y.position.set(B[0],.045,B[1]),D&&(y.visible=!1),y.scale.setScalar(.36*Ue(1)*(U.cel?1.25:1)),y.material.color.setHex(U.cel?16777215:10124287)});let I=0;for(let[y,E]of Dp){let C=$.moc[y];E.visible=C>0&&!!r,E.visible&&(E.position.set(r[be],.035,r[be+2]),E.scale.setScalar(.55+.45*Ue(a.m)+.16*I++),E.material.opacity=C>1.6?.9:.45+.45*Math.sin(C*18))}let L=[3,4,5].filter(y=>y in $.dzwony),F=L.length===3?L.map(y=>+$.dzwony[y]).join(""):"";F!==st("cele").dataset.stan&&(st("cele").dataset.stan=F,st("cele").replaceChildren(...[...F].map(y=>{let E=document.createElement("i");return E.innerHTML=qv,y==="1"&&(E.className="ok"),E})),st("cele").setAttribute("aria-label",`Otwarte kłódki: ${[...F].filter(y=>y==="1").length} z 3`));for(let y of Au)st(y).classList.toggle("mala",a.m<2);$.oo&&(st("oo").dataset.kto=$.pz?"mala":$.stan),Jp.forEach((y,E)=>{let C=n[E],P=C&&$.kr.find(N=>N.id===e[E]);if(y.visible=!!P&&!$.bliska&&P!==a&&!P.wraca&&!P.leci&&!P.szyna&&P.y>-.1,!y.visible)return;let U=performance.now()/1300%1;y.position.set(C[be],.03+($.pietra?C[be+1]:0),C[be+2]),y.scale.setScalar(.3+.42*Ue(P.m)+.3*U),y.material.opacity=.9*(1-U)});let k=Re==="gra"&&!$.bliska?[...$.kr.filter(y=>y!==a&&!y.wraca).map(y=>({x:y.x,z:y.z,m:y.m,bierz:()=>Zp(y)})),...Object.keys($.poj).filter(y=>$.wlane[y]).map(y=>({...$.poj[y],m:$.wlane[y],bierz:()=>{$.oproznij(y)&&Sn(10)}}))]:[];iM.forEach((y,E)=>{let C=k[E],P=!0;if(C){let[U,N]=Oa(C.x,0,C.z);P=U>0&&U<innerWidth&&N>50&&N<innerHeight,P||(y.style.transform=`translate(${Ki(U,34,innerWidth-34)-28}px,${Ki(N,90,innerHeight-170)-28}px)`,y.dataset.m!==String(C.m)&&(y.dataset.m=C.m,y.innerHTML=`<svg viewBox="-28 -28 56 56"><circle r="${21*Ue(C.m)}" fill="#e6ecff"/></svg>`,y.setAttribute("aria-label",`Przywołaj kawałek o masie ${C.m}`)),y.onclick=()=>{C.bierz(),y.blur()})}y.hidden=P}),Mu.ustaw(n,tn,2*Math.tan(tn.fov*Math.PI/360)/Qn.domElement.height,$.pietra?y=>{let E=$.h(y[be],y[be+2]);return E>50?0:Math.min(E,y[be+1])}:null),Qn.render(Ii,tn)}function $p(i){if(!(Re==="menu"||Re==="witaj")){if($.meta){Re==="gra"&&(Np+=i)>.55&&Vp();return}if(!(Re!=="gra"&&Re!=="scenka"))for((Hp-=i)<0&&st("dymek").classList.remove("on"),ka+=i;ka>=1/Wt;){ka-=1/Wt;let t=Re==="scenka"?Wv():$.oo?ou(Fa()):Fa();if(!t){wc(!0);break}$.oo&&Re==="gra"&&$i.krok(t);for(let e of $.takt(t,de.on&&de.r==="strzal"&&!!de.kier))e.otwarta!==void 0?mr=.6:e==="punkt"?Zv("Punkt kontrolny"):e.odboj?(fn.odboj(e.odboj),Sn(15),Pp("odbojnia")):e==="rynna"?(Sn(20),Pp("rynna")):e.bum?(fn.bum(e.bum),Sn(12)):e.gruz?(fn.gruz(e.gruz,e.vx,e.vz),xu=.12,Sn(25),mr=.1):e==="dzwon"||e==="plyta"?(Sn(20),mr=.6):e==="trzask"?Sn(15):e==="spadla"||e==="meta"?Sn(40):["pad","skok","sklejone","moc","przecisk","portal","kropelka"].includes(e)&&Sn(9);if(Mc(),$.meta)break}}}var mu=0,Da=0;function Qp(i){requestAnimationFrame(Qp);let t=Math.min(.05,(i-mu)/1e3||.016);Re==="gra"&&fp((i-mu)/1e3||.016),mu=i,$p(t),Kp(t),t>.022?Da++:Da=Math.max(0,Da-.5),Da>40&&vu>.5&&(vu*=.82,Da=0,Ru())}async function aM(){try{await Promise.race([document.fonts.load('700 40px "Bricolage Grotesque"',"ąęż"),new Promise(i=>setTimeout(i,1500))])}catch{}gr.add("testy"),st("mTytul").textContent="Oo",document.title="Oo, wersja testowa",st("wOpis").after(st("ocena")),st("ocena").hidden=!1,st("dalej").textContent="Następna plansza",st("spis").textContent="Lista plansz",bu(ee.findIndex(i=>i.oo)),bn("menu"),setInterval(()=>{Re==="gra"&&st("pomin").hidden&&dp(ee[$.tor].nazwa,$.k/60)&&(st("pomin").hidden=!1)},1e3),st("pomin").onclick=()=>Vp(!0);for(let i of document.querySelectorAll("#ocena button"))i.onclick=()=>{let{co:t,v:e}=i.dataset,n=Ci[t]===e;Ci[t]=n?"":e;for(let s of document.querySelectorAll(`#ocena [data-co=${t}]`))s.setAttribute("aria-pressed",!n&&s===i)};st("pseudo").value=cp(),st("tForm").addEventListener("submit",i=>{i.preventDefault(),hp(st("pseudo").value),st("pseudo").blur();let t=cu();up(),t?bc(ee.findIndex(e=>e.oo)):bn("menu")}),cu()&&bn("witaj"),vs(),location.hash.startsWith("#test")&&(window.proba={nr:i=>ee.findIndex(t=>t.nazwa===i),g:()=>$,obrot:()=>_c,sw:()=>fn,krokCzasu:$p,rysuj:Kp,zdejmij:Mc,graj:xr,trz:de,joy:Pt,ekran:Oa,stan:()=>Re,zacznij:bc,pokaz:()=>It}),location.hash!=="#test"&&requestAnimationFrame(Qp),window.gotowe=!0}aM();})();
