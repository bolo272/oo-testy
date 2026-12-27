(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _d=0,dh=1,vd=2;var fs=1,Md=2,$s=3,Hi=0,$e=1,_n=2,ps=0,Qs=1,ha=2,fh=3,ph=4,Sd=5;var ms=100,bd=101,wd=102,Td=103,Ad=104,Ed=200,Rd=201,Cd=202,Pd=203,mh=204,gh=205,Id=206,zd=207,Ld=208,Dd=209,Nd=210,kd=211,Ud=212,Fd=213,Od=214,vo=0,Mo=1,So=2,Bs=3,bo=4,wo=5,To=6,Ao=7,xh=0,Bd=1,Gd=2,li=0,yh=1,_h=2,vh=3,ua=4,Mh=5,Sh=6,bh=7;var wh=300,wi=301,Wi=302,da=303,fa=304,hs=1e3,ii=1001,Eo=1002,De=1003,el=1004;var Th=1005;var gn=1006,Vd=1007;var gs=1008;var Mn=1009,Ah=1010,Eh=1011,tr=1012,nl=1013,Zn=1014,Pn=1015,In=1016,il=1017,sl=1018,xs=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,Jn=1023,ri=1026,ci=1027,rl=1028,al=1029,Xi=1030,ol=1031;var ll=1033,pa=33776,ma=33777,ga=33778,xa=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,xl=37489,ya=37490,yl=37491,_l=37808,vl=37809,Ml=37810,Sl=37811,bl=37812,wl=37813,Tl=37814,Al=37815,El=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,zl=37821,Ll=36492,Dl=36494,Nl=36495,kl=36283,Ul=36284,_a=36285,Fl=36286;var Ir=2300,Ro=2301,yo=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Hd=3200;var Ol=0,Wd=1,Ti="",Ye="srgb",zr="srgb-linear",Lr="linear",Me="srgb";var _o=7680;var Xd=519,qd=512,jd=513,Yd=514,zh=515,Zd=516,Jd=517,Lh=518,Dh=519,Kd=35044;var Nh="300 es",Nn=2e3,Gs=2001;function im(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sm.Float16Array=Float16Array);function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Dr("canvas");return i.style.display="block",i}var Ou={},Vs=null;function kh(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function Qd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Qd(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Qd(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in Ou||(Ou[t]=!0,Zt(...i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ef={[vo]:vo,[So]:To,[bo]:bo,[Bs]:wo,[Mo]:Mo,[To]:So,[Ao]:Ao,[wo]:Bs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Co=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function am(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function Bl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Uh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*y;p<0&&(d=-d,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new B,Bu=new kn,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],v=s[1],M=s[4],_=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*y+o*v+l*E,r[3]=a*p+o*M+l*S,r[6]=a*m+o*_+l*x,r[1]=c*y+h*v+u*E,r[4]=c*p+h*M+u*S,r[7]=c*m+h*_+u*x,r[2]=d*y+f*v+g*E,r[5]=d*p+f*M+g*S,r[8]=d*m+f*_+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new $t,Gu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cm(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var me=cm();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Dr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lc(s[a].image)):r.push(Lc(s[a]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var um=0,Dc=new B,xn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=gn,a=gs,o=Jn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=er(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=wh;xn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(m+1)/2,S=(h+d)/4,x=(u+y)/4,b=(g+p)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(n,wn)),Li.normalize(),Ha.crossVectors(wn,Li),s[0]=Li.x,s[4]=Ha.x,s[8]=wn.x,s[1]=Li.y,s[5]=Ha.y,s[9]=wn.y,s[2]=Li.z,s[6]=Ha.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],v=n[3],M=n[7],_=n[11],E=n[15],S=s[0],x=s[4],b=s[8],I=s[12],R=s[1],z=s[5],D=s[9],L=s[13],P=s[2],U=s[6],W=s[10],V=s[14],Q=s[3],j=s[7],T=s[11],F=s[15];return r[0]=a*S+o*R+l*P+c*Q,r[4]=a*x+o*z+l*U+c*j,r[8]=a*b+o*D+l*W+c*T,r[12]=a*I+o*L+l*V+c*F,r[1]=h*S+u*R+d*P+f*Q,r[5]=h*x+u*z+d*U+f*j,r[9]=h*b+u*D+d*W+f*T,r[13]=h*I+u*L+d*V+f*F,r[2]=g*S+y*R+p*P+m*Q,r[6]=g*x+y*z+p*U+m*j,r[10]=g*b+y*D+p*W+m*T,r[14]=g*I+y*L+p*V+m*F,r[3]=v*S+M*R+_*P+E*Q,r[7]=v*x+M*z+_*U+E*j,r[11]=v*b+M*D+_*W+E*T,r[15]=v*I+M*L+_*V+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,M=o*f-c*u,_=o*d-l*u,E=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return e*(y*v-p*M+m*_)-n*(g*v-p*E+m*S)+s*(g*M-y*E+m*x)-r*(g*_-y*S+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*a,M=e*l-s*a,_=e*c-r*a,E=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*y-u*g,I=h*p-d*g,R=h*m-f*g,z=u*p-d*y,D=u*m-f*y,L=d*m-f*p,P=v*L-M*D+_*z+E*R-S*I+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(o*L-l*D+c*z)*U,t[1]=(s*D-n*L-r*z)*U,t[2]=(y*x-p*S+m*E)*U,t[3]=(d*S-u*x-f*E)*U,t[4]=(l*R-a*L-c*I)*U,t[5]=(e*L-s*R+r*I)*U,t[6]=(p*_-g*x-m*M)*U,t[7]=(h*x-d*_+f*M)*U,t[8]=(a*D-o*R+c*b)*U,t[9]=(n*R-e*D-r*b)*U,t[10]=(g*S-y*_+m*v)*U,t[11]=(u*_-h*S-f*v)*U,t[12]=(o*I-a*z-l*b)*U,t[13]=(e*z-n*I+s*b)*U,t[14]=(y*M-g*E-p*v)*U,t[15]=(h*E-u*M+d*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,p=a*u,m=o*u,v=l*c,M=l*h,_=l*u,E=n.x,S=n.y,x=n.z;return s[0]=(1-(y+m))*E,s[1]=(f+_)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(p-v)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Gs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Nn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Gs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new B,Hn=new ge,dm=new B(0,0,0),fm=new B(1,1,1),Li=new B,Ha=new B,wn=new B,Hu=new ge,Wu=new kn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,Xu=new B,Es=new kn,pi=new ge,Wa=new B,Sr=new B,mm=new B,gm=new kn,qu=new B(1,0,0),ju=new B(0,1,0),Yu=new B(0,0,1),Zu={type:"added"},xm={type:"removed"},Rs={type:"childadded",child:null},Nc={type:"childremoved",child:null},kc=!0,Uc=!0,an=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new vi,n=new kn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new $t}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Yu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Sr,Wa,this.up):pi.lookAt(Wa,Sr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(pi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};an.DEFAULT_UP=new B(0,1,0);var Pe=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=am(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return me.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ye){me.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ss),Wn.s===0&&(Wn.h=ss.h),ss.s===0&&(ss.h=Wn.h);let n=Pc(Wn.h,ss.h,e),s=Pc(Wn.s,ss.s,e),r=Pc(Wn.l,ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Wt;Wt.NAMES=nf;var Ur=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new B,mi=new B,Oc=new B,gi=new B,Cs=new B,Ps=new B,Ju=new B,Bc=new B,Gc=new B,Vc=new B,Hc=new ve,Wc=new ve,Xc=new ve,Fr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Oc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Oc),c=mi.dot(mi),h=mi.dot(Oc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Ps.subVectors(r,n),Bc.subVectors(t,n);let l=Cs.dot(Bc),c=Ps.dot(Bc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=Cs.dot(Gc),u=Ps.dot(Gc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);Vc.subVectors(t,r);let f=Cs.dot(Vc),g=Ps.dot(Vc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ps,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ju.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ju,o);let m=1/(p+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xa.copy(n.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),qa.subVectors(this.max,br),Is.subVectors(t.a,br),zs.subVectors(t.b,br),Ls.subVectors(t.c,br),!qc(_m,Is,zs,Ls,qa)))return!1;Di.subVectors(zs,Is),Ni.subVectors(Ls,zs),rs.subVectors(Is,Ls);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-rs.z,rs.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,rs.z,0,-rs.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-rs.y,rs.x,0];return qc(e,Is,zs,Ls,qa)?(ja.crossVectors(Di,Ni),e=[ja.x,ja.y,ja.z],qc(e,Is,zs,Ls,qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,Xa=new oi,Is=new B,zs=new B,Ls=new B,Di=new B,Ni=new B,rs=new B,br=new B,qa=new B,ja=new B,as=new B,_m=[1,0,0,0,1,0,0,0,1];function qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new B,Ya=new gt,vm=0,Yn=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Uh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lm(t,this.array)}};var Or=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Br=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mm=new oi,wr=new B,jc=new B,Ui=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(jc)),this.expandByPoint(wr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sm=0,Dn=new ge,Yc=new an,Ds=new B,Tn=new oi,Tr=new oi,ei=new B,Za=new B,Ja=new B,Ze=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(im(t)?Br:Or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Tn.min),Ja.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(Tn.min,Tr.min),Ja.addVectors(Tn.max,Tr.max),Tn.expandByPoint(Za),Tn.expandByPoint(Ja)):(Tn.expandByPoint(Tr.min),Tn.expandByPoint(Tr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),ei.add(Ds)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let h=new B,u=new B,d=new B,f=new gt,g=new gt,y=new gt,p=new B,m=new B;function v(I,R,z){c[I]=c[R]=c[z]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,z),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,z),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(D),o[I].add(p),o[R].add(p),o[z].add(p),l[I].add(m),l[R].add(m),l[z].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let z=M[I],D=z.start,L=z.count;for(let P=D,U=Math.min(t.count,D+L);P<U;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new B,E=new B,S=new B,x=new B;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let R=o[I];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,R);let D=E.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Yn(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zc=new B,bm=new B,wm=new $t,jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wm.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tm=0,Fi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Qs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new B,Jc=new B,Ka=new B,$a=new B,Lo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ka),o=$a.dot(this.direction),l=-$a.dot(Ka),c=$a.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(Ka,d),f}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,b,I,R,z,D,L,P,U,W,V,Q;if(_>=E&&_>=S?(I=l,D=u,U=g,Q=m,l>=0?(x=c,b=h,R=d,z=f,L=y,P=p,W=v,V=M):(x=h,b=c,R=f,z=d,L=p,P=y,W=M,V=v)):E>=S?(I=c,D=d,U=y,Q=v,c>=0?(x=h,b=l,R=f,z=u,L=p,P=g,W=M,V=m):(x=l,b=h,R=u,z=f,L=g,P=p,W=m,V=M)):(I=h,D=f,U=p,Q=M,h>=0?(x=l,b=c,R=u,z=d,L=g,P=y,W=m,V=v):(x=c,b=l,R=d,z=u,L=y,P=g,W=v,V=m)),I===0)return null;let j=x/I,T=b/I,F=1/I,G=R-j*D,Y=z-T*D,N=L-j*U,q=P-T*U,K=W-j*Q,it=V-T*Q,X=K*q-it*N,lt=G*it-Y*K,Mt=N*Y-q*G;if(s){if(X<0||lt<0||Mt<0)return null}else if((X<0||lt<0||Mt<0)&&(X>0||lt>0||Mt>0))return null;let ut=X+lt+Mt;if(ut===0)return null;let zt=F*(X*D+lt*U+Mt*Q);return(ut>0?zt<0:zt>0)?null:this.at(zt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ku=new ge,os=new Lo,Qa=new Ui,$u=new B,to=new B,eo=new B,no=new B,Qu=new B,td=new B,ed=new B,io=new gt,so=new gt,ro=new gt,Kc=new ve,ao=new ve,nd=new B,oo=new B,Et=class extends an{constructor(t=new Ze,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Kc.fromBufferAttribute(a[c],e),o?ao.addScaledVector(Kc,u):ao.addScaledVector(Kc.sub(n),u))}n.add(ao)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Qa.containsPoint(os.origin)===!1&&(os.intersectSphere(Qa,$u)===null||os.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Ku.copy(r).invert(),os.copy(t.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let S=o.getX(_),x=o.getX(_+1),b=o.getX(_+2);s=lo(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=lo(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,E=M;_<E;_+=3){let S=_,x=_+1,b=_+2;s=lo(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let v=p,M=p+1,_=p+2;s=lo(this,a,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Am(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;oo.copy(o),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function lo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,to),i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",c,no);let h=Am(i,t,e,n,to,eo,no,nd);if(h){let u=new B;Fr.getBarycoord(nd,to,eo,no,u),s&&(i.getVertexAttribute("uv",o,io),i.getVertexAttribute("uv",l,so),i.getVertexAttribute("uv",c,ro),h.uv=new gt().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),r&&(i.getVertexAttribute("uv1",o,io),i.getVertexAttribute("uv1",l,so),i.getVertexAttribute("uv1",c,ro),h.uv1=new gt().addScaledVector(io,u.x).addScaledVector(so,u.y).addScaledVector(ro,u.z)),a&&(i.getVertexAttribute("normal",o,Qu),i.getVertexAttribute("normal",l,td),i.getVertexAttribute("normal",c,ed),h.normal=new B().addScaledVector(Qu,u.x).addScaledVector(td,u.y).addScaledVector(ed,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Fr.getNormal(to,eo,no,d.normal),h.face=d,h.barycoord=u}return h}var Gr=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ge,id=new ge,co=[],sd=new oi,Em=new ge,Ar=new Et,Er=new Ui,Mi=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),sd.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Er.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),id.multiplyMatrices(n,Ns),Ar.matrixWorld=id,Ar.raycast(t,co);for(let a=0,o=co.length;a<o;a++){let l=co[a];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,rl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Ui,Rm=new gt(.5,.5),ho=new B,Oi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],v=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-g,E-v).normalize(),s[1].setComponents(c+a,f+h,m+g,E+v).normalize(),s[2].setComponents(c+o,f+u,m+y,E+M).normalize(),s[3].setComponents(c-o,f-u,m-y,E-M).normalize(),n)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,f-d,m-p,E-_).normalize();else if(s[4].setComponents(c-l,f-d,m-p,E-_).normalize(),e===Nn)s[5].setComponents(c+l,f+d,m+p,E+_).normalize();else if(e===Gs)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Rm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new ge,Do=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hr=class extends xn{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends xn{constructor(t,e,n=Zn,s,r,a,o=De,l=De,c,h=ri,u=1){if(h!==ri&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends bi{constructor(t,e=Zn,n=wi,s,r,a=De,o=De,l,c=ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Se=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(y,p,m,v,M,_,E,S,x,b,I){let R=_/x,z=E/b,D=_/2,L=E/2,P=S/2,U=x+1,W=b+1,V=0,Q=0,j=new B;for(let T=0;T<W;T++){let F=T*z-L;for(let G=0;G<U;G++){let Y=G*R-D;j[y]=Y*v,j[p]=F*M,j[m]=P,c.push(j.x,j.y,j.z),j[y]=0,j[p]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),u.push(G/x),u.push(1-T/b),V+=1}}for(let T=0;T<b;T++)for(let F=0;F<x;F++){let G=d+F+U*T,Y=d+F+U*(T+1),N=d+(F+1)+U*(T+1),q=d+(F+1)+U*T;l.push(G,Y,q),l.push(Y,N,q),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xs=class i extends Ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,y=s+1,p=new B,m=new B;for(let v=0;v<=g;v++){let M=0,_=0,E=0,S=0;if(v<=n){let I=v/n,R=I*Math.PI/2;_=-h-t*Math.cos(R),E=t*Math.sin(R),S=-t*Math.cos(R),M=I*u}else if(v<=n+r){let I=(v-n)/r;_=-h+I*e,E=t,S=0,M=u+I*d}else{let I=(v-n-r)/n,R=I*Math.PI/2;_=h+t*Math.sin(R),E=t*Math.cos(R),S=t*Math.sin(R),M=u+d+I*u}let x=Math.max(0,Math.min(1,M/f)),b=0;v===0?b=-.5/s:v===g&&(b=.5/s);for(let I=0;I<=s;I++){let R=I/s,z=R*Math.PI*2,D=Math.sin(z),L=Math.cos(z);m.x=-E*L,m.y=_,m.z=E*D,o.push(m.x,m.y,m.z),p.set(-E*L,S,E*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,x)}if(v>0){let I=(v-1)*y;for(let R=0;R<s;R++){let z=I+R,D=I+R+1,L=v*y+R,P=v*y+R+1;a.push(z,D,L),a.push(D,P,L)}}}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},An=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},on=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],p=n/2,m=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function v(){let _=new B,E=new B,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,z=R*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,P=L*l+o,U=Math.sin(P),W=Math.cos(P);E.x=z*U,E.y=-R*n+p,E.z=z*W,u.push(E.x,E.y,E.z),_.set(U,x,W).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-R),I.push(g++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=y[I][b],z=y[I+1][b],D=y[I+1][b+1],L=y[I][b+1];(t>0||I!==0)&&(h.push(R,z,L),S+=3),(e>0||I!==r-1)&&(h.push(z,D,L),S+=3)}c.addGroup(m,S,0),m+=S}function M(_){let E=g,S=new gt,x=new B,b=0,I=_===!0?t:e,R=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let z=g;for(let D=0;D<=s;D++){let P=D/s*l+o,U=Math.cos(P),W=Math.sin(P);x.x=I*W,x.y=p*R,x.z=I*U,u.push(x.x,x.y,x.z),d.push(0,R,0),S.x=U*.5+.5,S.y=W*.5*R+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let L=E+D,P=z+D;_===!0?h.push(P,P+1,L):h.push(P+1,P,L),b+=3}c.addGroup(m,b,_===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class i extends on{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new gt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ad=new B,od=new B,$c=new Fh,Qc=new Fh,th=new Fh,js=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),$c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,p),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,p),th.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($c.calc(l),Qc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cm(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function Cr(i,t,e,n){return Cm(i,t)+Pm(i,e)+Im(i,n)}function zm(i,t){let e=1-i;return e*e*e*t}function Lm(i,t){let e=1-i;return 3*e*e*i*t}function Dm(i,t){return 3*(1-i)*i*i*t}function Nm(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return zm(i,t)+Lm(i,e)+Dm(i,n)+Nm(i,s)}var jr=class extends En{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends En{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(t,s.x,r.x,a.x,o.x),Pr(t,s.y,r.y,a.y,o.y),Pr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends En{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends En{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends En{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends En{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Fo=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:js,CubicBezierCurve:jr,CubicBezierCurve3:ko,EllipseCurve:qs,LineCurve:Yr,LineCurve3:Uo,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Jr,SplineCurve:Kr}),Oo=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$r=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zr(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new jr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ys=class extends $r{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $r().fromJSON(s))}return this}};function km(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qr(r,a,e,o,l,c,0),a}function sf(i,t,e,n,s){let r;if(s===$m(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cd(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(ea(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Le(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fm(i,n,s,r):Um(i)){t.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Om(us(i),t),Qr(i,t,e,n,s,r,2)):a===2&&Bm(i,t,e,n,s,r):Qr(us(i),t,e,n,s,r,1);break}}}function Um(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Rr(s,o,r,l,a,c,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),m=ah(f,g,t,e,n),v=ah(y,p,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Rr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Rr(o,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Rr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Rr(o,h,l,u,c,d,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Om(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&af(n,e,e.next,s)&&ta(n,s)&&ta(s,n)&&(t.push(n.i,e.i,s.i),ea(e),ea(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Bm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zm(a,o)){let l=of(a,o);a=us(a,a.next),l=us(l,l.next),Qr(a,t,e,n,s,r,0),Qr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=sf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ym(c))}s.sort(Vm);for(let r=0;r<s.length;r++)e=Hm(s[r],e);return e}function Vm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hm(i,t){let e=Wm(i,t);if(!e)return t;let n=of(e,i);return us(n,n.next),us(e,e.next)}function Wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ta(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Xm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Xm(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function qm(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ym(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&rf(i,t,e,n,s,r,a,o)}function Zm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jm(i,t)&&(ta(i,t)&&ta(t,i)&&Km(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Zs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function af(i,t,e,n){let s=fo(Le(i,t,e)),r=fo(Le(i,t,n)),a=fo(Le(e,n,i)),o=fo(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&uo(i,e,t)||r===0&&uo(i,n,t)||a===0&&uo(e,i,n)||o===0&&uo(e,t,n))}function uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function Jm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ta(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Km(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){let e=oh(i.i,i.x,i.y),n=oh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cd(i,t,e,n){let s=oh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lh=class{static triangulate(t,e,n=2){return km(t,e,n)}},cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hd(t),ud(n,t);let a=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ud(n,e[l]);let o=lh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var na=class i extends Ze{constructor(t=new Ys([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Qm,M,_=!1,E,S,x,b;if(m){M=m.getSpacedPoints(h),_=!0,d=!1;let et=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,et),S=new B,x=new B,b=new B}d||(p=0,f=0,g=0,y=0);let I=o.extractPoints(c),R=I.shape,z=I.holes;!cs.isClockWise(R)&&(R=R.reverse());for(let et=0,ct=z.length;et<ct;et++){let dt=z[et];cs.isClockWise(dt)&&(z[et]=dt.reverse())}function L(et){let dt=10000000000000001e-36,Nt=et[0];for(let Tt=1;Tt<=et.length;Tt++){let ee=Tt%et.length,Vt=et[ee],oe=Vt.x-Nt.x,fe=Vt.y-Nt.y,ye=oe*oe+fe*fe,H=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Nt.x),Math.abs(Nt.y)),Fe=dt*H*H;if(ye<=Fe){et.splice(ee,1),Tt--;continue}Nt=Vt}}L(R),z.forEach(L);let P=z.length,U=R;for(let et=0;et<P;et++){let ct=z[et];R=R.concat(ct)}function W(et,ct,dt){return ct||jt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,dt)}let V=R.length;function Q(et,ct,dt){let Nt,Tt,ee,Vt=et.x-ct.x,oe=et.y-ct.y,fe=dt.x-et.x,ye=dt.y-et.y,H=Vt*Vt+oe*oe,Fe=Vt*ye-oe*fe;if(Math.abs(Fe)>Number.EPSILON){let le=Math.sqrt(H),Te=Math.sqrt(fe*fe+ye*ye),yt=ct.x-oe/le,Ne=ct.y+Vt/le,Xt=dt.x-ye/Te,Kt=dt.y+fe/Te,C=((Xt-yt)*ye-(Kt-Ne)*fe)/(Vt*ye-oe*fe);Nt=yt+Vt*C-et.x,Tt=Ne+oe*C-et.y;let w=Nt*Nt+Tt*Tt;if(w<=2)return new gt(Nt,Tt);ee=Math.sqrt(w/2)}else{let le=!1;Vt>Number.EPSILON?fe>Number.EPSILON&&(le=!0):Vt<-Number.EPSILON?fe<-Number.EPSILON&&(le=!0):Math.sign(oe)===Math.sign(ye)&&(le=!0),le?(Nt=-oe,Tt=Vt,ee=Math.sqrt(H)):(Nt=Vt,Tt=oe,ee=Math.sqrt(H/2))}return new gt(Nt/ee,Tt/ee)}let j=[];for(let et=0,ct=U.length,dt=ct-1,Nt=et+1;et<ct;et++,dt++,Nt++)dt===ct&&(dt=0),Nt===ct&&(Nt=0),j[et]=Q(U[et],U[dt],U[Nt]);let T=[],F,G=j.concat();for(let et=0,ct=P;et<ct;et++){let dt=z[et];F=[];for(let Nt=0,Tt=dt.length,ee=Tt-1,Vt=Nt+1;Nt<Tt;Nt++,ee++,Vt++)ee===Tt&&(ee=0),Vt===Tt&&(Vt=0),F[Nt]=Q(dt[Nt],dt[ee],dt[Vt]);T.push(F),G=G.concat(F)}let Y;if(p===0)Y=cs.triangulateShape(U,z);else{let et=[],ct=[];for(let dt=0;dt<p;dt++){let Nt=dt/p,Tt=f*Math.cos(Nt*Math.PI/2),ee=g*Math.sin(Nt*Math.PI/2)+y;for(let Vt=0,oe=U.length;Vt<oe;Vt++){let fe=W(U[Vt],j[Vt],ee);lt(fe.x,fe.y,-Tt),Nt===0&&et.push(fe)}for(let Vt=0,oe=P;Vt<oe;Vt++){let fe=z[Vt];F=T[Vt];let ye=[];for(let H=0,Fe=fe.length;H<Fe;H++){let le=W(fe[H],F[H],ee);lt(le.x,le.y,-Tt),Nt===0&&ye.push(le)}Nt===0&&ct.push(ye)}}Y=cs.triangulateShape(et,ct)}let N=Y.length,q=g+y;for(let et=0;et<V;et++){let ct=d?W(R[et],G[et],q):R[et];_?(x.copy(E.normals[0]).multiplyScalar(ct.x),S.copy(E.binormals[0]).multiplyScalar(ct.y),b.copy(M[0]).add(x).add(S),lt(b.x,b.y,b.z)):lt(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<V;ct++){let dt=d?W(R[ct],G[ct],q):R[ct];_?(x.copy(E.normals[et]).multiplyScalar(dt.x),S.copy(E.binormals[et]).multiplyScalar(dt.y),b.copy(M[et]).add(x).add(S),lt(b.x,b.y,b.z)):lt(dt.x,dt.y,u/h*et)}for(let et=p-1;et>=0;et--){let ct=et/p,dt=f*Math.cos(ct*Math.PI/2),Nt=g*Math.sin(ct*Math.PI/2)+y;for(let Tt=0,ee=U.length;Tt<ee;Tt++){let Vt=W(U[Tt],j[Tt],Nt);lt(Vt.x,Vt.y,u+dt)}for(let Tt=0,ee=z.length;Tt<ee;Tt++){let Vt=z[Tt];F=T[Tt];for(let oe=0,fe=Vt.length;oe<fe;oe++){let ye=W(Vt[oe],F[oe],Nt);_?lt(ye.x,ye.y+M[h-1].y,M[h-1].x+dt):lt(ye.x,ye.y,u+dt)}}}K(),it();function K(){let et=s.length/3;if(d){let ct=0,dt=V*ct;for(let Nt=0;Nt<N;Nt++){let Tt=Y[Nt];Mt(Tt[2]+dt,Tt[1]+dt,Tt[0]+dt)}ct=h+p*2,dt=V*ct;for(let Nt=0;Nt<N;Nt++){let Tt=Y[Nt];Mt(Tt[0]+dt,Tt[1]+dt,Tt[2]+dt)}}else{for(let ct=0;ct<N;ct++){let dt=Y[ct];Mt(dt[2],dt[1],dt[0])}for(let ct=0;ct<N;ct++){let dt=Y[ct];Mt(dt[0]+V*h,dt[1]+V*h,dt[2]+V*h)}}n.addGroup(et,s.length/3-et,0)}function it(){let et=s.length/3,ct=0;X(U,ct),ct+=U.length;for(let dt=0,Nt=z.length;dt<Nt;dt++){let Tt=z[dt];X(Tt,ct),ct+=Tt.length}n.addGroup(et,s.length/3-et,1)}function X(et,ct){let dt=et.length;for(;--dt>=0;){let Nt=dt,Tt=dt-1;Tt<0&&(Tt=et.length-1);for(let ee=0,Vt=h+p*2;ee<Vt;ee++){let oe=V*ee,fe=V*(ee+1),ye=ct+Nt+oe,H=ct+Tt+oe,Fe=ct+Tt+fe,le=ct+Nt+fe;ut(ye,H,Fe,le)}}}function lt(et,ct,dt){l.push(et),l.push(ct),l.push(dt)}function Mt(et,ct,dt){zt(et),zt(ct),zt(dt);let Nt=s.length/3,Tt=v.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);Dt(Tt[0]),Dt(Tt[1]),Dt(Tt[2])}function ut(et,ct,dt,Nt){zt(et),zt(ct),zt(Nt),zt(ct),zt(dt),zt(Nt);let Tt=s.length/3,ee=v.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);Dt(ee[0]),Dt(ee[1]),Dt(ee[3]),Dt(ee[1]),Dt(ee[2]),Dt(ee[3])}function zt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Dt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fo[s.type]().fromJSON(s)),new i(n,t.options)}},Qm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-u),new gt(d,1-g),new gt(y,1-m)]:[new gt(o,1-l),new gt(h,1-u),new gt(f,1-g),new gt(p,1-m)]}};function tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends Ze{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,d=new gt,f=new B,g=new B,y=new B,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=e;v++){let M=n+v*h*s,_=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*E,a.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let x=l[3*S+0]*_,b=l[3*S+1],I=l[3*S+0]*E;c.push(x,b,I)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,E=_,S=_+t.length,x=_+t.length+1,b=_+1;r.push(E,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ln=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-v,0),y.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,_=v+c*(m+1),E=v+1+c*(m+1),S=v+1+c*m;f.push(M,_,S),f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ke=class i extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new B,g=new gt;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let v=m+p,M=v,_=v+n+1,E=v+n+2,S=v+1;o.push(M,_,S),o.push(_,E,S)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vn=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],M=m/n,_=a+M*o,E=t*Math.cos(_),S=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;u.x=-S*Math.cos(R),u.y=E,u.z=S*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(I+x,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let M=h[m][v+1],_=h[m][v],E=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&f.push(M,_,S),(m!==n-1||l<Math.PI)&&f.push(_,E,S)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,f=new B,g=new B;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,M=(s+1)*(y-1)+p,_=(s+1)*y+p;l.push(m,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var sa=class i extends Ze{constructor(t=new Jr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new gt,h=new B,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function y(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),v(),m()}function p(M){h=t.getPointAt(M/e,h);let _=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*_.x+b*E.x,l.y=I*_.y+b*E.y,l.z=I*_.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){let E=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),x=(s+1)*M+_,b=(s+1)*(M-1)+_;g.push(E,S,b),g.push(S,x,b)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var lf={clone:ys,merge:cn},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Js=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Go=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ho=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,l=2*n-e;break;case rh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*y+.5*g,_=f*p-f*y;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+M*a[l+E]+_*a[u+E];return r}},Wo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],M=u[m+1],_=t*d+g*2,E=h[_],S=h[_+1],x=rg(n,e,v,E,s);r[g]=cf(x,y,M,S,p)}return r}};function cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),po(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;po(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;po(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ro;var Gi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var Yo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="number";var Zo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ra=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Ko,$o=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},oa=class extends aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new ge,md=new B,gd=new B,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mo=new B,go=new kn,ni=new B,la=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(mo,go,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,go,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new B,xd=new gt,yd=new gt,mn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,xd,yd),e.subVectors(yd,xd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ds=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ch=class extends Qo{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,Ks=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new mn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new mn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new mn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new mn(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new mn(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",ag=new RegExp("["+Bh+"]","g"),Gh="[^"+Bh+"]",og="[^"+Bh.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",Gh),cg=/(WCOD+)?/.source.replace("WCOD",og),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),dg=new RegExp("^"+lg+cg+hg+ug+"$"),fg=["material","materials","bones","map"],xo=["__proto__","constructor","prototype"],hh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(t){let e=dg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xo.includes(n)||xo.includes(e.objectIndex)||xo.includes(s)||xo.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=hh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sM=new Float32Array(1);var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vh(i,t,e,n){let s=pg(n);switch(e){case Ph:return i*t;case rl:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case ol:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case ya:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _a:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(i){switch(i){case Mn:case Ah:return{byteLength:1,components:1};case tr:case Eh:case In:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Zn:case nl:case Pn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],p=d[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,l0=`#ifdef USE_ANISOTROPY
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,p0=`uniform sampler2D dfgLUT;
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
}`,m0=`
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,Gx=`#define STANDARD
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
}`,Vx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:_g,alphamap_pars_fragment:vg,alphatest_fragment:Mg,alphatest_pars_fragment:Sg,aomap_fragment:bg,aomap_pars_fragment:wg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Eg,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Pg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ng,color_fragment:kg,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Og,common:Bg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Hg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:jg,envmap_fragment:Yg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:l0,envmap_vertex:$g,fog_vertex:Qg,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:h0,lights_phong_fragment:u0,lights_phong_pars_fragment:d0,lights_physical_fragment:f0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:x0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:z0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:k0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:H0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:j0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tx,shadowmask_pars_fragment:ex,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ax,specularmap_pars_fragment:ox,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:dx,uv_pars_vertex:fx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:xx,backgroundCube_vert:yx,backgroundCube_frag:_x,cube_vert:vx,cube_frag:Mx,depth_vert:Sx,depth_frag:bx,distance_vert:wx,distance_frag:Tx,equirect_vert:Ax,equirect_frag:Ex,linedashed_vert:Rx,linedashed_frag:Cx,meshbasic_vert:Px,meshbasic_frag:Ix,meshlambert_vert:zx,meshlambert_frag:Lx,meshmatcap_vert:Dx,meshmatcap_frag:Nx,meshnormal_vert:kx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:Gx,meshtoon_vert:Vx,meshtoon_frag:Hx,points_vert:Wx,points_frag:Xx,shadow_vert:qx,shadow_frag:jx,sprite_vert:Yx,sprite_frag:Zx},Sa=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ps});r.uniforms.tEquirect.value=e;let a=new Et(s,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=gn),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Et(new Se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,t,e){return new Sa(i,{minFilter:gs,generateMipmaps:t,type:In,colorSpace:zr,depthBuffer:e})}function ir(i,t,e){return new Un({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:$e,blending:ps,depthTest:!1,depthWrite:!1})}function uf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jx=256,ff=256,Kx=512,Xh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),Jx),o=Math.min(2*a,ff),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wl(a,!1,!1),n.texture.minFilter=gn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$x());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),ff),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $x(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ui={basic:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:cn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:cn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:cn([Pt.points,Pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:cn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:cn([Pt.common,Pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:cn([Pt.sprite,Pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:cn([Pt.common,Pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:cn([Pt.lights,Pt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ui.physical={uniforms:cn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Gl={r:0,b:0,g:0},Qx=new ge,Lf=new $t;Lf.set(-1,0,0,0,1,0,0,0,1);function ty(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===wi||x===Wi||x===da||x===fa)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Xh(i)),x.renderTarget=g.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(E){let S=!1,x=y(E);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new Et(new Se(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:ys(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Et(new ln(2,2),new Un({name:"BackgroundMaterial",uniforms:ys(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,S){E.getRGB(Gl,Oh(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:m,addToRenderList:v,dispose:_}}function ey(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,D,L,P,U){let W=!1,V=u(z,P,L,D);r!==V&&(r=V,c(r.object)),W=f(z,P,L,U),W&&g(z,P,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(z,D,L,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,D,L,P){let U=P.wireframe===!0,W=n[D.id];W===void 0&&(W={},n[D.id]=W);let V=z.isInstancedMesh===!0?z.id:0,Q=W[V];Q===void 0&&(Q={},W[V]=Q);let j=Q[L.id];j===void 0&&(j={},Q[L.id]=j);let T=j[U];return T===void 0&&(T=d(l()),j[U]=T),T}function d(z){let D=[],L=[],P=[];for(let U=0;U<e;U++)D[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:P,object:z,attributes:{},index:null}}function f(z,D,L,P){let U=r.attributes,W=D.attributes,V=0,Q=L.getAttributes();for(let j in Q)if(Q[j].location>=0){let F=U[j],G=W[j];if(G===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(G=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(G=z.instanceColor)),F===void 0||F.attribute!==G||G&&F.data!==G.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(z,D,L,P){let U={},W=D.attributes,V=0,Q=L.getAttributes();for(let j in Q)if(Q[j].location>=0){let F=W[j];F===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(F=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(F=z.instanceColor));let G={};G.attribute=F,F&&F.data&&(G.data=F.data),U[j]=G,V++}r.attributes=U,r.attributesNum=V,r.index=P}function y(){let z=r.newAttributes;for(let D=0,L=z.length;D<L;D++)z[D]=0}function p(z){m(z,0)}function m(z,D){let L=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;L[z]=1,P[z]===0&&(i.enableVertexAttribArray(z),P[z]=1),U[z]!==D&&(i.vertexAttribDivisor(z,D),U[z]=D)}function v(){let z=r.newAttributes,D=r.enabledAttributes;for(let L=0,P=D.length;L<P;L++)D[L]!==z[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function M(z,D,L,P,U,W,V){V===!0?i.vertexAttribIPointer(z,D,L,U,W):i.vertexAttribPointer(z,D,L,P,U,W)}function _(z,D,L,P){y();let U=P.attributes,W=L.getAttributes(),V=D.defaultAttributeValues;for(let Q in W){let j=W[Q];if(j.location>=0){let T=U[Q];if(T===void 0&&(Q==="instanceMatrix"&&z.instanceMatrix&&(T=z.instanceMatrix),Q==="instanceColor"&&z.instanceColor&&(T=z.instanceColor)),T!==void 0){let F=T.normalized,G=T.itemSize,Y=t.get(T);if(Y===void 0)continue;let N=Y.buffer,q=Y.type,K=Y.bytesPerElement,it=q===i.INT||q===i.UNSIGNED_INT||T.gpuType===nl;if(T.isInterleavedBufferAttribute){let X=T.data,lt=X.isInterleavedBuffer===!0?X.stride:X.itemSize,Mt=T.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ut=0;ut<j.locationSize;ut++)m(j.location+ut,X.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<j.locationSize;ut++)p(j.location+ut);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ut=0;ut<j.locationSize;ut++)M(j.location+ut,G/j.locationSize,q,F,lt*K,(Mt+G/j.locationSize*ut)*K,it)}else{if(T.isInstancedBufferAttribute){for(let X=0;X<j.locationSize;X++)m(j.location+X,T.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let X=0;X<j.locationSize;X++)p(j.location+X);i.bindBuffer(i.ARRAY_BUFFER,N);for(let X=0;X<j.locationSize;X++)M(j.location+X,G/j.locationSize,q,F,G*K,G/j.locationSize*X*K,it)}}else if(V!==void 0){let F=V[Q];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(j.location,F);break;case 3:i.vertexAttrib3fv(j.location,F);break;case 4:i.vertexAttrib4fv(j.location,F);break;default:i.vertexAttrib1fv(j.location,F)}}}}v()}function E(){I();for(let z in n){let D=n[z];for(let L in D){let P=D[L];for(let U in P){let W=P[U];for(let V in W)h(W[V].object),delete W[V];delete P[U]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let D=n[z.id];for(let L in D){let P=D[L];for(let U in P){let W=P[U];for(let V in W)h(W[V].object),delete W[V];delete P[U]}}delete n[z.id]}function x(z){for(let D in n){let L=n[D];for(let P in L){let U=L[P];if(U[z.id]===void 0)continue;let W=U[z.id];for(let V in W)h(W[V].object),delete W[V];delete U[z.id]}}}function b(z){for(let D in n){let L=n[D],P=z.isInstancedMesh===!0?z.id:0,U=L[P];if(U!==void 0){for(let W in U){let V=U[W];for(let Q in V)h(V[Q].object),delete V[Q];delete U[W]}delete L[P],Object.keys(L).length===0&&delete n[D]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function ny(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Pn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function sy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,_=m.clippingState||null;l.value=_,_=h(g,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==y;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var pf=256,ry=3,ay=20,Df=256,Nf=16,oy=3,ly=new B,cy=new Wt,Xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ly}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(cy));let p=new Ks(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Bl(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Wi?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wl(t,!1,!1),n=Math.log2(t)-ry;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hy(),this._integrationMaterial=uy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-oy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hy(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function uy(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function dy(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function fy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===da||f===fa)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Sa(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===da||f===fa,y=f===wi||f===Wi;if(g||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Xl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Xl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===da?d.mapping=wi:f===fa&&(d.mapping=Wi),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function py(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function my(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,M=p.count>=65535?Br:Or,_=new M(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,I=0;b<v;b+=3){let R=x[b+0],z=x[b+1],D=x[b+2];E[I++]=R,E[I++]=z,E[I++]=z,E[I++]=D,E[I++]=D,E[I++]=R}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let I=x+0,R=x+1,z=x+2;E[b++]=I,E[b++]=R,E[b++]=R,E[b++]=z,E[b++]=z,E[b++]=I}}_.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,_)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function gy(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yy(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*E*4*u),x=new Nr(S,_,E,u);x.type=Pn,x.needsUpdate=!0;let b=M*4;for(let R=0;R<u;R++){let z=p[R],D=m[R],L=v[R],P=_*E*4*R;for(let U=0;U<z.count;U++){let W=U*b;f===!0&&(s.fromBufferAttribute(z,U),S[P+W+0]=s.x,S[P+W+1]=s.y,S[P+W+2]=s.z,S[P+W+3]=0),g===!0&&(s.fromBufferAttribute(D,U),S[P+W+4]=s.x,S[P+W+5]=s.y,S[P+W+6]=s.z,S[P+W+7]=0),y===!0&&(s.fromBufferAttribute(L,U),S[P+W+8]=s.x,S[P+W+9]=s.y,S[P+W+10]=s.z,S[P+W+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new gt(_,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _y(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var vy={[yh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function My(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Et(h,u),f=new ds(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,v=null,M=[],_=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<M.length;b++){let I=M[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new yn(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new yn(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new bi(x,b),r===!0&&(c.format=ci,c.type=xs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let z=M[R];z.setSize&&z.setSize(x,b),I&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===li&&M.length===0)return!1;if(v=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return _===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let I=a,R=o;for(let z=0;z<M.length;z++){let D=M[z];D.enabled!==!1&&(D.render(S,R,I,b),D.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,u.defines={},me.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");let z=vy[y];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kf=new xn,Uf=new bi(1,1),Ff=new Wr(1),Of=new Nr,Bf=new zo,Gf=new Hr,mf=[],gf=[],xf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),We(e,n)}}function Ey(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),We(e,n)}}function Ry(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),We(e,n)}}function Cy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(Uf):r=kf,e.setTexture2D(t||r,s)}function Fy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function Oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(Ff):r=Gf,e.setTextureCube(t||r,s)}function By(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function Gy(i){switch(i){case 5126:return Sy;case 35664:return by;case 35665:return wy;case 35666:return Ty;case 35674:return Ay;case 35675:return Ey;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return zy;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return By}}function Vy(i,t){i.uniform1fv(this.addr,t)}function Hy(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Wy(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xy(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function qy(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jy(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yy(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zy(i,t){i.uniform1iv(this.addr,t)}function Jy(i,t){i.uniform2iv(this.addr,t)}function Ky(i,t){i.uniform3iv(this.addr,t)}function $y(i,t){i.uniform4iv(this.addr,t)}function Qy(i,t){i.uniform1uiv(this.addr,t)}function t_(i,t){i.uniform2uiv(this.addr,t)}function e_(i,t){i.uniform3uiv(this.addr,t)}function n_(i,t){i.uniform4uiv(this.addr,t)}function i_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Uf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function s_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bf,r[a])}function r_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(Ff):a=Gf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Of,r[a])}function o_(i){switch(i){case 5126:return Vy;case 35664:return Hy;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return jy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return $y;case 5125:return Qy;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gy(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},Yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function vf(i,t){i.seq.push(t),i.map[t.id]=t}function l_(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(e,c===void 0?new qh(o,i,t):new jh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Yh(o),vf(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c_=37297,h_=0;function u_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sf=new $t;function d_(i){me._getMatrix(Sf,me.workingColorSpace,i);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(t),o)}else return r}function f_(i,t){let e=d_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[yh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[ua]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function m_(i,t){let e=p_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new B;function g_(){me.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function __(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(v_,M_)}function M_(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(S_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var w_={[fs]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function T_(i){return w_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[Wi]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(e),u=C_(e),d=x_(e),f=y_(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(y=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?re.tonemapping_pars_fragment:"",e.toneMapping!==li?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Zh(a),a=wf(a,e),a=Tf(a,e),o=Zh(o),o=wf(o,e),o=Tf(o,e),a=Af(a),o=Af(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,M=m+p+o,_=Mf(s,s.VERTEX_SHADER,v),E=Mf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(E)||"",P=z.trim(),U=D.trim(),W=L.trim(),V=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,E);else{let j=bf(s,_,"vertex"),T=bf(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+j+`
`+T)}else P!==""?Zt("WebGLProgram: Program Info Log:",P):(U===""||W==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:U,prefix:y},fragmentShader:{log:W,prefix:p}})}s.deleteShader(_),s.deleteShader(E),x=new nr(s,g),b=__(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,c_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var I_=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function z_(i){return i===Xi||i===ya||i===_a}function L_(i,t,e,n,s,r){let a=new kr,o=new Jh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,R,z,D){let L=R.fog,P=z.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||U,W),Q=d[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let T=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,F=T!==void 0?T.length:0,G=0;P.morphAttributes.position!==void 0&&(G=1),P.morphAttributes.normal!==void 0&&(G=2),P.morphAttributes.color!==void 0&&(G=3);let Y,N,q,K;if(Q){let Ct=ui[Q];Y=Ct.vertexShader,N=Ct.fragmentShader}else{Y=x.vertexShader,N=x.fragmentShader;let Ct=o.getVertexShaderStage(x),se=o.getFragmentShaderStage(x);o.update(x,Ct,se),q=Ct.id,K=se.id}let it=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),lt=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,ut=!!x.map,zt=!!x.matcap,Dt=!!V,et=Dt&&V.isPMREMTexture===!0,ct=!!x.aoMap,dt=!!x.lightMap,Nt=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,ee=!!x.displacementMap,Vt=!!x.emissiveMap,oe=!!x.metalnessMap,fe=!!x.roughnessMap,ye=x.anisotropy>0,H=x.clearcoat>0,Fe=x.diffuseRoughness>0,le=x.dispersion>0,Te=x.retroreflectivity>0,yt=x.iridescence>0,Ne=x.sheen>0,Xt=x.transmission>0,Kt=ye&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,Z=H&&!!x.clearcoatRoughnessMap,ft=Fe&&!!x.diffuseRoughnessMap,ot=yt&&!!x.iridescenceMap,_t=yt&&!!x.iridescenceThicknessMap,St=Ne&&!!x.sheenColorMap,rt=Ne&&!!x.sheenRoughnessMap,at=!!x.specularMap,vt=!!x.specularColorMap,kt=!!x.specularIntensityMap,k=Xt&&!!x.transmissionMap,nt=Xt&&!!x.thicknessMap,pt=!!x.gradientMap,xt=!!x.alphaMap,At=x.alphaTest>0,Rt=!!x.alphaHash,Yt=!!x.extensions,mt=li;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(mt=i.toneMapping);let ie=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Bt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:N,defines:x.defines,customVertexShaderID:q,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:lt,instancingColor:lt&&z.instanceColor!==null,instancingMorph:lt&&z.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:zt,envMap:Dt,envMapMode:Dt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?ie.length-1:null,envMapSize:et?ie[0].width:null,aoMap:ct,lightMap:dt,bumpMap:Nt,normalMap:Tt,displacementMap:ee,emissiveMap:Vt,normalMapObjectSpace:Tt&&x.normalMapType===Wd,normalMapTangentSpace:Tt&&x.normalMapType===Ol,packedNormalMap:Tt&&x.normalMapType===Ol&&z_(x.normalMap.format),metalnessMap:oe,roughnessMap:fe,anisotropy:ye,anisotropyMap:Kt,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Fe,diffuseRoughnessMap:ft,dispersion:le,retroreflection:Te,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:_t,sheen:Ne,sheenColorMap:St,sheenRoughnessMap:rt,specularMap:at,specularColorMap:vt,specularIntensityMap:kt,transmission:Xt,transmissionMap:k,thicknessMap:nt,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Rt,combine:x.combine,mapUv:ut&&f(x.map.channel),aoMapUv:ct&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:Nt&&f(x.bumpMap.channel),normalMapUv:Tt&&f(x.normalMap.channel),displacementMapUv:ee&&f(x.displacementMap.channel),emissiveMapUv:Vt&&f(x.emissiveMap.channel),metalnessMapUv:oe&&f(x.metalnessMap.channel),roughnessMapUv:fe&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(x.sheenRoughnessMap.channel),specularMapUv:at&&f(x.specularMap.channel),specularColorMapUv:vt&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:xt&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Tt||ye),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(ut||xt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:X,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],I;if(b){let R=ui[b];I=lf.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new P_(i,b,x,s),c.push(I),h.set(b,I)),I}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function D_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,y,p,m,v){v.reversedDepth===!0&&(p=-p);let M=o(d,f,g,y,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(d,f,g,y,p,m){let v=o(d,f,g,y,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||N_),n.length>1&&n.sort(f||Rf),s.length>1&&s.sort(f||Rf)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function k_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cf,i.set(n,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Wt};break;case"SpotLight":e={position:new B,direction:new B,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var O_=0;function B_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G_(i){let t=new U_,e=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,p=0,m=0,v=0,M=0,_=0,E=0,S=0,x=0,b=0,I=0;c.sort(B_);for(let z=0,D=c.length;z<D;z++){let L=c[z],P=L.color,U=L.intensity,W=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xi?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=P.r*U,u+=P.g*U,d+=P.b*U;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,T=e.get(L);T.shadowIntensity=j.intensity,T.shadowBias=j.bias,T.shadowNormalBias=j.normalBias,T.shadowRadius=j.radius,T.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=T,n.sunShadowMap[g]=V;let F=j.getViewportCount();for(let G=0;G<F;G++)n.sunShadowMatrix[y+G]=j.getMatrix(G),n.sunShadowCascade[y+G]=j._cascadeData[G];y+=F,g++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,T=e.get(L);T.shadowIntensity=j.intensity,T.shadowBias=j.bias,T.shadowNormalBias=j.normalBias,T.shadowRadius=j.radius,T.shadowMapSize=j.mapSize,n.directionalShadow[p]=T,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(P).multiplyScalar(U),Q.distance=W,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[v]=Q;let j=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,j.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[v]=j.matrix,L.castShadow){let T=e.get(L);T.shadowIntensity=j.intensity,T.shadowBias=j.bias,T.shadowNormalBias=j.normalBias,T.shadowRadius=j.radius,T.shadowMapSize=j.mapSize,n.spotShadow[v]=T,n.spotShadowMap[v]=V,x++}v++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(P).multiplyScalar(U),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=Q,M++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let j=L.shadow,T=e.get(L);T.shadowIntensity=j.intensity,T.shadowBias=j.bias,T.shadowNormalBias=j.normalBias,T.shadowRadius=j.radius,T.shadowMapSize=j.mapSize,T.shadowCameraNear=j.camera.near,T.shadowCameraFar=j.camera.far,n.pointShadow[m]=T,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(U),Q.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[_]=Q,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=b,n.version=O_++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(_.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let t=new G_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(i),t.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],q_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],If=new ge,va=new B,Wh=new B;function j_(i,t,e){let n=new Oi,s=new gt,r=new gt,a=new ve,o=new Go,l=new Vo,c={},h=e.maxTextureSize,u={[Hi]:$e,[$e]:Hi,[_n]:_n},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let m=this.type;this.render=function(S,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Md&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ps),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=S.length;P<U;P++){let W=S[P],V=W.shadow;if(V===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===$s){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new yn(s.x,s.y,{format:Xi,type:In,minFilter:gn,magFilter:gn,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new bi(s.x,s.y,Pn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De}else W.isPointLight?(V.map=new Sa(s.x),V.map.depthTexture=new Wr(s.x,Zn)):(V.map=new yn(s.x,s.y),V.map.depthTexture=new bi(s.x,s.y,Zn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=ri,this.type===fs?(V.map.depthTexture.compareFunction=j?Lh:zh,V.map.depthTexture.minFilter=gn,V.map.depthTexture.magFilter=gn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let T=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,b);let F=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let G=0;G<T;G++){let Y=V.getCamera(G);if(W.isPointLight){let N=V.camera,q=V.matrix,K=W.distance||N.far;K!==N.far&&(N.far=K,N.updateProjectionMatrix()),va.setFromMatrixPosition(W.matrixWorld),N.position.copy(va),Wh.copy(N.position),Wh.add(X_[G]),N.up.copy(q_[G]),N.lookAt(Wh),N.updateMatrixWorld(),q.makeTranslation(-va.x,-va.y,-va.z),If.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),V._frustum.setFromProjectionMatrix(If,N.coordinateSystem,N.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,G),i.clear();else{G===0&&(i.setRenderTarget(V.map),i.clear());let N=V.getViewport(G);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),D.viewport(a)}n=V.getFrustum(G),_(x,b,Y,W,F,this.type)}V.isPointLightShadow!==!0&&this.type===$s&&v(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,z)};function v(S,x){let b=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Xi,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,f,y,null)}function M(S,x,b,I){let R=null,z=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)R=z;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,L=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let U=P[L];U===void 0&&(U=R.clone(),P[L]=U,x.addEventListener("dispose",E)),R=U}if(R.visible=x.visible,R.wireframe=x.wireframe,I===$s?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=b}return R}function _(S,x,b,I,R,z){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===$s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),U=S.material;if(Array.isArray(U)){let W=P.groups;for(let V=0,Q=W.length;V<Q;V++){let j=W[V],T=U[j.materialIndex];if(T&&T.visible){let F=M(S,T,I,z);S.onBeforeShadow(i,S,x,b,P,F,j),i.renderBufferDirect(b,null,P,F,S,j),S.onAfterShadow(i,S,x,b,P,F,j)}}}else if(U.visible){let W=M(S,U,I,z);S.onBeforeShadow(i,S,x,b,P,W,null),i.renderBufferDirect(b,null,P,W,S,null),S.onAfterShadow(i,S,x,b,P,W,null)}}let L=S.children;for(let P=0,U=L.length;P<U;P++)_(L[P],x,b,I,R,z)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Y_(i,t){function e(){let k=!1,nt=new ve,pt=null,xt=new ve(0,0,0,0);return{setMask:function(At){pt!==At&&!k&&(i.colorMask(At,At,At,At),pt=At)},setLocked:function(At){k=At},setClear:function(At,Rt,Yt,mt,ie){ie===!0&&(At*=mt,Rt*=mt,Yt*=mt),nt.set(At,Rt,Yt,mt),xt.equals(nt)===!1&&(i.clearColor(At,Rt,Yt,mt),xt.copy(nt))},reset:function(){k=!1,pt=null,xt.set(-1,0,0,0)}}}function n(){let k=!1,nt=!1,pt=null,xt=null,At=null;return{setReversed:function(Rt){if(nt!==Rt){let Yt=t.get("EXT_clip_control");Rt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),nt=Rt;let mt=At;At=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(Rt){Rt?X(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Rt){pt!==Rt&&!k&&(i.depthMask(Rt),pt=Rt)},setFunc:function(Rt){if(nt&&(Rt=ef[Rt]),xt!==Rt){switch(Rt){case vo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case bo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){k=Rt},setClear:function(Rt){At!==Rt&&(At=Rt,nt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){k=!1,pt=null,xt=null,At=null,nt=!1}}}function s(){let k=!1,nt=null,pt=null,xt=null,At=null,Rt=null,Yt=null,mt=null,ie=null;return{setTest:function(Bt){k||(Bt?X(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Bt){nt!==Bt&&!k&&(i.stencilMask(Bt),nt=Bt)},setFunc:function(Bt,Ct,se){(pt!==Bt||xt!==Ct||At!==se)&&(i.stencilFunc(Bt,Ct,se),pt=Bt,xt=Ct,At=se)},setOp:function(Bt,Ct,se){(Rt!==Bt||Yt!==Ct||mt!==se)&&(i.stencilOp(Bt,Ct,se),Rt=Bt,Yt=Ct,mt=se)},setLocked:function(Bt){k=Bt},setClear:function(Bt){ie!==Bt&&(i.clearStencil(Bt),ie=Bt)},reset:function(){k=!1,nt=null,pt=null,xt=null,At=null,Rt=null,Yt=null,mt=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,M=null,_=null,E=null,S=null,x=null,b=new Wt(0,0,0),I=0,R=!1,z=null,D=null,L=null,P=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),V=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),V=Q>=2);let T=null,F={},G=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),N=new ve().fromArray(G),q=new ve().fromArray(Y);function K(k,nt,pt,xt){let At=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(k,Rt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<pt;Yt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(nt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Rt}let it={};it[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Bs),Tt(!1),ee(dh),X(i.CULL_FACE),dt(ps);function X(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function lt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Mt(k,nt){return k===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[k]===nt?!1:(i.bindFramebuffer(k,nt),d[k]=nt,!0)}function ut(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),d[k]||null}function zt(k,nt){let pt=g,xt=!1;if(k){pt=f.get(nt),pt===void 0&&(pt=[],f.set(nt,pt));let At=k.textures;if(pt.length!==At.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=At.length;Rt<Yt;Rt++)pt[Rt]=i.COLOR_ATTACHMENT0+Rt;pt.length=At.length,xt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(pt)}function Dt(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let et={[ms]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};et[Td]=i.MIN,et[Ad]=i.MAX;let ct={[Ed]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(k,nt,pt,xt,At,Rt,Yt,mt,ie,Bt){if(k===ps){p===!0&&(lt(i.BLEND),p=!1);return}if(p===!1&&(X(i.BLEND),p=!0),k!==Sd){if(k!==m||Bt!==R){if((v!==ms||E!==ms)&&(i.blendEquation(i.FUNC_ADD),v=ms,E=ms),Bt)switch(k){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",k);break}else switch(k){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",k);break}M=null,_=null,S=null,x=null,b.set(0,0,0),I=0,m=k,R=Bt}return}At=At||nt,Rt=Rt||pt,Yt=Yt||xt,(nt!==v||At!==E)&&(i.blendEquationSeparate(et[nt],et[At]),v=nt,E=At),(pt!==M||xt!==_||Rt!==S||Yt!==x)&&(i.blendFuncSeparate(ct[pt],ct[xt],ct[Rt],ct[Yt]),M=pt,_=xt,S=Rt,x=Yt),(mt.equals(b)===!1||ie!==I)&&(i.blendColor(mt.r,mt.g,mt.b,ie),b.copy(mt),I=ie),m=k,R=!1}function Nt(k,nt){k.side===_n?lt(i.CULL_FACE):X(i.CULL_FACE);let pt=k.side===$e;nt&&(pt=!pt),Tt(pt),k.blending===Qs&&k.transparent===!1?dt(ps):dt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let xt=k.stencilWrite;o.setTest(xt),xt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(k){z!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),z=k)}function ee(k){k!==_d?(X(i.CULL_FACE),k!==D&&(k===dh?i.cullFace(i.BACK):k===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),D=k}function Vt(k){k!==L&&(V&&i.lineWidth(k),L=k)}function oe(k,nt,pt){k?(X(i.POLYGON_OFFSET_FILL),(P!==nt||U!==pt)&&(P=nt,U=pt,a.getReversed()&&(nt=-nt,pt=-pt),i.polygonOffset(nt,pt))):lt(i.POLYGON_OFFSET_FILL)}function fe(k){k?X(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function ye(k){k===void 0&&(k=i.TEXTURE0+W-1),T!==k&&(i.activeTexture(k),T=k)}function H(k,nt,pt){pt===void 0&&(T===null?pt=i.TEXTURE0+W-1:pt=T);let xt=F[pt];xt===void 0&&(xt={type:void 0,texture:void 0},F[pt]=xt),(xt.type!==k||xt.texture!==nt)&&(T!==pt&&(i.activeTexture(pt),T=pt),i.bindTexture(k,nt||it[k]),xt.type=k,xt.texture=nt)}function Fe(){let k=F[T];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function yt(){try{i.texSubImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function C(){try{i.texStorage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function w(){try{i.texStorage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function Z(){try{i.texImage2D(...arguments)}catch(k){jt("WebGLState:",k)}}function ft(){try{i.texImage3D(...arguments)}catch(k){jt("WebGLState:",k)}}function ot(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function _t(k,nt){u[k]!==nt&&(i.pixelStorei(k,nt),u[k]=nt)}function St(k){N.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),N.copy(k))}function rt(k){q.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),q.copy(k))}function at(k,nt){let pt=c.get(nt);pt===void 0&&(pt=new WeakMap,c.set(nt,pt));let xt=pt.get(k);xt===void 0&&(xt=i.getUniformBlockIndex(nt,k.name),i.uniformBlockBinding(nt,xt,xt),pt.set(k,xt))}function vt(k,nt,pt){let At=c.get(nt).get(k);l[At]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,pt),l[At]=pt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},T=null,F={},d={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,v=null,M=null,_=null,E=null,S=null,x=null,b=new Wt(0,0,0),I=0,R=!1,z=null,D=null,L=null,P=null,U=null,N.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:lt,bindFramebuffer:Mt,getBoundFramebuffer:ut,drawBuffers:zt,useProgram:Dt,setBlending:dt,setMaterial:Nt,setFlipSided:Tt,setCullFace:ee,setLineWidth:Vt,setPolygonOffset:oe,setScissorTest:fe,activeTexture:ye,bindTexture:H,unbindTexture:Fe,compressedTexImage2D:le,compressedTexImage3D:Te,texImage2D:Z,texImage3D:ft,pixelStorei:_t,getParameter:ot,updateUBOMapping:at,uniformBlockBinding:vt,texStorage2D:C,texStorage3D:w,texSubImage2D:yt,texSubImage3D:Ne,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:St,viewport:rt,reset:kt}}function Z_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):Dr("canvas")}function v(C,w,Z){let ft=1,ot=Kt(C);if((ot.width>Z||ot.height>Z)&&(ft=Z/Math.max(ot.width,ot.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _t=Math.floor(ft*ot.width),St=Math.floor(ft*ot.height);d===void 0&&(d=m(_t,St));let rt=w?m(_t,St):d;return rt.width=_t,rt.height=St,rt.getContext("2d").drawImage(C,0,0,_t,St),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+_t+"x"+St+")."),rt}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function M(C){return C.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,Z,ft,ot,_t=!1){if(C!==null){if(i[C]!==void 0)return i[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;ft&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=w;if(w===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.R16_EXT),Z===i.SHORT&&St&&(rt=St.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.RG16_EXT),Z===i.SHORT&&St&&(rt=St.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&St&&(rt=St.RGB16_EXT),Z===i.SHORT&&St&&(rt=St.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),w===i.RGBA){let at=_t?Lr:me.getTransfer(ot);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=at===Me?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.RGBA16_EXT),Z===i.SHORT&&St&&(rt=St.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(C,w){let Z;return C?w===null||w===Zn||w===xs?Z=i.DEPTH24_STENCIL8:w===Pn?Z=i.DEPTH32F_STENCIL8:w===tr&&(Z=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zn||w===xs?Z=i.DEPTH_COMPONENT24:w===Pn?Z=i.DEPTH_COMPONENT32F:w===tr&&(Z=i.DEPTH_COMPONENT16),Z}function b(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);n.get(C).__ref=w,g.add(w),y.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function z(C){L(C.target)}function D(C){P(C.target)}function L(C){C.removeEventListener("dispose",z),R(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",D),R(C),Q(C)}function U(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):L(w))}g.clear(),u.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Z=C.source,ft=f.get(Z);if(ft){let ot=ft[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&V(C),Object.keys(ft).length===0&&f.delete(Z)}n.remove(C)}function V(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Z=C.source,ft=f.get(Z);delete ft[w.__cacheKey],a.memory.textures--}function Q(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&L(Z),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let _t=0;_t<w.__webglFramebuffer[ot].length;_t++)i.deleteFramebuffer(w.__webglFramebuffer[ot][_t]);else i.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[ot]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ft=C.textures;for(let ot=0,_t=ft.length;ot<_t;ot++){let St=n.get(ft[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ft[ot])}n.remove(C)}let j=0;function T(){j=0}function F(){return j}function G(C){j=C}function Y(){let C=j;return C>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function N(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function q(C,w){let Z=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let ft=C.image;if(ft===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Z,C,w);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function K(C,w){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){dt(Z,C,w);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function it(C,w){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){dt(Z,C,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function X(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Nt(Z,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let lt={[hs]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Mt={[De]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[Th]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Vd]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},ut={[qd]:i.NEVER,[Dh]:i.ALWAYS,[jd]:i.LESS,[zh]:i.LEQUAL,[Yd]:i.EQUAL,[Lh]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function zt(C,w){let Z=w.magFilter,ft=w.minFilter;if(w.type===Pn&&w.format!==ri&&w.format!==ci&&t.has("OES_texture_float_linear")===!1&&((Z!==De||ft!==De&&ft!==el)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=De,ft=ft!==De&&ft!==gn&&w.mipmaps.length>0?el:De),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Mt[Z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Mt[ft]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==Th&&w.minFilter!==gs||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(C,w){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",z),I(w));let ft=w.source,ot=f.get(ft);ot===void 0&&(ot={},f.set(ft,ot));let _t=N(w);if(_t!==C.__cacheKey){ot[_t]===void 0&&(ot[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[_t].usedTimes++;let St=ot[C.__cacheKey];St!==void 0&&(ot[C.__cacheKey].usedTimes--,St.usedTimes===0&&V(w)),C.__cacheKey=_t,C.__webglTexture=ot[_t].texture}return Z}function et(C,w,Z){return Math.floor(Math.floor(C/Z)/w)}function ct(C,w,Z,ft){let _t=C.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ft,w.data);else{_t.sort((kt,k)=>kt.start-k.start);let St=0;for(let kt=1;kt<_t.length;kt++){let k=_t[St],nt=_t[kt],pt=k.start+k.count,xt=et(nt.start,w.width,4),At=et(k.start,w.width,4);nt.start<=pt+1&&xt===At&&et(nt.start+nt.count-1,w.width,4)===xt?k.count=Math.max(k.count,nt.start+nt.count-k.start):(++St,_t[St]=nt)}_t.length=St+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let kt=0,k=_t.length;kt<k;kt++){let nt=_t[kt],pt=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),At=pt%w.width,Rt=Math.floor(pt/w.width),Yt=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,At,Rt,Yt,mt,Z,ft,w.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function dt(C,w,Z){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let ot=Dt(C,w),_t=w.source;e.bindTexture(ft,C.__webglTexture,i.TEXTURE0+Z);let St=n.get(_t);if(_t.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=me.getPrimaries(me.workingColorSpace),ie=w.colorSpace===Ti?null:me.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ti||mt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let at=v(w.image,!1,s.maxTextureSize);at=Xt(w,at);let vt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),k=S(w.internalFormat,vt,kt,w.normalized,w.colorSpace,w.isVideoTexture);zt(ft,w);let nt,pt=w.mipmaps,xt=w.isVideoTexture!==!0,At=St.__version===void 0||ot===!0,Rt=_t.dataReady,Yt=b(w,at);if(w.isDepthTexture)k=x(w.format===ci,w.type),At&&(xt?e.texStorage2D(i.TEXTURE_2D,1,k,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,k,at.width,at.height,0,vt,kt,null));else if(w.isDataTexture)if(pt.length>0){xt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,k,pt[0].width,pt[0].height);for(let mt=0,ie=pt.length;mt<ie;mt++)nt=pt[mt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,vt,kt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,k,nt.width,nt.height,0,vt,kt,nt.data);w.generateMipmaps=!1}else xt?(At&&e.texStorage2D(i.TEXTURE_2D,Yt,k,at.width,at.height),Rt&&ct(w,at,vt,kt)):e.texImage2D(i.TEXTURE_2D,0,k,at.width,at.height,0,vt,kt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,k,pt[0].width,pt[0].height,at.depth);for(let mt=0,ie=pt.length;mt<ie;mt++)if(nt=pt[mt],w.format!==Jn)if(vt!==null)if(xt){if(Rt)if(w.layerUpdates.size>0){let Bt=Vh(nt.width,nt.height,w.format,w.type);for(let Ct of w.layerUpdates){let se=nt.data.subarray(Ct*Bt/nt.data.BYTES_PER_ELEMENT,(Ct+1)*Bt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,nt.width,nt.height,1,vt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,vt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,k,nt.width,nt.height,at.depth,0,nt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,at.depth,vt,kt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,k,nt.width,nt.height,at.depth,0,vt,kt,nt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,k,pt[0].width,pt[0].height);for(let mt=0,ie=pt.length;mt<ie;mt++)nt=pt[mt],w.format!==Jn?vt!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,vt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,k,nt.width,nt.height,0,nt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,vt,kt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,k,nt.width,nt.height,0,vt,kt,nt.data)}else if(w.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,k,at.width,at.height,at.depth),Rt)if(w.layerUpdates.size>0){let mt=Vh(at.width,at.height,w.format,w.type);for(let ie of w.layerUpdates){let Bt=at.data.subarray(ie*mt/at.data.BYTES_PER_ELEMENT,(ie+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,at.width,at.height,1,vt,kt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,kt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,at.width,at.height,at.depth,0,vt,kt,at.data);else if(w.isData3DTexture)xt?(At&&e.texStorage3D(i.TEXTURE_3D,Yt,k,at.width,at.height,at.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,kt,at.data)):e.texImage3D(i.TEXTURE_3D,0,k,at.width,at.height,at.depth,0,vt,kt,at.data);else if(w.isFramebufferTexture){if(At)if(xt)e.texStorage2D(i.TEXTURE_2D,Yt,k,at.width,at.height);else{let mt=at.width,ie=at.height;for(let Bt=0;Bt<Yt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,k,mt,ie,0,vt,kt,null),mt>>=1,ie>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==mt){mt.appendChild(at),u.add(w),mt.onpaint=se=>{let Oe=se.changedElements;for(let Gn of u)Oe.includes(Gn.image)&&(Gn.needsUpdate=!0)},mt.requestPaint();return}let ie;try{ie=mt.getElementImageDefaultSize(at)}catch(se){if(se.name!=="InvalidStateError")throw se;mt.requestPaint();return}let Bt=Math.ceil(ie.width),Ct=Math.ceil(ie.height);if(Bt===0||Ct===0)return;(At||C.__width!==Bt||C.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Bt,C.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Bt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(xt&&At){let mt=Kt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,k,mt.width,mt.height)}for(let mt=0,ie=pt.length;mt<ie;mt++)nt=pt[mt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,vt,kt,nt):e.texImage2D(i.TEXTURE_2D,mt,k,vt,kt,nt);w.generateMipmaps=!1}else if(xt){if(At){let mt=Kt(at);e.texStorage2D(i.TEXTURE_2D,Yt,k,mt.width,mt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,kt,at)}else e.texImage2D(i.TEXTURE_2D,0,k,vt,kt,at);M(w)&&w.mipmapsAutoUpdate===!0&&_(ft),St.__version=_t.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Nt(C,w,Z){if(w.image.length!==6)return;let ft=Dt(C,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let _t=n.get(ot);if(ot.version!==_t.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);let St=me.getPrimaries(me.workingColorSpace),rt=w.colorSpace===Ti?null:me.getPrimaries(w.colorSpace),at=w.colorSpace===Ti||St===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,kt=w.image[0]&&w.image[0].isDataTexture,k=[];for(let Ct=0;Ct<6;Ct++)!vt&&!kt?k[Ct]=v(w.image[Ct],!0,s.maxCubemapSize):k[Ct]=kt?w.image[Ct].image:w.image[Ct],k[Ct]=Xt(w,k[Ct]);let nt=k[0],pt=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),At=S(w.internalFormat,pt,xt,w.normalized,w.colorSpace),Rt=w.isVideoTexture!==!0,Yt=_t.__version===void 0||ft===!0,mt=ot.dataReady,ie=b(w,nt);zt(i.TEXTURE_CUBE_MAP,w);let Bt;if(w.isDepthTexture){if(At=x(w.format===ci,w.type),Yt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,nt.width,nt.height,0,pt,xt,null)}else if(vt){Rt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,At,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){Bt=k[Ct].mipmaps;for(let se=0;se<Bt.length;se++){let Oe=Bt[se];w.format!==Jn?pt!==null?Rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,0,0,Oe.width,Oe.height,pt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,At,Oe.width,Oe.height,0,Oe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,0,0,Oe.width,Oe.height,pt,xt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,At,Oe.width,Oe.height,0,pt,xt,Oe.data)}}}else{if(Bt=w.mipmaps,Rt&&Yt){Bt.length>0&&ie++;let Ct=Kt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(kt){Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,k[Ct].width,k[Ct].height,pt,xt,k[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,k[Ct].width,k[Ct].height,0,pt,xt,k[Ct].data);for(let se=0;se<Bt.length;se++){let Gn=Bt[se].image[Ct].image;Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,0,0,Gn.width,Gn.height,pt,xt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,At,Gn.width,Gn.height,0,pt,xt,Gn.data)}}else{Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,pt,xt,k[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,pt,xt,k[Ct]);for(let se=0;se<Bt.length;se++){let Oe=Bt[se];Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,0,0,pt,xt,Oe.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,At,pt,xt,Oe.image[Ct])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),_t.__version=ot.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Tt(C,w,Z,ft,ot,_t){let St=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),at=S(Z.internalFormat,St,rt,Z.normalized,Z.colorSpace),vt=n.get(w),kt=n.get(Z);if(kt.__renderTarget=w,!vt.__hasExternalTextures){let k=Math.max(1,w.width>>_t),nt=Math.max(1,w.height>>_t);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,_t,at,k,nt,w.depth,0,St,rt,null):e.texImage2D(ot,_t,at,k,nt,0,St,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ot,kt.__webglTexture,0,Te(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ot,kt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ft=w.depthTexture,ot=ft&&ft.isDepthTexture?ft.type:null,_t=x(w.stencilBuffer,ot),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),_t,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,C)}else{let ft=w.textures;for(let ot=0;ot<ft.length;ot++){let _t=ft[ot],St=r.convert(_t.format,_t.colorSpace),rt=r.convert(_t.type),at=S(_t.internalFormat,St,rt,_t.normalized,_t.colorSpace);yt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(w),at,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(C,w,Z){let ft=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(w.depthTexture);ot.__renderTarget=w;let _t=ft?w.depthTexture.image[0]:w.depthTexture.image;(!ot.__webglTexture||_t.width!==w.width||_t.height!==w.height)&&(_t.width=w.width,_t.height=w.height,w.depthTexture.needsUpdate=!0),ft?X(w.depthTexture,0):q(w.depthTexture,0);let St=ot.__webglTexture,rt=Te(w),at=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,vt=w.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ri)yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,St,0);else if(w.depthTexture.format===ci)yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,at,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){let w=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",ot)};ft.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=ft}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ft=0;ft<6;ft++)Vt(w.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?Vt(w.__webglFramebuffer[0],C,0):Vt(w.__webglFramebuffer,C,0);else if(Z){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[ft],C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,w,Z){let ft=n.get(C);w!==void 0&&Tt(ft.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&oe(C)}function ye(C){let w=C.texture,Z=n.get(C),ft=n.get(w);C.addEventListener("dispose",D),I(C);let ot=C.textures,_t=C.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,a.memory.textures++),_t){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let at=0;at<w.mipmaps.length;at++)Z.__webglFramebuffer[rt][at]=i.createFramebuffer()}else Z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(St)for(let rt=0,at=ot.length;rt<at;rt++){let vt=n.get(ot[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&yt(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];Z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let vt=r.convert(at.format,at.colorSpace),kt=r.convert(at.type),k=S(at.internalFormat,vt,kt,at.normalized,at.colorSpace,C.isXRRenderTarget===!0),nt=Te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,k,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),zt(i.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)Tt(Z.__webglFramebuffer[rt][at],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Tt(Z.__webglFramebuffer[rt],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);M(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(St){for(let rt=0,at=ot.length;rt<at;rt++){let vt=ot[rt],kt=n.get(vt),k=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,kt.__webglTexture),zt(k,vt),Tt(Z.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+rt,k,0),M(vt)&&_(k)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ft.__webglTexture),zt(rt,w),w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)Tt(Z.__webglFramebuffer[at],C,w,i.COLOR_ATTACHMENT0,rt,at);else Tt(Z.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,rt,0);M(w)?_(rt):w.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&oe(C)}function H(C){let w=C.textures;for(let Z=0,ft=w.length;Z<ft;Z++){let ot=w[Z];if(M(ot)&&ot.mipmapsAutoUpdate===!0){let _t=E(C),St=n.get(ot).__webglTexture;e.bindTexture(_t,St),_(_t),e.unbindTexture()}}}let Fe=[];function le(C){if(C.samples>0){if(yt(C)===!1){let w=C.textures,Z=C.width,ft=C.height,ot=i.COLOR_BUFFER_BIT,_t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(C),rt=w.length>1;if(rt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let kt=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,Z,ft,0,0,Z,ft,ot,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Fe.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let kt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Te(C){return Math.min(s.maxSamples,C.samples)}function yt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Xt(C,w){let Z=C.colorSpace,ft=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==zr&&Z!==Ti&&(me.getTransfer(Z)===Me?(ft!==Jn||ot!==Mn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",Z)),w}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=T,this.getTextureUnits=F,this.setTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=it,this.setTextureCube=X,this.rebindTextures=fe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=yt,this.dispose=U}function J_(i,t){function e(n,s=Ti){let r,a=me.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Jn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===ya||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Ul||n===_a||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:K_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new $h,m={},v=e.getContextAttributes(),M=null,_=null,E=[],S=[],x=new gt,b=null,I=null,R=new mn;R.viewport=new ve;let z=new mn;z.viewport=new ve;let D=[R,z],L=new tl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=E[N];return q===void 0&&(q=new Ws,E[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=E[N];return q===void 0&&(q=new Ws,E[N]=q),q.getGripSpace()},this.getHand=function(N){let q=E[N];return q===void 0&&(q=new Ws,E[N]=q),q.getHandSpace()};function W(N){let q=S.indexOf(N.inputSource);if(q===-1)return;let K=E[q];K!==void 0&&(K.update(N.inputSource,N.frame,c||a),K.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let N=0;N<E.length;N++){let q=S[N];q!==null&&(S[N]=null,E[N].disconnect(q))}P=null,U=null,p.reset();for(let N in m)delete m[N];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let N=I.camera;N.fov=I.fov,N.zoom=I.zoom,N.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,it=null,X=null;v.depth&&(X=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=v.stencil?ci:ri,it=v.stencil?xs:Zn);let lt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new yn(d.textureWidth,d.textureHeight,{format:Jn,type:Mn,depthTexture:new bi(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new yn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(N){for(let q=0;q<N.removed.length;q++){let K=N.removed[q],it=S.indexOf(K);it>=0&&(S[it]=null,E[it].disconnect(K))}for(let q=0;q<N.added.length;q++){let K=N.added[q],it=S.indexOf(K);if(it===-1){for(let lt=0;lt<E.length;lt++)if(lt>=S.length){S.push(K),it=lt;break}else if(S[lt]===null){S[lt]=K,it=lt;break}if(it===-1)break}let X=E[it];X&&X.connect(K)}}function j(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let q=N.near,K=N.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(K=p.depthFar)),L.near=z.near=R.near=q,L.far=z.far=R.far=K,(P!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,U=L.far),L.layers.mask=N.layers.mask|6,R.layers.mask=L.layers.mask&-5,z.layers.mask=L.layers.mask&-3;let it=N.parent,X=L.cameras;j(L,it);for(let lt=0;lt<X.length;lt++)j(X[lt],it);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&N.isPerspectiveCamera&&(I={camera:N,fov:N.fov,zoom:N.zoom}),T(N,L,it)};function T(N,q,K){K===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(K.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Co*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(N){return m[N]};let F=null;function G(N,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let it=!1;K.length!==L.cameras.length&&(L.cameras.length=0,it=!0);for(let ut=0;ut<K.length;ut++){let zt=K[ut],Dt=null;if(f!==null)Dt=f.getViewport(zt);else{let ct=u.getViewSubImage(d,zt);Dt=ct.viewport,ut===0&&(t.setRenderTargetTextures(_,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(_))}let et=D[ut];et===void 0&&(et=new mn,et.layers.enable(ut),et.viewport=new ve,D[ut]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ut===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),it===!0&&L.cameras.push(et)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ut=u.getDepthInformation(K[0]);ut&&ut.isValid&&ut.texture&&p.init(ut,s.renderState)}if(X&&X.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<K.length;ut++){let zt=K[ut].camera;if(zt){let Dt=m[zt];Dt||(Dt=new Xr,m[zt]=Dt);let et=u.getCameraImage(zt);Dt.sourceTexture=et}}}}for(let K=0;K<E.length;K++){let it=S[K],X=E[K];it!==null&&X!==void 0&&X.update(it,q,c||a)}F&&F(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Y=new zf;Y.setAnimationLoop(G),this.setAnimationLoop=function(N){F=N},this.dispose=function(){}}},Q_=new ge,Vf=new $t;Vf.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Oh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(g(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=_.length;S<x;S++){let b=_[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],S,I,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,E){if(d(v,M,_,E)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],z=y(R,!0);u(R,v.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,E){let S=v.value,x=M+"_"+_;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let b=E[x],I=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(I=!0);return I}return f(S,E,x)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let E=M[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let M=v.uniforms,_=0,E=16;for(let x=0,b=M.length;x<b;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,z=I.length;R<z;R++){let D=I[R],L=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[x])||Array.isArray(D.value),U=_;for(let V=0,Q=L.length;V<Q;V++){let j=L[V],T=y(j,P),F=_%E,G=F%T.boundary,Y=F+G;_+=G,Y!==0&&E-Y<T.storage&&(_+=E-Y),V===0&&(U=_),_+=T.storage}let W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((_-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function y(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function iv(){return hi===null&&(hi=new Gr(nv,16,16,Xi,In),hi.name="DFG_LUT",hi.minFilter=gn,hi.magFilter=gn,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var ql=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([ll,ol,al]),m=new Set([Mn,Zn,tr,xs,il,sl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,D=null,L=null,P=null,U=null;this._outputColorSpace=Ye;let W=0,V=0,Q=null,j=-1,T=null,F=new ve,G=new ve,Y=null,N=new Wt(0),q=0,K=e.width,it=e.height,X=1,lt=null,Mt=null,ut=new ve(0,0,K,it),zt=new ve(0,0,K,it),Dt=!1,et=new Oi,ct=new Do,dt=!1,Nt=!1,Tt=new ge,ee=new B,Vt=new ve,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ye(){return Q===null?X:1}let H=n;function Fe(A,O){return e.getContext(A,O)}let le,Te,yt,Ne,Xt,Kt,C,w,Z,ft,ot,_t,St,rt,at,vt,kt,k,nt,pt,xt,At,Rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),H===null){let O="webgl2";if(H=Fe(O,A),H===null)throw Fe(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),jt("WebGLRenderer: "+A.message),A}function Yt(){le=new py(H),le.init(),xt=new J_(H,le),Te=new iy(H,le,t,xt),yt=new Y_(H,le),Te.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),L=H.createFramebuffer(),P=H.createFramebuffer(),U=H.createFramebuffer(),Ne=new xy(H),Xt=new D_,Kt=new Z_(H,le,yt,Xt,Te,xt,Ne),C=new fy(R),w=new gg(H),At=new ey(H,w),Z=new my(H,w,Ne,At),ft=new _y(H,Z,w,At,Ne),k=new yy(H,Te,Kt),at=new sy(Xt),ot=new L_(R,C,le,Te,At,at),_t=new tv(R,Xt),St=new k_,rt=new V_(le),kt=new ty(R,C,yt,ft,g,l),vt=new j_(R,ft,Te),Rt=new ev(H,Ne,Te,yt),nt=new ny(H,le,Ne),pt=new gy(H,le,Ne),Ne.programs=ot.programs,R.capabilities=Te,R.extensions=le,R.properties=Xt,R.renderLists=St,R.shadowMap=vt,R.state=yt,R.info=Ne}y!==Mn&&(I=new My(y,e.width,e.height,o,s,r));let mt=new Qh(R,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A===void 0||A===X||(X=A,this.setSize(K,it,!1))},this.getSize=function(A){return A.set(K,it)},this.setSize=function(A,O,tt=!0){if(mt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,it=O,e.width=Math.floor(A*X),e.height=Math.floor(O*X),tt===!0&&(e.style.width=A+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(K*X,it*X).floor()},this.setDrawingBufferSize=function(A,O,tt){K=A,it=O,X=tt,e.width=Math.floor(A*tt),e.height=Math.floor(O*tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===Mn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(ut)},this.setViewport=function(A,O,tt,J){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,O,tt,J),yt.viewport(F.copy(ut).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(zt)},this.setScissor=function(A,O,tt,J){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,O,tt,J),yt.scissor(G.copy(zt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){yt.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,tt=!0){let J=0;if(A){let $=!1;if(Q!==null){let bt=Q.texture.format;$=p.has(bt)}if($){let bt=Q.texture.type,Ut=m.has(bt),wt=kt.getClearColor(),It=kt.getClearAlpha(),Ht=wt.r,Jt=wt.g,pe=wt.b;Ut?(v[0]=Ht,v[1]=Jt,v[2]=pe,v[3]=It,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=Ht,M[1]=Jt,M[2]=pe,M[3]=It,H.clearBufferiv(H.COLOR,0,M))}else J|=H.COLOR_BUFFER_BIT}O&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),kt.dispose(),St.dispose(),rt.dispose(),Kt.dispose(),Xt.dispose(),C.dispose(),ft.dispose(),Z.dispose(),At.dispose(),Rt.dispose(),ot.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Cu),mt.removeEventListener("sessionend",Pu),es.stop()};function ie(A){A.preventDefault(),kh("WebGLRenderer: Context Lost."),z=!0}function Bt(){kh("WebGLRenderer: Context Restored."),z=!1;let A=Ne.autoReset,O=vt.enabled,tt=vt.autoUpdate,J=vt.needsUpdate,$=vt.type;Yt(),Ne.autoReset=A,vt.enabled=O,vt.autoUpdate=tt,vt.needsUpdate=J,vt.type=$}function Ct(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){let O=A.target;O.removeEventListener("dispose",se),Oe(O)}function Oe(A){Gn(A),Xt.remove(A)}function Gn(A){let O=Xt.get(A).programs;O!==void 0&&(O.forEach(function(tt){ot.releaseProgram(tt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ot.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,tt,J,$,bt){O===null&&(O=oe);let Ut=$.isMesh&&$.matrixWorld.determinantAffine()<0,wt=tm(A,O,tt,J,$);yt.setMaterial(J,Ut);let It=tt.index,Ht=1;if(J.wireframe===!0){if(It=Z.getWireframeAttribute(tt),It===void 0)return;Ht=2}let Jt=tt.drawRange,pe=tt.attributes.position,Ot=Jt.start*Ht,ce=(Jt.start+Jt.count)*Ht;bt!==null&&(Ot=Math.max(Ot,bt.start*Ht),ce=Math.min(ce,(bt.start+bt.count)*Ht)),It!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,It.count)):pe!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,pe.count));let ke=ce-Ot;if(ke<0||ke===1/0)return;At.setup($,J,wt,tt,It);let Ce,Ae=nt;if(It!==null&&(Ce=w.get(It),Ae=pt,Ae.setIndex(Ce)),$.isMesh)J.wireframe===!0?(yt.setLineWidth(J.wireframeLinewidth*ye()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if($.isLine){let en=J.linewidth;en===void 0&&(en=1),yt.setLineWidth(en*ye()),$.isLineSegments?Ae.setMode(H.LINES):$.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else $.isPoints?Ae.setMode(H.POINTS):$.isSprite&&Ae.setMode(H.TRIANGLES);if($.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let en=$._multiDrawStarts,Ft=$._multiDrawCounts,pn=$._multiDrawCount,_e=It?w.get(It).bytesPerElement:1,ns=Xt.get(J).currentProgram.getUniforms();for(let nn=0;nn<pn;nn++)ns.setValue(H,"_gl_DrawID",nn),Ae.render(en[nn]/_e,Ft[nn])}else if($.isInstancedMesh)Ae.renderInstances(Ot,ke,$.count);else if(tt.isInstancedBufferGeometry){let en=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ft=Math.min(tt.instanceCount,en);Ae.renderInstances(Ot,ke,Ft)}else Ae.render(Ot,ke)};function Ru(A,O,tt,J){D!==null&&A.isNodeMaterial&&D.setObject(J,A),dt===!0&&at.setState(A,tt,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=$e,A.needsUpdate=!0,Mr(A,O,J),A.side=Hi,A.needsUpdate=!0,Mr(A,O,J),A.side=_n):Mr(A,O,J)}this.compile=function(A,O,tt=null){tt===null&&(tt=A),D!==null&&D.renderStart(A,O,tt),S=rt.get(tt),S.init(O),b.push(S),tt.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),A!==tt&&A.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Nt=this.localClippingEnabled,dt=at.init(this.clippingPlanes,Nt),dt===!0&&at.setGlobalState(this.clippingPlanes,O),D!==null&&vt.render(S.state.shadowsArray,tt,O);let J=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let bt=$.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let wt=bt[Ut];Ru(wt,tt,O,$),J.add(wt)}else Ru(bt,tt,O,$),J.add(bt)}),S=b.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(A,O,tt=null){let J=this.compile(A,O,tt);return new Promise($=>{function bt(){if(J.forEach(function(Ut){let It=Xt.get(Ut).currentProgram;(It===void 0||It.isReady())&&J.delete(Ut)}),J.size===0){$(A);return}setTimeout(bt,10)}le.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ec=null;function $p(A){Ec&&Ec(A)}function Cu(){es.stop()}function Pu(){es.start()}let es=new zf;es.setAnimationLoop($p),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(A){Ec=A,mt.setAnimationLoop(A),A===null?es.stop():es.start()},mt.addEventListener("sessionstart",Cu),mt.addEventListener("sessionend",Pu),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;D!==null&&D.renderStart(A,O);let tt=mt.enabled===!0&&mt.isPresenting===!0,J=I!==null&&(Q===null||tt)&&I.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(O),O=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,Q),S=rt.get(A,b.length),S.init(O),S.state.textureUnits=Kt.getTextureUnits(),b.push(S),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):et.setFromProjectionMatrix(Tt,Nn,O.reversedDepth),Nt=this.localClippingEnabled,dt=at.init(this.clippingPlanes,Nt),E=St.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ut=R.xr.getDepthSensingMesh();Ut!==null&&Rc(Ut,O,-1/0,R.sortObjects)}Rc(A,O,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(lt,Mt),fe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,fe&&kt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&at.beginShadows();let $=S.state.shadowsArray;if(vt.render($,A,O),dt===!0&&at.endShadows(),(J&&I.hasRenderPass())===!1){let Ut=E.opaque,wt=E.transmissive;if(S.setupLights(),O.isArrayCamera){let It=O.cameras;if(wt.length>0)for(let Ht=0,Jt=It.length;Ht<Jt;Ht++){let pe=It[Ht];zu(Ut,wt,A,pe)}fe&&kt.render(A);for(let Ht=0,Jt=It.length;Ht<Jt;Ht++){let pe=It[Ht];Iu(E,A,pe,pe.viewport)}}else wt.length>0&&zu(Ut,wt,A,O),fe&&kt.render(A),Iu(E,A,O)}Q!==null&&V===0&&(Kt.updateMultisampleRenderTarget(Q),Kt.updateRenderTargetMipmap(Q)),J&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),At.resetDefaultState(),j=-1,T=null,b.pop(),b.length>0?(S=b[b.length-1],Kt.setTextureUnits(S.state.textureUnits),dt===!0&&at.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Rc(A,O,tt,J){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ut=O.isArrayCamera?ct:et;if(!A.frustumCulled||A.intersectsFrustum(Ut)){J&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);let wt=ft.update(A),It=A.material;It.visible&&E.push(A,wt,It,tt,Vt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=O.isArrayCamera?ct:et;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let wt=ft.update(A),It=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Vt.copy(wt.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(It)){let Ht=wt.groups;for(let Jt=0,pe=Ht.length;Jt<pe;Jt++){let Ot=Ht[Jt],ce=It[Ot.materialIndex];ce&&ce.visible&&E.push(A,wt,ce,tt,Vt.z,Ot,O)}}else It.visible&&E.push(A,wt,It,tt,Vt.z,null,O)}}}let bt=A.children;for(let Ut=0,wt=bt.length;Ut<wt;Ut++)Rc(bt[Ut],O,tt,J)}function Iu(A,O,tt,J){let{opaque:$,transmissive:bt,transparent:Ut}=A;S.setupLightsView(tt),dt===!0&&at.setGlobalState(R.clippingPlanes,tt),J&&yt.viewport(F.copy(J)),$.length>0&&Ga($,O,tt),bt.length>0&&Ga(bt,O,tt),Ut.length>0&&Ga(Ut,O,tt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function zu(A,O,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Ot=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new yn(1,1,{generateMipmaps:!0,type:Ot?In:Mn,minFilter:gs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let bt=S.state.transmissionRenderTarget[J.id],Ut=J.viewport||F;bt.setSize(Ut.z*R.transmissionResolutionScale,Ut.w*R.transmissionResolutionScale);let wt=R.getRenderTarget(),It=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(bt),R.getClearColor(N),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),fe&&kt.render(tt);let Jt=R.toneMapping;R.toneMapping=li;let pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),dt===!0&&at.setGlobalState(R.clippingPlanes,J),Ga(A,tt,J),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,ke=O.length;ce<ke;ce++){let Ce=O[ce],{object:Ae,geometry:en,material:Ft,group:pn}=Ce;if(Ft.side===_n&&Ae.layers.test(J.layers)){let _e=Ft.side;Ft.side=$e,Ft.needsUpdate=!0,Lu(Ae,tt,J,en,Ft,pn),Ft.side=_e,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt))}R.setRenderTarget(wt,It,Ht),R.setClearColor(N,q),pe!==void 0&&(J.viewport=pe),R.toneMapping=Jt}function Ga(A,O,tt){let J=O.isScene===!0?O.overrideMaterial:null;for(let $=0,bt=A.length;$<bt;$++){let Ut=A[$],{object:wt,geometry:It,group:Ht}=Ut,Jt=Ut.material;Jt.allowOverride===!0&&J!==null&&(Jt=J),wt.layers.test(tt.layers)&&Lu(wt,O,tt,It,Jt,Ht)}}function Lu(A,O,tt,J,$,bt){D!==null&&$.isNodeMaterial&&D.setObject(A,$),A.onBeforeRender(R,O,tt,J,$,bt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(R,O,tt,J,A,bt),$.transparent===!0&&$.side===_n&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,R.renderBufferDirect(tt,O,J,$,A,bt),$.side=Hi,$.needsUpdate=!0,R.renderBufferDirect(tt,O,J,$,A,bt),$.side=_n):R.renderBufferDirect(tt,O,J,$,A,bt),A.onAfterRender(R,O,tt,J,$,bt)}function Du(A){let O=0;for(let tt of A)tt.texture!==null&&O++;return O}function Mr(A,O,tt){O.isScene!==!0&&(O=oe);let J=Xt.get(A),$=S.state.lights,bt=S.state.shadowsArray,Ut=$.state.version,wt=ot.getParameters(A,$.state,bt,O,tt,S.state.lightProbeGridArray),It=ot.getProgramCacheKey(wt),Ht=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,J.fog=O.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=C.get(A.envMap||J.environment,Jt),J.envMapRotation=J.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",se),Ht=new Map,J.programs=Ht,J.programVariants=new Map);let pe=Ht.get(It);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Ut)return ku(A,wt),pe}else wt.uniforms=ot.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,tt,wt),A.onBeforeCompile(wt,R),pe=ot.acquireProgram(wt,It),Ht.set(It,pe),J.uniforms=wt.uniforms;let Ot=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=at.uniform),ku(A,wt),J.needsLights=nm(A),J.lightsStateVersion=Ut,J.needsLights&&(Ot.ambientLightColor.value=$.state.ambient,Ot.sunLights.value=$.state.sun,Ot.sunLightShadows.value=$.state.sunShadow,Ot.directionalLights.value=$.state.directional,Ot.directionalLightShadows.value=$.state.directionalShadow,Ot.spotLights.value=$.state.spot,Ot.spotLightShadows.value=$.state.spotShadow,Ot.rectAreaLights.value=$.state.rectArea,Ot.ltc_1.value=$.state.rectAreaLTC1,Ot.ltc_2.value=$.state.rectAreaLTC2,Ot.pointLights.value=$.state.point,Ot.pointLightShadows.value=$.state.pointShadow,Ot.hemisphereLights.value=$.state.hemi,Ot.sunShadowMatrix.value=$.state.sunShadowMatrix,Ot.sunShadowCascade.value=$.state.sunShadowCascade,Ot.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ot.spotLightMatrix.value=$.state.spotLightMatrix,Ot.spotLightMap.value=$.state.spotLightMap,Ot.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Du(S.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function Qp(A,O,tt,J,$){let bt=Xt.get(A),Ut=bt.currentProgram.id+","+J+","+$,wt=bt.programVariants.get(Ut);return wt===void 0?(wt=Mr(A,O,tt),bt.programVariants.set(Ut,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=J,bt.toneMapping=$),wt}function Nu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=nr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function ku(A,O){let tt=Xt.get(A);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function tm(A,O,tt,J,$){O.isScene!==!0&&(O=oe),Kt.resetTextureUnits();let bt=O.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?O.environment:null,wt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:me.workingColorSpace,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ht=C.get(J.envMap||Ut,It),Jt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pe=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!tt.morphAttributes.position,ce=!!tt.morphAttributes.normal,ke=!!tt.morphAttributes.color,Ce=li;J.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Ae=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,en=Ae!==void 0?Ae.length:0,Ft=Xt.get(J),pn=S.state.lights;if(dt===!0&&(Nt===!0||A!==T)){let Ie=A===T&&J.id===j;at.setState(J,A,Ie)}let _e=!1,ns=!1;J.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&Ft.batching===!1||!$.isBatchedMesh&&Ft.batching===!0||$.isBatchedMesh&&Ft.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ft.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ft.instancing===!1||!$.isInstancedMesh&&Ft.instancing===!0||$.isSkinnedMesh&&Ft.skinning===!1||!$.isSkinnedMesh&&Ft.skinning===!0||$.isInstancedMesh&&Ft.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ft.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ft.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ft.instancingMorph===!1&&$.morphTexture!==null||Ft.envMap!==Ht||J.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==Jt||Ft.vertexTangents!==pe||Ft.morphTargets!==Ot||Ft.morphNormals!==ce||Ft.morphColors!==ke||Ft.morphTargetsCount!==en||Ft.numLightProbeGrids!==Du(S.state.lightProbeGridArray)?_e=!0:(Ft.outputColorSpace!==wt||Ft.toneMapping!==Ce)&&(ns=!0):(_e=!0,Ft.__version=J.version);let nn=Ft.currentProgram;(_e===!0||ns===!0)&&(nn=ns===!0?Qp(J,O,$,wt,Ce):Mr(J,O,$),D&&J.isNodeMaterial&&D.onUpdateProgram(J,nn,Ft));let Va=!1,zi=!1,is=!1,xe=nn.getUniforms(),Xe=Ft.uniforms;if(yt.useProgram(nn.program)&&(Va=!0,zi=!0,is=!0),J.id!==j&&(j=J.id,zi=!0),Va||T!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(H,"projectionMatrix",A.projectionMatrix),xe.setValue(H,"viewMatrix",A.matrixWorldInverse);let Ve=xe.map.cameraPosition;Ve!==void 0&&Ve.setValue(H,ee.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&xe.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xe.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),T!==A&&(T=A,zi=!0,is=!0)}if(Ft.needsLights&&(pn.state.sunShadowMap.length>0&&xe.setValue(H,"sunShadowMap",pn.state.sunShadowMap,Kt),pn.state.directionalShadowMap.length>0&&xe.setValue(H,"directionalShadowMap",pn.state.directionalShadowMap,Kt),pn.state.spotShadowMap.length>0&&xe.setValue(H,"spotShadowMap",pn.state.spotShadowMap,Kt),pn.state.pointShadowMap.length>0&&xe.setValue(H,"pointShadowMap",pn.state.pointShadowMap,Kt)),$.isSkinnedMesh){xe.setOptional(H,$,"bindMatrix"),xe.setOptional(H,$,"bindMatrixInverse");let Ie=$.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),xe.setValue(H,"boneTexture",Ie.boneTexture,Kt))}$.isBatchedMesh&&(xe.setOptional(H,$,"batchingTexture"),xe.setValue(H,"batchingTexture",$._matricesTexture,Kt),xe.setOptional(H,$,"batchingIdTexture"),xe.setValue(H,"batchingIdTexture",$._indirectTexture,Kt),xe.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&xe.setValue(H,"batchingColorTexture",$._colorsTexture,Kt));let Vn=tt.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&k.update($,tt,nn),(zi||Ft.receiveShadow!==$.receiveShadow)&&(Ft.receiveShadow=$.receiveShadow,xe.setValue(H,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&O.environment!==null&&(Xe.envMapIntensity.value=O.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=iv()),zi){if(xe.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ft.needsLights&&em(Xe,is),bt&&J.fog===!0&&_t.refreshFogUniforms(Xe,bt),_t.refreshMaterialUniforms(Xe,J,X,it,S.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ie=_,Ve=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Ie.textures[Ve]=ti.texture,Ie.min[Ve]=ti.boundingBox.min,Ie.max[Ve]=ti.boundingBox.max,Ie.resolution[Ve]=ti.resolution,Ie.intensity[Ve]=ti.intensity,Ve++);for(let ti in Ie)Ie[ti].length=Ve;Xe.probesSH.value=Ie.textures,Xe.probesMin.value=Ie.min,Xe.probesMax.value=Ie.max,Xe.probesResolution.value=Ie.resolution,Xe.probesIntensity.value=Ie.intensity}nr.upload(H,Nu(Ft),Xe,Kt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(nr.upload(H,Nu(Ft),Xe,Kt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xe.setValue(H,"center",$.center),xe.setValue(H,"modelViewMatrix",$.modelViewMatrix),xe.setValue(H,"normalMatrix",$.normalMatrix),xe.setValue(H,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ie=J.uniformsGroups;for(let Ve=0,ti=Ie.length;Ve<ti;Ve++){let Fu=Ie[Ve];Rt.update(Fu,nn),Rt.bind(Fu,nn)}}return nn}function em(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function nm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,O,tt){let J=Xt.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=O,Xt.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let tt=Xt.get(A);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,tt=0){Q=A,W=O,V=tt;let J=null,$=!1,bt=!1;if(A){let wt=Xt.get(A);if(wt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,wt.__webglFramebuffer),F.copy(A.viewport),G.copy(A.scissor),Y=A.scissorTest,yt.viewport(F),yt.scissor(G),yt.setScissorTest(Y),j=-1;return}else if(wt.__webglFramebuffer===void 0)Kt.setupRenderTarget(A);else if(wt.__hasExternalTextures)Kt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(wt.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(A)}}let It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Ht=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?J=Ht[O][tt]:J=Ht[O],$=!0):A.samples>0&&Kt.useMultisampledRTT(A)===!1?J=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?J=Ht[tt]:J=Ht,F.copy(A.viewport),G.copy(A.scissor),Y=A.scissorTest}else F.copy(ut).multiplyScalar(X).round(),G.copy(zt).multiplyScalar(X).round(),Y=Dt;if(tt!==0&&(J=L),yt.bindFramebuffer(H.FRAMEBUFFER,J)&&yt.drawBuffers(A,J),yt.viewport(F),yt.scissor(G),yt.setScissorTest(Y),$){let wt=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,tt)}else if(bt){let wt=O;for(let It=0;It<A.textures.length;It++){let Ht=Xt.get(A.textures[It]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+It,Ht.__webglTexture,tt,wt)}}else if(A!==null&&tt!==0){let wt=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,tt)}j=-1};function Uu(A){let O=Xt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Te.textureFormatReadable(A.format),O.__typeReadable=Te.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,tt,J,$,bt,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Ht=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,It);try{let Jt=A.textures[wt],pe=Jt.format,Ot=Jt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let ce=Uu(Jt);if(ce.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-J&&tt>=0&&tt<=A.height-$&&H.readPixels(O,tt,J,$,xt.convert(pe),xt.convert(Ot),bt)}finally{yt.bindFramebuffer(H.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,O,tt,J,$,bt,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(O>=0&&O<=A.width-J&&tt>=0&&tt<=A.height-$){let Ht=yt.getBoundFramebuffer(H.READ_FRAMEBUFFER);yt.bindFramebuffer(H.READ_FRAMEBUFFER,It);let Jt=A.textures[wt],pe=Jt.format,Ot=Jt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let ce=Uu(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ke),H.bufferData(H.PIXEL_PACK_BUFFER,bt.byteLength,H.STREAM_READ),H.readPixels(O,tt,J,$,xt.convert(pe),xt.convert(Ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(H.READ_FRAMEBUFFER,Ht);let Ce=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await tf(H,Ce,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ke),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ke),H.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,tt=0){let J=Math.pow(2,-tt),$=Math.floor(A.image.width*J),bt=Math.floor(A.image.height*J),Ut=O!==null?O.x:0,wt=O!==null?O.y:0;Kt.setTexture2D(A,0),yt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,Ut,wt,$,bt),yt.unbindTexture()},this.copyTextureToTexture=function(A,O,tt=null,J=null,$=0,bt=0){let Ut,wt,It,Ht,Jt,pe,Ot,ce,ke,Ce=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(tt!==null)Ut=tt.max.x-tt.min.x,wt=tt.max.y-tt.min.y,It=tt.isBox3?tt.max.z-tt.min.z:1,Ht=tt.min.x,Jt=tt.min.y,pe=tt.isBox3?tt.min.z:0;else{let xe=Math.pow(2,-$);Ut=Math.floor(A.width*xe),wt=Math.floor(A.height*xe),A.isDataArrayTexture?It=Ce.depth:A.isData3DTexture?It=Math.floor(Ce.depth*xe):It=1,Ht=0,Jt=0,pe=0}J!==null?(Ot=J.x,ce=J.y,ke=J.z):(Ot=0,ce=0,ke=0);let Ae=xt.convert(O.format),en=xt.convert(O.type),Ft;O.isData3DTexture?(Kt.setTexture3D(O,0),Ft=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),Ft=H.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),Ft=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let pn=yt.getParameter(H.UNPACK_ROW_LENGTH),_e=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=yt.getParameter(H.UNPACK_SKIP_PIXELS),nn=yt.getParameter(H.UNPACK_SKIP_ROWS),Va=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Ce.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ce.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ht),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Jt),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,pe);let zi=A.isDataArrayTexture||A.isData3DTexture,is=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let xe=Xt.get(A),Xe=Xt.get(O),Vn=Xt.get(xe.__renderTarget),Ie=Xt.get(Xe.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ve=0;Ve<It;Ve++)zi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,$,pe+Ve),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(O).__webglTexture,bt,ke+Ve)),H.blitFramebuffer(Ht,Jt,Ht+Ut,Jt+wt,Ot,ce,Ot+Ut,ce+wt,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Xt.has(A)){let xe=Xt.get(A),Xe=Xt.get(O);yt.bindFramebuffer(H.READ_FRAMEBUFFER,P),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Vn=0;Vn<It;Vn++)zi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xe.__webglTexture,$,pe+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xe.__webglTexture,$),is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.__webglTexture,bt,ke+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xe.__webglTexture,bt),$!==0?H.blitFramebuffer(Ht,Jt,Ht+Ut,Jt+wt,Ot,ce,Ot+Ut,ce+wt,H.COLOR_BUFFER_BIT,H.NEAREST):is?H.copyTexSubImage3D(Ft,bt,Ot,ce,ke+Vn,Ht,Jt,Ut,wt):H.copyTexSubImage2D(Ft,bt,Ot,ce,Ht,Jt,Ut,wt);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ft,bt,Ot,ce,ke,Ut,wt,It,Ae,en,Ce.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,bt,Ot,ce,ke,Ce.width,Ce.height,It,Ae,Ce.data):H.texSubImage3D(Ft,bt,Ot,ce,ke,Ut,wt,It,Ae,en,Ce):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,bt,Ot,ce,Ut,wt,Ae,en,Ce.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,bt,Ot,ce,Ce.width,Ce.height,Ae,Ce.data):H.texSubImage2D(H.TEXTURE_2D,bt,Ot,ce,Ut,wt,Ae,en,Ce);yt.pixelStorei(H.UNPACK_ROW_LENGTH,pn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),yt.pixelStorei(H.UNPACK_SKIP_ROWS,nn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,Va),bt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Ft),yt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Kt.setTextureCube(A,0):A.isData3DTexture?Kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Kt.setTexture2DArray(A,0):Kt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){W=0,V=0,Q=null,yt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var ne=[{nazwa:"Rozpęd",masa:8,napisy:[[.4,20.7,"Płyń w górę"],[-1.4,18.2,"Rozbij z rozpędu"]],mapa:["#########","#..MMM..#","#.......#","#.......#","#.......#","         ","         ","         ","#..ooo..#","#..^^^..#","#.......#","###...###","#.......#","#.......#","#..###..#","#.......#","#####XX##","#....^^.#","#....^^.#","#.......#","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Podział",masa:8,napisy:[[-.9,22,"Strzel kawałkiem w dzwon"],[-1.5,8,"Tylko mała"]],mapa:["#########","#..MMM..#","#.......#","#.......#","#.......#","###AAA###","#.......#","#....####","#....#..#","#....=.a#","#....#..#","#.m..####","#.......#","####DDD##","#11#....#","#..#....#","#  #....#","#  #....#","#..#....#","#^^#....#","#^^#....#","#.......#","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Flipper",masa:8,napisy:[[0,17.9,"Turbo"],[0,9,"Dzwon jest za dziurą"]],mapa:["###########","#...MMM...#","#.........#","#..O...O..#","#....O....#","#.........#","####DDD####","#1  ...  1#","#1  ...  1#","#.........#","#..O...O..#","#....O....#","#..O...O..#","#.........#","#^^.....^^#","###.....###","#.........#","#....t....#","#.........#","#..O...O..#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Młot i magnes",masa:8,napisy:[[0,25.6,"Młot rozbija wszystko"],[-1.6,15.6,"Rzuć w dzwon"],[.4,11.9,"Magnes zbiera krople"]],mapa:["###########","#...MMM...#","#.........#","#.........#","     o     ","    ...    ","           ","           ","#...ooo...#","#...^^^...#","####EEE####","####....m.#","2.  ......#","####DDD####","#.....  .1#","#.....#####","#.........#","#.........#","###XX#XX###","#...###...#","#...###...#","#...###...#","#XX.....XX#","#####X#####","#.........#","#....h....#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Rykoszet",masa:8,cale:!0,napisy:[],mapa:["#############","#####1####MM#","#         #.#","#         #.#","#         #.#","#  #####  #.#","#         #.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Ślizgawka",masa:8,napisy:[[0,18.1,"Lód: skręcaj wcześniej"],[0,7,"Bramy na czas"]],mapa:["###########","#...MMM...#","#.........#","####UUU####","#~~~~~~~~~#","#~~~~~~~~~#","####TTT####","#.........#","#ccccccccc#","#~~~~~~~~~#","#~~     ~~#","#~~     ~~#","#~~~~~~~~~#","#####~~~~~#","#~~~~~~~~~#","#~~~~~#####","#~~~~~~~~~#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Wiatr",masa:4,napisy:[[0,21,"Wiatr spycha małe krople"],[0,12,"Zbierz kropelki"],[0,6,"Waga 7"]],mapa:["###########","#...MMM...#","#.........#","###WWWWW###","#....w....#","#.........#","#.........#","###kkkkk###","###kkkkk###","###kkkkk###","#ccccccccc#","#.*.....*.#","#.........#","####...####","#ccccccccc#","   .jjj.   ","   .jjj.   ","   .jjj.   ","#.........#","#.*.....*.#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Poczta powietrzna",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###AAA#####","#.....###a#","#.....###i#","#.....###i#","#.....###i#","#.....=lli#","#.....#####","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Portale",masa:8,napisy:[[-1.4,19,"Strzel w portal"],[-1,9,"Trójstrzał"]],mapa:["#############","#33#444#55#M#","#         #M#","#         #.#","#.........#.#","#.........#.#","#....y....#.#","#.........G.#","#.........G.#","#.........###","#.).......###","#############","#####(#####1#","#####.##### #","#####D#####.#","#.........#]#","#..[......###","#.........###","#.........###","#.........###","#.....S...###","#.........###","#############"]},{nazwa:"Przeciśnij się",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###WWWWW###","#....w....#","#.........#","#.........#","#####=#####","#.........#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Promy",masa:8,promy:[[2,18,3,4,4,0,5],[4,14,3,2,0,-2,4]],napisy:[[0,23,"Wsiądź na prom"],[0,11,"Lot: masz 5 sekund"]],mapa:["###########","#...MMM...#","#.........#","           ","           ","    ###    ","           ","           ","           ","#....f....#","#ccccccccc#","#.........#","           ","           ","           ","           ","   .....   ","   .....   ","           ","           ","           ","           ","#.........#","#.........#","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Labirynt",masa:8,napisy:[[0,33.6,"Labirynt"]],mapa:["#############","#....MMM....#","#...........#","####AAAAA####","#...........#","#...#####...#","#...#...#...#","#...=.a.=...#","#...#...#...#","#...#####...#","#.....c.....#","#...........#","#...........#","             ","             ","             ","#....ooo....#","#..m.^^^....#","###..####.###","#1#..#..#.#.#","#.#..#..#...#","#.#..#..###.#","# #.##......#","# #..####.###","#.#...h.#...#","#^#.###.###.#","#^#.#.....#.#","#.#D#.#XX.#.#","#...#.#...#.#","#...#.####..#","#.........#.#","#.#####.#...#","#...S...#...#","#.......#...#","#############"]},{nazwa:"Wszystko naraz",masa:8,napisy:[[0,34,"Wszystko naraz"],[1.6,14,"Strzel w lewo"]],mapa:["#############","#....MMM....#","#...........#","             ","  ##     ##  ","             ","      O      ","             ","#.....f.....#","#ccccccccccc#","####DDDDD####","#1   .......#","#1   .......#","#1   .......#","#...........#","###TTT#UUU###","#~~~~~~~~~~~#","#~~O~~~~~O~~#","#~~~~~O~~~~~#","#~~~~~~~~~~~#","#ccccccccccc#","####kkkkk####","####kkkkk####","#...........#","#.....t.....#","#...........#","#...........#","             ","             ","#....ooo....#","#....^^^....#","#...........#","######X######","#.....h.....#","#...........#","#.....S.....#","#...........#","#############"]},{nazwa:"Zwierciadło",masa:8,cale:!0,napisy:[],mapa:["#############","#         #M#","# /      1#M#","#   #######.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Krucha podłoga",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Zygzak",masa:8,cale:!0,napisy:[],mapa:["#############","######1####M#","#         #.#","#         #.#","# /   /   #.#","#  ########.#","#         #.#","#.........D.#","#.........D.#","#....S....###","#.........###","#############"]},{nazwa:"Komplet",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","###WWWWW###","#....w..m.#","#.........#","###BBBBB###","#.........#","###AAAAA###","#  .....  #","#a  ...  b#","#   ...   #","#....S....#","#.........#","###########"]},{nazwa:"Lekko, ciężko",masa:8,cale:!0,napisy:[],mapa:["###########","#...MMM...#","#.........#","###kkkkk###","###kkkkk###","###kkkkk###","#.........#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Przesyłka",masa:8,cale:!0,napisy:[],mapa:["###########","#MMM#######","#...#ajjjj#","#...#####i#","#AAA#####i#","#...#####i#","#...#####]#","#...#######","#...     ##","#...  [  ##","#...     ##","#....S...##","#........##","###########"]},{nazwa:"Trzy dzwony",masa:8,cale:!0,napisy:[],mapa:["#############","#####4##5#MM#","#         #.#","# /       3.#","#         #.#","#  #####  #.#","#         #.#","#         #.#","#.........G.#","#.........G.#","#....S....###","#.........###","#############"]},{nazwa:"Maraton",masa:8,promy:[[3,23,5,2,0,-2,4]],napisy:[],mapa:["###########","#...MMM...#","#.........#","   %%%%%   ","   %%%%%   ","   %%%%%   ","#.........#","#ccccccccc#","####DD#####","#.....#####","#.....#1 \\#","#.....### #","#.....### #","#.........#","#.........#","#~~~~~~~~~#","#~~O~~~O~~#","#~~~~~~~~~#","###TTTTT###","#.........#","#ccccccccc#","           ","           ","           ","           ","#.........#","#....S....#","#.........#","###########"]},{nazwa:"Wąskie gardło",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,napisy:[],mapa:["#########","#..MMM..#","#.......#","#.......#","####=####","#.......#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Szczelina",masa:8,komora:!0,cale:!0,wagi:{a:5},napisy:[],mapa:["###########","#...MMM...#","#.........#","####AAA####","#.........#","#....S....#","#.........#","#.........#","###=#######","#.....#...#","#.....#.a.#","#.........#","###########"]},{nazwa:"Trzy kłódki",masa:8,komora:!0,cale:!0,wagi:{b:4,d:2},napisy:[],mapa:["###########","##5C....#b#","####......#","####...####","#   %%%   #","#   %%%   #","#   %%%   #","#......####","#..S...GMM#","#......GMM#","#......####","####......#","##3B......#","####......#","######=####","#.........#","#.d....w..#","#......####","#......W4##","#......####","###########"]},{nazwa:"Cztery pokoje",masa:8,komora:!0,linie:!0,kadry:[[8,6,9,14],[0,3,9,12],[16,1,9,15],[8,0,9,7]],wagi:{a:3,b:4,d:5},napisy:[],mapa:["        #########        ","        #.......#########","        #.w.....##4C....#","#########.......####....#","#.b..##3#.......####%%%##","#.......#.......#   %%% #","#kkkkkkk####=#v##   %%% #","#kkkkkkk#.......#   %%% #","#kkkkkkk#.......#.......#","#.......#.......#.......#","#.......>.......<.......#","#.......#.......#.....d.#","#.......A...S...B.......#","#.......#.......#.......#","#########.a.....#########","        ###.....#        ","        #5W.....#        ","        ###GGG###        ","        #..MMM..#        ","        #########        "]},{nazwa:"Kopalnia",masa:8,tempo:!0,napisy:[],promy:[[3,33,5,3,0,-4,5]],pokoje:[[0,0,{},["#############","#....MMM....#","#...........#","#           #","#           #","#           #","#....ooo....#","#....^^^....#","#....^^^....#","####XXXXX####","#....^^^....#","#....^^^....#","#...........#","#####WWW#####"]],[0,26,{},["####DDDDD####","#...........#","#...........#","#           #","#           #","#         ###","#           1","#         ###","#           #","#           #","#...........#","#..ccccccc..#","#...........#","#########...#"]],[0,13,{},["#####WWW#####","#.....w.....#","#...........#","####kkkkk####","####kkkkk####","####kkkkk####","#...........#","#...........#","#   %%%%%   #","#   %%%%%   #","#   %%%%%   #","#...........#","#..ccccccc..#"]],[0,39,{},["#########...#","#...........#","#...........#","#%%%        #","#%%%        #","#%%%%%%%%%%%#","#        %%%#","#        %%%#","#...........#","#ccccccccccc#","#...........#","#########XX##"]],[0,50,{},["#########XX##","#....X......#","#....X......#","#XXXX########","#...........#","#.....h.....#","#...........#","#.....S.....#","#...........#","#############"]]]},{nazwa:"Lodowiec",masa:8,tempo:!0,napisy:[],pokoje:[[0,0,{},["#############","#....MMM....#","#...........#","#           #","#   O       #","#        O  #","#  ##       #","#       O   #","#   O       #","#           #","#.....f.....#","#ccccccccccc#","#~~~~~~~~~~~#","#~~~~~~~~~~~#","##DDD########"]],[0,40,{},["#...#########","#~~~~~~~~~~~#","#~~~~~~~~~~~#","#########~~~#","#~~~~~~~~~~~#","#~~~O~~~O~~~#","#~~~~~~~~~~~#","#~~~#########","#...........#","#.....S.....#","#...........#","#############"]],[0,27,{},["#########...#","#...........#","#...........#","####UUUUU####","#  ~~~~~~~  #","#  ~~~~~~~  #","#  ~~~~~~~  #","####TTTTT####","#  ~~~~~~~  #","#  ~~~~~~~  #","#  ~~~~~~~  #","#ccccccccccc#","#...........#","#...#########"]],[0,14,{},["##DDD########","#...........#","#...........#","#.....#######","#.....#     #","#.....#     #","#.....#1  \\ #","#.....####  #","#.....####  #","#~~~~~~~~   #","#~~~~~~~~~~~#","#~~~~~~~~~~~#","#..ccccccccc#","#########...#"]]]},{nazwa:"Miód",masa:8,pietra:!0,cale:!0,pietro:3,wagi:{a:4},napisy:[],mapa:["#####","#.M.#","#AAA#","#.S.#","#...#","#.a.#","#...#","#.R.#","#####"],wys:["#####","#111#","#111#","#111#","#111#","#000#","#000#","#000#","#####"]},{nazwa:"Kaskada",masa:8,pietra:!0,cale:!0,pietro:1.9,wagi:{a:3,b:3},napisy:[],mapa:["#####","#.M.#","#AAA#","#BBB#","#.S.#","#...#","#.a.#","#.b.#","#...#","#.R.#","#####"],wys:["#####","#333#","#333#","#333#","#333#","#333#","#222#","#111#","#000#","#000#","#####"]},{nazwa:"Misa",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:5},napisy:[],mapa:["#########","###.MMM.#","###.....#","#a##AAA##","#.......#","#....S..#","#.......#","#########"]},{nazwa:"Drugi raz",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:6},napisy:[],mapa:["#########","###.MMM.#","#b##BBB##","#.......#","###.....#","#a##DDD##","#.....###","#.....A1#","#..S..###","#.......#","#########"]},{nazwa:"Na raty",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","###.MMM.#","####AAA##","#.......#","#....S..#","#.......#","##=######","#..######","#..###a##","#.......#","#########"]},{nazwa:"Za ciężka",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{d:4},napisy:[],mapa:["#########","#MM.W.#w#","#MM.W...#","#####D###","#d###.###","#.......#","#....S..#","# %%#####","# %%#####","#...#####","#.##...1#","#.....###","#########"]},{nazwa:"Okno",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6},napisy:[],mapa:["#########","###.MMM.#","###.....#","#a##DDD##","#.......#","#....S..#","#.......#","#####A###","#1   /  #","#########"]},{nazwa:"Trzy zamki",seria:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:5,b:5},napisy:[],mapa:["###########","#3..#MMM.##","###%#....##","#a#%#GGG#b#","#.........#","#.........#","#....S....#","#.........#","#.........#","##A#####=##","# \\ 4###.##","######5B.##","###########"]},{nazwa:"Start",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","#####...#","#.......#","#.......#","#.S.....#","#########"]},{nazwa:"Kłódka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","##DDD####","#.......#","#.......#","#.S....1#","#.......#","#########"]},{nazwa:"Szpara",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM..#","#.......#","##DDD####","#....#..#","#....=..#","#.S..#.1#","#....#..#","#########"]},{nazwa:"Na dwoje",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["#########","#..MMM.1#","#.......#","##DDD##=#","#.......#","#.......#","#.S.....#","#.......#","#########"]},{nazwa:"Gniazdo",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","##AAA##=#","#.......#","#...S...#","#.......#","#.a.....#","#.......#","#########"]},{nazwa:"Dwie drogi",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","##A###=##","#...##..#","#...##..#","#.S..=..#","#...##a.#","#...##..#","#########"]},{nazwa:"Zamiana",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2},napisy:[],mapa:["#########","#..MMM..#","#.......#","#b......#","#......##","##A###B##","#.......#","#...S...#","#.......#","#a......#","#.......#","#########"]},{nazwa:"Hopka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#a..MMM.#","#.......#","#uuu#AAA#","#...#...#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Rzut",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2},napisy:[],mapa:["#########","#b..=MMM#","#...##..#","#   ##..#","#   ##B##","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Przekładaniec",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#...MMM..d#","#.........#","#.........#","##A####C###","#...==....#","#...##..a.#","#....B....#","#.S.##....#","#...#######","#%%%#######","#%%%#######","#...#######","#.b.#######","#...#######","###########"]},{nazwa:"Odźwierny",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2},napisy:[],mapa:["#########","#a..=MMM#","#...#...#","#uuu#...#","#QQQ#AAA#","#.......#","#...S...#","#.......#","#########"]},{nazwa:"Odbojnia",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2},napisy:[],mapa:["##########","#MM=b.  \\#","#MM#..   #","#..####  #","#..####  #","#BB####..#","#........#","#...S....#","#........#","##########"]},{nazwa:"Ciężar",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["#########","#b..=MMM#","#...#...#","#uuu#...#","#AAA#BBB#","#.......#","#...S...#","#a......#","#########"]},{nazwa:"Pod wiatr",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6},napisy:[],mapa:["#########","#..MMM..#","#.......#","###kkk###","###kkk###","###DDD###","#.......#","#.....###","#.a...A1#","#..S..###","#.......#","#########"]},{nazwa:"Pinball",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},rynny:[[[4,6],[3,6.3],[1.8,5.5],[1.3,4.2],[1.9,3],[2.8,3.6],[2.7,5],[2.4,7],[2,9]],[[4,1],[2.4,1],[.8,1.7],[.3,4],[.3,8],[.7,11.4],[2,13]]],napisy:[],mapa:["###########","####r.a  \\#","########  #","########  #","####b \\#  #","####.  #  #","####r  #  #","#####  #  #","#......B..#","#.S....B..#","#......=..#","########=A#","#....MM...#","#.........#","###########"]},{nazwa:"Każdemu kłódka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{},napisy:[],mapa:["############","##4#MMM#..5#","##k#...#...#","##k#GGG#=# #","##k....#k# #","#..........#","#....S.....#","#..........#","####QQQ#####","####uuu#####","####......3#","############"]},{nazwa:"Kruche piętra",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....#....#","#....#.MM.#","#....#....#","#%%%%#AAAA#","#....u....#","#....u....#","#....u....#","#....#BBBB#","#a........#","#.........#","#.........#","#%%%%#AAAA#","#.........#","#.S.......#","#...b.....#","###########"]},{nazwa:"Zegar",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2,d:2},napisy:[],mapa:["#############","#########...#","#########.MM#","#########...#","#########CCC#","#...l.......#","#...l......b#","#...l.......#","#BBB#%%%#####","#......d#####","#.......#####","#.......#####","#iii###=#####","#...C...#####","#...C.S.#####","#...C...#####","#############"]},{nazwa:"Zamek z powietrza",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#...dj....#","#....j.MM.#","#ii..j.ii.#","#CC####AA##","#....j....#","#....j....#","#....j....#","#....######","#a...j....#","#....j....#","#....j....#","#BB=####=##","#...  ....#","#.S.  ....#","#...  ...b#","###########"]},{nazwa:"Ratusz",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....G4...#","#....G.MM.#","#....G....#","#BBBB##=###","#....G...a#","#.S..G....#","#....G....#","#....#....#","#....Qu...#","#....Qu...#","#....Qu3..#","#AA=###   #","#5#..##   #","#k#..j....#","#....j...b#","###########"]},{nazwa:"Strych",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#4........#","#......MM.#","#........5#","#GGGG#    #","#a....    #","#.........#","#3..b.....#","#....#uuuu#","#....B....#","#....B....#","#....B....#","#uuuu#AAAA#","#....u....#","#....u.S..#","#....u....#","###########"]},{nazwa:"Przesiadka",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{b:2,d:2},napisy:[],mapa:["###########","#....Q....#","#....Q.MM.#","#....Q....#","#QQQQ#CCCC#","#...  ....#","#...  ....#","#...  ....#","##=###....#","#...d#....#","#....#....#","#....#....#","#    #BBB=#","#    #....#","#....=.S..#","#...b#....#","###########"]},{nazwa:"Podnośnik",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....A....#","#....A.MM.#","#....A....#","#BBBB#kkkk#","#....#....#","#....#....#","#....#....#","#kkkk#BBB=#","#a...u....#","#....u....#","#....u...b#","#AAAA#....#","#....u....#","#.S..u....#","#....u....#","###########"]},{nazwa:"Dwa szyby",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2,d:2},napisy:[],mapa:["###########","#....C....#","#....C.MM.#","#....C....#","#BBBB#BBBB#","#....#...d#","#....#....#","#....#...b#","#CCCC#AAAA#","#a...#....#","#.S..#....#","#    #....#","#    #....#","#.........#","#.........#","#.........#","###########"]},{nazwa:"Sejf",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:6,b:2},napisy:[],mapa:["###########","######....#","######.MM.#","######....#","######BBBB#","#4...%....#","#....%....#","#...b%....#","#AAAA#QQQQ#","#....G....#","#.S..G....#","#....G...5#","#kkkk#AAAA#","#a...j....#","#....j....#","#....j3...#","###########"]},{nazwa:"Śluza",oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,wagi:{a:2,b:2},napisy:[],mapa:["###########","#....A....#","#....A.MM.#","#....A....#","#BBBB#QQQQ#","#....#....#","#....#....#","#k...#....#","#=AAA####=#","#...bua...#","#....u.S..#","#....u....#","#=BBB#BBB=#","#i...A...i#","#....A....#","#....A....#","###########"]}];for(let i of ne)if(i.pokoje){let t=Math.max(...i.pokoje.map(([s,,,r])=>s+r[0].length)),e=Math.max(...i.pokoje.map(([,s,,r])=>s+r.length)),n=Array.from({length:e},()=>Array(t).fill(" "));i.strefa=n.map(s=>s.map(()=>"")),i.pokoje.forEach(([s,r,,a],o)=>a.forEach((l,c)=>[...l].forEach((h,u)=>{n[r+c][s+u]=h,i.strefa[r+c][s+u]=String(o+1)}))),i.mapa=n.map(s=>s.join(""))}var hn=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),rr=class{constructor(t){Object.assign(this,{id:t,t:0,q:0,pek:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),x:0,y:0,z:0,wraca:!0})}ustaw(t,e){this.p=t,this.k=e}krok(t){this.t+=t,this.pek>0?this.pek+=t:this.q=Math.min(1,this.q+t*4);let{p:e,k:n}=this,s=Math.hypot(n[0]-e[0],n[2]-e[2]),r=hn(this.pek/.3);for(let a=0;a<Ee;a++){let o=a/(Ee-1),l=(r+(1-r)*o)*this.q,c=this.nic[a],h=(.1-.05*Math.sin(l*Math.PI)+.035*Math.exp(-(((o-this.t*3%1.3)*5)**2)))*(1-.8*r);c[0]=e[0]+(n[0]-e[0])*l,c[2]=e[2]+(n[2]-e[2])*l,c[1]=e[1]+(n[1]-e[1])*l+Math.sin(l*Math.PI)*(.26+s*.15),c[3]=Math.max(.01,h),c[4]=Math.max(.01,h*1.15)}[this.x,this.y,this.z]=e}get q1(){return this.q>=1}get koniec(){return this.pek>.3}},ar=class{constructor(t){Object.assign(this,{id:t,t:0,pek:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),x:0,y:0,z:0})}ustaw(t,e,n,s,r,a,o){Object.assign(this,{gx:t,gz:e,dx:n,dz:s,od:r,d:a,u:o,x:t,z:e}),this.rys()}rys(){let t=Math.min(1,this.pek/.2);for(let e=0;e<Ee;e++){let n=e/(Ee-1),s=Math.sin(n*Math.PI),r=n<.5?n*(1-hn(t)):1-(1-n)*(1-hn(t)),a=this.od+(this.d-this.od)*r,o=Math.max(.034,.15*Math.pow(1-this.u,.55)*(1-.3*s)+.05*this.u*(1-s))*Math.min(1,this.u*12)*(1-.9*t),l=this.nic[e];l[0]=this.gx+this.dx*a,l[2]=this.gz+this.dz*a,l[1]=Math.max(.02,o*.95),l[3]=Math.max(.006,o),l[4]=Math.max(.006,o)}}krok(t){this.pek+=t,this.rys()}get koniec(){return this.pek>.2}};var qt=60,ji=2,Ql=1/qt/ji,Ee=9,Qe=8,ec=Ee*5+7,Aa=8,di=[[0,0,.33,.4,210],[.17,0,.37,.28,250],[.02,.23,.19,.25,125],[.02,-.23,.19,.25,125],[-.2,0,.24,.3,95],[-.42,.1,.15,.2,58],[-.5,-.1,.12,.16,44],[.24,.1,.13,.19,140],[-.74,0,.08,.11,30]],sv=[[4,0,.95],[5,4,.9],[6,4,.9],[8,6,.85]],_s=(i,t,e)=>i<t?t:i>e?e:i,tc=(i,t,e)=>i+(t-i)*e,Ue=i=>Math.sqrt(Math.max(.05,i)/Aa),zn=i=>.33*Math.cbrt(Math.max(.05,i)/Aa),or=2,rv=.9,av=3,eu=i=>5.4*(1+.6*(1-Math.min(i,Aa)/Aa)),nu=Math.PI/6,Hf=.85,tu=8,ov=.9,Wf=12.5,lv=8.2,cv=7,hv=28,Xf={m:2.6,h:9,t:6,f:5,y:10},qf=3.2,Jl={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},wa={"(":")",")":"(","[":"]","]":"["},uv=i=>wa[i[0]]+i.slice(1),jf=4,Kl={"/":{strona:(i,t)=>i+t,odbij:(i,t)=>[-t,-i]},"\\":{strona:(i,t)=>i-t,odbij:(i,t)=>[t,i]}},ba={a:"A",b:"B",d:"C",1:"D",2:"E",w:"W"},dv="abdw12ABCDEW()",$l=i=>"abdw".includes(i[0]),Yf={"^":[0,-1],v:[0,1],"<":[-1,0],">":[1,0]},Ta=0,Zf=(i,t)=>Math.min(i.id,t.id)+","+Math.max(i.id,t.id),un=class{constructor(t,e,n,s=-Math.PI/2){Object.assign(this,{id:++Ta,x:t,z:e,y:0,vx:0,vz:0,vy:0,a:s,t:Ta*1.3,m:n,w:n,znika:0,spada:!1,lot:0,zal:0,wiek:0,wraca:!1,tp:!1,bar:0}),this.p=di.map(r=>({x:t+r[0]*.4,z:e+r[1]*.4,b:0,vx:0,vz:0,vb:0,q:0,g:0}))}},qi=class{constructor(t=0){let e=ne[t];this.tor=t,this.bliska=!!e.bliska,this.strugi=[],this.pz=this.szyjka=null,this.H=e.mapa.length,this.W=e.mapa[0].length,this.map=e.mapa.map((n,s)=>[...n].map((r,a)=>e.strefa&&dv.includes(r)?r+e.strefa[s][a]:r)),this.x0=-(this.W-1)/2,this.k=0,this.osobno=new Map,this.duchy=[],this.rzeczy=[],this.meta=!1,this.moc={m:0,h:0,t:0,f:0,y:0},this.bramy={G:0,T:0,U:1},this.trzyma={},this.dzwony={},this.wlane={},this.wolne={},this.poj={},this.prog={};for(let n of this.map)for(let s of n)/^[ABCDEW]/.test(s)&&(this.bramy[s]=0),$l(s)&&(this.trzyma[s]=!1,this.prog[s]=(e.wagi||e.pokoje?.[s.slice(1)-1]?.[2])?.[s[0]]||(s[0]==="w"?cv:1),this.wlane[s]=0),/^[1-5]/.test(s)&&(this.dzwony[s]=!1);if(this.podzialy=0,this.upadki=0,this.martwa=0,this.pX={},this.map.forEach((n,s)=>n.forEach((r,a)=>{r==="S"&&(this.pkt={x:this.x0+a,z:s,m:e.masa},n[a]="."),"*mhtfy".includes(r)&&(this.rzeczy.push({co:r,x:this.x0+a,z:s,brak:0}),n[a]=".")})),this.promy=(e.promy||[]).map(([n,s,r,a,o,l,c])=>({i:n,j:s,w:r,h:a,dx:o,dz:l,okr:c,x:0,z:0,vx:0,vz:0})),this.prom(),this.portale={},this.map.forEach((n,s)=>n.forEach((r,a)=>{wa[r[0]]&&(this.portale[r]=[this.x0+a,s]),$l(r)&&(this.poj[r]={x:this.x0+a,z:s,y:-.25,vx:0,vz:0})})),this.kruche=[],this.map.forEach((n,s)=>n.forEach((r,a)=>{r==="%"&&this.kruche.push({i:a,j:s,t:0,brak:0})})),this.szczeliny=[],this.map.forEach((n,s)=>n.forEach((r,a)=>{if(r==="="){let o=c=>/[#A-GWQ=]/.test(c[0]),l=(c,h)=>this.znak(a+c,s+h);this.szczeliny.push([a,s,l(0,-1)==="#"||o(l(0,-1))&&l(-1,0)!=="#"&&l(1,0)!=="#"&&!(o(l(-1,0))||o(l(1,0)))])}})),this.rowki={},this.bliska)for(let n in this.poj){let s=this.droga2(n);s&&(this.rowki[n]={pkt:s,ile:0})}if(this.map.some(n=>n.length!==this.W))throw new Error("nierówna mapa: "+e.nazwa);this.grunt={x:this.pkt.x,z:this.pkt.z},this.kr=[new un(this.pkt.x,this.pkt.z,this.pkt.m)],this.wyb=this.kr[0]}znak(t,e){return e<0||e>=this.H||t<0||t>=this.W?" ":this.map[e][t]}pole(t,e){let n=this.znak(Math.round(t-this.x0),Math.round(e));return n===" "&&this.naPromie(t,e)?"_":n}prom(){for(let t of this.promy){let e=r=>.5-.5*Math.cos(r/qt/t.okr*Math.PI*2),n=e(this.k),s=e(this.k+1);t.x=this.x0+t.i+(t.w-1)/2+t.dx*n,t.z=t.j+(t.h-1)/2+t.dz*n,t.vx=t.dx*(s-n)*qt,t.vz=t.dz*(s-n)*qt}}naPromie(t,e){return this.promy.find(n=>Math.abs(t-n.x)<n.w/2&&Math.abs(e-n.z)<n.h/2)}twarde(t,e){return t==="#"||t==="X"||t in this.dzwony||t==="="&&e>or||t in this.bramy&&this.bramy[t]<.6}zderz(t,e,n,s,r){let a=Math.round(t.x-this.x0),o=Math.round(t.z);for(let[l,c]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let h=a+l,u=o+c,d=this.znak(h,u);if(!this.twarde(d,n)||l&&c&&(this.twarde(this.znak(a+l,o),n)||this.twarde(this.znak(a,o+c),n)))continue;let f=this.x0+h,g=t.x-f,y=t.z-u,p,m,v;if(!l&&!c)Math.abs(g)>Math.abs(y)?(p=Math.sign(g)||1,m=0,v=.5+e-Math.abs(g)):(p=0,m=Math.sign(y)||1,v=.5+e-Math.abs(y));else{let _=_s(t.x,f-.5,f+.5),E=_s(t.z,u-.5,u+.5),S=t.x-_,x=t.z-E,b=Math.hypot(S,x);if(b>=e||b<1e-7)continue;p=S/b,m=x/b,v=e-b}let M=-(t.vx*p+t.vz*m);if(!(r&&r(d,h,u,M))&&(t.x+=p*v,t.z+=m*v,M>0)){let _=" /\\u".includes(d)?0:s;t.vx+=p*M*(1+_),t.vz+=m*M*(1+_)}}}krok(t,e,n){let s=Ql,r=t===this.wyb,a=Math.min(1,Math.hypot(e.x,e.z)),o=t.y>.06||t.spada,l=eu(t.m)*(r&&this.moc.t>0?1.7:1);t.t+=s,t.w+=(t.m-(t.ubytek||0)-t.w)*(1-Math.exp(-s*(t.ubytek?40:10)));let c=Math.hypot(t.vx,t.vz),h=this.pole(t.x,t.z),u=h==="~"&&!o;if(r&&a>.06){let z=Math.hypot(e.x,e.z),D=e.x/z,L=e.z/z,P=t.vx*D+t.vz*L,U=t.vz*D-t.vx*L,W=h in Jl,V=o?1.2:u?1.3:P>l*1.08?2:tu,Q=o?1.2:u?1.3:W?tu:18,j=P+(l*a-P)*(1-Math.exp(-s*V)),T=U*Math.exp(-s*Q);t.vx=D*j-L*T,t.vz=L*j+D*T}else if(!o){let z=Math.exp(-s*(r&&this.celuje?u?2:6:u?.15:r?h==="_"?7:5.5:"abdw".includes(h[0])?14:t.odb?5:.5));t.vx*=z,t.vz*=z,c<.12&&(t.vx=t.vz=0)}if(!o&&Yf[h]){let[z,D]=Yf[h],L=t.vx*z+t.vz*D;if(L<Wf){let P=Math.min(Wf-L,75*s);t.vx+=z*P,t.vz+=D*P}z?t.vz*=1-3*s:t.vx*=1-3*s,t.pad!==h&&n.push("pad"),t.pad=h}else t.pad=null;if(Jl[h]&&!t.leci){let[z,D]=Jl[h],L=(r?hv/t.m*tu:22)*s;if(t.vx+=z*L,t.vz+=D*L,!r){let P=Math.exp(-s*2.5),U=Math.exp(-s*16);t.vx*=z?P:U,t.vz*=z?U:P}}let d=!o&&h==="_"&&this.naPromie(t.x,t.z);if(d)for(let z of[t,...t.p])z.x+=d.vx*s,z.z+=d.vz*s;if(!wa[h[0]])t.tp=!1;else if(!t.tp&&!t.leci&&t.y<.5){let[z,D]=this.portale[h],[L,P]=this.portale[uv(h)];if(Math.hypot(t.x-z,t.z-D)<.42){for(let V of t.p)V.x+=L-t.x,V.z+=P-t.z;t.x=L,t.z=P,t.tp=!0,t.id=++Ta,t.szyna=null;let U=Math.hypot(t.vx,t.vz)||1,W=Math.max(U,6)/U;t.vx*=W,t.vz*=W,n.push("portal")}}if(h==="o"&&t.y<.05&&!t.spada&&t.lot<=0&&(t.vy=5.9,t.y=.06,t.lot=.3,n.push("skok")),t.lot-=s,(this.moc.m>0||t.wraca)&&!r){let z=this.wyb,D=z.x-t.x,L=z.z-t.z,P=Math.hypot(D,L)||1;t.vx+=(D/P*13-t.vx)*s*9,t.vz+=(L/P*13-t.vz)*s*9,t.vy=(Math.min(1.25,P*.6)+z.y-t.y)*7,t.spada=!1,t.leci=!0}else t.leci=!1;if(!t.leci&&t.y>-.4&&t.y<.7){let z=Math.round(t.x-this.x0),D=Math.round(t.z),L=zn(t.m)+.42;for(let P=-1;P<2;P++)for(let U=-1;U<2;U++)if(this.znak(z+P,D+U)==="O"){let W=t.x-this.x0-z-P,V=t.z-D-U,Q=Math.hypot(W,V)||1;if(Q<L){let j=W/Q,T=V/Q,F=t.vx*j+t.vz*T;t.x+=j*(L-Q),t.z+=T*(L-Q),t.vx+=j*(10.5-F),t.vz+=T*(10.5-F),n.push({bum:[z+P,D+U]})}}}if(!r&&!t.zal&&Math.hypot(this.wyb.x-t.x,this.wyb.z-t.z)>(Ue(this.wyb.m)+Ue(t.m))*.42+.2&&(t.zal=1),t.m<=2&&!t.leci)for(let[z,D,L]of this.szczeliny){let P=this.x0+z-t.x,U=D-t.z,W=L?P:U,V=L?U:P;Math.abs(W)<2&&Math.abs(V)<.95&&Math.abs(L?t.vx:t.vz)>.8&&(L?t.vz+=(V*9-t.vz)*s*14:t.vx+=(V*9-t.vx)*s*14)}if(t.szyna){let[z,D]=t.szyna[0],L=Math.hypot(z-t.x,D-t.z);if(L<.12){{let[P,U]=[Math.round(z-this.x0),Math.round(D)];Kl[this.znak(P,U)]&&n.push({odboj:[P,U]})}t.szyna.shift(),t.szyna.length?([z,D]=t.szyna[0],L=Math.hypot(z-t.x,D-t.z),n.push("odbicie")):(t.szyna=null,$l(h)&&(t.vx=t.vz=0))}if(t.szyna&&t.wiek>3&&(t.szyna=null),t.szyna){let P=t.szV||10;t.vx=(z-t.x)/L*P,t.vz=(D-t.z)/L*P}}let f=!t.szyna&&!t.leci&&Kl[h],g=Math.round(t.x-this.x0),y=Math.round(t.z),p=f&&f.strona(t.x-this.x0-g,t.z-y);if(t.x+=t.vx*s,t.z+=t.vz*s,f){let z=f.strona(t.x-this.x0-g,t.z-y);p*z<0&&([t.vx,t.vz]=f.odbij(t.vx,t.vz),n.push({odboj:[g,y]}),t.x+=t.vx*s*2,t.z+=t.vz*s*2,n.push("odbicie"))}t.leci||this.zderz(t,zn(t.m),t.m,r?.55:t.odb?.1:.5,(z,D,L,P)=>z==="X"&&(P>lv*.8||r&&this.moc.h>0)&&t.y>-.4?(this.rozbij(D,L,t,n),t.vx*=.82,t.vz*=.82,!0):(z in this.dzwony&&t.y>(r?-.02:-1.6)&&P>.3&&!this.dzwony[z]&&(this.dzwony[z]=!0,n.push("dzwon",{otwarta:ba[z[0]]?ba[z[0]]+z.slice(1):[3,4,5].every(U=>this.dzwony[U])?"G":null})),P>2&&!r&&(t.odb=(t.odb||0)+1),P>4&&n.push("odbicie"),!1)),!t.leci&&t.y<.1&&(t.m>jf||t.zapad)&&!(r&&this.moc.f>0)&&this.zarwij(t,n);let m=this.pole(t.x,t.z),v=m in Kl?" ":m,M=r&&this.moc.f>0,_=t.zapad||v===" "&&!M&&!(!r&&t.wiek<2.4&&c>3&&t.y>-.02)?-99:0;t.leci||(!r&&v===" "&&t.wiek<2.4&&c>3&&t.y>-.02&&t.vy<=0?(t.y=0,t.vy=0):t.vy-=17*s),t.y+=t.vy*s,M&&t.y<.3&&(t.vy+=(.3-t.y)*60*s+17*s,t.vy*=1-6*s,t.spada=!1),t.y<_&&(t.y>-.42||!t.spada)&&(t.vy<-3&&n.push("plask"),t.y=0,t.vy=0,t.spada=!1),_<0&&t.y<-.02&&(t.spada=!0),t.spada&&_===0&&t.y>-.42&&(t.y=0,t.vy=0,t.spada=!1),c=Math.hypot(t.vx,t.vz);let E=r&&a>.06?e.x:t.vx,S=r&&a>.06?e.z:t.vz;if(c>(r?.4:2)||r&&a>.06){let z=Math.atan2(S,E)-t.a;t.a+=Math.atan2(Math.sin(z),Math.cos(z))*(1-Math.exp(-s*11))}let x=Math.cos(t.a),b=Math.sin(t.a),I=Ue(t.w),R=1+Math.min(.55,c*.035);for(let z=0;z<Ee;z++){let D=t.p[z],L=di[z],P=t.nac&&(z===1||z===7),U=L[0]*I*R,W=L[1]*I/Math.sqrt(R)*(1+.05*Math.sin(t.t*2.1+z*1.7)),V=L[4],Q=1.15*Math.sqrt(V),j=t.x+x*U-b*W,T=t.z+b*U+x*W;if(t.nac){let{gx:N,gz:q,dx:K,dz:it,e:X}=t.nac,lt=.03*Math.sin(t.t*38)*X;if(P){let Mt=-.62+.22*X+lt;j+=(N+K*Mt-j)*X,T+=(q+it*Mt-T)*X}else{let Mt=(j-t.x)*K+(T-t.z)*it,ut=j-t.x-Mt*K,zt=T-t.z-Mt*it,Dt=1+.35*X;j=t.x+K*(Mt*(1-.22*X)+lt)+ut*Dt,T=t.z+it*(Mt*(1-.22*X)+lt)+zt*Dt}}if(t.podmuch?.e>.01){let{a:N,b:q,e:K,mala:it}=t.podmuch,X=(j-t.x)*N+(T-t.z)*q,lt=j-t.x-X*N,Mt=T-t.z-X*q,ut=Math.sin(t.t*(it?47:31)+z*2.3)*K,zt=it?X*(1-.68*K)+.05*K+.04*ut:X*(1+(X>0?.6:-.22)*K)+(X>0?.06:.015)*ut,Dt=1+(it?.85:-.1*(X>0))*K;j=t.x+N*zt+lt*Dt,T=t.z+q*zt+Mt*Dt}let F=Math.min(1,.45+c*.035);D.vx+=(V*(j-D.x)-Q*(D.vx-t.vx*F))*s,D.vz+=(V*(T-D.z)-Q*(D.vz-t.vz*F))*s,D.x+=D.vx*s,D.z+=D.vz*s,!t.leci&&t.y>-.5&&this.zderz(D,Math.min(L[3]*I,.2)*.8,P?1:t.m,0),D.vb+=(V*(t.y-D.b)-Q*(D.vb-t.vy*.8))*s,D.b+=D.vb*s,D.b<0&&t.y>-.02&&(D.b=0,D.vb=0);let G=this.pole(D.x,D.z)==="=";D.g+=((G?1:0)-D.g)*(1-Math.exp(-s*(G?24:8)));let Y=t.y<.05&&t.vy===0?0:t.y>.1?.001:0;D.q+=(Y-D.q)*s*9}for(let[z,D,L]of sv){let P=t.p[z],U=t.p[D],W=(di[z][3]+di[D][3])*I*L,V=P.x-U.x,Q=P.z-U.z,j=Math.hypot(V,Q);j>W&&(P.x=U.x+V/j*W,P.z=U.z+Q/j*W,P.vx=U.vx,P.vz=U.vz)}}zarwij(t,e){let n=Math.round(t.x-this.x0),s=Math.round(t.z),r=this.kruche.find(a=>a.i===n&&a.j===s&&a.brak<=0);if(r&&(r.brak=3,this.map[s][n]=" ",t.zapad=!0,e.push("trzask",{gruz:[this.x0+n,s],vx:t.vx*.3,vz:t.vz*.3})),t.zapad){t.spada=!0;let a=Math.exp(-Ql*9);t.vx*=a,t.vz*=a}}rozbij(t,e,n,s){let r=[[t,e]];for(;r.length;){let[a,o]=r.pop();if(this.znak(a,o)==="X"){this.map[o][a]=".",s.push({gruz:[this.x0+a,o],vx:n.vx,vz:n.vz});for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]])r.push([a+l,o+c])}}}takt(t,e=!1){let n=[];if(this.meta)return n;if(this.k++,this.martwa>0)return this.martwa-=1/qt,this.martwa<=0&&this.wroc(),n;for(let l in this.moc)this.moc[l]=Math.max(0,this.moc[l]-1/qt);this.kr.length===1&&(this.moc.m=0),this.prom(),this.razem=this.suma,this.celuje=e,e&&(t={x:0,z:0}),this.przecisnij(t)&&n.push("przecisk"),this.pz?.u>0?t={x:0,z:0}:this.wlot&&(t=this.wlot),this.k%5===0&&this.namierz();for(let l of this.kr)for(let c=0;c<ji;c++)this.krok(l,l===this.wyb?t:{x:0,z:0},n);for(let l of this.duchy)if(!l.nic&&l!==this.pz?.przod){l.znika-=1/qt,l.x+=(l.do.x-l.x)*.35,l.z+=(l.do.z-l.z)*.35,l.y=l.do.y,l.vx=l.do.vx,l.vz=l.do.vz;for(let c of l.p)c.x+=(l.do.x-c.x)*.3,c.z+=(l.do.z-c.z)*.3,c.b+=(l.do.y-c.b)*.3}this.duchy=this.duchy.filter(l=>l.znika>0||this.strugi.includes(l)||l===this.pz?.przod||l===this.szyjka&&!l.koniec),this.szyjka?.pek&&this.szyjka.krok(1/qt);for(let l of this.kr){let c=l===this.wyb||l.wraca?0:1;l.bar+=Math.max(-1/qt/.3,Math.min(1/qt/.3,c-l.bar))}for(let l=0;l<this.kr.length;l++)for(let c=l+1;c<this.kr.length;c++){let h=this.kr[l],u=this.kr[c],d=(Ue(h.m)+Ue(u.m))*.42,f=Math.hypot(h.x-u.x,h.z-u.z),g=Zf(h,u),y=this.osobno.get(g);if(y!==void 0)if(this.k-y>ov*qt||this.k-y>22&&f>d+.15||this.moc.m>0||h.wraca||u.wraca)this.osobno.delete(g);else continue;f<d&&[h,u].every(p=>p===this.wyb||p.zal&&Math.hypot(p.vx,p.vz)<av||p.wraca||this.moc.m>0||h!==this.wyb&&u!==this.wyb)&&this.pole(this.wyb.x,this.wyb.z)!=="="&&Math.abs(h.y-u.y)<.7&&!h.spada&&!u.spada&&(this.sklej(h,u),n.push("sklejone"),c=this.kr.length)}for(let l of this.kruche){if(l.brak>0){l.brak-=1/qt,l.brak<=0&&(l.t=0,this.map[l.j][l.i]="%");continue}let c=this.wyb,h=c.m>jf&&!c.spada?Math.hypot(Math.max(0,Math.abs(c.x-this.x0-l.i)-.5),Math.max(0,Math.abs(c.z-l.j)-.5)):9;l.t+=(_s(1.25-h/1.3,0,1)-l.t)*.16}let s=this.wyb;for(let l of this.kr)l!==s&&(l.wiek+=1/qt,l.y<-3&&(l.wraca=!0,l.zapad=!1));if(s.y<-5)return n.push("spadla"),this.upadki++,this.kr.splice(this.kr.indexOf(s),1),this.martwa=.45,n;let r=l=>ba[l[0]]+l.slice(1);for(let l in this.poj){let c=this.poj[l];if(this.wolne[l]&&Math.hypot(s.x-c.x,s.z-c.z)>1&&(this.wolne[l]=!1),!this.oo)for(let u of[...this.kr]){let d=Math.min(this.prog[l]-this.wlane[l],u===s?u.m-1:u.m);if(this.bliska&&u===s&&d<=0&&this.wlane[l]&&!this.wolne[l]&&!u.spada&&u.y<.1&&Math.hypot(u.x-c.x,u.z-c.z)<=.5&&(u.m+=this.wlane[l],this.wlane[l]=0,this.wolne[l]=!0,this.chlust(c,!1),n.push("plyta")),d<=0||u.leci||u.wraca||u.spada||u.y>.1||u===s&&this.wolne[l]||Math.hypot(u.x-c.x,u.z-c.z)>.5)continue;if(this.wlane[l]+=d,u.m-=d,n.push("plyta"),this.bliska&&u===s){this.wolne[l]=!0,this.chlust(c,!0);continue}let f=new un(u.x,u.z,d,u.a);f.p.forEach((g,y)=>Object.assign(g,u.p[y])),f.znika=.25,f.do=c,this.duchy.push(f),u.m||this.kr.splice(this.kr.indexOf(u),1)}this.trzyma[l]=this.wlane[l]>=this.prog[l];let h=this.rowki[l];h&&(h.ile=_s(h.ile+(this.trzyma[l]?11:-16)/qt/(h.pkt.length-1),0,1)),this.brama(r(l),h?h.ile===1:this.trzyma[l])}this.lejStrugi();for(let l in this.dzwony)ba[l[0]]&&this.brama(r(l),this.dzwony[l]);this.brama("G",!!(this.dzwony[3]&&this.dzwony[4]&&this.dzwony[5]));let a=this.k/qt%qf<qf/2;this.brama("T",a),this.brama("U",!a);for(let l of this.rzeczy){if(l.brak>0){l.brak-=1/qt;continue}for(let c of this.kr)if(Math.hypot(c.x-l.x,c.z-l.z)<.38+zn(c.m)&&c.y<1&&(l.co==="*"?this.suma<Aa:c===this.wyb&&(l.co!=="m"||this.kr.length>1||Object.values(this.wlane).some(h=>h)))){if(l.brak=l.co==="*"?1e9:Xf[l.co]+1,l.co==="*"?c.m++:this.moc[l.co]=Xf[l.co],l.co==="m")for(let h in this.poj)this.oproznij(h);n.push(l.co==="*"?"kropelka":"moc");break}}let o=this.pole(s.x,s.z);if(o==="."&&s.y>-.01&&(this.grunt={x:Math.round(s.x-this.x0)+this.x0,z:Math.round(s.z)}),o==="c"&&s.y<.6&&this.pkt.z!==s.z){let l=Math.round(s.z);Math.hypot(s.x-this.pkt.x,l-this.pkt.z)>3&&(this.pkt={x:Math.round(s.x-this.x0)+this.x0,z:l},n.push("punkt"))}return o==="M"&&s.y<.6&&(this.meta=!0,n.push("meta")),n}chlust(t,e){let n=new rr(++Ta);Object.assign(n,{o:t,wlewa:e,zostalo:.3,y:-.5}),this.strugi.push(n),this.duchy.push(n)}lejStrugi(){let t=this.wyb;for(let e of this.strugi){let n=[e.o.x,-.3,e.o.z],s=[t.x,.25*Ue(t.m),t.z];e.wlewa?e.ustaw(s,n):e.ustaw(n,s),e.zostalo-=1/qt,e.zostalo<=0&&!e.pek&&(e.pek=.001),e.krok(1/qt)}this.strugi=this.strugi.filter(e=>!e.koniec)}droga2(t){let e=ba[t[0]]+t.slice(1),n=this.poj[t],s=Math.round(n.x-this.x0);if(!(e in this.bramy))return null;let r=[[0,s,n.z,-1,null]],a=new Set;for(;r.length;){r.sort((f,g)=>f[0]-g[0]);let o=r.shift(),[l,c,h,u]=o,d=[c,h,u].join();if(!a.has(d)){if(a.add(d),this.znak(c,h)===e){let f=[];for(let g=o;g;g=g[4])f.unshift([g[1],g[2]]);return f}[[0,1],[1,0],[0,-1],[-1,0]].forEach(([f,g],y)=>{let p=this.znak(c+f,h+g);(p===e||".=c".includes(p))&&r.push([l+1+(u>=0&&u!==y?.4:0),c+f,h+g,y,o])})}}return null}get suma(){return this.kr.reduce((t,e)=>t+e.m,0)+Object.values(this.wlane).reduce((t,e)=>t+e,0)}brama(t,e){if(!(t in this.bramy))return;let n=this.bramy[t];this.bramy[t]=_s(n+(e?3:-2)/qt,0,1),!e&&n>=.6&&this.kr.some(s=>this.pole(s.x,s.z)===t)&&(this.bramy[t]=n)}wroc(){let t=ne[this.tor].komora?this.grunt:this.pkt;this.wyb=new un(t.x,t.z,this.wyb.m),this.kr.unshift(this.wyb);for(let e in this.moc)this.moc[e]=0;this.wyb.w=.3,this.osobno.clear(),this.martwa=0}sklej(t,e){let n=t===this.wyb||e!==this.wyb&&t.m>=e.m,[s,r]=n?[t,e]:[e,t],a=s.m+r.m,o=r.m/a;s.vx=tc(s.vx,r.vx,o),s.vz=tc(s.vz,r.vz,o),s.m=a,s!==this.wyb&&(s.zal=Math.min(s.zal,r.zal),s.wraca=s.wraca&&r.wraca),r.znika=.25,r.do=s,this.kr.splice(this.kr.indexOf(r),1),this.duchy.push(r)}podziel(t={x:0,z:0},e=null,n=null){let s=this.wyb;if(this.meta||this.martwa>0||!this.kr.length||s.spada||this.pz?.u>0)return"nie";if(s.m<2)return"mala";let r=Math.hypot(t.x,t.z),a=Math.hypot(s.vx,s.vz),o=e!==null?e:r>.15?Math.atan2(t.z,t.x):a>.8?Math.atan2(s.vz,s.vx):s.a,l=this.strzaly();if(this.kr.length+l.n>Qe)return"duzo";let c=s.vx,h=s.vz;for(let u=0;u<l.n;u++){let d=o+(u?(u===1?-1:1)*nu:0),f=e!==null&&!u?d:this.celuj(d,l.m),g=f??d,y=Math.cos(g),p=Math.sin(g),m=l.m,v=f===null?null:n&&!u?n.slice():this.droga(g,m).pkt.slice(1),M=new un(s.x+y*.1,s.z+p*.1,m,g);M.szyna=v,M.y=s.y,M.vy=s.vy,M.w=m*.3,M.p.forEach((S,x)=>{S.x=s.p[x].x,S.z=s.p[x].z,S.b=s.p[x].b});let _=Math.max(9.5,c*y+h*p+6.5);M.vx=f===null?c+y*6.5:y*_,M.vz=f===null?h+p*6.5:p*_,s.m-=m;let E=Math.min(5,5*m/s.m);s.vx-=y*E,s.vz-=p*E,this.kr.push(M);for(let S of this.kr)S!==M&&Math.hypot(S.x-s.x,S.z-s.z)<1.2&&this.osobno.set(Zf(S,M),this.k)}return this.podzialy++,null}droga(t,e){let n=this.wyb,s=zn(e),r=.1,a=n.x,o=n.z,l=Math.cos(t),c=Math.sin(t),h=0,u=0,d=!1,f=[[a,o]],g=p=>(f.push([a,o]),{pkt:f,cel:p||(d?"=":!1),szcz:d,odb:h+u}),y=(p,m)=>{let v=this.pole(p,m);return this.twarde(v,e)?v:null};for(let p=0;p<28;p+=r){let m=y(a+l*r+Math.sign(l)*s,o),v=y(a,o+c*r+Math.sign(c)*s),M=m||v;if(M){if(M in this.dzwony&&!this.dzwony[M])return g(M);if(h++)return g(!1);f.push([a,o]),m&&(l*=-Hf),v&&(c*=-Hf);let R=Math.hypot(l,c);l/=R,c/=R}let _=Math.round(a-this.x0),E=Math.round(o),S=Kl[this.znak(_,E)],x=S&&S.strona(a-this.x0-_,o-E);if(a+=l*r,o+=c*r,S&&x*S.strona(a-this.x0-_,o-E)<0&&([l,c]=S.odbij(l,c),f.push([a,o]),a+=l*r,o+=c*r,++u>5))return g(!1);let b=this.pole(a,o),I=Math.hypot(a-this.x0-Math.round(a-this.x0),o-Math.round(o))<.25;if(p>.8&&I&&(wa[b[0]]&&b!==this.pole(n.x,n.z)||$l(b)))return g(b);if(p>.8&&I&&b==="="&&e<=2&&(d=!0),b==="O"||Jl[b])return g(!1)}return g(!1)}celuj(t,e){let n=this.wyb,s=[Math.round(t*40),e,Math.round(n.x*20),Math.round(n.z*20),this.k>>3].join();if(this.pam?.kl===s)return this.pam.a;let r=l=>(this.pam={kl:s,a:l},l),a=null;for(let l=0;l<=30;l++)for(let c of l?[1,-1]:[1]){let h=t+c*l*.02,u=this.droga(h,e);u.cel&&(!a||!u.odb&&a.odb)&&(u.odb||l<16)&&(a={a:h,odb:u.odb})}if(!a)return r(null);let o=l=>{let c=a.a;for(let h=1;h<12;h++){let u=a.a+l*h*.02,d=this.droga(u,e);if(!d.cel||d.odb!==a.odb)break;c=u}return c};return r((o(1)+o(-1))/2)}przecisnij(t){let e=this.wyb,n=Math.hypot(t.x,t.z),s=null;if(e.m>or&&e.y>-.05&&!e.leci&&this.kr.length<Qe)for(let[S,x,b]of this.szczeliny){let I=this.x0+S,R=b?Math.sign(I-e.x):0,z=b?0:Math.sign(x-e.z),D=Math.abs(b?e.x-I:e.z-x),L=b?x-e.z:I-e.x;Math.abs(L)<.75&&D<1.05+zn(e.m)&&n>.15&&t.x*R+t.z*z>.5*n&&(s={gx:I,gz:x,dx:R,dz:z,odl:D,bok:L,os:b})}this.wlot=s&&{x:s.dx*n,z:s.dz*n};let r=this.pz,a=()=>{this.duchy=this.duchy.filter(S=>S!==this.szyjka&&S!==r?.przod),this.szyjka=null,r&&(r.przod=null)};r&&e!==r.tyl&&(a(),r.tyl.nac=null,r.tyl.ubytek=0,r=this.pz=null);let o=s&&s.odl<=.64+zn(e.m)&&Math.abs(s.bok)<.2;if(s&&!(r?.u>0)&&(s.os?e.vz=s.bok*9:e.vx=s.bok*9),!r){if(e.nac=null,e.ubytek=0,!o)return!1;r=this.pz={...s,tyl:e,t:0,u:0}}let l=s&&s.gx===r.gx&&s.gz===r.gz&&(o||r.u>0);if(r.t=_s(r.t+(l?.35+.65*Math.min(1,n):-2)/qt/rv,0,1),!r.t)return a(),this.pz=null,e.nac=null,e.ubytek=0,!1;let{gx:c,gz:h,dx:u,dz:d}=r,f=Math.max(0,(r.t-.15)/.85),g=r.u=.5*f+.5*hn(f);if(e.nac={gx:c,gz:h,dx:u,dz:d,e:hn(r.t/.15)*(1-hn((g-.3)/.7))},e.ubytek=or*g,!g)return r.przod&&a(),r.byl=!1,!1;r.przod||(r.przod=new un(c,h,or,Math.atan2(d,u)),this.szyjka=new ar(++Ta),this.duchy.push(r.przod,this.szyjka));{let S=.62+zn(e.m),x=c-u*S,b=h-d*S;e.vx=(x-e.x)*9,e.vz=(b-e.z)*9,e.a+=Math.atan2(Math.sin(r.przod.a-e.a),Math.cos(r.przod.a-e.a))*.15}let y=r.przod,p=-.34+1.28*Math.pow(g,.8),m=c+u*p,v=h+d*p,M=r.byl?(m-y.x)*qt:0,_=r.byl?(v-y.z)*qt:0;r.byl=!0,y.x=m,y.z=v,y.t+=1/qt,y.w=Math.max(.02,or*g);let E=Ue(y.w);return y.p.forEach((S,x)=>{let b=di[x],I=b[0]*E,R=b[1]*E*(1+.05*Math.sin(y.t*2.1+x*1.7));S.x=m+u*I-d*R,S.z=v+d*I+u*R,S.vx=M,S.vz=_,S.b=S.vb=0,S.g=1-hn((Math.abs(p+I)-.42)/.3)}),this.szyjka.ustaw(c,h,u,d,-.54,Math.max(-.5,p-.68*E),g),r.t<1?!1:(this.duchy.splice(this.duchy.indexOf(y),1),this.szyjka.pek=.001,this.pz=null,e.nac=null,e.ubytek=0,e.m-=or,e.zal=0,e.odb=1,e.wiek=9,e.vx=-u*1.3,e.vz=-d*1.3,y.vx=u*1.8,y.vz=d*1.8,this.kr.push(y),this.wyb=y,this.podzialy++,!0)}namierz(){let t=this.wyb;if(!t||t.m<2||t.spada){this.cel=null;return}let e=Math.hypot(t.vx,t.vz),n=e>.8?Math.atan2(t.vz,t.vx):t.a,s=this.pole(t.x,t.z),r=[],a=(c,h)=>{if(!h.cel||h.cel==="="||h.cel in this.poj&&(this.bliska||this.trzyma[h.cel]||h.cel===s))return;let u=h.pkt.at(-1),d=Math.abs(Math.atan2(Math.sin(c-n),Math.cos(c-n))),f=h.cel+Math.round(u[0])+","+Math.round(u[1]);r.push({a:c,kl:f,...h,x:u[0],z:u[1],o:d+Math.hypot(u[0]-t.x,u[1]-t.z)*.06+h.odb*.7-(this.cel?.kl===f?.2:0)})};this.katy||=new Map,this.map.forEach((c,h)=>c.forEach((u,d)=>{if(u in this.poj&&!this.trzyma[u]||u in this.dzwony&&!this.dzwony[u]||wa[u[0]]&&u!==s){let f=Math.atan2(h-t.z,this.x0+d-t.x),g=this.droga(f,1);g.odb||a(f,g)}}));for(let c=0;c<10;c++){this.nKat=((this.nKat||0)+1)%120;let h=this.nKat*Math.PI/60,u=this.droga(h,1);u.cel&&u.odb?this.katy.set(this.nKat,h):this.katy.delete(this.nKat)}let o=r.length;for(let c of this.katy.values())if(!o||Math.abs(Math.atan2(Math.sin(c-n),Math.cos(c-n)))<.6){let h=this.droga(c,1);h.odb&&a(c,h)}let l=this.cel;if(!r.length&&l?.odb)for(let c=0;c<24&&!r.length;c++)for(let h of[1,-1]){let u=l.a+h*c*.02,d=this.droga(u,1);if(d.cel===l.cel){a(u,d);break}}if(this.cel=r.sort((c,h)=>c.o-h.o)[0]||null,this.cel?.odb){let c=this.celuj(this.cel.a,1),h=c!==null&&this.droga(c,1);h&&h.cel===this.cel.cel&&Object.assign(this.cel,{a:c,pkt:h.pkt,x:h.pkt.at(-1)[0],z:h.pkt.at(-1)[1]})}this.cel&&(this.ostCel={cel:this.cel,k:this.k})}strzel(t){this.namierz();let e=this.ostCel,n=this.wyb;return!this.cel&&e&&this.k-e.k<40&&!this.dzwony[e.cel.cel]&&!this.trzyma[e.cel.cel]&&Math.hypot(n.x-e.cel.pkt[0][0],n.z-e.cel.pkt[0][1])<.4?this.podziel(t,e.cel.a,e.cel.pkt):this.cel?this.podziel(t,this.cel.a):this.podziel(t)}odloz(t=1){let e=this.wyb;if(this.meta||this.martwa>0||!this.kr.length||e.spada||this.pz?.u>0)return"nie";if(e.m<2)return"mala";let n=_s(Math.round(t),1,e.m-1),s=new un(e.x,e.z,n,e.a);return s.y=e.y,s.w=n*.5,s.wiek=9,s.p.forEach((r,a)=>{r.x=e.p[a].x,r.z=e.p[a].z,r.b=e.p[a].b}),e.m-=n,this.kr.push(s),this.podzialy++,null}oproznij(t){let e=this.wlane[t];if(!e||this.bliska&&!(this.moc.m>0))return!1;let n=this.poj[t],s=new un(n.x,n.z,e);return s.w=e*.4,s.zal=1,s.wraca=!0,this.wlane[t]=0,this.wolne[t]=!0,this.kr.push(s),!0}wolaj(t){return!this.bliska&&t!==this.wyb&&!t.wraca?(t.wraca=!0,t.szyna=null,!0):!1}strzaly(){let t=this.wyb.m;return{n:this.moc.y>0?Math.min(3,t-1):1,m:1}}},Jf=(i,t)=>1+Math.floor(Math.max(0,i-.1)/.42)%Math.max(1,t);function Kf(i,t=new Float32Array(ec)){if(i.nic)return i.nic.forEach((s,r)=>t.set(s,r*5)),t.set([i.x,i.y,i.z,0,0,i.id,0],Ee*5),t;let e=Ue(i.w)*Math.cbrt(i.znika>0?i.znika/.25:1);for(let s=0;s<Ee;s++){let r=i.p[s],a=di[s],o=s*5,l=a[3]*e,c=tc(l,Math.min(l,.13),r.g);t[o]=r.x,t[o+1]=r.b+tc(a[2]*e,Math.min(a[2]*e,.13),r.g),t[o+2]=r.z,t[o+3]=Math.max(.004,c),t[o+4]=Math.max(.004,c*(1-Math.min(.18,Math.hypot(r.vx,r.vz)*.016)))}let n=Ee*5;return t[n]=i.x,t[n+1]=i.y,t[n+2]=i.z,t[n+3]=i.a,t[n+4]=e,t[n+5]=i.id,t[n+6]=i.bar,t}var we=2,fv=.62,pv=.85,$f=" /\\",iu=$f+"u",nc={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},Ea="ikjl",mv=i=>{let t=[];for(let e=0;e<i.length-1;e++){let n=i[e-1]||i[e],s=i[e],r=i[e+1],a=i[e+2]||r;for(let o=0;o<8;o++){let l=o/8;t.push([0,1].map(c=>.5*(2*s[c]+(r[c]-n[c])*l+(2*n[c]-5*s[c]+4*r[c]-a[c])*l*l+(3*s[c]-n[c]-3*r[c]+a[c])*l*l*l)))}}return t.push(i.at(-1)),t},ic=class extends qi{constructor(t){super(t),this.oo=!0,this.bliska=!0,this.lapie={},this.naMecie={duza:!1,mala:!1},this.klapy={},this.finisz=null,this.pomin={};{let n=this.map.flatMap((r,a)=>r.flatMap((o,l)=>o==="M"?[[l,a]]:[])),s=r=>n.length?(Math.min(...n.map(a=>a[r]))+Math.max(...n.map(a=>a[r])))/2:-99;this.pierscien={duza:{x:this.x0+s(0)-.45,z:s(1)},mala:{x:this.x0+s(0)+.55,z:s(1)}}}this.odcinki={};let e=new Set;this.map.forEach((n,s)=>n.forEach((r,a)=>{if(!/^[A-GW]$/.test(r)||e.has(a+","+s))return;let o=this.odcinki[r]||=[],l=o.length?r+(o.length+1):r,c=[[a,s]];o.push(l),e.add(a+","+s);for(let[h,u]of c)for(let[d,f]of[[1,0],[-1,0],[0,1],[0,-1]])this.znak(h+d,u+f)===r&&!e.has(h+d+","+(u+f))&&(e.add(h+d+","+(u+f)),c.push([h+d,u+f]));for(let[h,u]of c)this.map[u][h]=l;this.bramy[l]=0})),this.dociska={},this.otwarta=Object.fromEntries(Object.values(this.odcinki).flat().map(n=>[n,!1])),this.rynny=(ne[t].rynny||[]).map(n=>({wlot:n[0],pkt:mv(n).map(([s,r])=>[this.x0+s,r])})),this.map.forEach((n,s)=>n.forEach((r,a)=>{if(r!=="Q")return;let o=this.znak(a,s+1)==="Q",l="Q"+Object.keys(this.klapy).length,c=0;for(;this.znak(a+(o?0:c),s+(o?c:0))==="Q";)this.map[s+(o?c:0)][a+(o?0:c)]=l,c++;this.klapy[l]={os:o,dl:c,x:this.x0+a+(o?0:(c-1)/2),z:s+(o?(c-1)/2:0),kat:0,vk:0,kier:1,otw:!1,trzyma:!1}}))}get suma(){return this.kr.reduce((t,e)=>t+e.m,0)}namierz(){this.cel=this.kr.length===1&&!this.pz&&this.martwa<=0?this.rzut():null}pusto(t,e){return $f.includes(this.znak(t,e))&&!this.kruche.some(n=>n.i===t&&n.j===e)}rzut(t=this.wyb.a){let e=this.wyb,n=Math.round(e.x-this.x0),s=Math.round(e.z),r=Math.cos(t),a=Math.sin(t);if(e.spada||e.m<=we||Ea.includes(this.znak(n,s)))return null;for(let[o,l]of Math.abs(r)>Math.abs(a)?[[Math.sign(r),0],[0,Math.sign(a)]]:[[0,Math.sign(a)],[Math.sign(r),0]]){if(r*o+a*l<.5||!this.pusto(n+o,s+l)||(o?(n+o/2-e.x+this.x0)*o:(s+l/2-e.z)*l)>.75)continue;let c=[[e.x,e.z]],h=Math.atan2(l,o),u=n+o,d=s+l;for(let g=0;g<40&&this.pusto(u,d);g++){let y=this.znak(u,d);y!==" "&&(c.push([this.x0+u,d]),[o,l]=y==="/"?[-l,-o]:[l,o]),u+=o,d+=l}let f=this.znak(u,d);if(!(f===" "||f==="="||Ea.includes(f)||f==="r"||f[0]==="Q"||this.twarde(f,we)))return c.push([this.x0+u,d]),{x:this.x0+u,z:d,pkt:c,kat:h}}return null}twarde(t,e){return super.twarde(t,e)||this.otwarta?.[t]===!1||!this.wPowietrzu&&!!t&&iu.includes(t)||t==="r"&&e>we||t in(this.klapy||{})&&e<=we&&!this.klapy[t].otw}zderz(t,e,n,s,r){if(this.wRynnie)return;if(r&&!t.szyna&&!t.spada&&this.kruche.some(o=>o.brak>0&&o.i===Math.round(t.x-this.x0)&&o.j===Math.round(t.z))){t.zapad=t.spada=!0;return}let a=this.wPowietrzu;this.wPowietrzu||=!r,super.zderz(t,e,n,s,r),this.wPowietrzu=a}powiew(t){let e=this.pole(t.x,t.z),n=nc[e]?1:0,s=t.m<=we;if(!n&&s)for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=this.pole(t.x+a*.45,t.z+o*.45),c=nc[l];c&&c[0]===-a&&c[1]===-o&&(e=l,n=.7)}(t.szyna||t.spada)&&(n=0);let r=t.podmuch||={a:0,b:0,e:0};n&&([r.a,r.b]=nc[e]),r.mala=s,r.e+=(n-r.e)*(1-Math.exp(-(n>r.e?14:6)/qt/ji)),r.sila=n}krok(t,e,n){this.powiew(t),this.wPowietrzu=!!t.szyna||t.spada||t.wraca||t.y>.1;let s=t.szyna;this.wRynnie=!!(t.rynna||t.zsuw),super.krok(t,s?{x:0,z:0}:e,n),this.wPowietrzu=this.wRynnie=!1;{let r=t.podmuch,a=-(e.x*r.a+e.z*r.b);if(r.sila&&!r.mala&&!s&&t===this.wyb&&!this.pz&&a>.1){let o=(-Math.min(1,a)*3.4-(t.vx*r.a+t.vz*r.b))*(1-Math.exp(-70/qt/ji));t.vx+=o*r.a,t.vz+=o*r.b}}if(s)if(t.spada=t.zapad=!1,t.vy=0,t.szyna)t.droga+=Math.hypot(t.vx,t.vz)/qt/ji,t.y=t.zsuw?0:t.rynna?pv*Math.max(0,Math.min(1,t.droga/.8,(t.daleko-t.droga)/.8)):(t.hop?.42:.8)*Math.sin(Math.PI*Math.min(1,t.droga/t.daleko));else{t.wiek=9,t.y=0;let r=t.hop?.8:.12,a=t.zsuw;t.vx*=r,t.vz*=r,t.hop=t.rynna=t.zsuw=!1,t.szV=0,a||n.push("przecisk")}}hopka(t){let e=this.wyb,n=Math.hypot(t.x,t.z);if(e.m>we||e.szyna||e.wraca||e.spada||this.pz||n<.3)return;let s=Math.abs(t.x)>Math.abs(t.z),r=s?Math.sign(t.x):0,a=s?0:Math.sign(t.z),o=Math.round(e.x-this.x0),l=Math.round(e.z);if(this.znak(o+r,l+a)!=="u"||.5-(s?(e.x-this.x0-o)*r:(e.z-l)*a)>zn(e.m)+.06)return;let c=this.znak(o+2*r,l+2*a),[h,u]=nc[c]||[0,0];if(this.twarde(c,e.m)||h*r+u*a<0)return;let d=y=>Math.max(-.3,Math.min(.3,y)),f=this.x0+o+(s?1.9*r:d(e.x-this.x0-o)),g=l+(s?d(e.z-l):1.9*a);Object.assign(e,{szyna:[[f,g]],szV:5.5,hop:!0,wiek:0,droga:0,daleko:Math.hypot(f-e.x,g-e.z)})}rynna(){let t=this.wyb;if(t.m>we||t.szyna||t.wraca||t.spada||this.pz)return;let e=this.rynny.find(s=>Math.hypot(t.x-this.x0-s.wlot[0],t.z-s.wlot[1])<.42);if(!e)return;let n=[[t.x,t.z],...e.pkt.slice(1)];Object.assign(t,{szyna:n.slice(1),szV:9,rynna:!0,wiek:0,droga:0,daleko:n.slice(1).reduce((s,r,a)=>s+Math.hypot(r[0]-n[a][0],r[1]-n[a][1]),0)}),this.zdarz="rynna"}brama(t,e){for(let n of this.odcinki?.[t]||[]){let s=this.kr.filter(o=>o.y>-.1&&!o.spada&&this.pole(o.x,o.z)===n),r=this.dociska[n]=!e&&this.otwarta[n]&&s.some(o=>o.m>we),a=this.bramy[n];if(this.bramy[n]=r?Math.max(.86+.014*Math.sin(this.k*.85),a-2/qt):Math.max(0,Math.min(1,a+(e?3:-2)/qt)),this.otwarta[n]=e?this.otwarta[n]||this.bramy[n]>=.97:r,!this.otwarta[n])for(let o of s)o.m<=we&&!o.szyna&&this.zsun(o,n)}}zsun(t,e){let n=Math.round(t.x-this.x0),s=Math.round(t.z),r=t.x-this.x0-n,a=t.z-s,o=[[1,0],[-1,0],[0,1],[0,-1]].filter(([u,d])=>{let f=this.znak(n+u,s+d);return f!==e&&!iu.includes(f)&&!this.twarde(f,we)}).sort((u,d)=>d[0]*r+d[1]*a-u[0]*r-u[1]*a);if(!o.length)return;let[l,c]=o[0],h=u=>Math.max(-.2,Math.min(.2,u));Object.assign(t,{szyna:[[this.x0+n+(l?l*.86:h(r)),s+(c?c*.86:h(a))]],szV:6,zsuw:!0,wiek:0,droga:0,daleko:1})}sprezyny(){for(let t in this.klapy){let e=this.klapy[t],n=a=>{let o=e.os?a.x-e.x:a.z-e.z,l=e.os?a.z-e.z:a.x-e.x;return Math.abs(l)<e.dl/2+.3?o:9},s=0;e.otw=!1,e.trzyma=!1;for(let a of this.kr){let o=n(a);if(!(a.spada||a.wraca))if(a.m>we){if(Math.abs(o)>.9&&o*e.kier<0||Math.abs(o)>1.45)continue;Math.abs(e.kat)<.25&&Math.abs(o)>.2&&(e.kier=o>0?-1:1),Math.abs(o)<=.5||o*e.kier>0&&e.kat>.9?(e.otw=!0,s=1.38,a!==this.wyb&&(e.trzyma=!0)):o*e.kier<0&&(s=Math.max(s,1.38*(.9-Math.abs(o))/.4))}else Math.abs(o)<.8&&Math.hypot(a.vx,a.vz)>.5&&!a.szyna&&e.kat<.1&&(e.kier=o>0?-1:1,s=Math.max(s,.05+.05*Math.sin(this.k*.8)))}if(!e.otw){for(let a of this.kr)if(a.m<=we&&!a.szyna&&this.znak(Math.round(a.x-this.x0),Math.round(a.z))===t){e.otw=!0,s=Math.max(s,.7);let o=Math.round(a.x-this.x0),l=Math.round(a.z),c=d=>!this.twarde(this.znak(o+(e.os?d:0),l+(e.os?0:d)),a.m),h=Math.sign(e.os?a.x-e.x:a.z-e.z)||1,u=c(h)?h:-h;e.os?(a.vx=u*4.5,a.vz=0):(a.vz=u*4.5,a.vx=0)}}let r=1/qt;e.vk+=((s-e.kat)*(s?420:160)-e.vk*(s?34:9))*r,e.kat+=e.vk*r,e.kat<0&&(e.kat=-e.kat*.5,e.vk*=-.45)}}wroc(){this.grunt=this.wyb.grunt||this.grunt,super.wroc()}get stan(){return this.kr.length<2?"cala":this.wyb.m>we?"duza":"mala"}guzik(t={x:0,z:0}){let e=this.wyb;if(this.pz&&"gx"in this.pz&&!(this.pz.u>0)&&(this.pz=null,e.nac=null),this.meta||this.finisz||this.martwa>0||e.spada||this.pz)return"nie";if(this.kr.length>1){let a=this.kr.find(o=>o!==e);return a.wraca||a.spada||e.szyna?"nie":(e.odb=a.odb=1,this.wyb=a,this.pole(a.x,a.z)==="."&&(this.grunt={x:Math.round(a.x-this.x0)+this.x0,z:Math.round(a.z)}),null)}if(Ea.includes(this.pole(e.x,e.z)))return"nie";let n=this.rzut(Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a);if(n)return this.pz={tyl:e,t:0,u:0,kat:n.kat,przod:null,lot:n},this.cel=null,null;let s=Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a,r=null;for(let a=0;a<=12&&r===null;a++)for(let o of[1,-1])r===null&&this.miejsce(s+o*a*Math.PI/12)&&(r=s+o*a*Math.PI/12);return r===null?"nie":(this.pz={tyl:e,t:0,u:0,kat:r,przod:null},null)}miejsce(t,e=we,n=this.wyb){let s=Math.cos(t),r=Math.sin(t);return[.5,.85,1.2,1.5].every(a=>[-.2,0,.2].every(o=>{let l=this.pole(n.x+s*a-r*o,n.z+r*a+s*o);return!iu.includes(l)&&l!=="="&&l!=="r"&&!Ea.includes(l)&&!this.twarde(l,e)&&!(e>we&&l==="%")}))}przecisnij(t){if(this.wlot=null,this.kr.length===1&&!this.finisz&&("gx"in(this.pz||{})||!this.pz&&!Ea.includes(this.pole(this.wyb.x,this.wyb.z))))return super.przecisnij(t);let e=this.wyb,n=this.pz;for(let y of this.kr)y.ubytek=0;if(!n)return!1;if(e!==n.tyl||e.spada)return this.duchy=this.duchy.filter(y=>y!==n.przod&&y!==this.szyjka),this.pz=null,!1;n.t=Math.min(1,n.t+1/qt/fv);let s=n.u=.5*n.t+.5*hn(n.t),r=n.przod||=new un(e.x,e.z,we,n.kat);this.duchy.includes(r)||(this.szyjka=new ar(r.id+.5),this.duchy.push(r,this.szyjka));let a=n.kot;e.ubytek=we*s,a?.duza?(e.vx=(a.x-e.x)*8,e.vz=(a.z-e.z)*8):a||(e.vx*=.75,e.vz*=.75),e.a+=Math.atan2(Math.sin(n.kat-e.a),Math.cos(n.kat-e.a))*.12;let o=Math.cos(n.kat),l=Math.sin(n.kat),c=.3+.92*Math.pow(s,.85),h=e.x+o*c,u=e.z+l*c;if(a&&!a.duza){let y=1-hn(Math.min(1,n.t*2.5));h=a.x+(n.x0-a.x)*y,u=a.z+(n.z0-a.z)*y,e.vx=(h-o*c-e.x)*22,e.vz=(u-l*c-e.z)*22;let p=Math.hypot(h-e.x,u-e.z);p>.15&&(o=(h-e.x)/p,l=(u-e.z)/p),c=Math.max(.3,p)}let d=n.byl?(h-r.x)*qt:0,f=n.byl?(u-r.z)*qt:0;n.byl=!0,r.x=h,r.z=u,r.t+=1/qt,r.w=Math.max(.02,we*s);let g=Ue(r.w);if(r.p.forEach((y,p)=>{let m=di[p],v=m[0]*g,M=m[1]*g*(1+.05*Math.sin(r.t*2.1+p*1.7));Object.assign(y,{x:h+o*v-l*M,z:u+l*v+o*M,vx:d,vz:f,b:0,vb:0,g:0})}),this.szyjka.ustaw(e.x,e.z,o,l,.34,Math.max(.36,c-.68*g),s),n.t<1)return!1;if(this.duchy.splice(this.duchy.indexOf(r),1),this.szyjka.pek=.001,this.pz=null,r.wiek=n.lot?0:9,n.lot){let y=[[r.x,r.z],...n.lot.pkt.slice(1)];r.szyna=y.slice(1),r.droga=0,r.daleko=y.slice(1).reduce((p,m,v)=>p+Math.hypot(m[0]-y[v][0],m[1]-y[v][1]),0)}return e.ubytek=0,e.m-=we,e.zal=0,e.odb=1,e.wiek=9,e.vx=-o*1.5,e.vz=-l*1.5,r.vx=o*2.2,r.vz=l*2.2,this.kr.push(r),this.podzialy++,a&&!a.duza?(e.wiek=0,r.vx=r.vz=0,e.vx=-o*2.5,e.vz=-l*2.5):this.wyb=r,!0}napelnij(t){let e=this.wyb;for(let n in this.poj){let s=this.poj[n];this.pomin[n]&&(this.kr.length>1||Math.hypot(e.x-s.x,e.z-s.z)>1.1)&&(this.pomin[n]=!1)}if(!(this.kr.length>1||e.m<we*2||this.finisz||e.spada||e.y>.05||this.pz&&(!("gx"in this.pz)||this.pz.u>0)))for(let n in this.poj){let s=this.poj[n];if(this.pomin[n]||Math.hypot(e.x-s.x,e.z-s.z)>.34)continue;let r=this.prog[n]>we,a=Math.hypot(t.x,t.z)>.15?Math.atan2(t.z,t.x):e.a,o=null;for(let l=0;l<=12&&o===null;l++)for(let c of[1,-1])o===null&&this.miejsce(a+c*l*Math.PI/12,r?we:e.m-we,s)&&(o=a+c*l*Math.PI/12);if(o===null)return;e.nac=null,this.pz={tyl:e,t:0,u:0,kat:r?o:o+Math.PI,przod:null,kot:{x:s.x,z:s.z,duza:r},x0:e.x,z0:e.z};return}}sklej(t,e){for(let n in this.poj){let s=this.poj[n];Math.min(Math.hypot(t.x-s.x,t.z-s.z),Math.hypot(e.x-s.x,e.z-s.z))<1.1&&(this.pomin[n]=!0)}(t===this.wyb||e===this.wyb)&&(this.wyb=t.m>=e.m?t:e,this.wyb.wraca=!1),super.sklej(t,e)}pasuje(t,e){let n=this.poj[e];return(this.prog[e]>we?t.m>=this.prog[e]:t.m<=we)&&!t.leci&&!t.wraca&&!t.spada&&!t.szyna&&t.y<.1&&Math.hypot(t.x-n.x,t.z-n.z)<.42}ulozSie(){let t=this.finisz;t.t+=1/qt,this.kr.length>1&&this.osobno.set(this.kr.map(n=>n.id).sort((n,s)=>n-s).join(),this.k);let e=!this.pz;for(let n of this.kr){if(this.pz)break;this.doPierscienia(n,6,4)>.07&&(e=!1)}return e&&this.kr.length===1&&!t.podzial&&(t.podzial=!0,e=!1,this.finisz=null,this.miejsce(0)&&(this.guzik({x:1,z:0}),t.spokoj=0),this.finisz=t),t.spokoj=e?t.spokoj+1/qt:0,t.spokoj>.5||t.t>4}doPierscienia(t,e,n){let s=this.pierscien[t.m>we?"duza":"mala"],r=s.x-t.x,a=s.z-t.z,o=Math.hypot(r,a)||1e-6,l=Math.min(n,o*e);return t.vx=r/o*l,t.vz=a/o*l,o}takt(t,e){let n=!1;this.finisz&&!this.meta&&(t={x:0,z:0},n=this.ulozSie());let s=Math.hypot(t.x,t.z)<.12;for(let o in this.poj){let l=this.poj[o],c=this.kr.find(h=>this.pasuje(h,o));this.wlane[o]=c?this.prog[o]:0,this.lapie[o]=c,c&&(c!==this.wyb||s)&&(c.vx=(l.x-c.x)*7,c.vz=(l.z-c.z)*7)}for(let o of this.kr)if(!o.spada&&!o.szyna&&o.y>-.01&&this.pole(o.x,o.z)==="."&&(o.grunt={x:Math.round(o.x-this.x0)+this.x0,z:Math.round(o.z)}),o!==this.wyb&&o.y<-2){let l=new un((o.grunt||this.grunt).x,(o.grunt||this.grunt).z,o.m,o.a);l.w=.3,l.grunt=o.grunt,l.bar=1,l.wiek=9,this.kr[this.kr.indexOf(o)]=l}this.martwa||(this.napelnij(t),this.hopka(t),this.rynna(),this.sprezyny());let r=super.takt(t,e);this.zdarz&&(r.push(this.zdarz),this.zdarz=null);for(let o in this.poj){let l=this.lapie[o];l&&!this.pz&&this.kr.includes(l)&&(l.ubytek=l.m*.4)}let a=o=>this.pole(o.x,o.z)==="M"&&o.y<.6;if(this.naMecie={duza:this.kr.some(o=>o.m>we&&a(o)),mala:this.kr.some(o=>(o.m<=we||o.m>=8)&&a(o))},this.meta=n,r=r.filter(o=>o!=="meta"),n)r.push("meta");else if(!this.finisz){if(this.naMecie.duza&&this.naMecie.mala&&!this.martwa&&!this.pz)this.finisz={t:0,spokoj:0},r.push("plyta");else if(!this.pz)for(let o of this.kr)a(o)&&(o!==this.wyb||s)&&this.doPierscienia(o,4,2)}return r}};var lr=i=>Math.round(i*qt),vs={x:0,z:0};function*Qt(i){for(let t=0;t<lr(i);t++)yield{we:vs}}function*ue(i,t,e,n=.62){yield*su("joy",.22);let s=i.wyb;for(let r=0;r<lr(4);r++){let a=i.x0+t-s.x,o=e-s.z,l=Math.hypot(a,o);if(l<.16||i.wyb!==s)break;let c=Math.min(n,l*1.1+.12)/l;yield{we:{x:a*c,z:o*c},cel:"joy",dotyk:!0,na:[i.x0+t,e]}}yield{we:vs,cel:"joy"}}function*qe(i,t,e,n=()=>!1,s=.75){yield*su("joy",.22);for(let r=0;r<lr(e)&&!n();r++)yield{we:{x:i*s,z:t*s},cel:"joy",dotyk:!0};yield{we:vs,cel:"joy"}}function*su(i,t){for(let e=0;e<lr(t);e++)yield{we:vs,cel:i}}function*je(i,t=.45){yield*su("oo",.42),i.guzik(vs);for(let e=0;e<lr(.2);e++)yield{we:vs,cel:"oo",dotyk:!0};for(let e=0;e<lr(t);e++)yield{we:vs,cel:"oo"}}var Kn=i=>i.kr.find(t=>t.m>2),Fn=i=>i.kr.find(t=>t.m<=2),Qf=(i,t,e,n)=>!!t&&Math.abs(t.x-i.x0-e)<.8&&Math.abs(t.z-n)<.8;function gv(i,t,e,n,s){let r=(l,c,h)=>{for(let u of l.p)u.x+=c-l.x,u.z+=h-l.z;l.x=c,l.z=h},a=i.wyb,o=new un(i.x0+n,s,2);a.m=a.w=6,o.wiek=9,i.kr.push(o),r(a,i.x0+t,e),i.wyb=a}var sc=[{id:"ruch",plansza:"Start",klawisze:!0,mapa:["#######","#.....#","#.....#","#.....#","#.....#","#S....#","#######"],*graj(i){yield*Qt(.4),i.klaw=!0,yield*qe(1,0,2,()=>i.wyb.x-i.x0>4.6),yield*Qt(.3),yield*qe(0,-1,1.2,()=>i.wyb.z<3.2),yield*Qt(.4),i.klaw=!1,yield*ue(i,1,3),yield*Qt(.3),yield*ue(i,4,1),yield*Qt(.7)},po:i=>i.wyb.m===8&&Qf(i,i.wyb,4,1)},{id:"zamek",plansza:"Kłódka",mapa:["#######","#.....#","#.....#","##DDD##","#.....#","#..S.1#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,.8),yield*ue(i,3,5),yield*qe(1,0,1.5,()=>i.dzwony[1]),yield*Qt(.7),yield*ue(i,3,5),yield*ue(i,3,1),yield*Qt(.7)},po:i=>i.dzwony[1]&&i.wyb.z<2},{id:"podzial",plansza:"Na dwoje",klawisze:!0,mapa:["#########","#.......#","#.......#","#.S.....#","#.......#","#.......#","#########"],*graj(i){yield*Qt(.4),yield*ue(i,4,3),yield*je(i,.5),yield*ue(i,6,1),yield*je(i,.3),yield*ue(i,3,5),yield*ue(i,6,1.1),yield*Qt(.7)},po:(i,t)=>t.dwie&&i.kr.length===1},{id:"gniazdo",plansza:"Gniazdo",wagi:{a:2},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#..S..#","#a....#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,.9),yield*ue(i,2,5),yield*qe(-.7,.7,1.2,()=>i.pz),yield*Qt(1.1),yield*ue(i,3,4.6),yield*ue(i,3,1),yield*Qt(.7)},po:i=>Qf(i,Kn(i),3,1)&&i.trzyma.a},{id:"szczelina",plansza:"Szpara",mapa:["#######","#.....#","#.....#","###=###","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,3,()=>i.kr.length>1),yield*ue(i,4,1),yield*je(i,.2),yield*qe(0,-1,1.1),yield*Qt(.5)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>3.4},{id:"rozmiar",plansza:"Zamiana",wagi:{a:6},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#a..S.#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*je(i,.4),yield*ue(i,1,5),yield*Qt(.7),yield*ue(i,2,6),yield*ue(i,4,6,.5),yield*je(i,.2),yield*ue(i,1,5),yield*Qt(.7),yield*je(i,.2),yield*ue(i,4,4.4),yield*ue(i,4,1),yield*Qt(.6)},po:i=>Fn(i)?.z<2&&i.trzyma.a},{id:"hopka",plansza:"Hopka",mapa:["#######","#.....#","#.....#","#uuuuu#","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,1),yield*je(i,.4),yield*qe(0,-1,2,()=>Fn(i)?.z<1.8),yield*Qt(.9)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>3.4},{id:"rzut",plansza:"Rzut",mapa:["#######","#.....#","#.....#","#     #","#     #","#.....#","#..S..#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,1.3),yield*Qt(.5),yield*je(i,.9),yield*ue(i,4,1),yield*Qt(.6)},po:i=>Fn(i)?.z<2.5&&Kn(i).z>4.4},{id:"krucha",plansza:"Przekładaniec",mapa:["#######","#.....#","#%%%%%#","#%%%%%#","#.....#","#..S..#","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,1.4,()=>i.wyb.spada,.6),yield*Qt(1.4),yield*je(i,.4),yield*ue(i,5,4),yield*ue(i,5,1),yield*Qt(.7)},po:(i,t)=>t.upadek&&Fn(i)?.z<1.5&&Kn(i).z>3.4},{id:"drzwi",plansza:"Odźwierny",mapa:["#######","#.....#","#.....#","##QQQ##","#.....#","#.S...#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*je(i,.4),yield*ue(i,4,4.6),yield*qe(0,-1,.8),yield*je(i,.1),yield*ue(i,2,3),yield*je(i,.1),yield*ue(i,4,1),yield*Qt(.7)},po:i=>Fn(i)?.z<2&&Math.abs(Kn(i).z-3)<.6},{id:"odbojnia",plansza:"Odbojnia",mapa:["#######","#/  ..#","# ##..#","# #####","#..####","#..####","#S.####","#######"],*graj(i){yield*Qt(.3),yield*qe(0,-1,1.2),yield*Qt(.5),yield*je(i,1.1),yield*ue(i,5,2),yield*Qt(.5)},po:i=>Fn(i)?.x-i.x0>3.4&&Kn(i).z>3.4},{id:"docisk",plansza:"Ciężar",wagi:{a:2},mapa:["#######","#.....#","#.....#","##AAA##","#.....#","#.....#","#S...a#","#######"],*graj(i){gv(i,2,4.9,5,6),yield*Qt(.7),yield*ue(i,2,3,.5),yield*Qt(.4),yield*je(i,.3),yield*ue(i,4,5,.5),yield*Qt(.6),yield*ue(i,4,1),yield*Qt(.3),yield*je(i,.2),yield*ue(i,2,1),yield*Qt(.7)},po:(i,t)=>t.brama&&Fn(i)?.z<2&&Kn(i).z<2&&i.bramy.A<.1},{id:"wiatr",plansza:"Pod wiatr",mapa:["#######","#.....#","#.....#","#kkkkk#","#kkkkk#","#.....#","#..S..#","#######"],*graj(i){yield*Qt(.4),yield*je(i,.3),yield*ue(i,5,5.6),yield*qe(0,-1,1.5),yield*je(i,.1),yield*ue(i,2,5.4),yield*qe(0,-1,3,()=>Kn(i).z<1.6,.9),yield*Qt(.7)},po:i=>Kn(i).z<2.5&&Fn(i)?.z>4},{id:"rynna",plansza:"Pinball",rynny:[[[5,5],[5,4],[5,3],[4,2],[2,2]]],mapa:["#######","#.....#","#.....#","#######","#######","#....r#","#.S...#","#.....#","#######"],*graj(i){yield*Qt(.3),yield*je(i,.4),yield*ue(i,4,5),yield*qe(1,0,1.2,()=>Fn(i)?.szyna),yield*Qt(1.6),yield*ue(i,3,1),yield*Qt(.5)},po:i=>Fn(i)?.z<2.6&&Kn(i).z>4},{id:"klodki",plansza:"Każdemu kłódka",mapa:["#######","#.....#","##GGG##","#.....#","#3...5#","#..S..#","#..4..#","#######"],*graj(i){let t=function*(e,n,s){yield*qe(e,n,1.6,()=>i.dzwony[s]),yield*Qt(.35)};yield*Qt(.3),yield*ue(i,3,4),yield*t(-1,0,3),yield*t(1,0,5),yield*ue(i,3,4),yield*t(0,1,4),yield*Qt(.3),yield*ue(i,3,1),yield*Qt(.6)},po:i=>i.wyb.z<1.6}];sc.forEach((i,t)=>{i.nr=-1-t,ne[i.nr]={nazwa:"scenka "+i.id,oo:!0,bliska:!0,masa:8,komora:!0,cale:!0,scenka:!0,wagi:i.wagi||{},rynny:i.rynny,napisy:[],mapa:i.mapa}});var ru=i=>sc.filter(t=>t.plansza===ne[i]?.nazwa),xv={"=":"szczelina",a:"gniazdo",b:"gniazdo",d:"gniazdo",u:"hopka"," ":"rzut","%":"krucha",Q:"drzwi","/":"odbojnia","\\":"odbojnia",i:"wiatr",j:"wiatr",k:"wiatr",l:"wiatr",1:"zamek",3:"klodki",r:"rynna"};function tp(i){let t=ne[i],e=ru(i),n=new Set([...t.mapa.join("")].map(o=>xv[o])),s=ne.filter(o=>o.oo),r=o=>s.indexOf(t)>=s.findIndex(l=>l.nazwa===o);Object.values(t.wagi||{}).some(o=>o>2)&&n.add("rozmiar"),n.has("gniazdo")&&r("Ciężar")&&n.add("docisk");let a=sc.filter(o=>n.has(o.id));return e.length?e:a.length?a:[sc[0]]}var np="rtec-uwagi",yv=15e4,ep=i=>Math.round(i*100)/100,ou=i=>({x:Math.round(i.x*20)/20,z:Math.round(i.z*20)/20}),Ra=class{constructor(t,e){this.tor=t,this.proba=e,this.kroki=[],this.dl=0}krok(t){let e=this.kroki.at(-1);e&&e[0]!=="o"&&e[1]===t.x&&e[2]===t.z?e[0]++:this.dodaj([1,t.x,t.z])}przycisk(t){this.dodaj(["o",t.x,t.z])}dodaj(t){if(this.dl>yv){this.uciety=!0;return}this.kroki.push(t),this.dl+=14}};function ip(i,t,e){let n=ne[i.tor],s=r=>[Math.round(r.x-i.x0),Math.round(r.z)];return{tekst:e,plansza:n.nazwa,kiedy:new Date().toISOString(),sekunda:Math.round(i.k/60),proba:t.proba,ukonczona:!!i.meta,krople:i.kr.map(r=>({masa:r.m,pole:s(r).join(","),znak:i.znak(...s(r)),x:ep(r.x-i.x0),z:ep(r.z),sterowana:r===i.wyb})),bramy:Object.fromEntries(Object.entries(i.otwarta||{}).map(([r,a])=>[r,a?i.dociska?.[r]?"trzyma duża":"otwarta":"zamknięta"])),gniazda:Object.keys(i.trzyma).filter(r=>i.trzyma[r]).join(","),zamki:Object.keys(i.dzwony).filter(r=>i.dzwony[r]).join(","),upadki:i.upadki||0,mapa:n.mapa.join(`
`),kroki:JSON.stringify(t.kroki),uciety:!!t.uciety,ekran:`${innerWidth}x${innerHeight}`}}var ac=null,P1=(async()=>{try{ac=await window.claude?.use?.("db")||null}catch{ac=null}vv()})(),au=()=>{try{return JSON.parse(localStorage.getItem(np))||[]}catch{return sp}},sp=[],_v=i=>{sp=i;try{localStorage.setItem(np,JSON.stringify(i))}catch{}},rc=null;function vv(){if(rc)return rc;let i=(async()=>{try{for(let t of au()){if(!ac)break;await ac.doc("uwagi/"+t.id).set(t.dane),_v(au().filter(e=>e.id!==t.id))}}catch{}return au().length})();return rc=i,i.then(()=>{rc=null}),i}var Mv="testy-2",Sv=240,bv=6,ap="oo-testy-",wv=45e3*4,Ai=(i,t)=>{try{return JSON.parse(localStorage.getItem(ap+i))??t}catch{return op[i]??t}},Yi=(i,t)=>{op[i]=t;try{localStorage.setItem(ap+i,JSON.stringify(t))}catch{}},op={},oc=()=>Math.random().toString(36).slice(2,8),Tv=Date.now().toString(36)+oc(),lu=()=>window.OO_ADRES||"",Ss=Ai("tester",null);Ss||Yi("tester",Ss={id:oc()+oc(),pseudonim:""});var lp=()=>Ss.pseudonim,cp=i=>{Ss.pseudonim=i.trim().slice(0,30),Yi("tester",Ss)},cu=()=>!Ai("start",0),hp=()=>Yi("start",1),hu=Ai("licz",{}),cc=i=>hu[i]||={czas:0,proby:0,meta:!1},up=(i,t)=>{let e=cc(i);return!e.meta&&(e.czas+t>=Sv||e.proby>=bv)},Ca=0,lc=0,uu=0,dp=i=>{Ca++,lc+=i,i>.034&&uu++},Av=()=>matchMedia("(pointer:coarse)").matches?"telefon":"komputer";async function Ev(i){try{let t=new Response(new Blob([i]).stream().pipeThrough(new CompressionStream("deflate-raw"))),e=new Uint8Array(await t.arrayBuffer()),n="";for(let s=0;s<e.length;s+=8192)n+=String.fromCharCode(...e.subarray(s,s+8192));return"d:"+btoa(n)}catch{return"j:"+i}}var On=null;function fp(i,t){On&&!On.koniec&&du(On.g.tor===i.tor?"restart":"porzucona");let e=cc(ne[i.tor].nazwa);e.proby++,Yi("licz",hu),Ca=lc=uu=0,On={g:i,zapis:t,koniec:!1}}function du(i){if(!On||On.koniec)return;let{g:t}=On,e=cc(ne[t.tor].nazwa);e.czas+=Math.round(t.k/60),i==="meta"&&(e.meta=!0),On.koniec=!0,Yi("licz",hu),(t.k>60||i!=="porzucona")&&hc(i,{},!0)}function pp(){if(!On||On.koniec||On.g.k<60){Ms(!0);return}hc("przerwa",{},!0)}function mp(i,t){hc("ocena",{plansza:i,...t})}function gp(i){return hc("uwaga",{tekst:i.slice(0,4e3)},!0),Ms()}function hc(i,t,e=!1){let n=On,s=n?.g,r=s?ne[s.tor].nazwa:"",a=cc(r),o={id:Date.now().toString(36)+oc(),kiedy:new Date().toISOString(),wersja:Mv,tester:Ss.id,pseudonim:Ss.pseudonim,sesja:Tv,co:i,plansza:r,sekundy:s?Math.round(s.k/60):0,razem:a.czas+(n&&!n.koniec?Math.round(s.k/60):0),proba:a.proby,podzialy:s?.podzialy||0,upadki:s?.upadki||0,klatki:lc?Math.round(Ca/lc):0,wolne:Ca?Math.round(uu/Ca*100):0,urzadzenie:Av(),ekran:`${innerWidth}x${innerHeight}`,...t},l=Ai("kolejka",[]);if(l.push(o),Yi("kolejka",l),!e||!n){Ms(document.hidden);return}let{krople:c,bramy:h,gniazda:u,zamki:d,kroki:f,uciety:g}=ip(s,n.zapis,"");document.hidden&&Ms(!0),Ev(JSON.stringify({krople:c,bramy:h,gniazda:u,zamki:d,uciety:g,kroki:f})).then(y=>{if(y.length<=wv){let p=Ai("kolejka",[]),m=p.find(v=>v.id===o.id);m?m.przebieg=y:p.push({...o,przebieg:y}),Yi("kolejka",p)}Ms(document.hidden)})}var rp=null;function Ms(i=!1){if(!lu())return Promise.resolve(!1);if(i){let t=Ai("kolejka",[]).map(({przebieg:e,...n})=>n).slice(0,20);t.length&&navigator.sendBeacon?.(lu(),JSON.stringify(t))}return rp||=(async()=>{try{for(let t=0;t<40;t++){let e=Ai("kolejka",[]),n=[],s=0;for(let l of e){if(s+=JSON.stringify(l).length,n.length&&(s>18e4||n.length>=20))break;n.push(l)}if(!n.length)return!0;if(!(await(await fetch(lu(),{method:"POST",body:JSON.stringify(n),credentials:"omit"})).json()).ok)return!1;let o=new Map(n.map(l=>[l.id,!!l.przebieg]));Yi("kolejka",Ai("kolejka",[]).filter(l=>!o.has(l.id)||l.przebieg&&!o.get(l.id)))}return!1}catch{return!1}finally{setTimeout(()=>{rp=null})}})()}var fu=()=>Ai("kolejka",[]);var Pa=48,Cv="varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",Pv=`
varying vec3 vW; uniform mat4 uVP; uniform vec3 bMin, bMax; uniform int uN; uniform vec4 uP[${Pa}]; uniform vec2 uH[${Pa}];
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
}`,bs=[{t:new Wt(1.12,1.16,1.2),g:new Wt(.05,.75,1)},{t:new Wt(.8,.58,1.25),g:new Wt(.34,.12,1)}],uc=class{constructor(t,e){let n=this.fb=new ve(0,0,1,1);this.box=[];let s=new Se(1,1,1);for(let r=0;r<Qe;r++){let a={uVP:{value:new ge},bMin:{value:new B},bMax:{value:new B},uN:{value:0},uP:{value:Array.from({length:Pa},()=>new ve)},uH:{value:Array.from({length:Pa},()=>new gt)},uTint:{value:Array.from({length:Qe},()=>new Wt)},uGlow:{value:Array.from({length:Qe},()=>new Wt)},uE:{value:Array.from({length:Qe},()=>new ve)},uD:{value:Array.from({length:Qe},()=>new ve)},uNE:{value:0},uFloor:{value:e},uFB:{value:n},uPx:{value:.001},uDno:{value:0}},o=new Et(s,new Un({uniforms:a,vertexShader:Cv,fragmentShader:Pv,side:$e,transparent:!0}));o.frustumCulled=!1,o.visible=!1,t.add(o);let l=Array.from({length:Ee},()=>{let c=new Et(Iv,zv);return c.castShadow=!0,t.add(c),c});this.box.push({m:o,u:a,cien:l})}}ustaw(t,e,n,s){let r=new ge().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a=Ee*5;this.box.forEach((o,l)=>{let c=t[l];if(o.m.visible=!!c,o.cien.forEach(p=>{p.visible=!!c}),!c)return;let h=o.u,u=h.bMin.value.set(1e9,1e9,1e9),d=h.bMax.value.set(-1e9,-1e9,-1e9),f=.13;h.uVP.value.copy(r),h.uPx.value=n;for(let p=0;p<Ee;p++){let m=p*5,v=c[m+3]+f,M=c[m+4]+f;u.x=Math.min(u.x,c[m]-v),u.y=Math.min(u.y,c[m+1]-M),u.z=Math.min(u.z,c[m+2]-v),d.x=Math.max(d.x,c[m]+v),d.y=Math.max(d.y,c[m+1]+M),d.z=Math.max(d.z,c[m+2]+v),o.cien[p].position.set(c[m],c[m+1],c[m+2]),o.cien[p].scale.set(c[m+3],c[m+4],c[m+3])}s?h.uDno.value=s(c):(h.uDno.value=0,c[a+1]>-.02&&(u.y=Math.max(u.y,0))),o.m.position.addVectors(u,d).multiplyScalar(.5),o.m.scale.subVectors(d,u);let g=0,y=new Set;for(let p of[l,...t.keys()]){if(y.has(p)&&p===l)continue;let m=t[p];for(let v=0;v<Ee&&g<Pa;v++){let M=v*5,_=m[M+3]+.25;m[M]+_<u.x||m[M]-_>d.x||m[M+2]+_<u.z||m[M+2]-_>d.z||(h.uP.value[g].set(m[M],m[M+1],m[M+2],m[M+3]),h.uH.value[g].set(m[M+4],p),g++,y.add(p))}}h.uN.value=g,h.uNE.value=t.length,t.forEach((p,m)=>{let v=p[a+6];h.uTint.value[m].lerpColors(bs[0].t,bs[1].t,v),h.uGlow.value[m].lerpColors(bs[0].g,bs[1].g,v);let M=p[a+3];h.uE.value[m].set((p[0]+p[5])/2,(p[1]+p[6])/2,(p[2]+p[7])/2,y.has(m)?.48*p[a+4]*(1-v):0),h.uD.value[m].set(Math.cos(M)*.62,.8,Math.sin(M)*.62,Math.max(Math.min(1,p[4]/p[3]),.38))})})}},Iv=new vn(1,14,10),zv=new Je({colorWrite:!1,depthWrite:!1});var pu={m:16738936,h:16758087,t:16742958,f:9433343,y:12033023},cr={"/":Math.PI/4,"\\":-Math.PI/4},dn=.52,Ri={A:3532464,B:16740264,C:16747100,D:16758087,E:13037134,G:12033023,W:16769126,T:16743004,U:6080767},Ia={a:"A",b:"B",d:"C",1:"D",2:"E",3:"G",4:"G",5:"G",w:"W"};function Zi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Si(n);return s.colorSpace=Ye,s.anisotropy=8,s}var xp=i=>"#"+i.toString(16).padStart(6,"0"),Ei=(i,t=i)=>new ln(i,t).rotateX(-Math.PI/2),yp=new ge,_p=new kn,vp=new B(0,1,0),Mp=new B,Sp=new B,te=(i,t={})=>new Js({color:i,roughness:.55,...t}),Ge=(i,t={})=>new Je({color:i,transparent:!0,depthWrite:!1,...t}),Lv=()=>{let i=Zi(128,128,t=>{t.lineWidth=17,t.lineJoin="round",t.lineCap="round";for(let e of[16,80])t.strokeStyle="#fff",t.beginPath(),t.moveTo(26,e+34),t.lineTo(64,e),t.lineTo(102,e+34),t.stroke()});return i.wrapT=hs,i};function bp(i){let t=new Pe,e=new Et(new Se(.56,.2,.44),i),n=new Et(new Rn(.18,.055,10,20,Math.PI),i),s=new Et(new An(.07,16).rotateX(-Math.PI/2),new Je({color:1708096}));return e.position.set(0,.12,.12),n.rotation.x=-Math.PI/2,n.position.set(0,.12,-.08),s.position.set(0,.225,.12),e.castShadow=!0,t.add(e,n,s),t.userData.palak=n,t}var Dv=()=>Zi(128,128,(i,t)=>{let e=i.createLinearGradient(0,0,40,t);e.addColorStop(0,"#f3f8ff"),e.addColorStop(.35,"#a9bad8"),e.addColorStop(.6,"#5d6d92"),e.addColorStop(1,"#cfdcf5"),i.fillStyle=e,i.fillRect(0,0,t,t),i.fillStyle="#ffffff";for(let[s,r]of[[34,30],[52,30],[34,46],[52,46]])i.fillRect(s,r,15,13);let n=i.createRadialGradient(64,64,46,64,64,64);n.addColorStop(0,"rgba(10,16,40,0)"),n.addColorStop(1,"rgba(10,16,40,.75)"),i.fillStyle=n,i.fillRect(0,0,t,t)}),wp=i=>.47*Math.pow(i/8,.35),za=.55,Tp=(i,t)=>i*Math.pow(Math.max(0,1+t/za),.35),dc=class{constructor(t,e){this.g=e,this.o=new Pe,t.add(this.o),this.cz=0;let{W:n,H:s,x0:r}=e,a=Math.min(72,Math.floor(4096/Math.max(n,s))),o=(T,F)=>e.znak(T,F),l=[];for(let T=0;T<s;T++)for(let F=0;F<n;F++)l.push([o(F,T),F,T]);let c=77+e.tor,h=()=>(c=c*16807%2147483647)/2147483647,u=(T,F,G,Y=!1)=>{if(!G.length)return null;let N=new Mi(T,F,G.length);return G.forEach(([q,K,it,X=0],lt)=>N.setMatrixAt(lt,yp.compose(Mp.set(q,K,it),_p.setFromAxisAngle(vp,X),Sp.set(1,1,1)))),N.castShadow=Y,N.receiveShadow=!0,N.frustumCulled=!1,this.o.add(N),N},d=(T,F)=>[[0,-1],[0,1]].every(([G,Y])=>!"#u".includes(o(T+G,F+Y)[0]))?[0,.2,1,.6]:[.2,0,.6,1],f=Zi(n*a,s*a,T=>{for(let[G,Y,N]of l){if(G===" "||G==="%"||G in cr)continue;let q=Y*a,K=N*a,it=(Y+N)%2;T.save(),T.beginPath(),T.rect(q,K,a,a),T.clip(),T.fillStyle=it?`hsl(220 22% ${34+h()*3}%)`:`hsl(222 28% ${27+h()*3}%)`,T.fillRect(q,K,a,a),T.strokeStyle="#8ea6d8";for(let X=0;X<3;X++){T.globalAlpha=.05+h()*.1,T.lineWidth=1+h()*1.6;let lt=h()*6.3,Mt=q+h()*a,ut=K+h()*a;T.beginPath(),T.moveTo(Mt,ut);for(let zt=0;zt<9;zt++)lt+=(h()-.5)*1.2,Mt+=Math.cos(lt)*11,ut+=Math.sin(lt)*11,T.lineTo(Mt,ut);T.stroke()}if(T.globalAlpha=1,G==="M"&&e.oo)T.fillStyle="#0d2b2b",T.fillRect(q,K,a,a);else if(G==="M")for(let X=0;X<4;X++)for(let lt=0;lt<4;lt++)T.fillStyle=(X+lt)%2?"#f2f6ff":"#101a35",T.fillRect(q+X*a/4,K+lt*a/4,a/4+1,a/4+1);if("^v<>".includes(G)&&(T.fillStyle="#063a52",T.fillRect(q,K,a,a)),G==="~"){T.fillStyle=it?"#a9dcf2":"#97cfea",T.fillRect(q,K,a,a),T.strokeStyle="#fff",T.globalAlpha=.55,T.lineWidth=3;for(let X=0;X<2;X++){let lt=h()*a,Mt=h()*a;T.beginPath(),T.moveTo(q+lt,K+Mt),T.lineTo(q+lt+22,K+Mt-22),T.stroke()}T.globalAlpha=1}"ikjl".includes(G)&&(T.fillStyle="#2b4a68",T.fillRect(q,K,a,a)),G==="c"&&(T.fillStyle="#1b6a55",T.fillRect(q,K,a,a)),G==="="&&(T.fillStyle="#5a3a0a",T.fillRect(q,K,a,a)),T.restore(),T.strokeStyle="#0a1330",T.lineWidth=2,T.strokeRect(q,K,a,a)}let F=([G,Y])=>[(G+.5)*a,(Y+.5)*a];for(let G in e.rowki)for(let[Y,N]of[["#a9bdea",.2],["#040713",.13]])T.strokeStyle=Y,T.lineWidth=N*a,T.lineJoin="round",T.beginPath(),e.rowki[G].pkt.forEach((q,K)=>T[K?"lineTo":"moveTo"](...F(q))),T.stroke();for(let[G,Y,N]of l)if(G==="u"){let[q,K,it,X]=d(Y,N);T.fillStyle="#bcd6ff",T.fillRect((Y+q-.05*(it<1))*a,(N+K-.05*(X<1))*a,(it+.1*(it<1))*a,(X+.1*(X<1))*a)}T.globalCompositeOperation="destination-out";for(let[G,Y,N]of l)if(G==="u"){let[q,K,it,X]=d(Y,N);T.fillRect((Y+q)*a,(N+K)*a,it*a,X*a)}for(let[G,Y,N]of l)"abdw".includes(G[0])&&(T.beginPath(),T.arc(...F([Y,N]),wp(e.prog[G])*a,0,7),T.fill());T.globalCompositeOperation="source-over",T.textAlign="center",T.textBaseline="middle",T.fillStyle="#dfe9ff",T.globalAlpha=.82;for(let[G,Y,N]of ne[e.tor].napisy){let q=.56*a;do T.font=`700 ${q}px "Bricolage Grotesque", system-ui, sans-serif`,q-=1;while(T.measureText(N).width>(n-2.6)*a*(G?.62:1)&&q>18);T.lineWidth=7,T.lineJoin="round",T.strokeStyle="#101c40",T.strokeText(N,(G-r+.5)*a,(Y+.5)*a),T.fillText(N,(G-r+.5)*a,(Y+.5)*a)}}),g=new Et(Ei(n,s),new Js({map:f,roughness:.5,alphaTest:.5}));g.position.set(0,0,(s-1)/2),g.receiveShadow=!0,this.o.add(g);let y=[],p=[],m=[],v=T=>T===" "||T==="%"||T in cr;for(let[T,F,G]of l)if(!(T===" "||T==="%"||T in cr)){for(let[Y,N]of[[1,0],[-1,0],[0,1],[0,-1]]){let q=o(F+Y,G+N);v(q)&&y.push([r+F+Y*.47,-.36,G+N*.47,Y?Math.PI/2:0]),T==="#"&&q!=="#"&&m.push([r+F+Y*.48,dn,G+N*.48,Y?Math.PI/2:0])}T==="#"&&p.push([r+F,dn/2,G])}u(new Se(1,.7,.06),te(2900598,{emissive:923704}),y),u(new Se(1,dn,1),te(1847139,{roughness:.7}),p,!0),u(new Se(1,.05,.07),te(9280708,{roughness:.5}),m);for(let[T,F,G]of l)if(T==="u"){let[Y,N,q,K]=d(F,G),it=new Et(Ei(q,K),Ge(330527,{transparent:!1}));it.position.set(r+F,-.5,G),this.o.add(it);let X=new Et(new Se(q,.5,.04),te(6128329,{emissive:1454175}));if(q<1){X.geometry=new Se(.04,.5,K),X.position.set(r+F-.3,-.26,G);let lt=X.clone();lt.position.x+=.6,this.o.add(lt)}else X.position.set(r+F,-.26,G-.3);this.o.add(X)}this.drzwi=Object.values(e.klapy||{}).map(T=>{let F=T.dl/2,G=te(14279410,{roughness:.3,metalness:.35,emissive:2766160}),Y=te(16747068,{emissive:9057536,emissiveIntensity:.7}),N=[-1,1].map(K=>{let it=new Pe,X=new Et(new Se(F-.06,dn*.92,.24),G),lt=new Et(new Se(F-.06,.05,.1),Y);X.position.set(-K*F/2,dn*.47,0),lt.position.set(-K*F/2,dn*.95,0),X.castShadow=!0,it.add(X,lt);for(let ut=0;ut<4;ut++){let zt=new Et(new Rn(.13,.035,8,20).rotateX(Math.PI/2),Y);zt.position.y=.1+ut*.15,it.add(zt)}let Mt=new Pe;return Mt.position.set(K*(F-.02),0,0),Mt.add(it),[K,it,Mt]}),q=new Pe;return N.forEach(K=>q.add(K[2])),T.os&&(q.rotation.y=Math.PI/2),q.position.set(T.x,0,T.z),this.o.add(q),[T,N,Y]}),this.met=Ge(8257456,{opacity:.5});let M=l.filter(T=>T[0]==="M"),_=M.map(T=>T[1]),E=M.map(T=>T[2]),S=Math.min(..._),x=Math.max(..._),b=Math.min(...E),I=Math.max(...E);if(M.length)for(let[T,F,G,Y]of[[x-S+1.16,.12,(S+x)/2,b-.5],[x-S+1.16,.12,(S+x)/2,I+.5],[.12,I-b+1,S-.52,(b+I)/2],[.12,I-b+1,x+.52,(b+I)/2]]){let N=new Et(Ei(T,F),this.met);N.position.set(r+G,.02,Y),this.o.add(N)}this.pier=e.oo&&M.length?[["duza",.4,-.45],["mala",.2,.55]].map(([T,F,G])=>{let Y=Ge(5214080),N=new Et(new Ke(F-.02,F+.075,48).rotateX(-Math.PI/2),Y);return N.position.set(r+(S+x)/2+G,.022,(b+I)/2),this.o.add(N),[T,N,Y]}):[];let R=Lv();this.st=R;let z={"^":0,"<":Math.PI/2,v:Math.PI,">":-Math.PI/2};u(Ei(.94),Ge(3528447,{map:R}),l.filter(T=>T[0]in z&&T[0]!==" ").map(([T,F,G])=>[r+F,.012,G,z[T]]));let D=l.filter(T=>T[0]==="o").map(([,T,F])=>[r+T,.02,F]);u(new on(.42,.46,.05,28),te(8011248,{emissive:4855496}),D),this.skm=Ge(14271231),u(new Ke(.2,.3,32).rotateX(-Math.PI/2),this.skm,D.map(([T,,F])=>[T,.052,F]));let L={i:0,j:Math.PI/2,k:Math.PI,l:-Math.PI/2};this.wt=Zi(128,128,T=>{T.fillStyle="#fff";for(let[F,G,Y]of[[18,10,60],[52,62,54],[84,4,44],[108,58,62]])T.globalAlpha=.85,T.beginPath(),T.roundRect(F,G,6,Y,3),T.fill()}),this.wt.wrapT=hs,u(Ei(1),Ge(13496063,{map:this.wt,opacity:.6}),l.filter(T=>T[0]in L).map(([T,F,G])=>[r+F,.012,G,L[T]])),this.smugi=null;let P=e.oo?l.filter(T=>T[0]in L):[];if(P.length){let T={i:[0,-1],k:[0,1],j:[-1,0],l:[1,0]},F=[];for(let[N,q,K]of P){let[it,X]=T[N];if(o(q-it,K-X)===N)continue;let lt=1;for(;o(q+it*lt,K+X*lt)===N;)lt++;for(let Mt=0;Mt<2+lt*2;Mt++)F.push({x:r+q-it*.5,z:K-X*.5,a:it,b:X,dl:lt,bok:((Mt*.618+q*.37+K*.53)%1-.5)*.92,f:(Mt*.381+q*.71+K*.29)%1,y:.1+.4*(Mt*.73%1),v:3.4+1.8*(Mt*.47%1)})}let G=new Se(1,.02,.045),Y=new Mi(G,Ge(15399167,{opacity:.8}),F.length);Y.frustumCulled=!1,this.o.add(Y),this.smugi={l:F,siatka:Y,d:new an}}this.odb=l.filter(T=>T[0]==="O").map(([,T,F])=>{let G=new Pe,Y=new Et(new on(.4,.44,.4,32),te(16727930,{roughness:.3,emissive:9047864})),N=new Et(new Rn(.4,.07,10,36).rotateX(Math.PI/2),te(16773878,{emissive:6965845})),q=new Et(new on(.22,.22,.05,28),te(16773878,{emissive:6965845}));return Y.position.y=.2,N.position.y=.3,q.position.y=.42,Y.castShadow=!0,G.add(Y,N,q),G.position.set(r+T,0,F),this.o.add(G),{i:T,j:F,q:G,t:0}}),this.por=Object.entries(e.portale).map(([T,[F,G]])=>{let Y="()".includes(T[0])?16751164:5082623,N=new Pe;for(let[K,it]of[[.44,.07],[.28,.05]]){let X=new Et(new Ke(K-it,K,6+30*(K>.3)).rotateX(-Math.PI/2),Ge(Y));X.position.y=.02,N.add(X)}let q=new Et(new An(.4,32).rotateX(-Math.PI/2),Ge(329492,{opacity:.85}));return q.position.y=.014,N.add(q),N.position.set(F,0,G),this.o.add(N),N}),this.odbojnie=[];for(let[T,F,G]of l)if(T in cr){let Y=(ct,dt)=>+(o(F+ct,G+dt)==="#"),N=T==="/"?[[-1,-1],[1,1]]:[[1,-1],[-1,1]],q=N.map(([ct,dt])=>Y(ct,0)+Y(0,dt)),K=q[0]===q[1],[it,X]=N[q[1]>q[0]?1:0],lt=new Pe,Mt=new Ys([[it,X],[-it,X],[it,-X]].map(([ct,dt])=>new gt(ct*.46,-dt*.46))),ut=new na(Mt,{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).rotateX(-Math.PI/2),zt=te(16727930,{roughness:.3,emissive:9047864}),Dt=te(16774096,{roughness:.4,emissive:16760906,emissiveIntensity:.35});if(K){let ct=new Et(new Se(1.15,.62,.16),zt);ct.position.y=.31,ct.rotation.y=cr[T],lt.add(ct)}else{let ct=new Et(ut,zt);ct.castShadow=!0,lt.add(ct)}let et=new Pe;et.rotation.y=cr[T];for(let ct of[.2,.46]){let dt=new Et(new Xs(.075,1.1,6,14).rotateZ(Math.PI/2),Dt);dt.position.y=ct,et.add(dt)}for(let ct of[-.6,.6]){let dt=new Et(new on(.11,.11,.72,16),te(16054271,{emissive:5593702}));dt.position.set(ct,.32,0),et.add(dt)}lt.add(et),lt.position.set(r+F,0,G),this.o.add(lt),this.odbojnie.push({i:F,j:G,q:lt,guma:et,gm:Dt,m:zt,t:9,nx:-it*.707,nz:-X*.707})}this.rynny=(e.rynny||[]).map(T=>{let F=0,G=T.pkt.map((Mt,ut)=>(ut&&(F+=Math.hypot(Mt[0]-T.pkt[ut-1][0],Mt[1]-T.pkt[ut-1][1])),F)),Y=T.pkt.map(([Mt,ut],zt)=>new B(Mt,.04+.85*Math.max(0,Math.min(1,G[zt]/.8,(F-G[zt])/.8)),ut)),N=te(15265532,{roughness:.2,metalness:.5,emissive:3820144}),q=Mt=>new sa(new js(Y.map((ut,zt)=>{let Dt=Y[Math.max(0,zt-1)],et=Y[Math.min(Y.length-1,zt+1)],ct=Math.hypot(et.x-Dt.x,et.z-Dt.z)||1;return new B(ut.x-(et.z-Dt.z)/ct*.2*Mt,ut.y,ut.z+(et.x-Dt.x)/ct*.2*Mt)})),Y.length*3,.032,8);for(let Mt of[-1,1]){let ut=new Et(q(Mt),N);ut.castShadow=!0,this.o.add(ut)}for(let Mt=4;Mt<Y.length-3;Mt+=5){let ut=Y[Mt],zt=Y[Mt-1],Dt=Y[Mt+1],et=new Et(new Rn(.2,.026,8,18,Math.PI).rotateZ(Math.PI),N);et.position.copy(ut),et.rotation.y=-Math.atan2(Dt.z-zt.z,Dt.x-zt.x)+Math.PI/2;let ct=new Et(new on(.03,.03,ut.y,8),N);ct.position.set(ut.x,(ut.y-.2)/2,ut.z),this.o.add(et,ct)}let K=Ge(16754237,{opacity:.95}),it=new Et(new Ke(.3,.43,36).rotateX(-Math.PI/2),K),X=Y.at(-1),lt=new Et(new Ke(.22,.27,32).rotateX(-Math.PI/2),Ge(16754237,{opacity:.45}));return it.position.set(Y[0].x,.025,Y[0].z),lt.position.set(X.x,.02,X.z),this.o.add(it,lt),{szm:N,wm:K}});let U=Zi(128,128,T=>{T.lineCap="round",T.lineJoin="round";for(let[F,G]of[["#ff6a3c",11],["#1a0703",6]]){T.strokeStyle=F,T.lineWidth=G;for(let Y of[[62,66,40,40,44,18,26,0],[62,66,92,48,100,22,128,14],[62,66,84,90,78,112,92,128],[62,66,34,82,22,106,0,112],[92,48,128,62],[34,82,0,66]]){T.beginPath(),T.moveTo(Y[0],Y[1]);for(let N=2;N<Y.length;N+=2)T.lineTo(Y[N],Y[N+1]);T.stroke()}}}),W=te(16777215,{roughness:.85,map:Zi(96,96,T=>{T.fillStyle="#d8b98a",T.fillRect(0,0,96,96),T.strokeStyle="#7a5530",T.lineWidth=3,T.strokeRect(2,2,92,92),T.beginPath();for(let F of[[10,0,34,30,28,58,50,96],[34,30,66,22,96,36],[28,58,0,70],[66,22,72,0],[46,80,78,66,96,78]]){T.moveTo(F[0],F[1]);for(let G=2;G<F.length;G+=2)T.lineTo(F[G],F[G+1])}T.stroke()})});this.kru=e.kruche.map(T=>{let F=new Et(new Se(.96,.12,.96),W);F.position.set(r+T.i,-.06,T.j),F.receiveShadow=!0;let G=new Et(Ei(.96),Ge(16777215,{map:U}));return G.position.y=.063,G.rotation.y=(T.i*3+T.j)%4*Math.PI/2,F.add(G),this.o.add(F),[T,F,G]}),this.pr=e.promy.map(T=>{let F=new Pe,G=new Et(new Se(T.w,.3,T.h),te(3116934)),Y=new Et(Ei(T.w-.3,T.h-.3),te(5753272,{roughness:.4}));return G.position.y=-.155,Y.position.y=.004,G.receiveShadow=Y.receiveShadow=!0,F.add(G,Y),this.o.add(F),[T,F]});for(let[T,F,G]of e.szczeliny){let Y=new Pe;Y.position.set(r+T,0,F),G||(Y.rotation.y=Math.PI/2);let N=te(2770329),q=te(16758087,{emissive:10115584,emissiveIntensity:.8});for(let K of[-1,1]){let it=new Et(new Se(1,dn,.28),N);it.position.set(0,dn/2,K*.36);let X=new Et(new Xs(.05,.92,6,12).rotateZ(Math.PI/2),q);X.position.set(0,dn,K*.235),it.castShadow=X.castShadow=!0,Y.add(it,X)}this.o.add(Y)}this.bramy={},this.klucze=[];for(let[T,F,G]of l){if(T[0]in Ri){let N=Ri[T[0]],q=this.bramy[T]||={m:te(N,{roughness:.3,emissive:N,emissiveIntensity:.35}),l:[]},K=new Et(new Se(1,dn+.06,.3),q.m);if(([-1,1].some(X=>o(F,G+X)==="#")&&![-1,1].some(X=>o(F+X,G)==="#"||o(F+X,G)===T)||o(F,G-1)===T||o(F,G+1)===T)&&(K.rotation.y=Math.PI/2),K.position.set(r+F,dn/2,G),K.castShadow=!0,this.o.add(K),q.l.push(K),e.dociska){let X=new Et(Ei(1,.8),q.p||=Ge(N,{opacity:.3})),lt=[-1,1].map(Mt=>{let ut=new Et(Ei(1,.07),q.pb||=Ge(N,{opacity:.95}));return ut.position.set(0,.003,Mt*.4),ut});X.add(...lt),X.rotation.y=K.rotation.y,X.position.set(r+F,.013,G),this.o.add(X)}}let Y=T[0];if(Y in Ia){let N="abd".includes(Y)&&!(Ia[Y]+T.slice(1)in e.bramy)?10465484:Ri[Ia[Y]],q=te(N,{emissive:N,emissiveIntensity:.3,roughness:.35}),K=new Pe;if(K.position.set(r+F,0,G),"abdw".includes(Y)){let it=wp(e.prog[T]),X=new Wt(N).lerp(new Wt(16777215),.45),lt=[new gt(.001,-za)];for(let Dt=1;Dt<=12;Dt++)lt.push(new gt(Tp(it,-za*(1-Dt/12)),-za*(1-Dt/12)));let Mt=new Et(new ia(lt,44),new Je({side:_n,map:Zi(4,64,(Dt,et,ct)=>{let dt=Dt.createLinearGradient(0,0,0,ct);dt.addColorStop(0,xp(new Wt(N).multiplyScalar(.42).getHex())),dt.addColorStop(.3,xp(new Wt(N).multiplyScalar(.1).getHex())),dt.addColorStop(.6,"#02030a"),dt.addColorStop(1,"#010207"),Dt.fillStyle=dt,Dt.fillRect(0,0,et,ct)})})),ut=new Et(new Rn(it+.055,.085,14,48).rotateX(Math.PI/2).scale(1,.9,1),q);q.color.copy(X),ut.position.y=.03,ut.castShadow=!0;let zt=new Et(new vn(1,40,10,0,6.3,0,Math.PI/2).scale(1,.09,1),new Je({map:Dv()}));{let Dt=zt.geometry.attributes.position,et=zt.geometry.attributes.uv;for(let ct=0;ct<Dt.count;ct++)et.setXY(ct,.5+Dt.getX(ct)*.5,.5-Dt.getZ(ct)*.5)}zt.userData={R:it,ile:0},K.add(Mt,ut,zt),K.userData.plyn=zt}else if("345".includes(Y)){let it=new Et(new Se(.98,.2,.98),te(1715298));it.position.y=.1,it.castShadow=!0;let X=bp(q);X.position.y=.2,K.add(it,X),K.userData.palak=X.userData.palak}else{let it=new Et(new Se(.98,.3,.98),te(1715298));it.position.y=.15,it.castShadow=!0;let X=new Et(new vn(.38,28,16,0,6.3,0,Math.PI/2).scale(1,1.15,1),q);X.position.y=.3,X.castShadow=!0,K.add(it,X)}this.o.add(K),this.klucze.push({z:T,m:q,q:K,bl:0})}}if(this.linie=[],ne[e.tor].linie)for(let[T,F,G]of l){if(!"abdw".includes(T[0]))continue;let Y=Ia[T[0]]+T.slice(1),N=new Map([[F+","+G,null]]),q=[[F,G]],K=null;for(let[X,lt]of q){if(o(X,lt)===Y){K=X+","+lt;break}for(let[Mt,ut]of[[1,0],[-1,0],[0,1],[0,-1]]){let zt=o(X+Mt,lt+ut),Dt=X+Mt+","+(lt+ut);!N.has(Dt)&&!" #%345".includes(zt)&&(N.set(Dt,[X,lt]),q.push([X+Mt,lt+ut]))}}let it=[];for(let X=K;X;){let[lt,Mt]=X.split(",").map(Number),ut=N.get(X);ut&&!(ut[0]===F&&ut[1]===G)&&it.push([r+(lt+ut[0])/2,.016,(Mt+ut[1])/2,ut[0]===lt?Math.PI/2:0]),X=ut&&ut.join()}if(it.length){let X=Ge(Ri[Ia[T[0]]],{opacity:.4}),lt=u(new ln(1.07,.07).rotateX(-Math.PI/2),X,it);lt.receiveShadow=!1,this.linie.push([T,X])}}this.row=Object.entries(e.rowki).map(([T,F])=>{let G=new Je({color:14411515}),Y=F.pkt.slice(1).map((q,K)=>{let it=F.pkt[K],X=new Et(new ln(1,.115).rotateX(-Math.PI/2).translate(.5,0,0),G),lt=new Et(new An(.0575,16).rotateX(-Math.PI/2),G);return X.position.set(r+it[0],.012,it[1]),X.rotation.y=-Math.atan2(q[1]-it[1],q[0]-it[0]),lt.position.set(r+it[0],.012,it[1]),this.o.add(X,lt),[X,lt,it,q]}),N=new Et(new vn(.1,16,10).scale(1,.6,1),G);return this.o.add(N),[F,Y,N]}),this.wiszace=[];let V=this.bramy.G?.l;if(V&&[3,4,5].every(T=>T in e.dzwony)){let T=V[0].position,F=V.at(-1).position,G=Math.abs(T.z-F.z)>.1;[3,4,5].forEach((Y,N)=>{let q=bp(te(12033023,{roughness:.3,emissive:5912016})),K=N-1,it=G?.62:.8;q.scale.setScalar(.72),q.position.set((T.x+F.x)/2+(G?0:K*it),dn+.1,(T.z+F.z)/2+(G?K*it:0)),this.o.add(q),this.wiszace.push([Y,q])})}let Q=Zi(128,128,T=>{T.fillStyle="#a9775a",T.fillRect(0,0,128,128),T.strokeStyle="#2b120c",T.lineWidth=6,T.lineCap="round";for(let F of[[60,0,70,38,48,66,74,96,60,128],[70,38,104,28,128,44],[48,66,18,58,0,74],[74,96,104,104,118,128]]){T.beginPath(),T.moveTo(F[0],F[1]);for(let G=2;G<F.length;G+=2)T.lineTo(F[G],F[G+1]);T.stroke()}}),j=te(16777215,{map:Q,roughness:.8});this.pek=[];for(let[T,F,G]of l)if(T==="X"){let Y=new Et(new Se(.98,dn,.98),j);Y.position.set(r+F,dn/2,G),Y.castShadow=!0,this.o.add(Y),this.pek.push([F,G,Y])}this.gr=new Mi(new Se(.2,.16,.22),te(11698017,{roughness:.8}),72),this.gr.castShadow=!0,this.gr.frustumCulled=!1,this.o.add(this.gr),this.ka=Array.from({length:72},()=>({s:0,x:0,y:-9,z:0,vx:0,vy:0,vz:0,a:0})),this.nk=0,this.rz=e.rzeczy.map(T=>{let F=new Pe,G=(Y,N,q=0,K=0,it=0)=>{let X=new Et(Y,N);return X.position.set(q,K,it),X.castShadow=!0,F.add(X),X};if(T.co==="*"&&G(new vn(.15,20,14),te(14677247,{roughness:.15,emissive:2789560,emissiveIntensity:.8})),T.co==="m"){let Y=te(16726862,{roughness:.35,emissive:7997976}),N=te(16054271,{emissive:5593702});G(new Rn(.24,.085,12,24,Math.PI),Y).rotation.z=Math.PI;for(let q of[-.24,.24])G(new on(.085,.085,.14,14),Y,q,.07),G(new on(.087,.087,.1,14),N,q,.19)}if(T.co==="h"&&(G(new on(.045,.045,.56,10),te(10115628)),G(new Se(.5,.24,.24),te(16758087,{roughness:.3,emissive:8012544}),0,.27),F.children.forEach(Y=>{Y.position.y-=.1})),T.co==="t"){let Y=te(16742958,{roughness:.3,emissive:9055232});for(let N of[-.12,.12])G(new qr(.2,.28,20),Y,0,N)}if(T.co==="f"){let Y=te(15268863,{roughness:.3,emissive:4165532});for(let N of[-1,1])for(let q of[0,1,2]){let K=G(new vn(.1,14,10).scale(1.9-q*.35,.5,.7),Y,N*(.2+.02*q),.12-q*.11);K.rotation.z=N*.5}}if(T.co==="y"){let Y=te(12033023,{roughness:.2,emissive:4860592});for(let[N,q]of[[0,.17],[-.17,-.1],[.17,-.1]])G(new vn(.14,18,12),Y,N,q)}return F.userData.krag=new Et(new Ke(.36,.42,36).rotateX(-Math.PI/2),Ge(pu[T.co]??9430783,{opacity:T.co==="*"?0:.8})),F.userData.krag.position.set(T.x,.014,T.z),this.o.add(F,F.userData.krag),[T,F]}),this.fb=[r-.5,-.5,n,s]}bum([t,e]){let n=this.odb.find(s=>s.i===t&&s.j===e);n&&(n.t=1)}gruz([t,e],n,s){for(let r=0;r<12;r++){let a=this.ka[this.nk++%72];Object.assign(a,{s:1,x:t+Math.random()*.8-.4,y:.1+Math.random()*.4,z:e+Math.random()*.8-.4,vx:n*(.3+Math.random()*.6)+Math.random()*3-1.5,vz:s*(.3+Math.random()*.6)+Math.random()*3-1.5,vy:2+Math.random()*3.5,a:Math.random()*6})}}odboj([t,e]){let n=this.odbojnie.find(s=>s.i===t&&s.j===e);n&&(n.t=0)}rusz(t){for(let s of this.odbojnie){s.t+=t;let r=Math.exp(-s.t*7),a=r*Math.sin(s.t*38)*.3;s.guma.position.set(s.nx*a,0,s.nz*a),s.q.scale.setScalar(1+.12*r),s.gm.emissiveIntensity=.35+3*r,s.m.emissiveIntensity=1+2*r}for(let s of this.rynny)s.wm.opacity=.6+.35*Math.sin(this.cz*5),s.szm.emissiveIntensity=this.g.kr.some(r=>r.rynna)?2.2:1;for(let[s,r,a]of this.drzwi){let o=s.trzyma?.035*Math.sin(this.cz*31):0;for(let[l,c]of r)c.rotation.y=l*s.kier*(s.kat+o);a.emissiveIntensity=.7+1.6*Math.min(1,s.kat)}let e=this.g,n=this.cz+=t;if(this.st.offset.y=-(n*1.5)%1,this.wt.offset.y=-(n*2.2)%1,this.smugi){let{l:s,siatka:r,d:a}=this.smugi;s.forEach((o,l)=>{let c=o.dl+.5,h=(o.f+n*o.v/c)%1,u=h*c,d=o.bok,f=Math.min(1,h*6,(1-h)*4),g=o.x+o.a*u,y=o.z+o.b*u,p=o.y;for(let m of e.kr){let v=g-o.b*d-m.x,M=y+o.a*d-m.z,_=m.m>2?.62:.4,E=Math.hypot(v,M);if(E<_){let S=-v*o.b+M*o.a;d+=(S<0?-1:1)*(_-E)*.8,p+=(_-E)*.5}}a.position.set(g-o.b*d,p,y+o.a*d),a.rotation.y=o.a?0:Math.PI/2,a.scale.set(Math.max(.01,(.34+o.v*.06)*f),1,Math.max(.01,f)),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}),r.instanceMatrix.needsUpdate=!0}for(let s of this.odb)s.t=Math.max(0,s.t-t*4),s.q.scale.set(1+.22*s.t,1-.2*s.t,1+.22*s.t);this.por.forEach(s=>{s.children[1].rotation.y=n*3,s.children[0].scale.setScalar(1+.06*Math.sin(n*5))});for(let[s,r]of this.pr)r.position.set(s.x,0,s.z);for(let[s,r,a]of this.kru){let o=s.brak>0?0:s.t;r.visible=s.brak<=0||s.brak>2.3,r.position.y=-.06-(s.brak>0?9*(3-s.brak)**2:0)-.1*o+.018*o*Math.sin(n*70+s.i*2+s.j),r.rotation.z=.05*o*Math.sin(n*43+s.j),a.material.opacity=o,a.visible=o>.02}this.met.opacity=.65+.35*Math.sin(n*3.2),this.skm.opacity=.6+.4*Math.sin(n*6);for(let s in this.bramy)for(let[r,a]of this.bramy[s].l.entries()){let o=e.bramy[s];e.dociska&&(a.rotation.z=e.dociska[s]?.012*Math.sin(this.cz*47+r*2):0),this.bramy[s].p&&(this.bramy[s].p.opacity=e.dociska[s]?.5+.15*Math.sin(this.cz*30):.2+.22*o),this.bramy[s].m.emissiveIntensity=e.dociska?.[s]?1.1+.5*Math.sin(this.cz*30):.35,a.position.y=dn/2-o*(dn+.1),a.visible=o<.99}for(let s of this.klucze){let r=e.trzyma[s.z]||e.dzwony[s.z];if(s.q.userData.plyn){let a=s.q.userData.plyn,o=a.userData,l=e.wlane[s.z]/e.prog[s.z];o.ile+=(l-o.ile)*Math.min(1,t*7);let c=-za*.92*(1-o.ile)+.02*o.ile,h=Tp(o.R,Math.min(0,c))+.02*o.ile;a.visible=o.ile>.02,a.position.y=c,a.scale.set(h,.4+.9*o.ile,h)}s.bl+=((r?1:0)-s.bl)*Math.min(1,t*8),s.m.emissiveIntensity=.3+1.1*s.bl+.12*Math.sin(n*4)*(1-s.bl),s.q.userData.palak?(s.q.userData.palak.position.z=-.08-.16*s.bl,s.q.userData.palak.rotation.z=.5*s.bl,s.m.emissive.setHex(r?3532410:12033023),s.m.color.setHex(r?3532410:12033023)):s.q.userData.plyn||(s.q.rotation.z=r?Math.sin(n*18)*.1*Math.max(0,1-(s.t=(s.t||0)+t)):0)}for(let[s,r,a]of this.row){let o=s.ile*r.length;r.forEach(([d,f],g)=>{let y=Math.min(1,o-g);d.visible=f.visible=y>.01,d.visible&&(d.scale.x=y)});let l=Math.min(r.length-1,Math.floor(o)),[,,c,h]=r[l],u=Math.min(1,o-l);a.visible=o>.02&&s.ile<1,a.position.set(this.g.x0+c[0]+(h[0]-c[0])*u,.02,c[1]+(h[1]-c[1])*u)}for(let[s,r,a]of this.pier){let o=e.naMecie[s];a.color.setHex(o?10354640:5214080),r.scale.setScalar(o?1.12:1+.05*Math.sin(n*3))}for(let[s,r]of this.linie)r.opacity+=((e.trzyma[s]?1:.4)-r.opacity)*Math.min(1,t*8);for(let[s,r]of this.wiszace)e.dzwony[s]&&r.scale.multiplyScalar(Math.max(0,1-t*5));for(let[s,r,a]of this.pek)a.visible=e.map[r][s]==="X";this.ka.forEach((s,r)=>{s.s>0&&(s.vy-=17*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.a+=t*6,s.y<.08&&e.pole(s.x,s.z)!==" "&&(s.y=.08,s.vy*=-.3,s.vx*=.7,s.vz*=.7),s.s-=t*.8),this.gr.setMatrixAt(r,yp.compose(Mp.set(s.x,s.y,s.z),_p.setFromAxisAngle(vp,s.a),Sp.setScalar(Math.max(1e-4,Math.min(1,s.s*2)))))}),this.gr.instanceMatrix.needsUpdate=!0,this.rz.forEach(([s,r],a)=>{r.visible=s.brak<=0,r.userData.krag.visible=r.visible,r.position.set(s.x,(s.co==="*"?.22:.5)+.05*Math.sin(n*3+a),s.z),s.co!=="*"&&(r.rotation.y=Math.sin(n*1.6)*.7,r.rotation.x=-.5)})}usun(){this.o.removeFromParent(),this.o.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.map?.dispose(),t.material.dispose()),t.dispose?.()})}};var Ji=.34,Ap=(i,t,e)=>i<t?t:i>e?e:i,Nv=.72,Ep=.06,kv=.3,fc=.4,Uv=.16,hr=[0,.035,.09,.18,.31,.47,.65,.83,1],pc=3,mc=class{constructor(t){Object.assign(this,{id:t,t:0,q:.02,v:0,pek:0,ziemia:!1,polyk:0,nic:Array.from({length:Ee},()=>[0,0,0,.02,.02]),dol:null,x:0,y:0,z:0,wraca:!0})}ustaw(t,e,n,s,r){Object.assign(this,{p:t,k:e,dx:n,dz:s,mur:r,L:t[1]-e[1],dal:(e[0]-t[0])*n+(e[2]-t[2])*s})}get q1(){return this.ziemia}krok(t){this.t+=t,this.pek>0&&(this.pek+=t);let e=Math.min(.95,this.L*.55);this.ziemia?this.tz+=t:(this.v=this.q<e?.45+1.3*this.q/e:this.v+15*t,this.pek>0&&this.q<e*.6||(this.q=Math.min(this.L,this.q+this.v*t)),this.q>=this.L&&(this.ziemia=!0,this.tz=0)),this.pek>0&&!this.dol&&(this.dol=hr.map(r=>({d:r*this.q,v:this.v*r})),this.cofa=this.q<e*.6);let n=hn((this.q-e*.8)/(this.L*.35)),s=this.pek/.5;for(let r=0;r<Ee;r++){let a=hr[r]*this.q,o=hr[r],l=(hr[Math.min(Ee-1,r+1)]-hr[Math.max(0,r-1)])/2*this.q,c=(.19-.15*Math.pow(o,.4))*(this.ziemia?1-.25*Math.min(1,this.tz*1.5):1);r===Ee-1&&(c=this.ziemia?.1+.05*Math.max(0,1-this.tz*5):.09+.13*Math.min(1,this.q/e)),r===Ee-2&&!this.ziemia&&(c=Math.max(c,.11*Math.min(1,this.q/e)));let h=Math.max(c,l*.92);if(this.ziemia){let y=Math.abs(o-this.polyk);c+=.05*Math.exp(-y*y*60)}if(this.dol){let y=this.dol[r];if(this.cofa||r<=pc){let p=Math.exp(-s*5)*Math.cos(s*7);y.d=hr[r]*this.q0()*p,a=Math.max(-.02,y.d),c*=r===pc&&!this.cofa?.55+.6*Math.min(1,s*3):1,c*=1-hn((s-.55)/.45),h=Math.max(c,Math.min(h,.1+a*.3,c*2.5))}else{y.v+=17*t,y.d=Math.min(this.L,y.d+y.v*t),a=y.d;let p=Math.min(1,this.pek/.16);c=r===pc+1?.03+.03*p:c*(1+.25*p),h=Math.max(c,h*(1-.45*p)),a>=this.L-.01&&(c*=Math.max(.1,1-(y.t=(y.t||0)+t)*6),h=c*.7)}}let u=hn(a/.22),d=-.12+(this.mur+.12)*u+(this.dal-this.mur)*n*hn((a-.25)/Math.max(.3,this.L-.25)),f=n*.018*Math.sin(this.t*4+o*5)*o,g=this.nic[r];g[0]=this.p[0]+this.dx*d+this.dz*f,g[1]=this.p[1]-a+.05*(1-u),g[2]=this.p[2]+this.dz*d+this.dx*f,g[3]=Math.max(.008,c),g[4]=Math.max(.008,h)}[this.x,this.y,this.z]=this.p}q0(){return this.q}get doszla(){return this.dol&&!this.cofa&&this.dol[Ee-1].d>=this.L-.01}get koniec(){return this.pek>.5&&(this.cofa||this.dol?.every((t,e)=>e<=pc||(t.t||0)>.15))}},gc=class extends qi{constructor(t){super(t),this.pietra=!0,this.wys=ne[t].wys.map(e=>[...e].map(n=>n==="#"?99:+n*ne[t].pietro)),this.spada=[],this.nitki=[],this.nrN=1e6,this.kr[0].y=this.h(this.pkt.x,this.pkt.z);for(let e of this.kr[0].p)e.b=this.kr[0].y;for(let e in this.poj)this.poj[e].y=this.h(this.poj[e].x,this.poj[e].z);this.rura=null,this.map.forEach((e,n)=>e.forEach((s,r)=>{s==="R"&&(this.rura={x:this.x0+r,z:n})})),this.start={...this.pkt},this.wsyp=0,this.zerkaj=0}hij(t,e){return this.znak(t,e)==="#"?99:this.wys[e]?.[t]??99}h(t,e){return this.hij(Math.round(t-this.x0),Math.round(e))}namierz(){this.cel=null}mur(t,e,n){let s=this.znak(t,e);return this.hij(t,e)>n+.2||s in this.bramy&&this.bramy[s]<.6}zderz3(t,e,n){let s=Math.round(t.x-this.x0),r=Math.round(t.z);for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let l=s+a,c=r+o;if(!this.mur(l,c,n)||a&&o&&(this.mur(l,r,n)||this.mur(s,c,n)))continue;let h=this.x0+l,u=Ap(t.x,h-.5,h+.5),d=Ap(t.z,c-.5,c+.5),f=t.x-u,g=t.z-d,y=Math.hypot(f,g);if(y>=e||y<1e-7)continue;let p=f/y,m=g/y,v=-(t.vx*p+t.vz*m);t.x+=p*(e-y),t.z+=m*(e-y),v>0&&(t.vx+=p*v,t.vz+=m*v)}}doKrawedzi(){let t=this.wyb,e=Math.round(t.x-this.x0),n=Math.round(t.z),s=this.hij(e,n),r=9;if(t.y>s+.3)return 0;for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]])for(let l=1;l<3;l++){let c=this.hij(e+a*l,n+o*l);if(c>50)break;if(c<s-.5){r=Math.min(r,l-.5-((t.x-this.x0-e)*a+(t.z-n)*o));break}}return r}krawedz(t){let e=Math.round(t.x-this.x0),n=Math.round(t.z),s=this.hij(e,n),r=null;for(let[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){if(this.znak(e+a,n+o)==="#"||this.hij(e+a,n+o)>s-.5)continue;let l=.5-((t.x-this.x0-e)*a+(t.z-n)*o);l<Nv&&(!r||l<r.d)&&(r={d:l,dx:a,dz:o,h:s,hd:this.hij(e+a,n+o),i:e+a,j:n+o})}return r}krok3(t,e,n){let s=Ql,r=t===this.wyb,a=Math.min(1,Math.hypot(e.x,e.z)),o=this.h(t.x,t.z),l=t.y<=o+.02&&t.vy<=0;if(t.t+=s,t.w+=(t.m-t.w)*(1-Math.exp(-s*7)),t.lip=null,t.leci||t.wraca){let M=this.wyb,_=M.x-t.x,E=M.z-t.z,S=Math.hypot(_,E)||1;t.leci=!0,t.vx+=(_/S*11-t.vx)*s*9,t.vz+=(E/S*11-t.vz)*s*9,t.vy=(Math.min(1.1,S*.6)+M.y-t.y)*8}else if(r&&a>.12){let M=e.x/a,_=e.z/a,E=l?9:5,S=eu(t.m)*(l?1:.32);t.vx+=(M*S*a-t.vx)*(1-Math.exp(-s*E)),t.vz+=(_*S*a-t.vz)*(1-Math.exp(-s*E)),t.wlasny=!0}else if(l){let M=r&&this.krawedz(t);if(M){let _=(M.d-Ep)*7,E=Math.exp(-s*10);t.vx=M.dx?M.dx*_:t.vx*E,t.vz=M.dz?M.dz*_:t.vz*E,M.d<Ep+.09&&(t.lip=M)}else{let _=Math.exp(-s*6);t.vx*=_,t.vz*=_}}if(t.x+=t.vx*s,t.z+=t.vz*s,!t.leci){this.zderz3(t,zn(t.m),t.y);for(let M in this.poj){let _=this.poj[M],E=this.promienMisy(M)+zn(t.m)*.8,S=t.x-_.x,x=t.z-_.z,b=Math.hypot(S,x)||.01;if(b<E&&t.y<_.y+Ji){t.spadal&&r&&this.wlej(M,t,n),t.x=_.x+S/b*E,t.z=_.z+x/b*E;let I=t.vx*S/b+t.vz*x/b;I<0&&(t.vx-=I*S/b,t.vz-=I*x/b)}}}let c=this.h(t.x,t.z);if(t.leci||(t.vy-=19*s),t.y+=t.vy*s,!t.leci&&t.y>c+.25&&(t.spadal=!0),!t.leci&&t.y<=c){if(t.vy<-3){n.push("plask");for(let M of t.p)M.vb=-2;t.plask=.35}t.y=c,t.vy=0,t.spadal=!1}let h=Math.hypot(t.vx,t.vz),u=r&&a>.12?e.x:t.lip?t.lip.dx:t.vx,d=r&&a>.12?e.z:t.lip?t.lip.dz:t.vz;if(h>.4||t.lip||r&&a>.12){let M=Math.atan2(d,u)-t.a;t.a+=Math.atan2(Math.sin(M),Math.cos(M))*(1-Math.exp(-s*11))}t.plask=Math.max(0,(t.plask||0)-s),t.drga=Math.max(0,(t.drga||0)-s);let f=t.drga*.5*Math.sin(t.drga*34),g=Math.cos(t.a),y=Math.sin(t.a),p=Ue(t.w),m=(1+Math.min(.55,h*.035))*(1+t.plask*1.4*Math.cos(t.plask*9-3.6))*(1+f),v=t.lip?Math.min(1,this.wsyp/.3):0;for(let M=0;M<Ee;M++){let _=t.p[M],E=di[M],S=E[0]*p*m+(E[0]>.1?.16*v:0),x=E[1]*p*(1+t.plask*.9)*(1-f)*(1+.05*Math.sin(t.t*2.1+M*1.7)),b=E[4],I=1.15*Math.sqrt(b),R=t.x+g*S-y*x,z=t.z+y*S+g*x,D=Math.min(1,.45+h*.035);_.vx+=(b*(R-_.x)-I*(_.vx-t.vx*D))*s,_.vz+=(b*(z-_.z)-I*(_.vz-t.vz*D))*s,_.x+=_.vx*s,_.z+=_.vz*s,t.leci||this.zderz3(_,Math.min(E[3]*p,.2)*.7,t.y);let L=this.h(_.x,_.z),P=L<t.y-.3,U=t.y-(P&&t.lip?.16*v*(M===7?1.7:1):0);_.vb+=(b*(U-_.b)-I*(_.vb-t.vy*.8))*s,_.b+=_.vb*s;let W=P||L>50?t.lip?U-.1:t.y-.3:Math.min(L,t.y);_.b<W&&(_.b=W,_.vb=0),_.g=0,_.q=0}}get suma(){return super.suma+(this.nitki||[]).reduce((t,e)=>t+(e.niesie||0),0)}promienMisy(t){return Math.max(.24,.5*Ue(this.prog[t]))}wlej(t,e,n){let s=Math.min(this.prog[t]-this.wlane[t],e.m-1);s>0&&(this.wlane[t]+=s,e.m-=s,this.wolne[t]=!0,n.push("plyta"))}lej(t,e,n,s,r,a=0){let o=this.znak(t,e),l=this.x0+t,c=e,h=this.hij(t,e),u=t+n.dx,d=e+n.dz;if(o in this.poj){if(this.wlane[o]<this.prog[o])return this.wlane[o]+=s,s&&(r.push("plyta"),this.wolne[o]=!0),[];if(a<4&&this.znak(u,d)!=="#"&&this.hij(u,d)<h-.5)return[{x:l,z:c,i:u,j:d,h,hd:this.hij(u,d),dx:n.dx,dz:n.dz,misa:o},...this.lej(u,d,n,s,r,a+1)]}let f=l-n.dx*.12+(o in this.poj?n.dx*.8:0),g=c-n.dz*.12+(o in this.poj?n.dz*.8:0);if(s){let y=this.kr.find(p=>p!==this.wyb&&!p.wraca&&Math.abs(p.y-h)<.3&&Math.hypot(p.x-f,p.z-g)<.8);if(y)y.m+=s;else{let p=new un(f,g,s,Math.atan2(n.dz,n.dx));p.y=h,p.w=.1,p.zal=1;for(let m of p.p)m.b=h;this.kr.push(p)}}return[]}nitka(t,e,...n){let s=this.nitki.find(r=>r.klucz===t&&!r.pek);return s||(s=new e(this.nrN++),s.klucz=t,this.nitki.push(s)),s.zywa=!0,s.ustaw(...n),s.krok(1/qt),s}plusk(t,e){let n=this.x0+t,s=this.kr.find(r=>r!==this.wyb&&Math.hypot(r.x-n,r.z-e)<.9);if(s){s.plask=.4;for(let r of s.p)r.vb=-1.2}}odplyw(t){let e=this.wyb;e.m=this.suma,this.kr=[e];for(let a of this.nitki)a.niesie=0;for(let a in this.wlane)this.wlane[a]=0;for(let a of this.nitki)a.pek||=.01;let n=this.start.x-e.x,s=this.h(this.start.x,this.start.z)+2.2,r=this.start.z-e.z;for(let a of e.p)a.x+=n,a.z+=r,a.b+=s-e.y,a.vb=a.vx=a.vz=0;e.x+=n,e.z+=r,e.y=s,e.vx=e.vz=e.vy=0,e.w=.6,e.id=this.nrN++,t.push("portal")}oproznij(t){let e=this.kr.length;if(!super.oproznij(t))return!1;let n=this.kr[e];n.y=this.poj[t].y+Ji;for(let s of n.p)s.b=n.y;return!0}takt(t){let e=[];if(this.meta)return e;this.k++;let n=this.wyb,s=Math.hypot(t.x,t.z);for(let a of[...this.kr])for(let o=0;o<ji;o++)this.krok3(a,a===n?t:{x:0,z:0},e);for(let a of this.nitki)a.zywa=!1;let r=s<=.12&&n.lip;if(r&&n.m>1){if(this.wsyp+=1/qt,this.wsyp>kv){let a=this.znak(r.i,r.j)in this.poj,o=[r.dx?this.x0+r.i-r.dx*.1:n.x,r.hd+(a?.12:.04),r.dz?r.j-r.dz*.1:n.z],l=this.nitka("g",mc,[n.x+r.dx*r.d,r.h+.02,n.z+r.dz*r.d],o,r.dx,r.dz,.13);if(l.gdzie=r,l.q1){let u=(Math.abs(r.dx?n.z-r.j:n.x-this.x0-r.i)<(a?.5:9)?this.lej(r.i,r.j,r,0,e):[]).map((d,f)=>{let g=this.promienMisy(d.misa);return this.nitka("k"+f,mc,[d.x+d.dx*g,d.h+Ji,d.z+d.dz*g],[this.x0+d.i-d.dx*.1,d.hd+(this.znak(d.i,d.j)in this.poj?.12:.04),d.j-d.dz*.1],d.dx,d.dz,.5-g+.13)});if(u.every(d=>d.q1)){this.porcja===void 0&&(this.porcja=fc),this.porcja+=1/qt,l.por=this.porcja;for(let d of[l,...u])d.polyk=this.porcja/fc*1.2-.1;this.porcja>=fc&&(this.porcja=l.por=0,l.dala=!0,n.m--,this.lej(r.i,r.j,r,1,e),this.plusk(r.i,r.j),e.push("kap"))}}}}else this.wsyp=0,this.porcja=void 0;if(s<=.12&&!r)for(let a in this.poj){let o=this.poj[a],l=Math.hypot(n.x-o.x,n.z-o.z);if(this.wlane[a]&&Math.abs(n.y-o.y)<.3&&l<this.promienMisy(a)+zn(n.m)+.45){this.bierz=(this.bierz||0)+1/qt,this.bierz>.35&&this.nitka("m"+a,rr,[o.x,o.y+Ji*.7,o.z],[n.x,n.y+.25*Ue(n.m),n.z]).q1&&this.k%Math.round(Uv*qt)===0&&(this.wlane[a]--,n.m++,e.push("kap"));break}else this.bierz=0}else this.bierz=0;for(let a of this.nitki)if(!a.zywa){if(a.pek)a.krok(1/qt);else{if(a.pek=.001,a.klucz==="g"){for(let o of n.p)o.vx-=a.dx*2.6,o.vz-=a.dz*2.6,o.vb+=.8;n.drga=.5}a.krok(1/qt),a.klucz==="g"&&!a.cofa&&(!a.dala||a.por>fc/2)&&n.m>1&&(n.m--,a.niesie=1)}a.niesie&&a.doszla&&(this.lej(a.gdzie.i,a.gdzie.j,a.gdzie,a.niesie,e),a.niesie=0,this.plusk(a.gdzie.i,a.gdzie.j),e.push("kap"))}this.nitki=this.nitki.filter(a=>!a.koniec||a.niesie);for(let a of[...this.kr])a!==n&&Math.hypot(a.x-n.x,a.z-n.z)<(Ue(a.m)+Ue(n.m))*.42+(a.leci?.15:0)&&Math.abs(a.y-n.y)<.6&&(this.sklej(n,a),e.push("sklejone"));for(let a of this.duchy.filter(o=>!o.nic)){a.znika-=1/qt;for(let o of a.p)o.x+=(a.do.x-o.x)*.3,o.z+=(a.do.z-o.z)*.3,o.b+=(a.do.y-o.b)*.3;a.x+=(a.do.x-a.x)*.35,a.z+=(a.do.z-a.z)*.35,a.y=a.do.y}this.duchy=[...this.duchy.filter(a=>!a.nic&&a.znika>0),...this.nitki];for(let a in this.poj)this.trzyma[a]=this.wlane[a]>=this.prog[a],this.brama({a:"A",b:"B",d:"C"}[a[0]],this.trzyma[a]);return this.rura&&n.y<this.h(this.rura.x,this.rura.z)+.1&&Math.hypot(n.x-this.rura.x,n.z-this.rura.z)<.45&&this.odplyw(e),this.pole(n.x,n.z)==="M"&&(this.meta=!0,e.push("meta")),e}};var Rp=[2767464,5007020,7112908,8823522],Fv=[2765652,3753326,4609157,5398938],Ov=1451087,xc=class{constructor(t,e){this.mury=[],this.g=e,this.o=new Pe,t.add(this.o),this.cz=0;let{W:n,H:s,x0:r}=e,a=new Se(1,1,1),o=new ge,l=(v,M,_,E,S,x,b)=>{let I=new Et(a,b);return I.position.set(v,M,_),I.scale.set(E,S,x),I.castShadow=I.receiveShadow=!0,this.o.add(I),I},c=[[],[],[],[]];for(let v=0;v<s;v++)for(let M=0;M<n;M++){let _=e.hij(M,v);_<50&&c[Math.round(_/ne[e.tor].pietro)].push([M,v,_])}c.forEach((v,M)=>{if(!v.length)return;let _=te(Fv[M],{roughness:.8}),E=te(16777215,{roughness:.6}),S=new Mi(a,[_,_,E,_,_,_],v.length),x=new Wt;v.forEach(([b,I,R],z)=>{S.setMatrixAt(z,o.makeScale(1,R+.8,1).setPosition(r+b,(R-.8)/2,I)),S.setColorAt(z,x.setHex(((b+I)%2,Rp[M])).multiplyScalar((b+I)%2?1:.9))}),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,this.o.add(S)});let h=te(Ov,{roughness:.8}),u=(v,M)=>{let _=0;for(let E=-1;E<2;E++)for(let S=-1;S<2;S++){let x=v+E<0||v+E>=n||M+S<0||M+S>=s?99:e.hij(v+E,M+S);x<50&&(_=Math.max(_,x))}return _};for(let v=0;v<s;v++)for(let M=0;M<n;M++)if(e.hij(M,v)>50){let _=u(M,v)+.32,E=l(r+M,(_-.8)/2,v,1,_+.8,1,h);this.mury.push([E,M===0?-1:M===n-1?1:0,v===0?-1:v===s-1?1:0])}let d=Ge(15332095,{opacity:.9}),f=(v,M,_,E,S=1)=>{let x=new Et(new ln(S,.075).rotateX(-Math.PI/2),d);x.position.set(v,M,_),x.rotation.y=E,this.o.add(x)};for(let v of c)for(let[M,_,E]of v)for(let[S,x]of[[1,0],[-1,0],[0,1],[0,-1]])e.hij(M+S,_+x)<E-.5&&f(r+M+S*.46,E+.012,_+x*.46,S?Math.PI/2:0);let g=document.createElement("canvas");g.width=g.height=64;let y=g.getContext("2d");for(let v=0;v<4;v++)for(let M=0;M<4;M++)y.fillStyle=(v+M)%2?"#ffffff":"#0d1630",y.fillRect(v*16,M*16,16,16);let p=new Si(g);p.colorSpace=Ye;let m=te(16777215,{map:p});if(this.bramy={},this.misy=[],e.map.forEach((v,M)=>v.forEach((_,E)=>{let S=r+E,x=e.hij(E,M);if(_==="M"){let b=new Et(new ln(1,1).rotateX(-Math.PI/2),m);b.position.set(S,x+.008,M),b.receiveShadow=!0,this.o.add(b);let I=this.flaga=new Pe;I.position.set(S+.9,x,M);let R=new Et(new on(.045,.045,1.9,10),te(14674175));R.position.y=.95,R.castShadow=!0;let z=new Et(new ln(.95,.6),new Je({map:p,side:_n}));z.position.set(.5,1.58,0),I.add(R,z),this.o.add(I)}if(_ in e.bramy&&_ in Ri){let b=this.bramy[_]||={m:te(Ri[_],{roughness:.3,emissive:Ri[_],emissiveIntensity:.35}),l:[]};b.l.push([l(S,x+.5,M,e.znak(E,M-1)===_||e.znak(E,M+1)===_?.3:1,1,e.znak(E,M-1)===_||e.znak(E,M+1)===_?1:.3,b.m),x])}if(_ in e.poj){let b=Ri[{a:"A",b:"B",d:"C"}[_[0]]],I=e.promienMisy(_),R=te(b,{emissive:b,emissiveIntensity:.3,roughness:.35,side:_n}),z=new Pe;z.position.set(S,x,M);let D=new Et(new on(I+.05,I*.8,Ji,40,1,!0),R),L=new Et(new Rn(I+.05,.045,12,44).rotateX(Math.PI/2),R),P=new Et(new An(I*.82,36).rotateX(-Math.PI/2),te(461596)),U=new Et(new vn(1,36,14,0,6.3,0,Math.PI/2),te(14871547,{metalness:1,roughness:.14,emissive:b,emissiveIntensity:.12}));L.position.y=Ji,P.position.y=.015,D.castShadow=L.castShadow=!0,z.add(D,L,P,U),this.o.add(z),this.misy.push({z:_,m:R,pl:U,R:I,v:0})}if(_==="R"){let b=this.rura=new Pe;b.position.set(S,x,M);let I=new Et(new An(.42,36).rotateX(-Math.PI/2),new Je({color:197901})),R=new Et(new Rn(.44,.06,12,40).rotateX(Math.PI/2),te(6283519,{emissive:1740992}));I.position.y=.012,R.position.y=.04,b.add(I,R);for(let z=0;z<3;z++){let D=new Et(new Ke(.26,.32,24,1,0,1.5).rotateX(-Math.PI/2),Ge(6283519));D.position.y=.02,D.rotation.y=z*2.1,b.add(D)}this.o.add(b)}})),e.rura){let v=e.h(e.start.x,e.start.z),M=new Et(new Ke(.46,.53,40).rotateX(-Math.PI/2),Ge(6283519,{opacity:.7}));M.position.set(e.start.x,v+.015,e.start.z),this.o.add(M)}this.fb=[r-.5,-.5,n,s]}patrz(t){let e=Math.sin(t),n=Math.cos(t);for(let[s,r,a]of this.mury)s.visible=r*e<.3&&a*n<.3;this.flaga&&(this.flaga.rotation.y=t)}bum(){}gruz(){}rusz(t){let e=this.g,n=this.cz+=t;for(let s in this.bramy)for(let[r,a]of this.bramy[s].l){let o=e.bramy[s];r.position.y=a+.5-o*1.06,r.visible=o<.99}for(let s of this.misy){let r=e.wlane[s.z]/e.prog[s.z];s.v+=(r-s.v)*Math.min(1,t*7);let a=s.R*(.8+.2*s.v);s.pl.visible=s.v>.02,s.pl.position.y=.02+(Ji-.05)*s.v,s.pl.scale.set(a,.05+.05*s.v,a),s.m.emissiveIntensity=r>=1?1.1:.25+.1*Math.sin(n*4)}if(this.rura)for(let s of this.rura.children.slice(2))s.rotation.y-=t*4}usun(){this.o.removeFromParent(),this.o.traverse(t=>{if(t.geometry?.dispose(),t.material)for(let e of[t.material].flat())e.map?.dispose(),e.dispose();t.dispose?.()})}};var ht=i=>document.getElementById(i),be=Ee*5,Ki=(i,t,e)=>i<t?t:i>e?e:i,xr=document.body.classList,Qn=new ql({canvas:ht("gl"),antialias:!0,powerPreference:"high-performance"});Qn.shadowMap.enabled=!0;Qn.shadowMap.type=fs;Qn.toneMapping=ua;Qn.toneMappingExposure=1.15;var Ii=new Ur;Ii.background=new Wt(461596);var tn=new mn(36,1,2,70);Ii.add(new oa(11059455,2760760,1.5));var fi=new ca(14674175,2.6);fi.castShadow=!0;fi.shadow.mapSize.set(1024,1024);Object.assign(fi.shadow.camera,{left:-9,right:9,top:11,bottom:-11,near:1,far:30});fi.shadow.radius=3;fi.shadow.bias=-.001;Ii.add(fi,fi.target);var Pp=new yn(384,1024,{type:In}),pr=new ds(-1,1,1,-1,.1,30);pr.up.set(0,0,-1);var Mu=new uc(Ii,Pp.texture),ws=(i,t,e={})=>{let n=new Et(i,new Je({color:t,transparent:!0,depthWrite:!1,...e}));return n.visible=!1,Ii.add(n),n},Bv=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(34,64,4,60,64,60);return e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.45,"rgba(255,255,255,.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Si(i)})(),Ip=Array.from({length:Qe},()=>ws(new ln(1.9,1.35).rotateX(-Math.PI/2),16777215,{map:Bv,blending:ha})),mr=ws(new An(1,40).rotateX(-Math.PI/2),10847999,{depthTest:!1,opacity:.8}),ka=ws(new Ke(.52,.62,44).rotateX(-Math.PI/2),16758087,{depthTest:!1}),zp=Array.from({length:3},()=>[ws(new An(1,32).rotateX(-Math.PI/2),10124287,{opacity:.75}),...Array.from({length:7},()=>ws(new ln(1,.07).translate(.5,0,0).rotateX(-Math.PI/2),12166399,{opacity:.8}))]),Lp=["h","t","f","y"].map(i=>[i,ws(new Ke(.62,.72,40).rotateX(-Math.PI/2),pu[i])]);mr.renderOrder=ka.renderOrder=5;var gu=0,st,fn,Su=new Map,Fa=new Map,Ua=0,Re="menu",Dp=0;var gr=0,xu=0,$n=new B,Bn=new B,Mc=()=>{Su=Fa,Fa=new Map([...st.kr,...st.duchy].map(i=>[i.id,Kf(i)]))},ts={czytaj(i){try{return+localStorage.getItem("rtec-tor-"+i)||0}catch{return 0}},pisz(i,t){try{localStorage.setItem("rtec-tor-"+i,t)}catch{}}},Sn=i=>{if(Re!=="scenka")try{navigator.vibrate?.(i)}catch{}},Cp=()=>{};function bu(i){fn?.usun();let t=ne[i].pietra;st=t?new gc(i):ne[i].oo?new ic(i):new qi(i),gu=0,fn=t?new xc(Ii,st):new dc(Ii,st),Np()}function Np(){let i=!!st.pietra;ht("film").hidden=!st.oo,ht("akcje").hidden=!!i,ht("dziel").hidden=st.bliska,ht("strzal").hidden=!!st.oo,ht("oo").hidden=!st.oo,i&&(fr.set(0,2,(st.H-1)/2),dr=0,vc=!1),Hp(Qi),Ua=Dp=0,Su=new Map,Fa=new Map,Mc(),Mc(),Ac(),$n.set(st.wyb.x*.5,0,st.wyb.z-2),Mu.fb.set(...fn.fb);let[t,e,n,s]=fn.fb;Object.assign(pr,{left:-n/2,right:n/2,top:s/2,bottom:-s/2}),pr.updateProjectionMatrix(),pr.position.set(t+n/2,12,e+s/2),pr.lookAt(t+n/2,0,e+s/2),gr=1}var $i=new Ra(0,1);function yr(i){$i=new Ra(i,$i.tor===i?$i.proba+1:1),bu(i),fp(st,$i),ht("pomin").hidden=!0,bn("gra")}var Lt=null,Sc=matchMedia("(hover:hover) and (pointer:fine)");function bc(i){let t=ru(i).filter(e=>!ts.czytaj("scenka-"+e.id));t.length?kp(t,()=>yr(i)):yr(i)}function kp(i,t){Lt={lista:i,koniec:t,n:-1},ht("pBary").replaceChildren(...i.map(()=>{let e=document.createElement("i");return e.append(document.createElement("b")),e})),ht("palec").hidden=Sc.matches,ht("kursor").hidden=!Sc.matches,bn("scenka"),wc()}function Gv(){let i={g:st,sw:fn,zapis:$i};fn.o.visible=!1,fn=null,kp(tp(i.g.tor),()=>{fn.usun(),{g:st,sw:fn,zapis:$i}=i,fn.o.visible=!0,Np(),bn("gra")})}function wc(i=!1){if(Lt.n++,Lt.n>=Lt.lista.length){if(!i)return wu();Lt.n=0,Lt.raz=!0}ht("pGraj").classList.toggle("gotowe",!!Lt.raz||Lt.lista.length===1);let t=Lt.lista[Lt.n];bu(t.nr),ht("klawisze").hidden=!Sc.matches||!t.klawisze,Lt.na=null,Object.assign(Lt,{gen:t.graj(st),k:0,dl:t.dl||480,cel:"joy",dotyk:!1,we:{x:0,z:0}})}function wu(){for(let t of Lt.lista)ts.pisz("scenka-"+t.id,1);let i=Lt.koniec;Lt=null,ht("joy").hidden=!0,i()}function Vv(){let i=Lt.gen.next();if(i.done)return Lt.lista[Lt.n].dl=Lt.k,null;Lt.k++;let t=i.value;return Lt.we=t.we,Lt.dotyk=!!t.dotyk,t.cel&&(Lt.cel=t.cel),t.na?Lt.na=t.na:t.dotyk&&Lt.cel==="joy"&&(Lt.na=[st.wyb.x+t.we.x*2,st.wyb.z+t.we.z*2]),t.we}function Hv(i){[...ht("pBary").children].forEach((u,d)=>{u.firstChild.style.transform=`scaleX(${d<Lt.n?1:d>Lt.n?0:Math.min(1,Lt.k/Lt.dl)})`});let t=Lt.cel==="oo",{x:e,z:n}=Lt.we;if(ht("oo").classList.toggle("on",t&&Lt.dotyk),Sc.matches){let u={g:n<-.2,d:n>.2,l:e<-.2,p:e>.2};for(let f in u)ht("k"+f).classList.toggle("on",!!st.klaw&&Lt.dotyk&&!t&&u[f]);ht("ks").classList.toggle("on",t&&Lt.dotyk);let d=ht("kursor");if(d.classList.toggle("l",Lt.dotyk&&!t&&!st.klaw),d.classList.toggle("p",Lt.dotyk&&t),!st.klaw){let[f,g]=vr(...Lt.na?[Lt.na[0],0,Lt.na[1]]:[st.wyb.x+1,0,st.wyb.z+.6]),y=1-Math.exp(-i*12);Lt.mx=Lt.mx===void 0?f:Lt.mx+(f-Lt.mx)*y,Lt.my=Lt.my===void 0?g:Lt.my+(g-Lt.my)*y}d.style.opacity=st.klaw?0:1,d.style.transform=`translate(${Lt.mx??0}px,${Lt.my??0}px)`;return}let s=ht("oo").getBoundingClientRect(),r=xr.contains("prawa")?innerWidth*.3:innerWidth*.68,a=innerHeight-150,o=t?s.x+s.width/2:r+e*_r,l=t?s.y+s.height/2:a+n*_r,c=1-Math.exp(-i*(Lt.dotyk&&!t?26:11));Lt.px=Lt.px===void 0?o:Lt.px+(o-Lt.px)*c,Lt.py=Lt.py===void 0?l:Lt.py+(l-Lt.py)*c,Lt.ps=(Lt.ps??1.12)+((Lt.dotyk?.94:1.12)-(Lt.ps??1.12))*(1-Math.exp(-i*22)),ht("palec").style.transform=`translate(${Lt.px}px,${Lt.py}px) scale(${Lt.ps})`;let h=Lt.dotyk&&!t;ht("joy").hidden=!h,h&&(ht("joy").style.transform=`translate(${r}px,${a}px)`,ht("galka").style.transform=`translate(${Lt.px-r}px,${Lt.py-a}px)`)}function bn(i){Re==="wynik"&&i!=="wynik"&&i!=="uwagi"&&Op(),Re=i,xr.remove("menu","gra","wynik","uwagi","scenka","witaj"),ht("oo").classList.remove("on"),xr.add(i),Ac(),i==="menu"&&Xv()}function Up(i){xr.toggle("prawa",i),ht("strona").textContent=`Przyciski: po ${i?"prawej":"lewej"}`,ts.pisz("strona",i?1:0)}var Wv='<svg viewBox="0 0 32 36"><path class="p" d="M9 17v-6a7 7 0 0 1 14 0v6" fill="none" stroke="currentColor" stroke-width="4"/><rect x="4" y="16" width="24" height="18" rx="4" fill="currentColor"/><circle cx="16" cy="25" r="3" fill="#070b1c"/></svg>';function Xv(){ht("wroc").hidden=!st||st.meta||!st.k;let i=(e,n,s)=>{let r=document.createElement("button"),a=ts.czytaj(ne[n].nazwa);return r.textContent=`${s}. ${e.nazwa}`,a&&(r.className="ok",r.setAttribute("aria-label",r.textContent+", przejechany")),r.onclick=()=>bc(n),r},t=(e,n)=>ht(e).replaceChildren(...ne.filter(n).map((s,r)=>i(s,ne.indexOf(s),r+1)));t("proba",e=>e.oo),ht("menu").scrollTop=0}var Fp=-1,Ci={};function qv(i){Ci={plansza:ne[st.tor].nazwa},ht("wTytul").textContent=i?"Pominięta":"Meta!";for(let t of document.querySelectorAll("#ocena button"))t.setAttribute("aria-pressed",!1)}function Op(){(Ci.trudnosc||Ci.fajna)&&mp(Ci.plansza,{trudnosc:Ci.trudnosc||"",fajna:Ci.fajna||""}),Ci={}}function Bp(i=!1){i||ts.pisz(ne[st.tor].nazwa,1),du(i?"pominieta":"meta"),qv(i);let t=s=>s.oo?5:s.seria?4:s.pietra?3:s.komora?1:s.tempo?2:0,e=ne.filter(s=>t(s)===t(ne[st.tor])),n=e[e.indexOf(ne[st.tor])+1];Fp=ne.indexOf(n),ht("wOpis").textContent=n?`Dalej: ${n.nazwa}`:"To była ostatnia plansza. Dzięki za testy!",ht("dalej").hidden=!n,bn("wynik")}var Gp=0;function jv(i){ht("dymek").textContent=i,ht("dymek").classList.add("on"),Gp=1.2}var yc={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Tc=new Set,_r=54,Gt={id:null,x:0,y:0,dx:0,dy:0,ruch:!1},de={r:"dziel",id:null,t:0,on:!1};function Ac(){Tc.clear(),Gt.id=de.id=null,Gt.mysz=!1,Gt.dx=Gt.dy=0,de.on=!1,ht("joy").hidden=!0;for(let i of["dziel","strzal"])ht(i).classList.remove("on")}var Ln=Math.PI/180,Vp=-90*Ln,Qi=ts.czytaj("widok"),_c=-45*Ln,Pi=-45*Ln,ur=Vp,La=13*Ln,dr=0,vc=!1,fr=new B,Da=22;function Hp(i){Qi=i,ts.pisz("widok",i),[0,1,2].forEach(t=>{ht("w"+t).classList.toggle("on",t===i),ht("w"+t).setAttribute("aria-pressed",t===i)}),ht("obrot").hidden=i!==1||!st?.pietra,ht("widoki").hidden=!st?.pietra}function Yv(i,t){if(Math.hypot(i,t)<.13)return{x:0,z:0};if(Qi===1)return{x:Math.cos(Pi)*i+Math.sin(Pi)*t,z:-Math.sin(Pi)*i+Math.cos(Pi)*t};if(Qi===2)return{x:-t,z:i};if(Math.abs(i)<.13)return{x:0,z:0};let e=st.wyb,n=0;for(let s in st.poj){let r=st.poj[s];Math.abs(r.y-e.y)<.3&&Math.abs(r.z-e.z)<1.15&&(r.z-e.z)*i>-.4&&(n=-.95)}return{x:Math.max(-1,Math.min(1,(n-e.x)*2.5)),z:n&&Math.abs(n-e.x)>.35?i*.35:i}}function Zv(i,t,e,n){let s=Math.max(...st.wys.flat().filter(g=>g<50)),r=(st.H-1)/2,a=(s+3.4)/e,o=Math.max(.2,(st.H-7)/2),l=Math.max(7.3/(e*t),a),c=s/2+.35,h=Vp,u=13*Ln,d=r+Math.max(-o,Math.min(o,(n.z-r)*.8));Qi===1?(_c+=(Pi-_c)*(1-Math.exp(-i*9)),h=_c,u=36*Ln,l=Math.max(9.6/(e*t),a),d=r):Qi===2&&(vc=st.doKrawedzi()<(vc?1.75:1.35)||st.nitki.length>0,dr+=((vc?1:0)-dr)*(1-Math.exp(-i*4)),u=(68-55*(dr*dr*(3-2*dr)))*Ln);let f=1-Math.exp(-i*7);ur=Qi===1?h:ur+(h-ur)*f,La+=(u-La)*(Qi===2?1:f),Da+=(l-Da)*f,fr.lerp(Bn.set(0,c,d),1-Math.exp(-i*5)),fn.patrz(ur),tn.position.set(fr.x+Da*Math.cos(La)*Math.sin(ur),fr.y+Da*Math.sin(La),fr.z+Da*Math.cos(La)*Math.cos(ur)),tn.lookAt(fr),tn.updateMatrixWorld(),$n.set(0,0,r)}var Oa=()=>{let i=Kv();return st?.pietra?Yv(i.x,i.z):i};function Jv(){if(Bn.set(Gt.x/innerWidth*2-1,1-Gt.y/innerHeight*2,.5).unproject(tn).sub(tn.position),Bn.y>-.001)return{x:0,z:0};let i=-tn.position.y/Bn.y,t=tn.position.x+Bn.x*i,e=tn.position.z+Bn.z*i,n=t-st.wyb.x,s=e-st.wyb.z,r=Math.hypot(n,s),a=r<.12?0:Math.min(1,r/1.2)/r;return Gt.kto!==st.wyb&&(Gt.kto=st.wyb,st.kr.length>1&&(Gt.guzik||st.kr.some(o=>o!==st.wyb&&Math.hypot(o.x-t,o.z-e)<1.5))&&Object.assign(Gt,{czeka:1/0,cx:Gt.x,cy:Gt.y})),Gt.guzik=!1,performance.now()<Gt.czeka&&Math.hypot(Gt.x-Gt.cx,Gt.y-Gt.cy)<24?{x:0,z:0}:(Gt.czeka=0,{x:n*a,z:s*a})}function Kv(){let i=0,t=0;for(let n of Tc)yc[n]&&(i+=yc[n][0],t+=yc[n][1]);return i||t?{x:i,z:t}:Gt.mysz?Jv():Math.hypot(Gt.dx,Gt.dy)>7?{x:Gt.dx/_r,z:Gt.dy/_r}:{x:0,z:0}}var Wp=()=>{let i=Oa();return de.on&&de.palec?de.kier??i:i};for(let i of[0,1,2])ht("w"+i).addEventListener("click",t=>{Hp(i),t.currentTarget.blur()});{let i=ht("obrot"),t=null,e=0,n=!1;i.addEventListener("pointerdown",r=>{t=r.clientX,e=Pi,n=!1,i.setPointerCapture(r.pointerId)}),i.addEventListener("pointermove",r=>{if(t===null)return;let a=r.clientX-t;Math.abs(a)>10&&(n=!0),n&&(Pi=e-a*.9*Ln)});let s=()=>{t!==null&&(t=null,Pi=n?Math.round((Pi-45*Ln)/(90*Ln))*90*Ln+45*Ln:e-90*Ln)};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}var Tu=["dziel","strzal"],$v=i=>i==="strzal"?1:st.wyb.m-1,Xp=()=>Jf(((de.stop||performance.now())-de.t)/1e3,$v(de.r));function yu(){de.on=!1;for(let i of Tu)ht(i).classList.remove("on")}function _u(i,t){Re!=="gra"||de.on||(Object.assign(de,{r:i,id:t,t:performance.now(),on:!0,kier:null,stop:0,palec:!1}),ht(i).classList.add("on"))}function qp(){if(!de.on)return;let i=Xp(),t=Wp(),e=ht(de.r),n=de.r==="strzal"?de.kier&&de.palec?st.podziel(t):st.strzel(Oa()):st.odloz(i);yu(),n?(e.classList.remove("nie"),e.offsetWidth,e.classList.add("nie")):Sn(18)}function Au(){ht("joy").hidden=Gt.id===null||!Gt.ruch||Gt.mysz,ht("joy").style.transform=`translate(${Gt.x}px,${Gt.y}px)`,ht("galka").style.transform=`translate(${Gt.dx}px,${Gt.dy}px)`}ht("gl").addEventListener("pointerdown",i=>{if(Re==="gra"){if(st.oo&&i.pointerType==="mouse"&&i.button){i.button===2&&Ba();return}Gt.id===null&&(Object.assign(Gt,{id:i.pointerId,x:i.clientX,y:i.clientY,dx:0,dy:0,ruch:!0,t:performance.now(),dal:!1,mysz:!!st.oo&&i.pointerType==="mouse",kto:st.wyb,guzik:!1,cx:i.clientX,cy:i.clientY,czeka:0}),Gt.mysz&&st.kr.some(t=>{let[e,n]=vr(t.x,t.y+.1,t.z);return t!==st.wyb&&Math.hypot(e-i.clientX,n-i.clientY)<40})&&(Gt.czeka=Gt.t+280),ht("gl").setPointerCapture(i.pointerId),Au())}});ht("gl").addEventListener("contextmenu",i=>i.preventDefault());ht("gl").addEventListener("pointermove",i=>{if(i.pointerId!==Gt.id)return;if(Gt.mysz){i.buttons&2&&i.button===2&&Ba(),Math.hypot(i.clientX-Gt.cx,i.clientY-Gt.cy)>14&&(Gt.dal=!0),Gt.x=i.clientX,Gt.y=i.clientY;return}let t=i.clientX-Gt.x,e=i.clientY-Gt.y,n=Math.hypot(t,e);if(n>_r){let s=1-_r/n;Gt.x+=t*s,Gt.y+=e*s,t-=t*s,e-=e*s}Gt.dx=t,Gt.dy=e,n>14&&(Gt.dal=!0),Au()});var vr=(i,t,e)=>(Bn.set(i,t,e).project(tn),[(Bn.x+1)/2*innerWidth,(1-Bn.y)/2*innerHeight]),Ba=()=>{if(Re!=="gra"||!st.oo)return;let i=ht("oo"),t=ou(Oa());$i.przycisk(t),Gt.guzik=!0,st.guzik(t)?(i.classList.remove("nie"),i.offsetWidth,i.classList.add("nie")):Sn(18)};ht("oo").addEventListener("pointerdown",i=>{i.preventDefault(),Ba()});var jp=i=>{i&&st.wolaj(i)&&Sn(10)},Qv=i=>{if(i.pointerId===Gt.id){if(i.type==="pointerup"&&performance.now()-Gt.t<280&&!Gt.dal){let t=null,e=40;for(let s of st.kr)if(s!==st.wyb){let[r,a]=vr(s.x,s.y+.1,s.z),o=Math.hypot(r-i.clientX,a-i.clientY);o<e&&(e=o,t=s)}let n=null;for(let s in st.poj)if(st.wlane[s]){let[r,a]=vr(st.poj[s].x,Math.max(0,st.poj[s].y)+.1,st.poj[s].z),o=Math.hypot(r-i.clientX,a-i.clientY);o<e&&(e=o,n=s)}st.oo?t&&Ba():n?st.oproznij(n)&&Sn(10):jp(t)}Gt.id=null,Gt.mysz=!1,Gt.dx=Gt.dy=0,Au()}};for(let i of["pointerup","pointercancel"])ht("gl").addEventListener(i,Qv);for(let i of Tu){let t=ht(i);t.addEventListener("pointerdown",e=>{e.preventDefault(),_u(i,e.pointerId),de.x=e.clientX,de.y=e.clientY,t.setPointerCapture(e.pointerId)}),t.addEventListener("pointerup",e=>{if(e.pointerId!==de.id)return;let n=t.getBoundingClientRect(),s=Math.hypot(e.clientX-n.x-n.width/2,e.clientY-n.y-n.height/2);(i==="strzal"?de.stop&&!de.kier:s>n.width)?yu():qp()}),i==="strzal"&&t.addEventListener("pointermove",e=>{if(e.pointerId!==de.id||!de.on)return;let n=t.getBoundingClientRect(),s=e.clientX-n.x-n.width/2,r=e.clientY-n.y-n.height/2,a=Math.hypot(s,r);!de.stop&&Math.hypot(e.clientX-de.x,e.clientY-de.y)<22||(de.stop||=performance.now(),de.palec=!0,de.kier=a<26?null:{x:s/a,z:r/a})}),t.addEventListener("pointercancel",yu)}addEventListener("keydown",i=>{if(Re==="scenka"&&!i.repeat&&!i.ctrlKey&&!i.altKey&&!i.metaKey&&i.code!=="Tab"){i.preventDefault(),i.code==="Escape"?wu():wc();return}if(Re==="gra"&&((i.code in yc||i.code==="Space")&&i.preventDefault(),!i.repeat)){if(Tc.add(i.code),i.code==="Space"&&(st.oo?Ba():_u("dziel","Space")),i.code==="KeyF"&&!st.oo&&_u("strzal","KeyF"),i.code==="KeyE"){st.kr.forEach(t=>st.wolaj(t));for(let t in st.poj)st.oproznij(t)}i.code==="KeyR"&&yr(st.tor),i.code==="Escape"&&bn("menu")}});addEventListener("keyup",i=>{Tc.delete(i.code),i.code===de.id&&qp()});addEventListener("blur",Ac);document.addEventListener("visibilitychange",()=>{document.hidden&&(Op(),pp(),Ac(),Re==="gra"&&st.k&&bn("menu"))});addEventListener("contextmenu",i=>{i.target!==ht("uTekst")&&i.preventDefault()});Up(!!ts.czytaj("strona"));ht("strona").onclick=()=>Up(!xr.contains("prawa"));ht("pauza").onclick=()=>bn("menu");ht("restart").onclick=()=>{yr(st.tor),Sn(12),ht("restart").blur()};ht("wroc").onclick=()=>bn("gra");ht("znow").onclick=()=>yr(st.tor);ht("dalej").onclick=()=>bc(Fp);ht("film").onclick=Gv;ht("pokaz").onclick=()=>wc();ht("pGraj").onclick=i=>{i.stopPropagation(),wu()};ht("spis").onclick=()=>bn("menu");{let i="gra",t=()=>{ht("uTekst").blur(),bn(i)},e=()=>{i=Re,ht("uTytul").textContent=`Uwaga: ${ne[st.tor].nazwa}`,ht("uStan").textContent="",ht("uWyslij").disabled=!1,ht("uKopiuj").hidden=!fu().length,bn("uwagi"),ht("uTekst").focus()};ht("uwaga").onclick=e,ht("uwaga2").onclick=e,ht("uWroc").onclick=t,ht("uTekst").addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Escape"&&t(),n.key==="Enter"&&(n.ctrlKey||n.metaKey)&&ht("uForm").requestSubmit()}),ht("uForm").addEventListener("submit",async n=>{n.preventDefault();let s=ht("uTekst").value.trim();if(!s){ht("uTekst").focus();return}if(ht("uWyslij").disabled)return;ht("uWyslij").disabled=!0,ht("uStan").textContent="Zapisuję…";let r=null;ht("uTekst").value="";let a=await Promise.race([gp(s),new Promise(o=>setTimeout(o,8e3,!1))]);Re==="uwagi"&&(ht("uWyslij").disabled=!1,a?(ht("uStan").textContent="Zapisane.",setTimeout(()=>{Re==="uwagi"&&!ht("uTekst").value&&t()},700)):(ht("uStan").textContent="Zapisane na tym urządzeniu, ale jeszcze nie wysłane. Wyślę przy następnym otwarciu gry albo skopiuj i wklej w czacie.",ht("uKopiuj").hidden=!1))}),ht("uKopiuj").onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(fu())),ht("uStan").textContent="Skopiowane."}catch{ht("uStan").textContent="Przeglądarka nie pozwoliła skopiować."}}}var Yp=Array.from({length:Qe},()=>ws(new Ke(.86,1,40).rotateX(-Math.PI/2),12033023,{opacity:.85})),tM=Array.from({length:7},()=>{let i=document.createElement("button");return i.className="brzeg",i.hidden=!0,ht("brzegi").append(i),i}),vu=1;function Eu(){Qn.setPixelRatio(Math.min(devicePixelRatio||1,1.75)*vu),Qn.setSize(innerWidth,innerHeight,!1),tn.aspect=innerWidth/innerHeight,tn.updateProjectionMatrix()}addEventListener("resize",Eu);Eu();var eM=Array.from({length:Qe},()=>new Float32Array(ec));function nM(){let i=[],t=[...Mu.box.map(e=>e.m),...Ip,mr,ka,...Yp,...zp.flat(),...Lp.map(e=>e[1])];for(let e of t)i.push(e.visible),e.visible=!1;Qn.setRenderTarget(Pp),Qn.render(Ii,pr),Qn.setRenderTarget(null),t.forEach((e,n)=>{e.visible=i[n]})}function Zp(i){Re==="scenka"&&Hv(i),fn.rusz(i);let t=Ki(Ua*qt,0,1),e=[...Fa.keys()].slice(0,Qe),n=e.map((P,U)=>{let W=Fa.get(P),V=Su.get(P)||W,Q=eM[U];for(let T=0;T<ec;T++)Q[T]=V[T]+(W[T]-V[T])*t;let j=W[be+3]-V[be+3];return Q[be+3]=V[be+3]+Math.atan2(Math.sin(j),Math.cos(j))*t,Q}),s=Math.max(0,e.indexOf(st.wyb.id)),r=n[s],a=st.wyb,o=innerWidth/innerHeight,l=2*Math.tan(Math.PI/10),c=ne[st.tor],h=c.cale,u=h?Math.max((st.W-.4)/(l*o),(st.H+(o<1?7:2))/l):o<1?Ki((c.kadry?9.3:8.4)/(l*o),14,31):17,d=l/2*u*o,f=Math.max(0,st.W/2-d+.6);if(h)$n.set(0,0,st.H/2+(o<1?1.6:0));else if(r&&c.kadry){let P=a.x-st.x0,U=c.kadry.findIndex(([G,Y,N,q])=>P>G+.6&&P<G+N-1.6&&a.z>Y+.6&&a.z<Y+q-1.6);U>=0&&(gu=U);let[W,V,Q,j]=c.kadry[gu],T=st.x0+W+(Q-1)/2,F=V+(j-1)/2;$n.lerp(Bn.set(T+Ki((a.x-T)*.1,-.5,.5),0,F+(o<1?1.6:0)+Ki((a.z-F)*.12,-.8,.8)),1-Math.exp(-i*3.2))}else r&&$n.lerp(Bn.set(Ki(r[be]+a.vx*.12,-f,f),0,r[be+2]-(o<1?1.6:.8)+Ki(a.vz*.22,-2.6,2.2)),1-Math.exp(-i*4.2));xu*=Math.exp(-i*9);let g=Math.sin(performance.now()*.07)*xu;st.pietra?Zv(i,o,l,r?{x:r[be],z:r[be+2]}:a):(tn.position.set($n.x+g,u*.88,$n.z+u*.475),tn.lookAt($n.x+g,0,$n.z),tn.updateMatrixWorld()),fi.target.position.set(Math.round($n.x),0,Math.round($n.z)),fi.position.copy(fi.target.position).add(Bn.set(-5,13,-4)),gr>0&&(gr-=i,nM()),Ip.forEach((P,U)=>{let W=n[U];if(P.visible=!!W&&W[be+4]>0&&W[be+1]>-.05&&!(st.pietra&&st.h(W[5]+Math.cos(W[be+3])*.5,W[7]+Math.sin(W[be+3])*.5)!==W[be+1]),!P.visible)return;let V=W[be+3],Q=W[be+4];P.scale.setScalar(Math.max(.01,Q)),P.position.set(W[5]+Math.cos(V)*.78*Q,.03+(st.pietra?Math.max(0,W[be+1]):0)+U*.001,W[7]+Math.sin(V)*.78*Q),P.rotation.y=-V,P.material.color.lerpColors(bs[0].g,bs[1].g,W[be+6]).multiplyScalar(.7-.3*W[be+6])});let y=Wp(),p=Math.hypot(y.x,y.z),m=Math.hypot(a.vx,a.vz),v=p>.15?Math.atan2(y.z,y.x):m>.8?Math.atan2(a.vz,a.vx):a.a,M=de.on&&Re==="gra"&&r&&!st.meta&&st.martwa<=0,_=M?Xp():0,E=de.r==="strzal",S=E?st.strzaly():{n:1,m:_},x=S.n*S.m;mr.visible=!!M&&!E&&a.m>1,mr.visible&&(mr.position.set(r[be],.5,r[be+2]),mr.scale.setScalar(.45*Ue(_)));let b=E&&de.kier,I=!(M&&E&&b)&&(Re==="gra"||Re==="scenka")&&r&&!st.meta&&a.m>1?st.cel:null;ka.visible=!!I,I&&(ka.position.set(I.x,st.oo?.06:.56,I.z),ka.scale.setScalar((st.oo?.6:1)+.1*Math.sin(performance.now()/150))),zp.forEach(([P,...U],W)=>{if(P.visible=I?!W:!!M&&E&&!!b&&a.m>1&&W<S.n,U.forEach(F=>{F.visible=!1}),!P.visible)return;let V=v+(W?(W===1?-1:1)*nu:0),Q=I?{...I,pkt:[[r[be],r[be+2]],...I.pkt.slice(1)]}:st.droga(st.celuj(V,1)??V,1),j=Q.cel?99:7,T=Q.pkt[0];U.forEach((F,G)=>{let Y=Q.pkt[G],N=Q.pkt[G+1];if(!N||j<=0)return;let q=Math.min(j,Math.hypot(N[0]-Y[0],N[1]-Y[1])),K=Math.atan2(N[1]-Y[1],N[0]-Y[0]);j-=q,F.visible=!0,F.material.color.setHex(I?16758087:12166399),F.material.opacity=I?.3:.8,F.position.set(Y[0],.04,Y[1]),F.rotation.y=-K,F.scale.x=Math.max(.01,q),T=[Y[0]+Math.cos(K)*q,Y[1]+Math.sin(K)*q]}),P.position.set(T[0],.045,T[1]),I&&(P.visible=!1),P.scale.setScalar(.36*Ue(1)*(Q.cel?1.25:1)),P.material.color.setHex(Q.cel?16777215:10124287)});let R=0;for(let[P,U]of Lp){let W=st.moc[P];U.visible=W>0&&!!r,U.visible&&(U.position.set(r[be],.035,r[be+2]),U.scale.setScalar(.55+.45*Ue(a.m)+.16*R++),U.material.opacity=W>1.6?.9:.45+.45*Math.sin(W*18))}let z=[3,4,5].filter(P=>P in st.dzwony),D=z.length===3?z.map(P=>+st.dzwony[P]).join(""):"";D!==ht("cele").dataset.stan&&(ht("cele").dataset.stan=D,ht("cele").replaceChildren(...[...D].map(P=>{let U=document.createElement("i");return U.innerHTML=Wv,P==="1"&&(U.className="ok"),U})),ht("cele").setAttribute("aria-label",`Otwarte kłódki: ${[...D].filter(P=>P==="1").length} z 3`));for(let P of Tu)ht(P).classList.toggle("mala",a.m<2);st.oo&&(ht("oo").dataset.kto=st.pz?"mala":st.stan),Yp.forEach((P,U)=>{let W=n[U],V=W&&st.kr.find(j=>j.id===e[U]);if(P.visible=!!V&&!st.bliska&&V!==a&&!V.wraca&&!V.leci&&!V.szyna&&V.y>-.1,!P.visible)return;let Q=performance.now()/1300%1;P.position.set(W[be],.03+(st.pietra?W[be+1]:0),W[be+2]),P.scale.setScalar(.3+.42*Ue(V.m)+.3*Q),P.material.opacity=.9*(1-Q)});let L=Re==="gra"&&!st.bliska?[...st.kr.filter(P=>P!==a&&!P.wraca).map(P=>({x:P.x,z:P.z,m:P.m,bierz:()=>jp(P)})),...Object.keys(st.poj).filter(P=>st.wlane[P]).map(P=>({...st.poj[P],m:st.wlane[P],bierz:()=>{st.oproznij(P)&&Sn(10)}}))]:[];tM.forEach((P,U)=>{let W=L[U],V=!0;if(W){let[Q,j]=vr(W.x,0,W.z);V=Q>0&&Q<innerWidth&&j>50&&j<innerHeight,V||(P.style.transform=`translate(${Ki(Q,34,innerWidth-34)-28}px,${Ki(j,90,innerHeight-170)-28}px)`,P.dataset.m!==String(W.m)&&(P.dataset.m=W.m,P.innerHTML=`<svg viewBox="-28 -28 56 56"><circle r="${21*Ue(W.m)}" fill="#e6ecff"/></svg>`,P.setAttribute("aria-label",`Przywołaj kawałek o masie ${W.m}`)),P.onclick=()=>{W.bierz(),P.blur()})}P.hidden=V}),Mu.ustaw(n,tn,2*Math.tan(tn.fov*Math.PI/360)/Qn.domElement.height,st.pietra?P=>{let U=st.h(P[be],P[be+2]);return U>50?0:Math.min(U,P[be+1])}:null),Qn.render(Ii,tn)}function Jp(i){if(!(Re==="menu"||Re==="witaj")){if(st.meta){Re==="gra"&&(Dp+=i)>.55&&Bp();return}if(!(Re!=="gra"&&Re!=="scenka"))for((Gp-=i)<0&&ht("dymek").classList.remove("on"),Ua+=i;Ua>=1/qt;){Ua-=1/qt;let t=Re==="scenka"?Vv():st.oo?ou(Oa()):Oa();if(!t){wc(!0);break}st.oo&&Re==="gra"&&$i.krok(t);for(let e of st.takt(t,de.on&&de.r==="strzal"&&!!de.kier))e.otwarta!==void 0?gr=.6:e==="punkt"?jv("Punkt kontrolny"):e.odboj?(fn.odboj(e.odboj),Sn(15),Cp("odbojnia")):e==="rynna"?(Sn(20),Cp("rynna")):e.bum?(fn.bum(e.bum),Sn(12)):e.gruz?(fn.gruz(e.gruz,e.vx,e.vz),xu=.12,Sn(25),gr=.1):e==="dzwon"||e==="plyta"?(Sn(20),gr=.6):e==="trzask"?Sn(15):e==="spadla"||e==="meta"?Sn(40):["pad","skok","sklejone","moc","przecisk","portal","kropelka"].includes(e)&&Sn(9);if(Mc(),st.meta)break}}}var mu=0,Na=0;function Kp(i){requestAnimationFrame(Kp);let t=Math.min(.05,(i-mu)/1e3||.016);Re==="gra"&&dp((i-mu)/1e3||.016),mu=i,Jp(t),Zp(t),t>.022?Na++:Na=Math.max(0,Na-.5),Na>40&&vu>.5&&(vu*=.82,Na=0,Eu())}async function iM(){try{await Promise.race([document.fonts.load('700 40px "Bricolage Grotesque"',"ąęż"),new Promise(i=>setTimeout(i,1500))])}catch{}xr.add("testy"),ht("mTytul").textContent="Oo",document.title="Oo, wersja testowa",ht("wOpis").after(ht("ocena")),ht("ocena").hidden=!1,ht("dalej").textContent="Następna plansza",ht("spis").textContent="Lista plansz",bu(ne.findIndex(i=>i.oo)),bn("menu"),setInterval(()=>{Re==="gra"&&ht("pomin").hidden&&up(ne[st.tor].nazwa,st.k/60)&&(ht("pomin").hidden=!1)},1e3),ht("pomin").onclick=()=>Bp(!0);for(let i of document.querySelectorAll("#ocena button"))i.onclick=()=>{let{co:t,v:e}=i.dataset,n=Ci[t]===e;Ci[t]=n?"":e;for(let s of document.querySelectorAll(`#ocena [data-co=${t}]`))s.setAttribute("aria-pressed",!n&&s===i)};ht("pseudo").value=lp(),ht("tForm").addEventListener("submit",i=>{i.preventDefault(),cp(ht("pseudo").value),ht("pseudo").blur();let t=cu();hp(),t?bc(ne.findIndex(e=>e.oo)):bn("menu")}),cu()&&bn("witaj"),Ms(),location.hash.startsWith("#test")&&(window.proba={nr:i=>ne.findIndex(t=>t.nazwa===i),g:()=>st,obrot:()=>_c,sw:()=>fn,krokCzasu:Jp,rysuj:Zp,zdejmij:Mc,graj:yr,trz:de,joy:Gt,ekran:vr,stan:()=>Re,zacznij:bc,pokaz:()=>Lt}),location.hash!=="#test"&&requestAnimationFrame(Kp),window.gotowe=!0}iM();})();
