(()=>{var Fh=0,Ul=1,Oh=2;var Oi=1,Bh=2,vs=3,Si=0,Ke=1,tn=2,Bi=0,bs=1,cr=2,Fl=3,Ol=4,kh=5;var ki=100,zh=101,Gh=102,Vh=103,Hh=104,Wh=200,Xh=201,qh=202,Yh=203,Bl=204,kl=205,Zh=206,$h=207,Jh=208,Kh=209,jh=210,Qh=211,tu=212,eu=213,nu=214,ia=0,sa=1,ra=2,cs=3,aa=4,oa=5,la=6,ca=7,Na=0,iu=1,su=2,qn=0,zl=1,Gl=2,Vl=3,Hl=4,Wl=5,Xl=6,ql=7;var Yl=300,ri=301,wi=302,hr=303,ur=304,ha=1e3,zn=1001,ua=1002,ye=1003,Ua=1004;var Zl=1005;var Ee=1006,ru=1007;var ai=1008;var en=1009,$l=1010,Jl=1011,Ms=1012,Fa=1013,Nn=1014,cn=1015,hn=1016,Oa=1017,Ba=1018,zi=1020,Kl=35902,jl=35899,Ql=1021,tc=1022,Un=1023,Vn=1026,Yn=1027,ka=1028,za=1029,Ti=1030,Ga=1031;var Va=1033,dr=33776,fr=33777,pr=33778,mr=33779,Ha=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,$a=37496,Ja=37488,Ka=37489,gr=37490,ja=37491,Qa=37808,to=37809,eo=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,xo=36283,_o=36284,xr=36285,yo=36286;var Bs=2300,da=2301,ea=2302,El=2303,Rl=2400,Cl=2401,Il=2402;var au=3200;var vo=0,ou=1,oi="",He="srgb",ks="srgb-linear",zs="linear",ie="srgb";var na=7680;var lu=519,cu=512,hu=513,uu=514,ec=515,du=516,fu=517,nc=518,ic=519,pu=35044;var sc="300 es",yn=2e3,hs=2001;function Hd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function Xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mu(){let n=Gs("canvas");return n.style.display="block",n}var ah={},us=null;function rc(...n){let t="THREE."+n.shift();us?us("log",t,...n):console.log(t,...n)}function gu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=gu(n);let t="THREE."+n.shift();if(us)us("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=gu(n);let t="THREE."+n.shift();if(us)us("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gn(...n){let t=n.join(" ");t in ah||(ah[t]=!0,Ot(...n))}function xu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _u={[ia]:ia,[ra]:la,[aa]:aa,[cs]:oa,[sa]:sa,[la]:ra,[ca]:ca,[oa]:cs},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Vs=180/Math.PI;function _r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function qd(n,t){return(n%t+t)%t}function el(n,t,e){return(1-e)*n+e*t}function bo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ac(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var dc=class dc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var Wt=dc,on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),A=Math.sin(_);g=Math.sin(g*_)/A,o=Math.sin(o*_)/A,c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-o*f,t[e+2]=l*p+h*f+o*u-c*d,t[e+3]=h*p-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var k=fc,nl=new k,oh=new on,pc=class pc{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],A=s[4],b=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+c*E,r[3]=a*m+o*A+c*T,r[6]=a*g+o*b+c*x,r[1]=l*v+h*_+d*E,r[4]=l*m+h*A+d*T,r[7]=l*g+h*b+d*x,r[2]=u*v+f*_+p*E,r[5]=u*m+f*A+p*T,r[8]=u*g+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(il.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(il.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var Gt=pc,il=new Gt,lh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let n={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ks]:{primaries:t,whitePoint:i,transfer:zs,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var Qt=$d();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zi,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zi===void 0&&(Zi=Gs("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ni(e[i]/255)*255):e[i]=ni(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var Kd=0,rl=new k,$e=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zn,s=zn,r=Ee,a=ai,o=Un,c=en,l=n.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=_r(),this.name="",this.source=new ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Yl;$e.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,b=(f+1)/2,E=(g+1)/2,T=(h+u)/4,x=(d+v)/4,y=(p+m)/4;return A>b&&A>E?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=y/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var ae=mc,pa=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ee,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Hs=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Da=class Da{constructor(t,e,i,s,r,a,o,c,l,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,f,p,v,m)}set(t,e,i,s,r,a,o,c,l,h,d,u,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Da().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,i){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),di.crossVectors(i,rn),di.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),di.crossVectors(i,rn)),di.normalize(),Cr.crossVectors(rn,di),s[0]=di.x,s[4]=Cr.x,s[8]=rn.x,s[1]=di.y,s[5]=Cr.y,s[9]=rn.y,s[2]=di.z,s[6]=Cr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],A=i[7],b=i[11],E=i[15],T=s[0],x=s[4],y=s[8],C=s[12],M=s[1],I=s[5],F=s[9],L=s[13],P=s[2],N=s[6],W=s[10],z=s[14],Z=s[3],q=s[7],Q=s[11],xt=s[15];return r[0]=a*T+o*M+c*P+l*Z,r[4]=a*x+o*I+c*N+l*q,r[8]=a*y+o*F+c*W+l*Q,r[12]=a*C+o*L+c*z+l*xt,r[1]=h*T+d*M+u*P+f*Z,r[5]=h*x+d*I+u*N+f*q,r[9]=h*y+d*F+u*W+f*Q,r[13]=h*C+d*L+u*z+f*xt,r[2]=p*T+v*M+m*P+g*Z,r[6]=p*x+v*I+m*N+g*q,r[10]=p*y+v*F+m*W+g*Q,r[14]=p*C+v*L+m*z+g*xt,r[3]=_*T+A*M+b*P+E*Z,r[7]=_*x+A*I+b*N+E*q,r[11]=_*y+A*F+b*W+E*Q,r[15]=_*C+A*L+b*z+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*f-l*u,A=o*f-l*d,b=o*u-c*d,E=a*f-l*h,T=a*u-c*h,x=a*d-o*h;return e*(v*_-m*A+g*b)-i*(p*_-m*E+g*T)+s*(p*A-v*E+g*x)-r*(p*b-v*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,A=e*c-s*a,b=e*l-r*a,E=i*c-s*o,T=i*l-r*o,x=s*l-r*c,y=h*v-d*p,C=h*m-u*p,M=h*g-f*p,I=d*m-u*v,F=d*g-f*v,L=u*g-f*m,P=_*L-A*F+b*I+E*M-T*C+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(o*L-c*F+l*I)*N,t[1]=(s*F-i*L-r*I)*N,t[2]=(v*x-m*T+g*E)*N,t[3]=(u*T-d*x-f*E)*N,t[4]=(c*M-a*L-l*C)*N,t[5]=(e*L-s*M+r*C)*N,t[6]=(m*b-p*x-g*A)*N,t[7]=(h*x-u*b+f*A)*N,t[8]=(a*F-o*M+l*y)*N,t[9]=(i*M-e*F-r*y)*N,t[10]=(p*T-v*b+g*_)*N,t[11]=(d*b-h*T-f*_)*N,t[12]=(o*C-a*I-c*y)*N,t[13]=(e*I-i*C+s*y)*N,t[14]=(v*A-p*E-m*_)*N,t[15]=(h*E-d*A+u*_)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,_=c*l,A=c*h,b=c*d,E=i.x,T=i.y,x=i.z;return s[0]=(1-(v+g))*E,s[1]=(f+b)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(u+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(p+A)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),c=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let l=1/a,h=1/o,d=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=yn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===yn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===hs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yn,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===yn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===hs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Da.prototype.isMatrix4=!0;var ne=Da,$i=new k,Cn=new ne,jd=new k(0,0,0),Qd=new k(1,1,1),di=new k,Cr=new k,rn=new k,hh=new ne,uh=new on,vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tf=0,dh=new k,Ji=new on,Kn=new ne,Ir=new k,Ls=new k,ef=new k,nf=new on,fh=new k(1,0,0),ph=new k(0,1,0),mh=new k(0,0,1),gh={type:"added"},sf={type:"removed"},Ki={type:"childadded",child:null},al={type:"childremoved",child:null},ol=!0,ll=!0,Qe=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new vn,i=new on,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Gt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=ol,this.matrixWorldAutoUpdate=ll,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ir.copy(t):Ir.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ls,Ir,this.up):Kn.lookAt(Ir,Ls,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sf),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ll=t}};Qe.DEFAULT_UP=new k(0,1,0);var _e=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},rf={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=qd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=cl(a,r,t+1/3),this.g=cl(a,r,t),this.b=cl(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Qt.workingToColorSpace(Ve.copy(this),t),Math.round($t(Ve.r*255,0,255))*65536+Math.round($t(Ve.g*255,0,255))*256+Math.round($t(Ve.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=He){Qt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,s=Ve.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Pi),In.s===0&&(In.h=Pi.h),Pi.s===0&&(Pi.h=In.h);let i=el(In.h,Pi.h,e),s=el(In.s,Pi.s,e),r=el(In.l,Pi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Ct;Ct.NAMES=yu;var Xs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new k,jn=new k,hl=new k,Qn=new k,ji=new k,Qi=new k,xh=new k,ul=new k,dl=new k,fl=new k,pl=new ae,ml=new ae,gl=new ae,qs=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),jn.subVectors(i,e),hl.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(jn),c=Pn.dot(hl),l=jn.dot(jn),h=jn.dot(hl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pl,r.x),a.addScaledVector(ml,r.y),a.addScaledVector(gl,r.z),a}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,i),Qi.subVectors(r,i),ul.subVectors(t,i);let c=ji.dot(ul),l=Qi.dot(ul);if(c<=0&&l<=0)return e.copy(i);dl.subVectors(t,s);let h=ji.dot(dl),d=Qi.dot(dl);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ji,a);fl.subVectors(t,r);let f=ji.dot(fl),p=Qi.dot(fl);if(p>=0&&f<=p)return e.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Qi,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return xh.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(xh,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(ji,a).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ds),Lr.subVectors(this.max,Ds),ts.subVectors(t.a,Ds),es.subVectors(t.b,Ds),ns.subVectors(t.c,Ds),!xl(af,ts,es,ns,Lr)))return!1;fi.subVectors(es,ts),pi.subVectors(ns,es),Li.subVectors(ts,ns);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Li.z,Li.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Li.z,0,-Li.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Li.y,Li.x,0];return xl(e,ts,es,ns,Lr)?(Dr.crossVectors(fi,pi),e=[Dr.x,Dr.y,Dr.z],xl(e,ts,es,ns,Lr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new k,new k,new k,new k,new k,new k,new k,new k],Ln=new k,Pr=new Wn,ts=new k,es=new k,ns=new k,fi=new k,pi=new k,Li=new k,Ds=new k,Lr=new k,Dr=new k,Di=new k,af=[1,0,0,0,1,0,0,0,1];function xl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Di.fromArray(n,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ae=new k,Nr=new Wt,of=0,We=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var Ys=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zs=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},lf=new Wn,Ns=new k,_l=new k,gi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(_l)),this.expandByPoint(Ns.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cf=0,_n=new ne,yl=new Qe,is=new k,an=new Wn,Us=new Wn,Bn=new k,Ur=new k,Fr=new k,bn=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,an.min),Fr.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ur.addVectors(an.min,Us.min),Fr.addVectors(an.max,Us.max),an.expandByPoint(Ur),an.expandByPoint(Fr)):(an.expandByPoint(Us.min),an.expandByPoint(Us.max))}an.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bn.fromBufferAttribute(o,l),c&&(is.fromBufferAttribute(t,l),Bn.add(is)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new k,c[C]=new k;let h=new k,d=new k,u=new k,f=new Wt,p=new Wt,v=new Wt,m=new k,g=new k;function _(C,M,I){l[C]=l[M]=l[I]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(F),o[C].add(m),o[M].add(m),o[I].add(m),c[C].add(g),c[M].add(g),c[I].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,M=A.length;C<M;++C){let I=A[C],F=I.start,L=I.count;for(let P=F,N=Math.min(t.count,F+L);P<N;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new k,E=new k,T=new k,x=new k;function y(C){T.fromBufferAttribute(s,C),x.copy(T);let M=o[C];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,M);let F=E.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,M=i.count;C<M;++C)l[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new We(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new k,hf=new k,uf=new Gt,Dn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vl.subVectors(i,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||uf.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},df=0,xi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=bs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=kl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ei=new k,bl=new k,Or=new k,Br=new k,ga=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bl.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),c=-Br.dot(Or),l=Br.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*c-o,u=a*o-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(Or,u),f}intersectSphere(t,e){if(t.radius<0)return null;ei.subVectors(t.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,A=i.z-a.z,b=Math.abs(c),E=Math.abs(l),T=Math.abs(h),x,y,C,M,I,F,L,P,N,W,z,Z;if(b>=E&&b>=T?(C=c,F=d,N=p,Z=g,c>=0?(x=l,y=h,M=u,I=f,L=v,P=m,W=_,z=A):(x=h,y=l,M=f,I=u,L=m,P=v,W=A,z=_)):E>=T?(C=l,F=u,N=v,Z=_,l>=0?(x=h,y=c,M=f,I=d,L=m,P=p,W=A,z=g):(x=c,y=h,M=d,I=f,L=p,P=m,W=g,z=A)):(C=h,F=f,N=m,Z=A,h>=0?(x=c,y=l,M=d,I=u,L=p,P=v,W=g,z=_):(x=l,y=c,M=u,I=d,L=v,P=p,W=_,z=g)),C===0)return null;let q=x/C,Q=y/C,xt=1/C,Mt=M-q*F,Jt=I-Q*F,K=L-q*N,yt=P-Q*N,wt=W-q*Z,Pt=z-Q*Z,vt=wt*yt-Pt*K,Ht=Mt*Pt-Jt*wt,we=K*Jt-yt*Mt;if(s){if(vt<0||Ht<0||we<0)return null}else if((vt<0||Ht<0||we<0)&&(vt>0||Ht>0||we>0))return null;let Dt=vt+Ht+we;if(Dt===0)return null;let se=xt*(vt*F+Ht*N+we*Z);return(Dt>0?se<0:se>0)?null:this.at(se/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_h=new ne,Ni=new ga,kr=new gi,yh=new k,zr=new k,Gr=new k,Vr=new k,vh=new k,bh=new k,Mh=new k,Hr=new Wt,Wr=new Wt,Xr=new Wt,Ml=new ae,qr=new ae,Sh=new k,Yr=new k,Ie=class extends Qe{constructor(t=new bn,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){qr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Ml.fromBufferAttribute(a[l],e),o?qr.addScaledVector(Ml,d):qr.addScaledVector(Ml.sub(i),d))}i.add(qr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(kr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(kr,yh)===null||Ni.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(_h),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,E=A;b<E;b+=3){let T=o.getX(b),x=o.getX(b+1),y=o.getX(b+2);s=Zr(this,g,t,i,l,h,d,T,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=Zr(this,a,t,i,l,h,d,_,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),A=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,E=A;b<E;b+=3){let T=b,x=b+1,y=b+2;s=Zr(this,g,t,i,l,h,d,T,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,A=m+1,b=m+2;s=Zr(this,a,t,i,l,h,d,_,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ff(n,t,e,i,s,r,a,o){let c;if(t.side===Ke?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Si,o),c===null)return null;Yr.copy(o),Yr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:n}}function Zr(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,zr),n.getVertexAttribute("position",c,Gr),n.getVertexAttribute("position",l,Vr);let h=ff(n,t,e,i,zr,Gr,Vr,Sh);if(h){let d=new k;qs.getBarycoord(Sh,zr,Gr,Vr,d),s&&(n.getVertexAttribute("uv",o,Hr),n.getVertexAttribute("uv",c,Wr),n.getVertexAttribute("uv",l,Xr),h.uv=new Wt().addScaledVector(Hr,d.x).addScaledVector(Wr,d.y).addScaledVector(Xr,d.z)),r&&(n.getVertexAttribute("uv1",o,Hr),n.getVertexAttribute("uv1",c,Wr),n.getVertexAttribute("uv1",l,Xr),h.uv1=new Wt().addScaledVector(Hr,d.x).addScaledVector(Wr,d.y).addScaledVector(Xr,d.z)),a&&(n.getVertexAttribute("normal",o,vh),n.getVertexAttribute("normal",c,bh),n.getVertexAttribute("normal",l,Mh),h.normal=new k().addScaledVector(vh,d.x).addScaledVector(bh,d.y).addScaledVector(Mh,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};qs.getNormal(zr,Gr,Vr,u.normal),h.face=u,h.barycoord=d}return h}var $s=class extends $e{constructor(t=null,e=1,i=1,s,r,a,o,c,l=ye,h=ye,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ss=new ne,wh=new ne,$r=[],Th=new Wn,pf=new ne,Fs=new Ie,Os=new gi,Ks=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ss),Th.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Th)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ss),Os.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),wh.multiplyMatrices(i,ss),Fs.matrixWorld=wh,Fs.raycast(t,$r);for(let a=0,o=$r.length;a<o;a++){let c=$r[a];c.instanceId=r,c.object=this,e.push(c)}$r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,ka,cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new gi,mf=new Wt(.5,.5),Jr=new k,_i=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,g-p,E-_).normalize(),s[1].setComponents(l+a,f+h,g+p,E+_).normalize(),s[2].setComponents(l+o,f+d,g+v,E+A).normalize(),s[3].setComponents(l-o,f-d,g-v,E-A).normalize(),i)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,f-u,g-m,E-b).normalize();else if(s[4].setComponents(l-c,f-u,g-m,E-b).normalize(),e===yn)s[5].setComponents(l+c,f+u,g+m,E+b).normalize();else if(e===hs)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=mf.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new ne,xa=class n{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _i),i[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var js=class extends $e{constructor(t=[],e=ri,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends $e{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends $e{constructor(t,e,i=Nn,s,r,a,o=ye,c=ye,l,h=Vn,d=1){if(h!==Vn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qs=class extends si{constructor(t,e=Nn,i=ri,s,r,a=ye,o=ye,c,l=Vn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},tr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yi=class n extends bn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function p(v,m,g,_,A,b,E,T,x,y,C){let M=b/x,I=E/y,F=b/2,L=E/2,P=T/2,N=x+1,W=y+1,z=0,Z=0,q=new k;for(let Q=0;Q<W;Q++){let xt=Q*I-L;for(let Mt=0;Mt<N;Mt++){let Jt=Mt*M-F;q[v]=Jt*_,q[m]=xt*A,q[g]=P,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(Mt/x),d.push(1-Q/y),z+=1}}for(let Q=0;Q<y;Q++)for(let xt=0;xt<x;xt++){let Mt=u+xt+N*Q,Jt=u+xt+N*(Q+1),K=u+(xt+1)+N*(Q+1),yt=u+(xt+1)+N*Q;c.push(Mt,Jt,yt),c.push(Jt,K,yt),Z+=6}o.addGroup(f,Z,C),f+=Z,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class n extends bn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function _(){let b=new k,E=new k,T=0,x=(e-t)/i;for(let y=0;y<=r;y++){let C=[],M=y/r,I=M*(e-t)+t;for(let F=0;F<=s;F++){let L=F/s,P=L*c+o,N=Math.sin(P),W=Math.cos(P);E.x=I*N,E.y=-M*i+m,E.z=I*W,d.push(E.x,E.y,E.z),b.set(N,x,W).normalize(),u.push(b.x,b.y,b.z),f.push(L,1-M),C.push(p++)}v.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let M=v[C][y],I=v[C+1][y],F=v[C+1][y+1],L=v[C][y+1];(t>0||C!==0)&&(h.push(M,I,L),T+=3),(e>0||C!==r-1)&&(h.push(I,F,L),T+=3)}l.addGroup(g,T,0),g+=T}function A(b){let E=p,T=new Wt,x=new k,y=0,C=b===!0?t:e,M=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),p++;let I=p;for(let F=0;F<=s;F++){let P=F/s*c+o,N=Math.cos(P),W=Math.sin(P);x.x=C*W,x.y=m*M,x.z=C*N,d.push(x.x,x.y,x.z),u.push(0,M,0),T.x=N*.5+.5,T.y=W*.5*M+.5,f.push(T.x,T.y),p++}for(let F=0;F<s;F++){let L=E+F,P=I+F;b===!0?h.push(P,P+1,L):h.push(P+1,P,L),y+=3}l.addGroup(g,y,b===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Wt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,c=new ne;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function oc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Eh=new k,Rh=new k,Sl=new oc,wl=new oc,Tl=new oc,er=class extends _a{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Rh.subVectors(s[0],s[1]).add(s[0]),l=Rh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Sl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,v,m),wl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,v,m),Tl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),wl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Tl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Sl.calc(c),wl.calc(c),Tl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Xn=class n extends bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let A=0;A<l;A++){let b=A*d-r;p.push(b,-_,0),v.push(0,0,1),m.push(A/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let A=_+l*g,b=_+l*(g+1),E=_+1+l*(g+1),T=_+1+l*g;f.push(A,b,T),f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class n extends bn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new k,u=new k,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],A=g/i,b=a+A*o,E=t*Math.cos(b),T=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===i&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let C=y/e,M=s+C*r;d.x=-T*Math.cos(M),d.y=E,d.z=T*Math.sin(M),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+x,1-A),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let A=h[g][_+1],b=h[g][_],E=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(A,b,T),(g!==i-1||c<Math.PI)&&f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ch(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=Gi(n[e]);for(let s in i)t[s]=i[s]}return t}function Ch(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var vu={clone:Gi,merge:Xe},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ya=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gs=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},va=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Kr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends vi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,o=2*e-i;break;case Il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:a=t,c=2*i-e;break;case Il:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,A=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[l+E]+A*a[c+E]+b*a[d+E];return r}},Sa=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},wa=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends vi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[l+p],m=a[c+p],g=f*u+p*2,_=d[g],A=d[g+1],b=t*u+p*2,E=h[b],T=h[b+1],x=vf(i,e,_,E,s);r[p]=bu(x,v,A,T,m)}return r}};function bu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function yf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=bu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=yf(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Kr(t.settings)&&(i.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case El:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Kr(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Kr(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Xd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ih(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ph(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=da;var bi=class extends ln{constructor(t,e,i){super(t,e,i)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Bs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};Aa.prototype.ValueTypeName="color";var Ea=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};Ea.prototype.ValueTypeName="number";var Ra=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},ir=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends ln{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Bs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};Ca.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new Ia,Pa=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sr=class extends xs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Al=new ne,Lh=new k,Dh=new k,rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Al,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jr=new k,Qr=new on,kn=new k,ar=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jr,Qr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(jr,Qr,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},mi=new k,Nh=new Wt,Uh=new Wt,Be=class extends ar{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pl=class extends rr{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Vs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},or=class extends xs{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Pl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ll=class extends rr{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},lr=class extends xs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ll}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_s=class extends ar{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var as=-90,os=1,ys=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(as,os,t,e);s.layers=this.layers,this.add(s);let r=new Be(as,os,t,e);r.layers=this.layers,this.add(r);let a=new Be(as,os,t,e);a.layers=this.layers,this.add(a);let o=new Be(as,os,t,e);o.layers=this.layers,this.add(o);let c=new Be(as,os,t,e);c.layers=this.layers,this.add(c);let l=new Be(as,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},La=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",bf=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",Mf="[^"+cc.replace("\\.","")+"]",Sf=/((?:WC+[\/:])*)/.source.replace("WC",hc),wf=/(WCOD+)?/.source.replace("WCOD",Mf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Ef=new RegExp("^"+Sf+wf+Tf+Af+"$"),Rf=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,i){let s=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(t){let e=Ef.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(i)||ta.includes(e.objectIndex)||ta.includes(s)||ta.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Dl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var gc=class gc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Nl=gc;function uc(n,t,e,i){let s=Cf(i);switch(e){case Ql:return n*t;case ka:return n*t/s.components*s.byteLength;case za:return n*t/s.components*s.byteLength;case Ti:return n*t*2/s.components*s.byteLength;case Ga:return n*t*2/s.components*s.byteLength;case tc:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Va:return n*t*4/s.components*s.byteLength;case dr:case fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(n,16)*Math.max(t,8)/4;case Ha:case Xa:return Math.max(n,8)*Math.max(t,8)/2;case Ya:case Za:case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case gr:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case po:case mo:case go:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xo:case _o:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xr:case yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(n){switch(n){case en:case $l:return{byteLength:1,components:1};case Ms:case Jl:case hn:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case Nn:case Fa:case cn:return{byteLength:4,components:1};case Kl:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pf(n){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,d),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let d=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:zf,batching_vertex:Gf,begin_vertex:Vf,beginnormal_vertex:Hf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Ep,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:kp,map_particle_fragment:zp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:$p,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:y0,skinnormal_vertex:v0,specularmap_fragment:b0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:E0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distance_vert:k0,distance_frag:z0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:H0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:$0,meshmatcap_frag:J0,meshnormal_vert:K0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},br=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Ee),new ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Ie(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ri||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function To(n,t,e){return new br(n,{minFilter:ai,generateMipmaps:t,type:hn,colorSpace:ks,depthBuffer:e})}function ws(n,t,e){return new Mn({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ke,blending:Bi,depthTest:!1,depthWrite:!1})}function Su(n){return ws(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wu(n){return ws(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var um=256,Tu=256,dm=512,yc=class{constructor(t){this._cubeMapGenerator=new wo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(bo(6/r),16),um),o=Math.min(2*a,Tu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=To(a,!1,!1),i.texture.minFilter=Ee);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ri||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bo(s),Tu),dm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=To(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fm(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},$n={basic:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Xe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Xe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Xe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Xe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Xe([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Xe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Xe([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Xe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Xe([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Xe([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Xe([_t.lights,_t.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};$n.physical={uniforms:Xe([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Mo={r:0,b:0,g:0},pm=new ne,Xu=new Gt;Xu.set(-1,0,0,0,1,0,0,0,1);function mm(n,t,e,i,s,r){let a=new Ct(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,p=null;function v(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ri||x===wi||x===hr||x===ur)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new yc(n)),x.renderTarget=p.fromTexture(T,y,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(E){let T=!1,x=v(E);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,T){let x=v(T);x&&x.isCubeTexture?(l===void 0&&(l=new Ie(new yi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Gi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xu),l.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ie,(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ie(new Xn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Gi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function A(E,T){E.getRGB(Mo,lc(n)),e.buffers.color.setClear(Mo.r,Mo.g,Mo.b,T,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:_,dispose:b}}function gm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,F,L,P,N){let W=!1,z=d(I,P,L,F);r!==z&&(r=z,l(r.object)),W=f(I,P,L,N),W&&p(I,P,L,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(I,F,L,P),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function d(I,F,L,P){let N=P.wireframe===!0,W=i[F.id];W===void 0&&(W={},i[F.id]=W);let z=I.isInstancedMesh===!0?I.id:0,Z=W[z];Z===void 0&&(Z={},W[z]=Z);let q=Z[L.id];q===void 0&&(q={},Z[L.id]=q);let Q=q[N];return Q===void 0&&(Q=u(c()),q[N]=Q),Q}function u(I){let F=[],L=[],P=[];for(let N=0;N<e;N++)F[N]=0,L[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,F,L,P){let N=r.attributes,W=F.attributes,z=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let xt=N[q],Mt=W[q];if(Mt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),xt===void 0||xt.attribute!==Mt||Mt&&xt.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(I,F,L,P){let N={},W=F.attributes,z=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let xt=W[q];xt===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(xt=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(xt=I.instanceColor));let Mt={};Mt.attribute=xt,xt&&xt.data&&(Mt.data=xt.data),N[q]=Mt,z++}r.attributes=N,r.attributesNum=z,r.index=P}function v(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function m(I){g(I,0)}function g(I,F){let L=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;L[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),N[I]!==F&&(n.vertexAttribDivisor(I,F),N[I]=F)}function _(){let I=r.newAttributes,F=r.enabledAttributes;for(let L=0,P=F.length;L<P;L++)F[L]!==I[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function A(I,F,L,P,N,W,z){z===!0?n.vertexAttribIPointer(I,F,L,N,W):n.vertexAttribPointer(I,F,L,P,N,W)}function b(I,F,L,P){v();let N=P.attributes,W=L.getAttributes(),z=F.defaultAttributeValues;for(let Z in W){let q=W[Z];if(q.location>=0){let Q=N[Z];if(Q===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let xt=Q.normalized,Mt=Q.itemSize,Jt=t.get(Q);if(Jt===void 0)continue;let K=Jt.buffer,yt=Jt.type,wt=Jt.bytesPerElement,Pt=yt===n.INT||yt===n.UNSIGNED_INT||Q.gpuType===Fa;if(Q.isInterleavedBufferAttribute){let vt=Q.data,Ht=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,we=Q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Dt=0;Dt<q.locationSize;Dt++)g(q.location+Dt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Dt=0;Dt<q.locationSize;Dt++)m(q.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Dt=0;Dt<q.locationSize;Dt++)A(q.location+Dt,Mt/q.locationSize,yt,xt,Ht*wt,(we+Mt/q.locationSize*Dt)*wt,Pt)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let vt=0;vt<q.locationSize;vt++)A(q.location+vt,Mt/q.locationSize,yt,xt,Mt*wt,Mt/q.locationSize*vt*wt,Pt)}}else if(z!==void 0){let xt=z[Z];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(q.location,xt);break;case 3:n.vertexAttrib3fv(q.location,xt);break;case 4:n.vertexAttrib4fv(q.location,xt);break;default:n.vertexAttrib1fv(q.location,xt)}}}}_()}function E(){C();for(let I in i){let F=i[I];for(let L in F){let P=F[L];for(let N in P){let W=P[N];for(let z in W)h(W[z].object),delete W[z];delete P[N]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let L in F){let P=F[L];for(let N in P){let W=P[N];for(let z in W)h(W[z].object),delete W[z];delete P[N]}}delete i[I.id]}function x(I){for(let F in i){let L=i[F];for(let P in L){let N=L[P];if(N[I.id]===void 0)continue;let W=N[I.id];for(let z in W)h(W[z].object),delete W[z];delete N[I.id]}}}function y(I){for(let F in i){let L=i[F],P=I.isInstancedMesh===!0?I.id:0,N=L[P];if(N!==void 0){for(let W in N){let z=N[W];for(let Z in z)h(z[Z].object),delete z[Z];delete N[W]}delete L[P],Object.keys(L).length===0&&delete i[F]}}}function C(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function xm(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _m(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Un&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==en&&x!==cn&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ot("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:T}}function ym(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Dn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,A=_*4,b=g.clippingState||null;c.value=b,b=h(p,u,A,f);for(let E=0;E!==A;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=f;A!==v;++A,b+=4)a.copy(d[A]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Au=256,vm=3,bm=20,qu=256,Yu=16,Mm=3,Sm=new k,wm=new Ct,Ao=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(wm));let m=new ys(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Au,bo(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===wi?this._setSize(t.image.length===0?Au:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=To(t,!1,!1),i=Math.log2(t)-vm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=To(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tm(),this._integrationMaterial=Am());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Mm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Em());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Tm(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function Am(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function Em(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function Rm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===hr||f===ur)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new br(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===hr||f===ur,v=f===ri||f===wi;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ao(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Ao(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===hr?u.mapping=ri:f===ur&&(u.mapping=wi),u}function c(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gn("WebGLRenderer: "+i+" extension not supported."),s}}}function Im(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,A=m.count>=65535?Zs:Ys,b=new A(Math.ceil(_/3)*6,1),E=b.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,C=0;y<_;y+=3){let M=x[y+0],I=x[y+1],F=x[y+2];E[C++]=M,E[C++]=I,E[C++]=I,E[C++]=F,E[C++]=F,E[C++]=M}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){let C=x+0,M=x+1,I=x+2;E[y++]=C,E[y++]=M,E[y++]=M,E[y++]=I,E[y++]=I,E[y++]=C}}b.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,b)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Pm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Lm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dm(n,t,e){let i=new WeakMap,s=new ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*d),x=new Hs(T,b,E,d);x.type=cn,x.needsUpdate=!0;let y=A*4;for(let M=0;M<d;M++){let I=m[M],F=g[M],L=_[M],P=b*E*4*M;for(let N=0;N<I.count;N++){let W=N*y;f===!0&&(s.fromBufferAttribute(I,N),T[P+W+0]=s.x,T[P+W+1]=s.y,T[P+W+2]=s.z,T[P+W+3]=0),p===!0&&(s.fromBufferAttribute(F,N),T[P+W+4]=s.x,T[P+W+5]=s.y,T[P+W+6]=s.z,T[P+W+7]=0),v===!0&&(s.fromBufferAttribute(L,N),T[P+W+8]=s.x,T[P+W+9]=s.y,T[P+W+10]=s.z,T[P+W+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Wt(b,E)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Nm(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Um={[zl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function Fm(n,t,e,i,s,r){let a=new Je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new bn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new _s(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,A=[],b=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let y=0;y<A.length;y++){let C=A[y];C.setSize&&C.setSize(T,x)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,y=a.height;A.length>0&&o===null&&(o=new Je(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}),c=new Je(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(M=>M.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new si(x,y),r===!0&&(l.format=Yn,l.type=zi)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let M=0;M<A.length;M++){let I=A[M];I.setSize&&I.setSize(x,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,x){if(m||T.toneMapping===qn&&A.length===0)return!1;if(_=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=qn,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let C=a,M=o;for(let I=0;I<A.length;I++){let F=A[I];F.enabled!==!1&&(F.render(T,M,C,y),F.needsSwap!==!1&&(C=M,M=M===o?c:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},Qt.getTransfer(p)===ie&&(d.defines.SRGB_TRANSFER="");let I=Um[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(_),T.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Zu=new $e,$u=new si(1,1),Ju=new Qs(1),Ku=new Hs,ju=new ma,Qu=new js,Eu=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function Ts(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ro(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Om(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Gm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Le(e,i)}}function Vm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Le(e,i)}}function Hm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),Le(e,i)}}function Wm(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function Ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function Zm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function Jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function Km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function Co(n){return n.version===0&&(n.compareFunction=ic,n.needsUpdate=!0),n}function jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Co($u):r=Zu,e.setTexture2D(t||r,s)}function Qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ju,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Co(Ju):r=Qu,e.setTextureCube(t||r,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ku,s)}function ng(n){switch(n){case 5126:return Om;case 35664:return Bm;case 35665:return km;case 35666:return zm;case 35674:return Gm;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return $m;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(n,t){n.uniform1fv(this.addr,t)}function sg(n,t){let e=Ts(t,this.size,2);n.uniform2fv(this.addr,e)}function rg(n,t){let e=Ts(t,this.size,3);n.uniform3fv(this.addr,e)}function ag(n,t){let e=Ts(t,this.size,4);n.uniform4fv(this.addr,e)}function og(n,t){let e=Ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lg(n,t){let e=Ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cg(n,t){let e=Ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hg(n,t){n.uniform1iv(this.addr,t)}function ug(n,t){n.uniform2iv(this.addr,t)}function dg(n,t){n.uniform3iv(this.addr,t)}function fg(n,t){n.uniform4iv(this.addr,t)}function pg(n,t){n.uniform1uiv(this.addr,t)}function mg(n,t){n.uniform2uiv(this.addr,t)}function gg(n,t){n.uniform3uiv(this.addr,t)}function xg(n,t){n.uniform4uiv(this.addr,t)}function _g(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Co($u):a=Zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ju,r[a])}function vg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Co(Ju):a=Qu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bg(n,t,e){let i=this.cache,s=t.length,r=Ro(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ku,r[a])}function Mg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return bg}}var vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Lu(n,t){n.seq.push(t),n.map[t.id]=t}function Sg(n,t,e){let i=n.name,s=i.length;for(xc.lastIndex=0;;){let r=xc.exec(i),a=xc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lu(e,l===void 0?new vc(o,n,t):new bc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Mc(o),Lu(e,d)),e=d}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Sg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Du(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wg=37297,Tg=0;function Ag(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Nu=new Gt;function Eg(n){Qt._getMatrix(Nu,Qt.workingColorSpace,n);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case zs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(n.getShaderSource(t),o)}else return r}function Rg(n,t){let e=Eg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[zl]:"Linear",[Gl]:"Reinhard",[Vl]:"Cineon",[Hl]:"ACESFilmic",[Xl]:"AgX",[ql]:"Neutral",[Wl]:"Custom"};function Ig(n,t){let e=Cg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new k;function Pg(){Qt.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Dg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ng(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function vr(n){return n!==""}function Fu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(n){return n.replace(Ug,Fg)}function Fg(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(Og,Bg)}function Bg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var kg={[Oi]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function zg(n){return kg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gg={[wi]:"ENVMAP_MODE_REFRACTION"};function Vg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[Na]:"ENVMAP_BLENDING_MULTIPLY",[iu]:"ENVMAP_BLENDING_MIX",[su]:"ENVMAP_BLENDING_ADD"};function Wg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[n.combine]||"ENVMAP_BLENDING_NONE"}function Xg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=zg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vg(e),d=Wg(e),u=Lg(e),f=Dg(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vr).join(`
`),m.length>0&&(m+=`
`)):(v=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=Sc(a),a=Fu(a,e),a=Ou(a,e),o=Sc(o),o=Fu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,A=g+m+o,b=Du(s,s.VERTEX_SHADER,_),E=Du(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(M){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",P=I.trim(),N=F.trim(),W=L.trim(),z=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,E);else{let q=Uu(s,b,"vertex"),Q=Uu(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+P+`
`+q+`
`+Q)}else P!==""?Ot("WebGLProgram: Program Info Log:",P):(N===""||W==="")&&(Z=!1);Z&&(M.diagnostics={runnable:z,programLog:P,vertexShader:{log:N,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(b),s.deleteShader(E),x=new Ss(s,p),y=Ng(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,wg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var qg=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tc(t),e.set(t,i)),i}},Tc=class{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}};function Yg(n){return n===Ti||n===gr||n===xr}function Zg(n,t,e,i,s,r){let a=new Ws,o=new wc,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,y,C,M,I,F){let L=M.fog,P=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||N,W),Z=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,xt=Q!==void 0?Q.length:0,Mt=0;P.morphAttributes.position!==void 0&&(Mt=1),P.morphAttributes.normal!==void 0&&(Mt=2),P.morphAttributes.color!==void 0&&(Mt=3);let Jt,K,yt,wt;if(Z){let gt=$n[Z];Jt=gt.vertexShader,K=gt.fragmentShader}else{Jt=x.vertexShader,K=x.fragmentShader;let gt=o.getVertexShaderStage(x),qt=o.getFragmentShaderStage(x);o.update(x,gt,qt),yt=gt.id,wt=qt.id}let Pt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Ht=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Dt=!!x.map,se=!!x.matcap,fe=!!z,Kt=fe&&z.isPMREMTexture===!0,Fe=!!x.aoMap,ve=!!x.lightMap,pn=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,An=!!x.displacementMap,Oe=!!x.emissiveMap,sn=!!x.metalnessMap,mn=!!x.roughnessMap,gn=x.anisotropy>0,B=x.clearcoat>0,xn=x.diffuseRoughness>0,me=x.dispersion>0,ge=x.retroreflectivity>0,lt=x.iridescence>0,Re=x.sheen>0,Nt=x.transmission>0,Vt=gn&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,S=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,et=xn&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,rt=lt&&!!x.iridescenceThicknessMap,ct=Re&&!!x.sheenColorMap,$=Re&&!!x.sheenRoughnessMap,J=!!x.specularMap,ot=!!x.specularColorMap,St=!!x.specularIntensityMap,D=Nt&&!!x.transmissionMap,Y=Nt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,ft=x.alphaTest>0,mt=!!x.alphaHash,Ut=!!x.extensions,it=qn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=n.toneMapping);let Xt=Kt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Jt,fragmentShader:K,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&I.instanceColor!==null,instancingMorph:Ht&&I.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:se,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Xt.length-1:null,envMapSize:Kt?Xt[0].width:null,aoMap:Fe,lightMap:ve,bumpMap:pn,normalMap:pe,displacementMap:An,emissiveMap:Oe,normalMapObjectSpace:pe&&x.normalMapType===ou,normalMapTangentSpace:pe&&x.normalMapType===vo,packedNormalMap:pe&&x.normalMapType===vo&&Yg(x.normalMap.format),metalnessMap:sn,roughnessMap:mn,anisotropy:gn,anisotropyMap:Vt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:xn,diffuseRoughnessMap:et,dispersion:me,retroreflection:ge,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:J,specularColorMap:ot,specularIntensityMap:St,transmission:Nt,transmissionMap:D,thicknessMap:Y,gradientMap:nt,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:mt,combine:x.combine,mapUv:Dt&&f(x.map.channel),aoMapUv:Fe&&f(x.aoMap.channel),lightMapUv:ve&&f(x.lightMap.channel),bumpMapUv:pn&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:An&&f(x.displacementMap.channel),emissiveMapUv:Oe&&f(x.emissiveMap.channel),metalnessMapUv:sn&&f(x.metalnessMap.channel),roughnessMapUv:mn&&f(x.roughnessMap.channel),anisotropyMapUv:Vt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ot&&f(x.specularColorMap.channel),specularIntensityMapUv:St&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:st&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||gn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Dt||st),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tn,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let y=u[x.type],C;if(y){let M=$n[y];C=vu.clone(M.uniforms)}else C=x.uniforms;return C}function A(x,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Xg(n,y,x,s),l.push(C),h.set(y,C)),C}function b(x){if(--x.usedTimes===0){let y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:T}}function $g(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function zu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function c(u,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let A=o(u,f,p,v,m,g);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function l(u,f,p,v,m,g){let _=o(u,f,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||Jg),i.length>1&&i.sort(f||zu),s.length>1&&s.sort(f||zu)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Kg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Gu,n.set(i,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ct};break;case"SpotLight":e={position:new k,direction:new k,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var t1=0;function e1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function n1(n){let t=new jg,e=Qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ne,a=new ne;function o(l){let h=0,d=0,u=0,f=0,p=0,v=0,m=0,g=0,_=0,A=0,b=0,E=0,T=0,x=0,y=0,C=0;l.sort(e1);for(let I=0,F=l.length;I<F;I++){let L=l[I],P=L.color,N=L.intensity,W=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ti?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=P.r*N,d+=P.g*N,u+=P.b*N;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=z;let xt=q.getViewportCount();for(let Mt=0;Mt<xt;Mt++)i.sunShadowMatrix[v+Mt]=q.getMatrix(Mt),i.sunShadowCascade[v+Mt]=q._cascadeData[Mt];v+=xt,p++}i.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=Z,m++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(P).multiplyScalar(N),Z.distance=W,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[_]=Z;let q=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=z,x++}_++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(P).multiplyScalar(N),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=Z,A++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let q=L.shadow,Q=e.get(L);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(N),Z.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[b]=Z,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let M=i.hash;(M.sunLength!==f||M.directionalLength!==m||M.pointLength!==g||M.spotLength!==_||M.rectAreaLength!==A||M.hemiLength!==b||M.numSunShadows!==p||M.numDirectionalShadows!==E||M.numPointShadows!==T||M.numSpotShadows!==x||M.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=A,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,M.sunLength=f,M.directionalLength=m,M.pointLength=g,M.spotLength=_,M.rectAreaLength=A,M.hemiLength=b,M.numSunShadows=p,M.numDirectionalShadows=E,M.numPointShadows=T,M.numSpotShadows=x,M.numSpotMaps=y,i.version=t1++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let b=l[_];if(b.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(b.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Vu(n){let t=new n1(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function i1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vu(n),t.set(s,[o])):r>=a.length?(o=new Vu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r1=`uniform sampler2D shadow_pass;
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
}`,a1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],o1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Hu=new ne,yr=new k,_c=new k;function l1(n,t,e){let i=new _i,s=new Wt,r=new Wt,a=new ae,o=new va,c=new ba,l={},h=e.maxTextureSize,d={[Si]:Ke,[Ke]:Si,[tn]:tn},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:s1,fragmentShader:r1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new bn;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let g=this.type;this.render=function(T,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Bh&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let C=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=T.length;P<N;P++){let W=T[P],z=W.shadow;if(z===void 0){Ot("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vs){if(W.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Je(s.x,s.y,{format:Ti,type:hn,minFilter:Ee,magFilter:Ee,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new si(s.x,s.y,cn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Vn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye}else W.isPointLight?(z.map=new br(s.x),z.map.depthTexture=new Qs(s.x,Nn)):(z.map=new Je(s.x,s.y),z.map.depthTexture=new si(s.x,s.y,Nn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Vn,this.type===Oi?(z.map.depthTexture.compareFunction=q?nc:ec,z.map.depthTexture.minFilter=Ee,z.map.depthTexture.magFilter=Ee):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ye,z.map.depthTexture.magFilter=ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let xt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let Mt=0;Mt<Q;Mt++){let Jt=z.getCamera(Mt);if(W.isPointLight){let K=z.camera,yt=z.matrix,wt=W.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),yr.setFromMatrixPosition(W.matrixWorld),K.position.copy(yr),_c.copy(K.position),_c.add(a1[Mt]),K.up.copy(o1[Mt]),K.lookAt(_c),K.updateMatrixWorld(),yt.makeTranslation(-yr.x,-yr.y,-yr.z),Hu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hu,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(z.map),n.clear());let K=z.getViewport(Mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=z.getFrustum(Mt),b(x,y,Jt,W,xt,this.type)}z.isPointLightShadow!==!0&&this.type===vs&&_(z,y),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,M,I)};function _(T,x){let y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(s.x,s.y,{format:Ti,type:hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,y,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,y,f,v,null)}function A(T,x,y,C){let M=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=y.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=M.uuid,L=x.uuid,P=l[F];P===void 0&&(P={},l[F]=P);let N=P[L];N===void 0&&(N=M.clone(),P[L]=N,x.addEventListener("dispose",E)),M=N}if(M.visible=x.visible,M.wireframe=x.wireframe,C===vs?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:d[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=y}return M}function b(T,x,y,C,M,I){if(T.visible===!1)return;if(T.layers.test(M)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===vs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let P=t.update(T),N=T.material;if(Array.isArray(N)){let W=P.groups;for(let z=0,Z=W.length;z<Z;z++){let q=W[z],Q=N[q.materialIndex];if(Q&&Q.visible){let xt=A(T,Q,C,I);T.onBeforeShadow(n,T,x,y,P,xt,q),n.renderBufferDirect(y,null,P,xt,T,q),T.onAfterShadow(n,T,x,y,P,xt,q)}}}else if(N.visible){let W=A(T,N,C,I);T.onBeforeShadow(n,T,x,y,P,W,null),n.renderBufferDirect(y,null,P,W,T,null),T.onAfterShadow(n,T,x,y,P,W,null)}}let L=T.children;for(let P=0,N=L.length;P<N;P++)b(L[P],x,y,C,M,I)}function E(T){T.target.removeEventListener("dispose",E);for(let y in l){let C=l[y],M=T.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}function c1(n,t){function e(){let D=!1,Y=new ae,nt=null,st=new ae(0,0,0,0);return{setMask:function(ft){nt!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){D=ft},setClear:function(ft,mt,Ut,it,Xt){Xt===!0&&(ft*=it,mt*=it,Ut*=it),Y.set(ft,mt,Ut,it),st.equals(Y)===!1&&(n.clearColor(ft,mt,Ut,it),st.copy(Y))},reset:function(){D=!1,nt=null,st.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,nt=null,st=null,ft=null;return{setReversed:function(mt){if(Y!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(mt){mt?vt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!D&&(n.depthMask(mt),nt=mt)},setFunc:function(mt){if(Y&&(mt=_u[mt]),st!==mt){switch(mt){case ia:n.depthFunc(n.NEVER);break;case sa:n.depthFunc(n.ALWAYS);break;case ra:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case aa:n.depthFunc(n.EQUAL);break;case oa:n.depthFunc(n.GEQUAL);break;case la:n.depthFunc(n.GREATER);break;case ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=mt}},setLocked:function(mt){D=mt},setClear:function(mt){ft!==mt&&(ft=mt,Y&&(mt=1-mt),n.clearDepth(mt))},reset:function(){D=!1,nt=null,st=null,ft=null,Y=!1}}}function s(){let D=!1,Y=null,nt=null,st=null,ft=null,mt=null,Ut=null,it=null,Xt=null;return{setTest:function(Rt){D||(Rt?vt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Rt){Y!==Rt&&!D&&(n.stencilMask(Rt),Y=Rt)},setFunc:function(Rt,gt,qt){(nt!==Rt||st!==gt||ft!==qt)&&(n.stencilFunc(Rt,gt,qt),nt=Rt,st=gt,ft=qt)},setOp:function(Rt,gt,qt){(mt!==Rt||Ut!==gt||it!==qt)&&(n.stencilOp(Rt,gt,qt),mt=Rt,Ut=gt,it=qt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){Xt!==Rt&&(n.clearStencil(Rt),Xt=Rt)},reset:function(){D=!1,Y=null,nt=null,st=null,ft=null,mt=null,Ut=null,it=null,Xt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,A=null,b=null,E=null,T=null,x=null,y=new Ct(0,0,0),C=0,M=!1,I=null,F=null,L=null,P=null,N=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=Z>=2);let Q=null,xt={},Mt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),K=new ae().fromArray(Mt),yt=new ae().fromArray(Jt);function wt(D,Y,nt,st){let ft=new Uint8Array(4),mt=n.createTexture();n.bindTexture(D,mt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<nt;Ut++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(Y+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return mt}let Pt={};Pt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(cs),pe(!1),An(Ul),vt(n.CULL_FACE),ve(Bi);function vt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ht(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function we(D,Y){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[D]===Y?!1:(n.bindFramebuffer(D,Y),u[D]=Y,!0)}function Dt(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function se(D,Y){let nt=p,st=!1;if(D){nt=f.get(Y),nt===void 0&&(nt=[],f.set(Y,nt));let ft=D.textures;if(nt.length!==ft.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,Ut=ft.length;mt<Ut;mt++)nt[mt]=n.COLOR_ATTACHMENT0+mt;nt.length=ft.length,st=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,st=!0);st&&n.drawBuffers(nt)}function fe(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let Kt={[ki]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[Gh]:n.FUNC_REVERSE_SUBTRACT};Kt[Vh]=n.MIN,Kt[Hh]=n.MAX;let Fe={[Wh]:n.ZERO,[Xh]:n.ONE,[qh]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[jh]:n.SRC_ALPHA_SATURATE,[Jh]:n.DST_COLOR,[Zh]:n.DST_ALPHA,[Yh]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[Kh]:n.ONE_MINUS_DST_COLOR,[$h]:n.ONE_MINUS_DST_ALPHA,[Qh]:n.CONSTANT_COLOR,[tu]:n.ONE_MINUS_CONSTANT_COLOR,[eu]:n.CONSTANT_ALPHA,[nu]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(D,Y,nt,st,ft,mt,Ut,it,Xt,Rt){if(D===Bi){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(vt(n.BLEND),m=!0),D!==kh){if(D!==g||Rt!==M){if((_!==ki||E!==ki)&&(n.blendEquation(n.FUNC_ADD),_=ki,E=ki),Rt)switch(D){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFunc(n.ONE,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ol:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}A=null,b=null,T=null,x=null,y.set(0,0,0),C=0,g=D,M=Rt}return}ft=ft||Y,mt=mt||nt,Ut=Ut||st,(Y!==_||ft!==E)&&(n.blendEquationSeparate(Kt[Y],Kt[ft]),_=Y,E=ft),(nt!==A||st!==b||mt!==T||Ut!==x)&&(n.blendFuncSeparate(Fe[nt],Fe[st],Fe[mt],Fe[Ut]),A=nt,b=st,T=mt,x=Ut),(it.equals(y)===!1||Xt!==C)&&(n.blendColor(it.r,it.g,it.b,Xt),y.copy(it),C=Xt),g=D,M=!1}function pn(D,Y){D.side===tn?Ht(n.CULL_FACE):vt(n.CULL_FACE);let nt=D.side===Ke;Y&&(nt=!nt),pe(nt),D.blending===bs&&D.transparent===!1?ve(Bi):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let st=D.stencilWrite;o.setTest(st),st&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),sn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function An(D){D!==Fh?(vt(n.CULL_FACE),D!==F&&(D===Ul?n.cullFace(n.BACK):D===Oh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),F=D}function Oe(D){D!==L&&(z&&n.lineWidth(D),L=D)}function sn(D,Y,nt){D?(vt(n.POLYGON_OFFSET_FILL),(P!==Y||N!==nt)&&(P=Y,N=nt,a.getReversed()&&(Y=-Y,nt=-nt),n.polygonOffset(Y,nt))):Ht(n.POLYGON_OFFSET_FILL)}function mn(D){D?vt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function gn(D){D===void 0&&(D=n.TEXTURE0+W-1),Q!==D&&(n.activeTexture(D),Q=D)}function B(D,Y,nt){nt===void 0&&(Q===null?nt=n.TEXTURE0+W-1:nt=Q);let st=xt[nt];st===void 0&&(st={type:void 0,texture:void 0},xt[nt]=st),(st.type!==D||st.texture!==Y)&&(Q!==nt&&(n.activeTexture(nt),Q=nt),n.bindTexture(D,Y||Pt[D]),st.type=D,st.texture=Y)}function xn(){let D=xt[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function lt(){try{n.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Re(){try{n.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function R(){try{n.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function S(){try{n.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function G(){try{n.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function et(){try{n.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function j(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function rt(D,Y){d[D]!==Y&&(n.pixelStorei(D,Y),d[D]=Y)}function ct(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function $(D){yt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),yt.copy(D))}function J(D,Y){let nt=l.get(Y);nt===void 0&&(nt=new WeakMap,l.set(Y,nt));let st=nt.get(D);st===void 0&&(st=n.getUniformBlockIndex(Y,D.name),n.uniformBlockBinding(Y,st,st),nt.set(D,st))}function ot(D,Y,nt){let ft=l.get(Y).get(D);c[ft]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,nt),c[ft]=nt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,xt={},u={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,A=null,b=null,E=null,T=null,x=null,y=new Ct(0,0,0),C=0,M=!1,I=null,F=null,L=null,P=null,N=null,K.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ht,bindFramebuffer:we,getBoundFramebuffer:Dt,drawBuffers:se,useProgram:fe,setBlending:ve,setMaterial:pn,setFlipSided:pe,setCullFace:An,setLineWidth:Oe,setPolygonOffset:sn,setScissorTest:mn,activeTexture:gn,bindTexture:B,unbindTexture:xn,compressedTexImage2D:me,compressedTexImage3D:ge,texImage2D:G,texImage3D:et,pixelStorei:rt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ot,texStorage2D:R,texStorage3D:S,texSubImage2D:lt,texSubImage3D:Re,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Vt,scissor:ct,viewport:$,reset:St}}function h1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Gs("canvas")}function _(R,S,G){let et=1,j=Vt(R);if((j.width>G||j.height>G)&&(et=G/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(et*j.width),ct=Math.floor(et*j.height);u===void 0&&(u=g(rt,ct));let $=S?g(rt,ct):u;return $.width=rt,$.height=ct,$.getContext("2d").drawImage(R,0,0,rt,ct),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ct+")."),$}else return"data"in R&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function A(R){return R.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,S,G,et,j,rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8),G===n.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),G===n.SHORT&&ct&&($=ct.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),S===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8),G===n.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),G===n.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),G===n.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let J=rt?zs:Qt.getTransfer(j);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=J===ie?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),G===n.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,S){let G;return R?S===null||S===Nn||S===zi?G=n.DEPTH24_STENCIL8:S===cn?G=n.DEPTH32F_STENCIL8:S===Ms&&(G=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Nn||S===zi?G=n.DEPTH_COMPONENT24:S===cn?G=n.DEPTH_COMPONENT32F:S===Ms&&(G=n.DEPTH_COMPONENT16),G}function y(R,S){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==ye&&R.minFilter!==Ee?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),v.register(R,S,S)}function M(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function I(R){L(R.target)}function F(R){P(R.target)}function L(R){R.removeEventListener("dispose",I),M(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",F),M(R),Z(R)}function N(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):L(S))}p.clear(),d.clear()}function W(R){let S=i.get(R);if(S.__webglInit===void 0)return;let G=R.source,et=f.get(G);if(et){let j=et[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(R),Object.keys(et).length===0&&f.delete(G)}i.remove(R)}function z(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let G=R.source,et=f.get(G);delete et[S.__cacheKey],a.memory.textures--}function Z(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&L(G),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let rt=0;rt<S.__webglFramebuffer[j].length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[j][rt]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,rt=et.length;j<rt;j++){let ct=i.get(et[j]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(R)}let q=0;function Q(){q=0}function xt(){return q}function Mt(R){q=R}function Jt(){let R=q;return R>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function yt(R,S){let G=i.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let et=R.image;if(et===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function wt(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ve(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function Pt(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ve(G,R,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function vt(R,S){let G=i.get(R);if(R.version>0&&G.__version!==R.version){pn(G,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let Ht={[ha]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},we={[ye]:n.NEAREST,[Ua]:n.NEAREST_MIPMAP_NEAREST,[Zl]:n.NEAREST_MIPMAP_LINEAR,[Ee]:n.LINEAR,[ru]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},Dt={[cu]:n.NEVER,[ic]:n.ALWAYS,[hu]:n.LESS,[ec]:n.LEQUAL,[uu]:n.EQUAL,[nc]:n.GEQUAL,[du]:n.GREATER,[fu]:n.NOTEQUAL};function se(R,S){let G=S.magFilter,et=S.minFilter;if(S.type===cn&&S.format!==Vn&&S.format!==Yn&&t.has("OES_texture_float_linear")===!1&&((G!==ye||et!==ye&&et!==Ua)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ye,et=et!==ye&&et!==Ee&&S.mipmaps.length>0?Ua:ye),n.texParameteri(R,n.TEXTURE_WRAP_S,Ht[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ht[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ht[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,we[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,we[et]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ye||S.minFilter!==Zl&&S.minFilter!==ai||S.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I),C(S));let et=S.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let rt=K(S);if(rt!==R.__cacheKey){j[rt]===void 0&&(j[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[rt].usedTimes++;let ct=j[R.__cacheKey];ct!==void 0&&(j[R.__cacheKey].usedTimes--,ct.usedTimes===0&&z(S)),R.__cacheKey=rt,R.__webglTexture=j[rt].texture}return G}function Kt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Fe(R,S,G,et){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,et,S.data);else{rt.sort((St,D)=>St.start-D.start);let ct=0;for(let St=1;St<rt.length;St++){let D=rt[ct],Y=rt[St],nt=D.start+D.count,st=Kt(Y.start,S.width,4),ft=Kt(D.start,S.width,4);Y.start<=nt+1&&st===ft&&Kt(Y.start+Y.count-1,S.width,4)===st?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++ct,rt[ct]=Y)}rt.length=ct+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let St=0,D=rt.length;St<D;St++){let Y=rt[St],nt=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ft=nt%S.width,mt=Math.floor(nt/S.width),Ut=st,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(n.TEXTURE_2D,0,ft,mt,Ut,it,G,et,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function ve(R,S,G){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);let j=fe(R,S),rt=S.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+G);let ct=i.get(rt);if(rt.version!==ct.__version||j===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=Qt.getPrimaries(Qt.workingColorSpace),Xt=S.colorSpace===oi?null:Qt.getPrimaries(S.colorSpace),Rt=S.colorSpace===oi||it===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=_(S.image,!1,s.maxTextureSize);J=Nt(S,J);let ot=r.convert(S.format,S.colorSpace),St=r.convert(S.type),D=T(S.internalFormat,ot,St,S.normalized,S.colorSpace,S.isVideoTexture);se(et,S);let Y,nt=S.mipmaps,st=S.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,mt=rt.dataReady,Ut=y(S,J);if(S.isDepthTexture)D=x(S.format===Yn,S.type),ft&&(st?e.texStorage2D(n.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,ot,St,null));else if(S.isDataTexture)if(nt.length>0){st&&ft&&e.texStorage2D(n.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],st?mt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,St,Y.data):e.texImage2D(n.TEXTURE_2D,it,D,Y.width,Y.height,0,ot,St,Y.data);S.generateMipmaps=!1}else st?(ft&&e.texStorage2D(n.TEXTURE_2D,Ut,D,J.width,J.height),mt&&Fe(S,J,ot,St)):e.texImage2D(n.TEXTURE_2D,0,D,J.width,J.height,0,ot,St,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,D,nt[0].width,nt[0].height,J.depth);for(let it=0,Xt=nt.length;it<Xt;it++)if(Y=nt[it],S.format!==Un)if(ot!==null)if(st){if(mt)if(S.layerUpdates.size>0){let Rt=uc(Y.width,Y.height,S.format,S.type);for(let gt of S.layerUpdates){let qt=Y.data.subarray(gt*Rt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,gt,Y.width,Y.height,1,ot,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,D,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,St,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,D,Y.width,Y.height,J.depth,0,ot,St,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(n.TEXTURE_2D,Ut,D,nt[0].width,nt[0].height);for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],S.format!==Un?ot!==null?st?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,it,D,Y.width,Y.height,0,Y.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,St,Y.data):e.texImage2D(n.TEXTURE_2D,it,D,Y.width,Y.height,0,ot,St,Y.data)}else if(S.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,D,J.width,J.height,J.depth),mt)if(S.layerUpdates.size>0){let it=uc(J.width,J.height,S.format,S.type);for(let Xt of S.layerUpdates){let Rt=J.data.subarray(Xt*it/J.data.BYTES_PER_ELEMENT,(Xt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,J.width,J.height,1,ot,St,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ot,St,J.data);else if(S.isData3DTexture)st?(ft&&e.texStorage3D(n.TEXTURE_3D,Ut,D,J.width,J.height,J.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,St,J.data)):e.texImage3D(n.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ot,St,J.data);else if(S.isFramebufferTexture){if(ft)if(st)e.texStorage2D(n.TEXTURE_2D,Ut,D,J.width,J.height);else{let it=J.width,Xt=J.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,D,it,Xt,0,ot,St,null),it>>=1,Xt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(S),it.onpaint=qt=>{let Te=qt.changedElements;for(let En of d)Te.includes(En.image)&&(En.needsUpdate=!0)},it.requestPaint();return}let Xt;try{Xt=it.getElementImageDefaultSize(J)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;it.requestPaint();return}let Rt=Math.ceil(Xt.width),gt=Math.ceil(Xt.height);if(Rt===0||gt===0)return;(ft||R.__width!==Rt||R.__height!==gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Rt,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Rt,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&ft){let it=Vt(nt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,D,it.width,it.height)}for(let it=0,Xt=nt.length;it<Xt;it++)Y=nt[it],st?mt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ot,St,Y):e.texImage2D(n.TEXTURE_2D,it,D,ot,St,Y);S.generateMipmaps=!1}else if(st){if(ft){let it=Vt(J);e.texStorage2D(n.TEXTURE_2D,Ut,D,it.width,it.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,St,J)}else e.texImage2D(n.TEXTURE_2D,0,D,ot,St,J);A(S)&&S.mipmapsAutoUpdate===!0&&b(et),ct.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pn(R,S,G){if(S.image.length!==6)return;let et=fe(R,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let rt=i.get(j);if(j.version!==rt.__version||et===!0){e.activeTexture(n.TEXTURE0+G);let ct=Qt.getPrimaries(Qt.workingColorSpace),$=S.colorSpace===oi?null:Qt.getPrimaries(S.colorSpace),J=S.colorSpace===oi||ct===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,St=S.image[0]&&S.image[0].isDataTexture,D=[];for(let gt=0;gt<6;gt++)!ot&&!St?D[gt]=_(S.image[gt],!0,s.maxCubemapSize):D[gt]=St?S.image[gt].image:S.image[gt],D[gt]=Nt(S,D[gt]);let Y=D[0],nt=r.convert(S.format,S.colorSpace),st=r.convert(S.type),ft=T(S.internalFormat,nt,st,S.normalized,S.colorSpace),mt=S.isVideoTexture!==!0,Ut=rt.__version===void 0||et===!0,it=j.dataReady,Xt=y(S,Y);se(n.TEXTURE_CUBE_MAP,S);let Rt;if(S.isDepthTexture){if(ft=x(S.format===Yn,S.type),Ut)if(mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,Y.width,Y.height,0,nt,st,null)}else if(ot){mt&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ft,Y.width,Y.height);for(let gt=0;gt<6;gt++){Rt=D[gt].mipmaps;for(let qt=0;qt<Rt.length;qt++){let Te=Rt[qt];S.format!==Un?nt!==null?mt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,0,0,Te.width,Te.height,nt,Te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,ft,Te.width,Te.height,0,Te.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,0,0,Te.width,Te.height,nt,st,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt,ft,Te.width,Te.height,0,nt,st,Te.data)}}}else{if(Rt=S.mipmaps,mt&&Ut){Rt.length>0&&Xt++;let gt=Vt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(St){mt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,D[gt].width,D[gt].height,nt,st,D[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,D[gt].width,D[gt].height,0,nt,st,D[gt].data);for(let qt=0;qt<Rt.length;qt++){let En=Rt[qt].image[gt].image;mt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,0,0,En.width,En.height,nt,st,En.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,ft,En.width,En.height,0,nt,st,En.data)}}else{mt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,st,D[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,nt,st,D[gt]);for(let qt=0;qt<Rt.length;qt++){let Te=Rt[qt];mt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,0,0,nt,st,Te.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,qt+1,ft,nt,st,Te.image[gt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),rt.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pe(R,S,G,et,j,rt){let ct=r.convert(G.format,G.colorSpace),$=r.convert(G.type),J=T(G.internalFormat,ct,$,G.normalized,G.colorSpace),ot=i.get(S),St=i.get(G);if(St.__renderTarget=S,!ot.__hasExternalTextures){let D=Math.max(1,S.width>>rt),Y=Math.max(1,S.height>>rt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,J,D,Y,S.depth,0,ct,$,null):e.texImage2D(j,rt,J,D,Y,0,ct,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),lt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,j,St.__webglTexture,0,ge(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,j,St.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function An(R,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let et=S.depthTexture,j=et&&et.isDepthTexture?et.type:null,rt=x(S.stencilBuffer,j),ct=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(S),rt,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(S),rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,rt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,R)}else{let et=S.textures;for(let j=0;j<et.length;j++){let rt=et[j],ct=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),J=T(rt.internalFormat,ct,$,rt.normalized,rt.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(S),J,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(R,S,G){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let rt=et?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),et?vt(S.depthTexture,0):yt(S.depthTexture,0);let ct=j.__webglTexture,$=ge(S),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ot=S.depthTexture.format===Yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Vn)lt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,J,ct,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ot,J,ct,0);else if(S.depthTexture.format===Yn)lt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,J,ct,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ot,J,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(R){let S=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=et}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Oe(S.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],R,0):Oe(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=n.createRenderbuffer(),An(S.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),An(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mn(R,S,G){let et=i.get(R);S!==void 0&&pe(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&sn(R)}function gn(R){let S=R.texture,G=i.get(R),et=i.get(S);R.addEventListener("dispose",F),C(R);let j=R.textures,rt=R.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,a.memory.textures++),rt){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<S.mipmaps.length;J++)G.__webglFramebuffer[$][J]=n.createFramebuffer()}else G.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)G.__webglFramebuffer[$]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ct)for(let $=0,J=j.length;$<J;$++){let ot=i.get(j[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];G.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ot=r.convert(J.format,J.colorSpace),St=r.convert(J.type),D=T(J.internalFormat,ot,St,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,D,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,G.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),An(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),se(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)pe(G.__webglFramebuffer[$][J],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else pe(G.__webglFramebuffer[$],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,J=j.length;$<J;$++){let ot=j[$],St=i.get(ot),D=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,St.__webglTexture),se(D,ot),pe(G.__webglFramebuffer,R,ot,n.COLOR_ATTACHMENT0+$,D,0),A(ot)&&b(D)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),se($,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)pe(G.__webglFramebuffer[J],R,S,n.COLOR_ATTACHMENT0,$,J);else pe(G.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,$,0);A(S)?b($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&sn(R)}function B(R){let S=R.textures;for(let G=0,et=S.length;G<et;G++){let j=S[G];if(A(j)&&j.mipmapsAutoUpdate===!0){let rt=E(R),ct=i.get(j).__webglTexture;e.bindTexture(rt,ct),b(rt),e.unbindTexture()}}}let xn=[];function me(R){if(R.samples>0){if(lt(R)===!1){let S=R.textures,G=R.width,et=R.height,j=n.COLOR_BUFFER_BIT,rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(R),$=S.length>1;if($)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=i.get(S[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,G,et,0,0,G,et,j,n.NEAREST),c===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+ot),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&xn.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=i.get(S[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Re(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Nt(R,S){let G=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ks&&G!==oi&&(Qt.getTransfer(G)===ie?(et!==Un||j!==en)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",G)),S}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Jt,this.resetTextureUnits=Q,this.getTextureUnits=xt,this.setTextureUnits=Mt,this.setTexture2D=yt,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=lt,this.dispose=N}function u1(n,t){function e(i,s=oi){let r,a=Qt.getTransfer(s);if(i===en)return n.UNSIGNED_BYTE;if(i===Oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return n.BYTE;if(i===Jl)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===cn)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===Ql)return n.ALPHA;if(i===tc)return n.RGB;if(i===Un)return n.RGBA;if(i===Vn)return n.DEPTH_COMPONENT;if(i===Yn)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Ti)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Va)return n.RGBA_INTEGER;if(i===dr||i===fr||i===pr||i===mr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Wa||i===Xa||i===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Za||i===$a||i===Ja||i===Ka||i===gr||i===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===Za)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ja)return r.COMPRESSED_R11_EAC;if(i===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gr)return r.COMPRESSED_RG11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===to||i===eo||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===to)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===po)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xo||i===_o||i===xr||i===yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:d1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends Hn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Ac,g={},_=e.getContextAttributes(),A=null,b=null,E=[],T=[],x=new Wt,y=null,C=null,M=new Be;M.viewport=new ae;let I=new Be;I.viewport=new ae;let F=[M,I],L=new La,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let yt=E[K];return yt===void 0&&(yt=new fs,E[K]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(K){let yt=E[K];return yt===void 0&&(yt=new fs,E[K]=yt),yt.getGripSpace()},this.getHand=function(K){let yt=E[K];return yt===void 0&&(yt=new fs,E[K]=yt),yt.getHandSpace()};function W(K){let yt=T.indexOf(K.inputSource);if(yt===-1)return;let wt=E[yt];wt!==void 0&&(wt.update(K.inputSource,K.frame,l||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<E.length;K++){let yt=T[K];yt!==null&&(T[K]=null,E[K].disconnect(yt))}P=null,N=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,b=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Yn:Vn,Pt=_.stencil?zi:Nn);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Je(u.textureWidth,u.textureHeight,{format:Un,type:en,depthTexture:new si(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Je(f.framebufferWidth,f.framebufferHeight,{format:Un,type:en,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let yt=0;yt<K.removed.length;yt++){let wt=K.removed[yt],Pt=T.indexOf(wt);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(wt))}for(let yt=0;yt<K.added.length;yt++){let wt=K.added[yt],Pt=T.indexOf(wt);if(Pt===-1){for(let Ht=0;Ht<E.length;Ht++)if(Ht>=T.length){T.push(wt),Pt=Ht;break}else if(T[Ht]===null){T[Ht]=wt,Pt=Ht;break}if(Pt===-1)break}let vt=E[Pt];vt&&vt.connect(wt)}}function q(K,yt){yt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(yt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let yt=K.near,wt=K.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),L.near=I.near=M.near=yt,L.far=I.far=M.far=wt,(P!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,N=L.far),L.layers.mask=K.layers.mask|6,M.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Pt=K.parent,vt=L.cameras;q(L,Pt);for(let Ht=0;Ht<vt.length;Ht++)q(vt[Ht],Pt);L.projectionMatrix.copy(M.projectionMatrix),L.projectionMatrixInverse.copy(M.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,L,Pt)};function Q(K,yt,wt){wt===null?K.matrix.copy(yt.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(yt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(yt.projectionMatrix),K.projectionMatrixInverse.copy(yt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let xt=null;function Mt(K,yt){if(h=yt.getViewerPose(l||a),p=yt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Pt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let Dt=0;Dt<wt.length;Dt++){let se=wt[Dt],fe=null;if(f!==null)fe=f.getViewport(se);else{let Fe=d.getViewSubImage(u,se);fe=Fe.viewport,Dt===0&&(t.setRenderTargetTextures(b,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(b))}let Kt=F[Dt];Kt===void 0&&(Kt=new Be,Kt.layers.enable(Dt),Kt.viewport=new ae,F[Dt]=Kt),Kt.matrix.fromArray(se.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(se.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(fe.x,fe.y,fe.width,fe.height),Dt===0&&(L.matrix.copy(Kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Kt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Dt=d.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let se=wt[Dt].camera;if(se){let fe=g[se];fe||(fe=new tr,g[se]=fe);let Kt=d.getCameraImage(se);fe.sourceTexture=Kt}}}}for(let wt=0;wt<E.length;wt++){let Pt=T[wt],vt=E[wt];Pt!==null&&vt!==void 0&&vt.update(Pt,yt,l||a)}xt&&xt(K,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Jt=new Wu;Jt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){xt=K},this.dispose=function(){}}},p1=new ne,td=new Gt;td.set(-1,0,0,0,1,0,0,0,1);function m1(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,lc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,A):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),A=_.envMap,b=_.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(td),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g1(n,t,e,i){let s={},r={};function a(_,A){let b=A.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,A){let b=s[_.id];b===void 0&&(p(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",m));let E=A.program;i.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let A=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(_){let A=s[_.id],b=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=b.length;T<x;T++){let y=b[T];if(Array.isArray(y))for(let C=0,M=y.length;C<M;C++)h(y[C],T,C,E);else h(y,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,b,E){if(u(_,A,b,E)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let M=x[C],I=v(M,!0);d(M,_.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function d(_,A,b){typeof _=="number"||typeof _=="boolean"?A[b]=_:_.isMatrix3?(A[b]=_.elements[0],A[b+1]=_.elements[1],A[b+2]=_.elements[2],A[b+3]=0,A[b+4]=_.elements[3],A[b+5]=_.elements[4],A[b+6]=_.elements[5],A[b+7]=0,A[b+8]=_.elements[6],A[b+9]=_.elements[7],A[b+10]=_.elements[8],A[b+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-b),b):_.toArray(A,b)}function u(_,A,b,E){let T=_.value,x=A+"_"+b;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let y=E[x],C=!1;for(let M=0;M<T.length;M++)f(T[M],y,M)===!0&&(C=!0);return C}return f(T,E,x)}function f(_,A,b){if(A[b]===void 0)return typeof _=="number"||typeof _=="boolean"?A[b]=_:ArrayBuffer.isView(_)?A[b]=_.slice():A[b]=_.clone(),!0;{let E=A[b];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return A[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let A=_.uniforms,b=0,E=16;for(let x=0,y=A.length;x<y;x++){let C=Array.isArray(A[x])?A[x]:[A[x]];for(let M=0,I=C.length;M<I;M++){let F=C[M],L=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(A[x])||Array.isArray(F.value),N=b;for(let z=0,Z=L.length;z<Z;z++){let q=L[z],Q=v(q,P),xt=b%E,Mt=xt%Q.boundary,Jt=xt+Mt;b+=Mt,Jt!==0&&E-Jt<Q.storage&&(b+=E-Jt),z===0&&(N=b),b+=Q.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((b-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let T=b%E;return T>0&&(b+=E-T),_.__size=b,_.__cache={},this}function v(_,A){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let A=_.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function _1(){return Zn===null&&(Zn=new $s(x1,16,16,Ti,hn),Zn.name="DFG_LUT",Zn.minFilter=Ee,Zn.magFilter=Ee,Zn.wrapS=zn,Zn.wrapT=zn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Eo=class{constructor(t={}){let{canvas:e=mu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=en}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Va,Ga,za]),g=new Set([en,Nn,Ms,zi,Oa,Ba]),_=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1,F=null,L=null,P=null,N=null;this._outputColorSpace=He;let W=0,z=0,Z=null,q=-1,Q=null,xt=new ae,Mt=new ae,Jt=null,K=new Ct(0),yt=0,wt=e.width,Pt=e.height,vt=1,Ht=null,we=null,Dt=new ae(0,0,wt,Pt),se=new ae(0,0,wt,Pt),fe=!1,Kt=new _i,Fe=new xa,ve=!1,pn=!1,pe=new ne,An=new k,Oe=new ae,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return Z===null?vt:1}let B=i;function xn(w,O){return e.getContext(w,O)}let me,ge,lt,Re,Nt,Vt,R,S,G,et,j,rt,ct,$,J,ot,St,D,Y,nt,st,ft,mt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let O="webgl2";if(B=xn(O,w),B===null)throw xn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+w.message),w}function Ut(){me=new Cm(B),me.init(),st=new u1(B,me),ge=new _m(B,me,t,st),lt=new c1(B,me),ge.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),L=B.createFramebuffer(),P=B.createFramebuffer(),N=B.createFramebuffer(),Re=new Lm(B),Nt=new $g,Vt=new h1(B,me,lt,Nt,ge,st,Re),R=new Rm(M),S=new Pf(B),ft=new gm(B,S),G=new Im(B,S,Re,ft),et=new Nm(B,G,S,ft,Re),D=new Dm(B,ge,Vt),J=new ym(Nt),j=new Zg(M,R,me,ge,ft,J),rt=new m1(M,Nt),ct=new Kg,$=new i1(me),St=new mm(M,R,lt,et,p,c),ot=new l1(M,et,ge),mt=new g1(B,Re,ge,lt),Y=new xm(B,me,Re),nt=new Pm(B,me,Re),Re.programs=j.programs,M.capabilities=ge,M.extensions=me,M.properties=Nt,M.renderLists=ct,M.shadowMap=ot,M.state=lt,M.info=Re}v!==en&&(C=new Fm(v,e.width,e.height,o,s,r));let it=new Ec(M,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w===void 0||w===vt||(vt=w,this.setSize(wt,Pt,!1))},this.getSize=function(w){return w.set(wt,Pt)},this.setSize=function(w,O,X=!0){if(it.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,Pt=O,e.width=Math.floor(w*vt),e.height=Math.floor(O*vt),X===!0&&(e.style.width=w+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(wt*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(w,O,X){wt=w,Pt=O,vt=X,e.width=Math.floor(w*X),e.height=Math.floor(O*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===en){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xt)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,O,X,V){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,O,X,V),lt.viewport(xt.copy(Dt).multiplyScalar(gn()).round())},this.getScissor=function(w){return w.copy(se)},this.setScissor=function(w,O,X,V){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,O,X,V),lt.scissor(Mt.copy(se).multiplyScalar(gn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){lt.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let V=0;if(w){let H=!1;if(Z!==null){let ht=Z.texture.format;H=m.has(ht)}if(H){let ht=Z.texture.type,Tt=g.has(ht),ut=St.getClearColor(),bt=St.getClearAlpha(),It=ut.r,kt=ut.g,jt=ut.b;Tt?(_[0]=It,_[1]=kt,_[2]=jt,_[3]=bt,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=It,A[1]=kt,A[2]=jt,A[3]=bt,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),St.dispose(),ct.dispose(),$.dispose(),Vt.dispose(),Nt.dispose(),R.dispose(),et.dispose(),G.dispose(),ft.dispose(),mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Jc),it.removeEventListener("sessionend",Kc),Ri.stop()};function Xt(w){w.preventDefault(),rc("WebGLRenderer: Context Lost."),I=!0}function Rt(){rc("WebGLRenderer: Context Restored."),I=!1;let w=Re.autoReset,O=ot.enabled,X=ot.autoUpdate,V=ot.needsUpdate,H=ot.type;Ut(),Re.autoReset=w,ot.enabled=O,ot.autoUpdate=X,ot.needsUpdate=V,ot.type=H}function gt(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let O=w.target;O.removeEventListener("dispose",qt),Te(O)}function Te(w){En(w),Nt.remove(w)}function En(w){let O=Nt.get(w).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,V,H,ht){O===null&&(O=sn);let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=zd(w,O,X,V,H);lt.setMaterial(V,Tt);let bt=X.index,It=1;if(V.wireframe===!0){if(bt=G.getWireframeAttribute(X),bt===void 0)return;It=2}let kt=X.drawRange,jt=X.attributes.position,Et=kt.start*It,Zt=(kt.start+kt.count)*It;ht!==null&&(Et=Math.max(Et,ht.start*It),Zt=Math.min(Zt,(ht.start+ht.count)*It)),bt!==null?(Et=Math.max(Et,0),Zt=Math.min(Zt,bt.count)):jt!=null&&(Et=Math.max(Et,0),Zt=Math.min(Zt,jt.count));let be=Zt-Et;if(be<0||be===1/0)return;ft.setup(H,V,ut,X,bt);let le,oe=Y;if(bt!==null&&(le=S.get(bt),oe=nt,oe.setIndex(le)),H.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*gn()),oe.setMode(B.LINES)):oe.setMode(B.TRIANGLES);else if(H.isLine){let ke=V.linewidth;ke===void 0&&(ke=1),lt.setLineWidth(ke*gn()),H.isLineSegments?oe.setMode(B.LINES):H.isLineLoop?oe.setMode(B.LINE_LOOP):oe.setMode(B.LINE_STRIP)}else H.isPoints?oe.setMode(B.POINTS):H.isSprite&&oe.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(me.get("WEBGL_multi_draw"))oe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ke=H._multiDrawStarts,At=H._multiDrawCounts,Ze=H._multiDrawCount,ee=bt?S.get(bt).bytesPerElement:1,Ci=Nt.get(V).currentProgram.getUniforms();for(let ze=0;ze<Ze;ze++)Ci.setValue(B,"_gl_DrawID",ze),oe.render(ke[ze]/ee,At[ze])}else if(H.isInstancedMesh)oe.renderInstances(Et,be,H.count);else if(X.isInstancedBufferGeometry){let ke=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,ke);oe.renderInstances(Et,be,At)}else oe.render(Et,be)};function $c(w,O,X,V){F!==null&&w.isNodeMaterial&&F.setObject(V,w),ve===!0&&J.setState(w,X,!1),w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,Ps(w,O,V),w.side=Si,w.needsUpdate=!0,Ps(w,O,V),w.side=tn):Ps(w,O,V)}this.compile=function(w,O,X=null){X===null&&(X=w),F!==null&&F.renderStart(w,O,X),T=$.get(X),T.init(O),y.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),pn=this.localClippingEnabled,ve=J.init(this.clippingPlanes,pn),ve===!0&&J.setGlobalState(this.clippingPlanes,O),F!==null&&ot.render(T.state.shadowsArray,X,O);let V=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let Tt=0;Tt<ht.length;Tt++){let ut=ht[Tt];$c(ut,X,O,H),V.add(ut)}else $c(ht,X,O,H),V.add(ht)}),T=y.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(w,O,X=null){let V=this.compile(w,O,X);return new Promise(H=>{function ht(){if(V.forEach(function(Tt){let bt=Nt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&V.delete(Tt)}),V.size===0){H(w);return}setTimeout(ht,10)}me.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let jo=null;function Bd(w){jo&&jo(w)}function Jc(){Ri.stop()}function Kc(){Ri.start()}let Ri=new Wu;Ri.setAnimationLoop(Bd),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(w){jo=w,it.setAnimationLoop(w),w===null?Ri.stop():Ri.start()},it.addEventListener("sessionstart",Jc),it.addEventListener("sessionend",Kc),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(w,O);let X=it.enabled===!0&&it.isPresenting===!0,V=C!==null&&(Z===null||X)&&C.begin(M,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,O,Z),T=$.get(w,y.length),T.init(O),T.state.textureUnits=Vt.getTextureUnits(),y.push(T),pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Fe.setFromArrayCamera(O):Kt.setFromProjectionMatrix(pe,yn,O.reversedDepth),pn=this.localClippingEnabled,ve=J.init(this.clippingPlanes,pn),E=ct.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=M.xr.getDepthSensingMesh();Tt!==null&&Qo(Tt,O,-1/0,M.sortObjects)}Qo(w,O,0,M.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),M.sortObjects===!0&&E.sort(Ht,we),mn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,mn&&St.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ve===!0&&J.beginShadows();let H=T.state.shadowsArray;if(ot.render(H,w,O),ve===!0&&J.endShadows(),(V&&C.hasRenderPass())===!1){let Tt=E.opaque,ut=E.transmissive;if(T.setupLights(),O.isArrayCamera){let bt=O.cameras;if(ut.length>0)for(let It=0,kt=bt.length;It<kt;It++){let jt=bt[It];Qc(Tt,ut,w,jt)}mn&&St.render(w);for(let It=0,kt=bt.length;It<kt;It++){let jt=bt[It];jc(E,w,jt,jt.viewport)}}else ut.length>0&&Qc(Tt,ut,w,O),mn&&St.render(w),jc(E,w,O)}Z!==null&&z===0&&(Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z)),V&&C.end(M),w.isScene===!0&&w.onAfterRender(M,w,O),ft.resetDefaultState(),q=-1,Q=null,y.pop(),y.length>0?(T=y[y.length-1],Vt.setTextureUnits(T.state.textureUnits),ve===!0&&J.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function Qo(w,O,X,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Tt=O.isArrayCamera?Fe:Kt;if(!w.frustumCulled||w.intersectsFrustum(Tt)){V&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let ut=et.update(w),bt=w.material;bt.visible&&E.push(w,ut,bt,X,Oe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Tt=O.isArrayCamera?Fe:Kt;if(!w.frustumCulled||w.intersectsFrustum(Tt)){let ut=et.update(w),bt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Oe.copy(ut.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(bt)){let It=ut.groups;for(let kt=0,jt=It.length;kt<jt;kt++){let Et=It[kt],Zt=bt[Et.materialIndex];Zt&&Zt.visible&&E.push(w,ut,Zt,X,Oe.z,Et,O)}}else bt.visible&&E.push(w,ut,bt,X,Oe.z,null,O)}}}let ht=w.children;for(let Tt=0,ut=ht.length;Tt<ut;Tt++)Qo(ht[Tt],O,X,V)}function jc(w,O,X,V){let{opaque:H,transmissive:ht,transparent:Tt}=w;T.setupLightsView(X),ve===!0&&J.setGlobalState(M.clippingPlanes,X),V&&lt.viewport(xt.copy(V)),H.length>0&&Er(H,O,X),ht.length>0&&Er(ht,O,X),Tt.length>0&&Er(Tt,O,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Qc(w,O,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Et=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Je(1,1,{generateMipmaps:!0,type:Et?hn:en,minFilter:ai,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ht=T.state.transmissionRenderTarget[V.id],Tt=V.viewport||xt;ht.setSize(Tt.z*M.transmissionResolutionScale,Tt.w*M.transmissionResolutionScale);let ut=M.getRenderTarget(),bt=M.getActiveCubeFace(),It=M.getActiveMipmapLevel();M.setRenderTarget(ht),M.getClearColor(K),yt=M.getClearAlpha(),yt<1&&M.setClearColor(16777215,.5),M.clear(),mn&&St.render(X);let kt=M.toneMapping;M.toneMapping=qn;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ve===!0&&J.setGlobalState(M.clippingPlanes,V),Er(w,X,V),Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht),me.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Zt=0,be=O.length;Zt<be;Zt++){let le=O[Zt],{object:oe,geometry:ke,material:At,group:Ze}=le;if(At.side===tn&&oe.layers.test(V.layers)){let ee=At.side;At.side=Ke,At.needsUpdate=!0,th(oe,X,V,ke,At,Ze),At.side=ee,At.needsUpdate=!0,Et=!0}}Et===!0&&(Vt.updateMultisampleRenderTarget(ht),Vt.updateRenderTargetMipmap(ht))}M.setRenderTarget(ut,bt,It),M.setClearColor(K,yt),jt!==void 0&&(V.viewport=jt),M.toneMapping=kt}function Er(w,O,X){let V=O.isScene===!0?O.overrideMaterial:null;for(let H=0,ht=w.length;H<ht;H++){let Tt=w[H],{object:ut,geometry:bt,group:It}=Tt,kt=Tt.material;kt.allowOverride===!0&&V!==null&&(kt=V),ut.layers.test(X.layers)&&th(ut,O,X,bt,kt,It)}}function th(w,O,X,V,H,ht){F!==null&&H.isNodeMaterial&&F.setObject(w,H),w.onBeforeRender(M,O,X,V,H,ht),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(M,O,X,V,w,ht),H.transparent===!0&&H.side===tn&&H.forceSinglePass===!1?(H.side=Ke,H.needsUpdate=!0,M.renderBufferDirect(X,O,V,H,w,ht),H.side=Si,H.needsUpdate=!0,M.renderBufferDirect(X,O,V,H,w,ht),H.side=tn):M.renderBufferDirect(X,O,V,H,w,ht),w.onAfterRender(M,O,X,V,H,ht)}function eh(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function Ps(w,O,X){O.isScene!==!0&&(O=sn);let V=Nt.get(w),H=T.state.lights,ht=T.state.shadowsArray,Tt=H.state.version,ut=j.getParameters(w,H.state,ht,O,X,T.state.lightProbeGridArray),bt=j.getProgramCacheKey(ut),It=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",qt),It=new Map,V.programs=It,V.programVariants=new Map);let jt=It.get(bt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===Tt)return ih(w,ut),jt}else ut.uniforms=j.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,X,ut),w.onBeforeCompile(ut,M),jt=j.acquireProgram(ut,bt),It.set(bt,jt),V.uniforms=ut.uniforms;let Et=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=J.uniform),ih(w,ut),V.needsLights=Vd(w),V.lightsStateVersion=Tt,V.needsLights&&(Et.ambientLightColor.value=H.state.ambient,Et.sunLights.value=H.state.sun,Et.sunLightShadows.value=H.state.sunShadow,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.sunShadowMatrix.value=H.state.sunShadowMatrix,Et.sunShadowCascade.value=H.state.sunShadowCascade,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=eh(T.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function kd(w,O,X,V,H){let ht=Nt.get(w),Tt=ht.currentProgram.id+","+V+","+H,ut=ht.programVariants.get(Tt);return ut===void 0?(ut=Ps(w,O,X),ht.programVariants.set(Tt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=V,ht.toneMapping=H),ut}function nh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ss.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ih(w,O){let X=Nt.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function zd(w,O,X,V,H){O.isScene!==!0&&(O=sn),Vt.resetTextureUnits();let ht=O.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ut=Z===null?M.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qt.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=R.get(V.envMap||Tt,bt),kt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,le=qn;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(le=M.toneMapping);let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ke=oe!==void 0?oe.length:0,At=Nt.get(V),Ze=T.state.lights;if(ve===!0&&(pn===!0||w!==Q)){let he=w===Q&&V.id===q;J.setState(V,w,he)}let ee=!1,Ci=!1;V.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ze.state.version||H.isBatchedMesh&&At.batching===!1||!H.isBatchedMesh&&At.batching===!0||H.isBatchedMesh&&At.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&At.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&At.instancing===!1||!H.isInstancedMesh&&At.instancing===!0||H.isSkinnedMesh&&At.skinning===!1||!H.isSkinnedMesh&&At.skinning===!0||H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null||At.envMap!==It||V.fog===!0&&At.fog!==ht||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==kt||At.vertexTangents!==jt||At.morphTargets!==Et||At.morphNormals!==Zt||At.morphColors!==be||At.morphTargetsCount!==ke||At.numLightProbeGrids!==eh(T.state.lightProbeGridArray)?ee=!0:(At.outputColorSpace!==ut||At.toneMapping!==le)&&(Ci=!0):(ee=!0,At.__version=V.version);let ze=At.currentProgram;(ee===!0||Ci===!0)&&(ze=Ci===!0?kd(V,O,H,ut,le):Ps(V,O,H),F&&V.isNodeMaterial&&F.onUpdateProgram(V,ze,At));let Rr=!1,ui=!1,Ii=!1,te=ze.getUniforms(),De=At.uniforms;if(lt.useProgram(ze.program)&&(Rr=!0,ui=!0,Ii=!0),V.id!==q&&(q=V.id,ui=!0),Rr||Q!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),te.setValue(B,"projectionMatrix",w.projectionMatrix),te.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ce=te.map.cameraPosition;Ce!==void 0&&Ce.setValue(B,An.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&te.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&te.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,ui=!0,Ii=!0)}if(At.needsLights&&(Ze.state.sunShadowMap.length>0&&te.setValue(B,"sunShadowMap",Ze.state.sunShadowMap,Vt),Ze.state.directionalShadowMap.length>0&&te.setValue(B,"directionalShadowMap",Ze.state.directionalShadowMap,Vt),Ze.state.spotShadowMap.length>0&&te.setValue(B,"spotShadowMap",Ze.state.spotShadowMap,Vt),Ze.state.pointShadowMap.length>0&&te.setValue(B,"pointShadowMap",Ze.state.pointShadowMap,Vt)),H.isSkinnedMesh){te.setOptional(B,H,"bindMatrix"),te.setOptional(B,H,"bindMatrixInverse");let he=H.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),te.setValue(B,"boneTexture",he.boneTexture,Vt))}H.isBatchedMesh&&(te.setOptional(B,H,"batchingTexture"),te.setValue(B,"batchingTexture",H._matricesTexture,Vt),te.setOptional(B,H,"batchingIdTexture"),te.setValue(B,"batchingIdTexture",H._indirectTexture,Vt),te.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&te.setValue(B,"batchingColorTexture",H._colorsTexture,Vt));let Rn=X.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&D.update(H,X,ze),(ui||At.receiveShadow!==H.receiveShadow)&&(At.receiveShadow=H.receiveShadow,te.setValue(B,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(De.envMapIntensity.value=O.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=_1()),ui){if(te.setValue(B,"toneMappingExposure",M.toneMappingExposure),At.needsLights&&Gd(De,Ii),ht&&V.fog===!0&&rt.refreshFogUniforms(De,ht),rt.refreshMaterialUniforms(De,V,vt,Pt,T.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){let he=b,Ce=0;for(let On of T.state.lightProbeGridArray)On.texture!==null&&(he.textures[Ce]=On.texture,he.min[Ce]=On.boundingBox.min,he.max[Ce]=On.boundingBox.max,he.resolution[Ce]=On.resolution,he.intensity[Ce]=On.intensity,Ce++);for(let On in he)he[On].length=Ce;De.probesSH.value=he.textures,De.probesMin.value=he.min,De.probesMax.value=he.max,De.probesResolution.value=he.resolution,De.probesIntensity.value=he.intensity}Ss.upload(B,nh(At),De,Vt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ss.upload(B,nh(At),De,Vt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&te.setValue(B,"center",H.center),te.setValue(B,"modelViewMatrix",H.modelViewMatrix),te.setValue(B,"normalMatrix",H.normalMatrix),te.setValue(B,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let he=V.uniformsGroups;for(let Ce=0,On=he.length;Ce<On;Ce++){let rh=he[Ce];mt.update(rh,ze),mt.bind(rh,ze)}}return ze}function Gd(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Vd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,O,X){let V=Nt.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=O,Nt.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=Nt.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){Z=w,W=O,z=X;let V=null,H=!1,ht=!1;if(w){let ut=Nt.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(B.FRAMEBUFFER,ut.__webglFramebuffer),xt.copy(w.viewport),Mt.copy(w.scissor),Jt=w.scissorTest,lt.viewport(xt),lt.scissor(Mt),lt.setScissorTest(Jt),q=-1;return}else if(ut.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(ut.__hasExternalTextures)Vt.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(ut.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}let bt=w.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ht=!0);let It=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[O])?V=It[O][X]:V=It[O],H=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?V=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[X]:V=It,xt.copy(w.viewport),Mt.copy(w.scissor),Jt=w.scissorTest}else xt.copy(Dt).multiplyScalar(vt).round(),Mt.copy(se).multiplyScalar(vt).round(),Jt=fe;if(X!==0&&(V=L),lt.bindFramebuffer(B.FRAMEBUFFER,V)&&lt.drawBuffers(w,V),lt.viewport(xt),lt.scissor(Mt),lt.setScissorTest(Jt),H){let ut=Nt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ut.__webglTexture,X)}else if(ht){let ut=O;for(let bt=0;bt<w.textures.length;bt++){let It=Nt.get(w.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,It.__webglTexture,X,ut)}}else if(w!==null&&X!==0){let ut=Nt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,X)}q=-1};function sh(w){let O=Nt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ge.textureFormatReadable(w.format),O.__typeReadable=ge.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,V,H,ht,Tt,ut=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),Array.isArray(bt)&&(bt=bt[0]),bt){let It=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,bt);try{let kt=w.textures[ut],jt=kt.format,Et=kt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Zt=sh(kt);if(Zt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&X>=0&&X<=w.height-H&&B.readPixels(O,X,V,H,st.convert(jt),st.convert(Et),ht)}finally{lt.bindFramebuffer(B.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,V,H,ht,Tt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(O>=0&&O<=w.width-V&&X>=0&&X<=w.height-H){let It=lt.getBoundFramebuffer(B.READ_FRAMEBUFFER);lt.bindFramebuffer(B.READ_FRAMEBUFFER,bt);let kt=w.textures[ut],jt=kt.format,Et=kt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut);let Zt=sh(kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(O,X,V,H,st.convert(jt),st.convert(Et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(B.READ_FRAMEBUFFER,It);let le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xu(B,le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(be),B.deleteSync(le),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let V=Math.pow(2,-X),H=Math.floor(w.image.width*V),ht=Math.floor(w.image.height*V),Tt=O!==null?O.x:0,ut=O!==null?O.y:0;Vt.setTexture2D(w,0),lt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Tt,ut,H,ht),lt.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,V=null,H=0,ht=0){let Tt,ut,bt,It,kt,jt,Et,Zt,be,le=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(X!==null)Tt=X.max.x-X.min.x,ut=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,kt=X.min.y,jt=X.isBox3?X.min.z:0;else{let te=Math.pow(2,-H);Tt=Math.floor(w.width*te),ut=Math.floor(w.height*te),w.isDataArrayTexture?bt=le.depth:w.isData3DTexture?bt=Math.floor(le.depth*te):bt=1,It=0,kt=0,jt=0}V!==null?(Et=V.x,Zt=V.y,be=V.z):(Et=0,Zt=0,be=0);let oe=st.convert(O.format),ke=st.convert(O.type),At;O.isData3DTexture?(Vt.setTexture3D(O,0),At=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),At=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),At=B.TEXTURE_2D),lt.activeTexture(B.TEXTURE0),lt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),lt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),lt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Ze=lt.getParameter(B.UNPACK_ROW_LENGTH),ee=lt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ci=lt.getParameter(B.UNPACK_SKIP_PIXELS),ze=lt.getParameter(B.UNPACK_SKIP_ROWS),Rr=lt.getParameter(B.UNPACK_SKIP_IMAGES);lt.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(B.UNPACK_SKIP_ROWS,kt),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let ui=w.isDataArrayTexture||w.isData3DTexture,Ii=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let te=Nt.get(w),De=Nt.get(O),Rn=Nt.get(te.__renderTarget),he=Nt.get(De.__renderTarget);lt.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ce=0;Ce<bt;Ce++)ui&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,H,jt+Ce),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,ht,be+Ce)),B.blitFramebuffer(It,kt,It+Tt,kt+ut,Et,Zt,Et+Tt,Zt+ut,B.DEPTH_BUFFER_BIT,B.NEAREST);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Nt.has(w)){let te=Nt.get(w),De=Nt.get(O);lt.bindFramebuffer(B.READ_FRAMEBUFFER,P),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let Rn=0;Rn<bt;Rn++)ui?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,te.__webglTexture,H,jt+Rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,te.__webglTexture,H),Ii?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.__webglTexture,ht,be+Rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,ht),H!==0?B.blitFramebuffer(It,kt,It+Tt,kt+ut,Et,Zt,Et+Tt,Zt+ut,B.COLOR_BUFFER_BIT,B.NEAREST):Ii?B.copyTexSubImage3D(At,ht,Et,Zt,be+Rn,It,kt,Tt,ut):B.copyTexSubImage2D(At,ht,Et,Zt,It,kt,Tt,ut);lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ii?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(At,ht,Et,Zt,be,Tt,ut,bt,oe,ke,le.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(At,ht,Et,Zt,be,le.width,le.height,bt,oe,le.data):B.texSubImage3D(At,ht,Et,Zt,be,Tt,ut,bt,oe,ke,le):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,Et,Zt,Tt,ut,oe,ke,le.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,Et,Zt,le.width,le.height,oe,le.data):B.texSubImage2D(B.TEXTURE_2D,ht,Et,Zt,Tt,ut,oe,ke,le);lt.pixelStorei(B.UNPACK_ROW_LENGTH,Ze),lt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ee),lt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ci),lt.pixelStorei(B.UNPACK_SKIP_ROWS,ze),lt.pixelStorei(B.UNPACK_SKIP_IMAGES,Rr),ht===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(At),lt.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){W=0,z=0,Z=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Bt=Math.PI/180,Se=(n,t=0,e=1)=>n<t?t:n>e?e:n,pt=(n,t,e)=>n+(t-n)*e,zt=(n,t,e)=>(e=Se((e-n)/(t-n)),e*e*(3-2*e)),dn=(n,t,e)=>Se((e-n)/(t-n)),id=n=>(n-=1,1+(1.4+1)*n*n*n+1.4*n*n),tt=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},No=(n,t=0)=>Math.sin(n*1.7+t*5.1)*.6+Math.sin(n*2.9+t*2.3)*.4,sd={solid:new gs({vertexColors:!0,flatShading:!0}),lit:new ii({vertexColors:!0,fog:!1}),glow:new ii({vertexColors:!0,transparent:!0,blending:cr,depthWrite:!1,side:tn,fog:!1}),glass:new gs({vertexColors:!0,flatShading:!0,transparent:!0,opacity:.38,depthWrite:!1,side:tn})},Mr=1024,Do=1024,Uo=document.createElement("canvas");Uo.width=Mr;Uo.height=Do;var Sr=new ps(Uo);Sr.colorSpace=He;Sr.minFilter=Ee;Sr.generateMipmaps=!1;sd.sign=new ii({map:Sr,vertexColors:!0,side:tn,alphaTest:.35,fog:!1});var rd=[],Io=2,ed=2,Po=0;function ce(n,t={}){let e=t.px||56,i=t.font||"B612",s=t.weight||700,r=n.split(`
`),a=Math.ceil(t.w||Math.max(...r.map(l=>l.length))*e*.74+e*.5),o=Math.ceil(r.length*e*1.12+e*.24);Io+a>Mr&&(Io=2,ed+=Po+2,Po=0);let c={text:n,lines:r,px:e,font:i,weight:s,fg:t.fg||"#fff",bg:t.bg||null,x:Io,y:ed,w:a,h:o,ratio:a/o};return Io+=a+2,Po=Math.max(Po,o),rd.push(c),c}function Cc(){let n=Uo.getContext("2d",{willReadFrequently:!0});n.clearRect(0,0,Mr,Do),n.textAlign="center",n.textBaseline="middle";for(let t of rd)t.bg&&(n.fillStyle=t.bg,n.fillRect(t.x,t.y,t.w,t.h)),n.fillStyle=t.fg,n.font=`${t.weight} ${t.px}px ${t.font}, sans-serif`,t.lines.forEach((e,i)=>n.fillText(e,t.x+t.w/2,t.y+t.px*(.68+i*1.12),t.w-6));Sr.needsUpdate=!0}function Fo(n,t,e,i=1){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0}),a=new ps(s);a.colorSpace=He,a.minFilter=a.magFilter=Ee,a.generateMipmaps=!1;let o=new ii({map:a,fog:!1});o.color.setScalar(i);let c,l=new Ie(new Xn(1,1),o);return l.show=h=>{let d=String(h);d!==c&&(c=d,e(r,h,n,t),a.needsUpdate=!0)},l}var Sn={},As={box:()=>Sn.box||(Sn.box=new yi(1,1,1).toNonIndexed()),cyl:(n,t,e,i)=>{let s=`c${n.toFixed(3)}_${t.toFixed(3)}_${e}_${i?1:0}`;return Sn[s]||(Sn[s]=new ms(n,t,1,e,1,!!i).toNonIndexed())},ball:n=>Sn["s"+n]||(Sn["s"+n]=new nr(1,n,Math.max(4,Math.round(n*.7))).toNonIndexed()),tap:n=>{let t="t"+n.toFixed(3);return Sn[t]||(Sn[t]=new ms(n*Math.SQRT1_2,Math.SQRT1_2,1,4,1).toNonIndexed(),Sn[t].rotateY(Math.PI/4)),Sn[t]},quad:()=>Sn.quad||(Sn.quad=new Xn(1,1).toNonIndexed())},Rc=new ne,y1=new on,nd=new vn,v1=new k,b1=new k,Ai=new Ct,Lo=new k,un=class{constructor(){this.parts={solid:[],lit:[],glow:[],glass:[],sign:[]}}put(t,e,i,s,r,a,o,c,l={}){nd.set((l.rx||0)*Bt,(l.ry||0)*Bt,(l.rz||0)*Bt,l.order||"YXZ"),Rc.compose(v1.set(e,i,s),y1.setFromEuler(nd),b1.set(r,a,o)),l.pre&&Rc.premultiply(l.pre);let h=t.attributes.position,d=h.count,u=new Float32Array(d*3),f=new Float32Array(d*3),p=Array.isArray(c)?c[1]:1;Ai.set(Array.isArray(c)?c[0]:c);let v=null;if(l.top!=null){v=new Ct(Array.isArray(l.top)?l.top[0]:l.top);let g=Array.isArray(l.top)?l.top[1]:1;v.multiplyScalar(g)}for(let g=0;g<d;g++){Lo.set(h.getX(g),h.getY(g),h.getZ(g));let _=Se(Lo.y+.5);Lo.applyMatrix4(Rc),Lo.toArray(u,g*3);let A=Ai.r*p,b=Ai.g*p,E=Ai.b*p;v?(f[g*3]=pt(A,v.r,_),f[g*3+1]=pt(b,v.g,_),f[g*3+2]=pt(E,v.b,_)):(f[g*3]=A,f[g*3+1]=b,f[g*3+2]=E)}let m=new Float32Array(t.attributes.normal.array);return this.parts[l.m||"solid"].push({pos:u,col:f,nrm:m,uv:l.uv}),this}box(t,e,i,s,r,a,o,c){return this.put(As.box(),t,e+r/2,i,s,r,a,o,c)}tap(t,e,i,s,r,a,o,c=1,l){return this.put(As.tap(c),t,e+r/2,i,s,r,a,o,l)}cyl(t,e,i,s,r,a,o={}){let c=o.r2??s,l=Math.max(s,c,1e-4);return this.put(As.cyl(c/l,s/l,o.n||8,o.open),t,e+r/2,i,l,r,o.rz2||l,a,o)}ball(t,e,i,s,r,a={}){return this.put(As.ball(a.n||8),t,e,i,s*(a.sx||1),s*(a.sy||1),s*(a.sz||1),r,a)}quad(t,e,i,s,r,a,o){return this.put(As.quad(),t,e,i,s,r,1,a,o)}sign(t,e,i,s,r,a={}){let o=a.w||r*t.ratio,c=t.x/Mr,l=(t.x+t.w)/Mr,h=1-(t.y+t.h)/Do,d=1-t.y/Do,u=As.quad().attributes.uv,f=new Float32Array(u.count*2);for(let p=0;p<u.count;p++)f[p*2]=pt(c,l,u.getX(p)),f[p*2+1]=pt(h,d,u.getY(p));return this.quad(e,i,s,o,r,a.c||"#ffffff",{...a,m:"sign",uv:f})}cone(t,e,i,s,r,a,o=.5,c={}){for(let[l,h]of[[1,.22],[.78,.28],[.54,.32],[.3,.3]])this.cyl(t,e,i,s*l,r,["#000000",1],{r2:s*l*(c.neck??.08),n:16,open:!0,m:"glow",top:[a,o*h],...c});return this}pool(t,e,i,s,r=.5,a=.02){for(let c=0;c<24;c++){let l=c/24*6.2832,h=(c+1)/24*6.2832;Ai.set(s).multiplyScalar(r),this.parts.glow.push({pos:new Float32Array([t,a,e,t+Math.cos(h)*i,a,e+Math.sin(h)*i,t+Math.cos(l)*i,a,e+Math.sin(l)*i]),col:new Float32Array([Ai.r,Ai.g,Ai.b,0,0,0,0,0,0]),nrm:new Float32Array([0,1,0,0,1,0,0,1,0])})}return this}ridge(t,e,i,s,r,a,o){let c=new Ct(a),l=new Ct(o||a);for(let h=0;h<i.length-1;h++){let d=t+h*e,u=d+e,f=i[h],p=i[h+1];this.parts.lit.push({pos:new Float32Array([d,r,s,u,r,s,u,p,s,d,r,s,u,p,s,d,f,s]),col:new Float32Array([c,c,l,c,l,l].flatMap(v=>[v.r,v.g,v.b])),nrm:new Float32Array(18)})}return this}build(t={}){let e=new _e;for(let i in this.parts){let s=this.parts[i];if(!s.length)continue;let r=new Ie(M1(s,i==="sign"),sd[i]);i==="solid"&&(r.castShadow=t.cast!==!1,r.receiveShadow=t.receive!==!1),i==="glow"&&(r.renderOrder=5),i==="glass"&&(r.renderOrder=4),e.add(r)}return e}};function M1(n,t){let e=0;for(let l of n)e+=l.pos.length;let i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=t?new Float32Array(e/3*2):null,o=0;for(let l of n)i.set(l.pos,o),s.set(l.col,o),r.set(l.nrm,o),t&&a.set(l.uv,o/3*2),o+=l.pos.length;let c=new bn;return c.setAttribute("position",new We(i,3)),c.setAttribute("color",new We(s,3)),c.setAttribute("normal",new We(r,3)),t&&c.setAttribute("uv",new We(a,2)),c}var Vi=(n,t)=>{let e=new un;return n(e),e.build(t)};function Me(n,t,e="solid"){let i=new un;t(i);let r=i.build().children[0],a=new Ks(r.geometry,r.material,n);a.frustumCulled=!1,a.castShadow=r.castShadow,a.receiveShadow=r.receiveShadow,a.renderOrder=r.renderOrder;let o=new vn,c=new on,l=new k,h=new k,d=new ne;a.put=(u,f,p,v,m=1,g=0,_=0,A=0,b=m,E=m)=>{d.compose(l.set(f,p,v),c.setFromEuler(o.set(g,_,A)),h.set(m,b,E)),a.setMatrixAt(u,d)},a.hide=u=>{d.makeScale(0,0,0),a.setMatrixAt(u,d)},a.done=()=>{a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)};for(let u=0;u<n;u++)a.hide(u);return a}function Fn(n,t,e=!0){if(n<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(n<t[i][0]){let s=(n-t[i-1][0])/(t[i][0]-t[i-1][0]);return pt(t[i-1][1],t[i][1],e?s*s*(3-2*s):s)}return t[t.length-1][1]}var Ue=(n,t,e=.35)=>{let i=0;for(let[s,r]of t)i=Math.max(i,Math.min(zt(s,s+e,n),1-zt(r-e,r,n)));return i};function ad(n,t="#9aa2ab"){n.box(0,.3,0,1.74,.42,4.4,t),n.tap(0,.7,0,1.72,.16,4.36,t,.95),n.tap(0,.84,-.22,1.56,.5,2.5,"#141820",.74),n.box(0,1.31,-.25,1.12,.045,1.72,t);for(let e of[-1,1]){n.box(e*.55,.84,-.25,.06,.5,.09,t,{rz:e*14});for(let i of[-1.4,1.42])n.cyl(e*.78,.33,i,.32,.2,"#101114",{rz:90,n:10}),n.cyl(e*.89,.33,i,.17,.02,"#a9b0b6",{rz:90,n:6})}n.box(-.11,.5,2.2,.17,.18,.05,"#1a1c20"),n.box(.11,.5,2.2,.17,.18,.05,"#1a1c20"),n.box(0,.22,2.2,1.6,.1,.1,"#23262b"),n.box(0,.22,-2.2,1.6,.12,.1,"#23262b")}function od(n,t=3){for(let e of[-1,1])for(let i of[.44,.66])n.box(e*i,.52,2.22,.16,.14,.04,["#fff3d0",t],{m:"lit"}),n.box(e*i,.56,-2.21,.2,.13,.04,["#ff8a4a",t*.7],{m:"lit"})}function Oo(n,t="#e9e0c0"){n.box(0,.3,0,1.6,.5,3.7,t),n.tap(0,.78,1.15,1.56,.12,1.36,t,.93),n.box(0,.78,-1.45,1.54,.13,.8,t),n.box(0,.8,0,1.5,.03,2,"#2a2420"),n.box(0,.76,.1,1.3,.12,.5,"#5a4636"),n.box(0,.8,-.18,1.3,.52,.13,"#6b5340",{rx:-9}),n.box(0,.8,-.98,1.3,.46,.14,"#6b5340",{rx:-9});for(let e of[-1,1]){n.box(e*.75,.8,-.05,.07,.16,2.1,t),n.box(e*.72,.85,.6,.05,.62,.05,"#22242a",{rx:-30}),n.box(e*.7,.85,-.42,.07,.72,.09,t);for(let i of[-1.18,1.2])n.cyl(e*.72,.3,i,.3,.18,"#121316",{rz:90,n:10}),n.cyl(e*.82,.3,i,.16,.02,"#c9c6ba",{rz:90,n:6})}n.box(0,1.5,-.42,1.46,.08,.09,t),n.box(0,1.38,.44,1.46,.05,.05,"#22242a"),n.quad(0,1.14,.6,1.4,.56,"#a9c4cc",{rx:-30,m:"glass"}),n.box(0,.46,1.86,1.3,.2,.03,"#1d1f24"),n.box(0,.24,1.88,1.6,.12,.1,"#26282d"),n.box(0,.24,-1.88,1.6,.12,.1,"#26282d"),n.tap(0,.9,-1.42,1.42,.3,.66,"#4a4038",.9)}function Bo(n,t=3){for(let e of[-1,1])n.cyl(e*.5,.56,1.88,.12,.03,["#fff3d0",t],{rx:90,n:10,m:"lit"}),n.box(e*.58,.56,-1.86,.26,.16,.03,["#ff8a4a",t*.5],{m:"lit"})}function li(n,t,e,i,s,r=.5,a=0,o=2.6){n.cyl(t,0,e,.07,i,"#3a3d42",{r2:.045,n:6}),n.box(t+a/2,i,e,Math.abs(a)+.1,.06,.06,"#3a3d42"),n.box(t+a,i-.06,e,.5,.1,.24,"#3a3d42"),n.box(t+a,i-.1,e,.42,.05,.2,[s,7],{m:"lit"}),n.cone(t+a,0,e,o,i-.08,s,.17*r*2),n.pool(t+a,e,o*1.15,s,.2*r*2)}function Ic(n,t,e,i,s,r,a,o,c=0){for(let l=0;l<i;l++)for(let h=0;h<s;h++)n.box(t+(l+.5)*r,c-.05,e+(h+.5)*r,r*.985,.05,r*.985,(l+h)%2?a:o)}var Ei="#c99b7a",Pc="#a8764f",fn="#14151a",Tr="#e9e6dc",S1={dick:{h:2.06,sh:.47,top:"#59657a",leg:"#4d586b",hair:"short",hc:"#241a12",shirt:1},dickMask:{h:2.06,sh:.47,top:"#20242c",leg:"#30353f",extra:["pom"],pomc:"#e8e2d0"},dickCoat:{h:2.06,sh:.5,top:"#b79c6c",leg:"#3a3a40",hair:"short",hc:"#241a12",extra:["trench","fedora","scram"]},dickSod:{h:2.06,sh:.47,top:"#2c3a33",leg:"#3b3a34",extra:["beanie","lamp"]},cher:{h:2.06,sh:.42,top:"#9fb8c4",leg:"#c99b7a",sleeve:Ei,extra:["cher"],shoe:"#cfd8dc"},dickWig:{h:2.06,sh:.47,top:"#59657a",leg:"#4d586b",shirt:1,extra:["wig"]},dickTowel:{h:2.06,sh:.46,top:Ei,leg:Ei,sleeve:Ei,hair:"short",hc:"#241a12",extra:["towel","cap"],shoe:Ei},jane:{h:1.66,sh:.37,top:"#e6e0d2",leg:"#3f3a4a",hair:"bob",hc:"#a9743f",extra:["skirt"]},janeMask:{h:1.66,sh:.37,top:"#20242c",leg:"#30353f",extra:["pom"],pomc:"#d9a04a"},janeCoat:{h:1.66,sh:.4,top:"#b79c6c",leg:"#3a3a40",hair:"bob",hc:"#a9743f",extra:["trench","fedora","scram"]},janeSod:{h:1.66,sh:.37,top:"#e6e0d2",leg:"#3b3a34",extra:["beanie"]},sonny:{h:1.66,sh:.42,top:"#8a5a33",leg:"#6a4a78",hair:"bowl",hc:"#2a1c12",extra:["fur","tache","flare"]},oz:{h:1.8,sh:.52,girth:1.25,top:"#59657a",leg:"#4d586b",hair:"short",hc:"#6b5a48",shirt:1},ozRob:{h:1.8,sh:.52,girth:1.25,top:"#7d8f4e",leg:"#7d8f4e",extra:["bagHead","stripe"]},debRob:{h:1.68,sh:.4,girth:1.1,top:"#a8587a",leg:"#a8587a",extra:["bagHead","stripe"]},suit:{h:1.86,sh:.46,top:"#59657a",leg:"#4d586b",hair:"short",hc:"#2a221c",shirt:1},jack:{h:1.88,sh:.54,girth:1.12,top:"#23252e",leg:"#23252e",hair:"short",hc:"#1c1917",shirt:1},frank:{h:1.78,sh:.47,girth:1.18,top:"#6d6152",leg:"#4c463e",hair:"bald",hc:"#8d8478",shirt:2},mower:{h:1.8,sh:.5,girth:1.1,top:"#7f9a4c",leg:"#54704a",extra:["cap"],capc:"#e3dfc8"},clerk:{h:1.78,sh:.43,top:"#d8dcd0",leg:"#454a55",hair:"short",hc:"#1d1712",extra:["apron"],apc:"#4b7d5e"},lady:{h:1.5,sh:.4,girth:1.2,top:"#8f7fa8",leg:"#6d6480",hair:"bun",hc:"#e4e2dc",extra:["skirt","longcoat"]},hippie:{h:1.84,sh:.42,top:"#b87f3a",leg:"#5a6a8c",hair:"long",hc:"#8a5a2c"},barista:{h:1.72,sh:.4,top:"#e2ddcf",leg:"#2f2d30",hair:"bun",hc:"#3a2416",extra:["apron"],apc:"#3d2c22"},manA:{h:1.8,sh:.47,top:"#8a8f96",leg:"#50545c",hair:"short",hc:"#3d2f22",skin:Pc},manB:{h:1.72,sh:.48,girth:1.3,top:"#6f7f8e",leg:"#40444d",hair:"bald",hc:"#4a3b2e"},womA:{h:1.68,sh:.38,top:"#b7b1a0",leg:"#4a4550",hair:"bob",hc:"#2a1a12",extra:["skirt"]},womB:{h:1.62,sh:.39,top:"#7c8c84",leg:"#565b63",hair:"long",hc:"#4a2f1c",skin:Pc},polish:{h:1.64,sh:.41,girth:1.12,top:"#9aa6b8",leg:"#7a8598",hair:"bun",hc:"#241712",extra:["apron"],apc:"#d6d9dc",skin:Pc},guard:{h:1.76,sh:.5,girth:1.3,top:"#7c86a0",leg:"#2b2f3d",hair:"none",extra:["cop"],copc:"#2b2f3d"},cop:{h:1.84,sh:.5,girth:1.1,top:"#2b3246",leg:"#22273a",hair:"none",extra:["cop"],copc:"#1d2233"},billy:{h:1.22,sh:.32,top:"#d9a04a",leg:"#55607a",hair:"bowl",hc:"#4a2f1c"},golfer:{h:1.78,sh:.47,girth:1.15,top:"#d9d3b8",leg:"#a89a78",hair:"none",extra:["cap"],capc:"#f0ece0"},keeper:{h:1.78,sh:.48,top:"#5c5a4a",leg:"#45443a",hair:"none",extra:["cap"],capc:"#77735c"}},wr={pom:{head:(n,t,e)=>{n.ball(0,t*.5,0,t*.56,"#2b3140",{sx:.92,sz:.98}),n.box(0,t*.5,t*.38,t*.62,t*.17,t*.2,Ei),n.cyl(0,t*.7,0,t*.55,t*.16,"#454d63",{r2:t*.52}),n.ball(0,t*1.18,0,t*.24,e.pomc,{n:6})}},beanie:{head:(n,t)=>{n.ball(0,t*.62,-.01,t*.5,"#20242c",{sy:.82,sz:1.06}),n.cyl(0,t*.56,0,t*.52,t*.16,"#343a48")}},lamp:{head:(n,t)=>{n.cyl(0,t*.62,t*.5,.05,.05,["#fff6d8",5],{rx:90,n:6,m:"lit"}),n.cone(0,t*.1-1.6,t*.5+1.3,.55,2.4,"#fff0c8",.16,{rx:-52,neck:.05})}},fedora:{head:(n,t)=>{n.cyl(0,t*.74,0,t*.92,t*.07,"#5b4a36",{n:10}),n.cyl(0,t*.8,0,t*.54,t*.42,"#6a563e",{r2:t*.44}),n.cyl(0,t*.8,0,t*.55,t*.1,fn,{r2:t*.54}),n.box(0,t*.44,t*.43,t*.82,t*.17,t*.1,fn)}},cap:{head:(n,t,e)=>{n.ball(0,t*.66,0,t*.52,e.capc||"#bfe0d8",{sy:.72}),e.capc?n.box(0,t*.64,t*.55,t*.72,t*.06,t*.5,e.capc):n.cyl(0,t*.58,0,t*.56,t*.1,"#9cc4ba")}},cop:{head:(n,t,e)=>{n.cyl(0,t*.68,0,t*.5,t*.2,e.copc),n.cyl(0,t*.86,0,t*.52,t*.16,e.copc,{r2:t*.68}),n.box(0,t*.68,t*.52,t*.66,t*.05,t*.36,fn),n.box(0,t*.84,t*.56,t*.14,t*.14,.02,["#fff",1.3],{m:"lit"})}},scram:{head:(n,t)=>{n.box(0,t*.04,t*.52,t*.36,t*.3,t*.2,"#22252b"),n.box(t*.08,t*.16,t*.64,.035,.035,.02,["#9dffb0",4],{m:"lit"})}},bagHead:{head:(n,t)=>{n.tap(0,-.02,0,t*1.02,t*1.22,t*.92,"#c4a473",1.04),n.box(-t*.2,t*.5,t*.47,t*.16,t*.14,.02,fn),n.box(t*.2,t*.5,t*.47,t*.16,t*.14,.02,fn)}},tache:{head:(n,t)=>{n.box(0,t*.22,t*.47,t*.62,t*.15,t*.14,"#1c120b"),n.box(-t*.3,t*.1,t*.45,t*.12,t*.2,t*.12,"#1c120b"),n.box(t*.3,t*.1,t*.45,t*.12,t*.2,t*.12,"#1c120b")}},trench:{hips:(n,t,e)=>{n.tap(0,-e*.62,0,t.sh*1.3,e*.68,.42,"#a98f61",.66),n.box(0,-.02,0,t.sh*.86,.07,.3,"#6e5a38")},torso:(n,t,e)=>{n.box(0,e*.82,.1,t.sh*.7,.1,.16,"#c9b083"),n.box(0,e*.1,.15,.02,e*.6,.02,"#6e5a38")}},longcoat:{hips:(n,t,e)=>n.tap(0,-e*.72,0,t.sh*1.35,e*.8,.46,"#8f7fa8",.72)},skirt:{hips:(n,t,e)=>n.tap(0,-e*.5,0,t.sh*1.06,e*.56,.3,t.leg,.82)},apron:{hips:(n,t,e)=>n.tap(0,-e*.34,.05,t.sh*.84,e*.42,.24,t.apc,.9),torso:(n,t,e)=>n.box(0,0,.13,t.sh*.6,e*.72,.05,t.apc)},stripe:{torso:(n,t,e)=>n.box(0,e*.5,0,t.sh*1.02,.06,.3,Tr)},towel:{hips:(n,t,e)=>n.tap(0,-e*.42,0,t.sh*.95,e*.52,.32,"#e8e6da",.82)},flare:{shin:(n,t,e)=>n.tap(0,-e*.5,.01,.25,e*.4,.27,t.leg,.55)},fur:{torso:(n,t,e)=>{for(let i=0;i<46;i++){let s=tt(i)*6.283,r=e*(.02+tt(i+50)*.86),a=t.sh*(.36+r/e*.16);n.box(Math.cos(s)*a,r,Math.sin(s)*.16,.11,.1,.1,i%3?"#a9793f":"#d8b074",{rx:tt(i+9)*90,rz:tt(i+5)*90})}}},cher:{head:(n,t)=>{n.ball(0,t*.92,-.03,t*.62,"#08080c",{sy:1.35,sx:.98}),n.tap(0,-.92,-.13,.44,1.2,.13,"#08080c",1),n.box(-t*.5,-.42,.02,.1,.84,.17,"#0b0b10"),n.box(t*.5,-.42,.02,.1,.84,.17,"#0b0b10"),n.box(0,t*.86,t*.42,t*.7,.03,.04,["#fff2c4",2.2],{m:"lit"})},hips:(n,t,e)=>{n.tap(0,-e*.93,0,.56,e*.98,.44,"#8fb2c2",.6),w1(n,44,.27,e,.22)},torso:(n,t,e)=>{n.tap(0,0,0,.3,e*.84,.23,"#a9c6d2",1.2);for(let i=0;i<16;i++)n.box((tt(i)-.5)*.32,tt(i+7)*e*.8,.135,.032,.032,.01,["#ffffff",2+tt(i+3)*3],{m:"lit"})}}};function w1(n,t,e,i,s){for(let r=0;r<t;r++){let a=tt(r)*3.6-.25,o=-tt(r+40)*i*.92,c=.62+-o/i*.42;n.box(Math.cos(a)*e*c,o,Math.sin(a)*s*c+.01,.035,.035,.02,["#ffffff",1.4+tt(r+8)*3.4],{m:"lit"})}}var T1={short:(n,t,e)=>{n.ball(0,t*.66,-.02,t*.5,e,{sy:.74,sz:1.06}),n.box(0,t*.3,-t*.34,t*.8,t*.4,t*.3,e)},bob:(n,t,e)=>{n.ball(0,t*.6,-.02,t*.58,e,{sy:.84}),n.tap(0,t*.02,-.05,t*1.24,t*.62,t*.86,e,.92)},bowl:(n,t,e)=>{n.ball(0,t*.62,0,t*.6,e,{sy:.8}),n.cyl(0,t*.3,-.03,t*.58,t*.34,e,{r2:t*.6})},long:(n,t,e)=>{n.ball(0,t*.62,-.01,t*.55,e,{sy:.8}),n.tap(0,-t*.7,-.09,t*1.1,t*1.34,t*.5,e,.95)},bun:(n,t,e)=>{n.ball(0,t*.62,-.02,t*.52,e,{sy:.8}),n.ball(0,t*1.02,-.07,t*.26,e,{n:6})},bald:(n,t,e)=>n.cyl(0,t*.36,-.02,t*.49,t*.2,e),none:()=>{}};wr.wig={head:wr.cher.head};var Lc={};function A1(n){if(Lc[n])return Lc[n];let t=S1[n],e=t.girth||1,i=t.skin||Ei,s=t.h*.5,r=t.h*.285,a=Math.max(.34,t.h*.175),o=t.sleeve||t.top,c=(t.extra||[]).map(p=>wr[p]),l=t.h*.165,h=t.h*.15,d=.15*Math.sqrt(e),u=p=>{let v=new un;return p(v),v.build()},f=(p,v,...m)=>c.forEach(g=>g[p]&&g[p](v,...m));return Lc[n]={s:t,L:s,T:r,H:a,uA:l,fA:h,lw:d,hips:u(p=>{p.tap(0,-.1,0,t.sh*.72*e,.2,.25*e,t.leg,1),t.shirt&&p.tap(0,-.2,0,t.sh*.84*e,.26,.28*e,t.top,.92),f("hips",p,t,s)}),torso:u(p=>{if(p.tap(0,0,0,t.sh*.74*e,r,.24*e,t.top,1+.36/e),p.box(0,r-.05,0,t.sh*.98,.09,.2,t.top),t.shirt){let v=.125*e+.03;p.tap(0,r*.28,v,.03,r*.74,.05,Tr,7),t.shirt===1?p.box(0,r*.3,v+.03,.055,r*.66,.02,"#7a3b34"):p.box(.03,r*.12,v+.03,.055,r*.6,.02,"#5a4a30",{rz:16})}p.cyl(0,r,0,.07,.1,i),f("torso",p,t,r)}),head:u(p=>{!c.includes(wr.pom)&&!c.includes(wr.bagHead)&&(p.ball(0,a*.5,0,a*.5,i,{sx:.86,sz:.92}),p.box(0,a*.34,a*.46,a*.13,a*.2,a*.16,i)),T1[t.hair||"none"](p,a,t.hc),f("head",p,a,t)}),uarm:u(p=>{p.ball(0,0,0,d*.56,o,{n:6}),p.cyl(0,-l,0,d*.42,l,o,{r2:d*.52,n:6})}),farm:u(p=>{p.cyl(0,-h,0,d*.36,h,o,{r2:d*.43,n:6}),t.shirt&&p.cyl(0,-h-.01,0,d*.4,.04,Tr,{n:6}),p.ball(0,-h-.05,0,.068,i,{n:6,sy:1.25})}),thigh:u(p=>p.cyl(0,-s*.5,0,d*.5,s*.5,t.leg,{r2:d*.64,n:6})),shin:u(p=>{p.ball(0,0,0,d*.5,t.leg,{n:6}),p.cyl(0,-s*.47,0,d*.4,s*.47,t.leg,{r2:d*.5,n:6}),p.box(0,-s*.5,.055,.12,.075,.29,t.shoe||fn),f("shin",p,t,s)})}}var E1=n=>{let t=new _e;for(let e of n.children){let i=new Ie(e.geometry,e.material);i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,t.add(i)}return t},Dc={gun:["R",n=>{n.box(0,-.09,.12,.07,.1,.34,["#7dff9a",.9],{m:"lit"}),n.box(0,-.2,.02,.06,.14,.08,["#ffb03a",.9],{m:"lit"}),n.cyl(0,0,.06,.06,.12,["#ffcf5a",.9],{m:"lit",n:6})}],gunL:["L",n=>{n.box(0,-.09,.12,.06,.09,.3,fn),n.box(0,-.18,.02,.05,.12,.07,fn)}],dark:["R",n=>{n.box(0,-.09,.12,.06,.09,.3,fn),n.box(0,-.18,.02,.05,.12,.07,fn)}],bags:["C",n=>{for(let t of[-.19,.19])n.tap(t,-.24,.36,.31,.5,.25,"#d9b98a",1.05),n.ball(t-.06,.28,.34,.09,"#9fc46a",{n:6}),n.box(t+.07,.2,.38,.06,.26,.06,"#e8d9b0",{rz:12})}],box:["C",n=>{n.box(0,-.16,.4,.56,.32,.38,"#c9a876"),n.box(0,.15,.4,.58,.02,.4,"#8e7146"),n.cyl(.12,.16,.4,.08,.12,"#7a5238");for(let t=0;t<6;t++)n.box(.12+Math.cos(t)*.06,.26,.4+Math.sin(t)*.06,.04,.3,.02,"#6fae5a",{rz:Math.cos(t)*34,rx:Math.sin(t)*34});n.box(-.14,.14,.4,.2,.2,.03,Tr,{rz:8})}],turf:["C",n=>{for(let t=0;t<3;t++)n.box(0,-.12+t*.1,.46,.82,.04,.7,"#4a3524"),n.box(0,-.08+t*.1,.46,.84,.05,.72,t%2?"#7fbf4e":"#96cc5c")}],sod:["C",n=>{n.box(0,-.1,.46,.8,.06,.72,"#4a3524"),n.box(0,-.04,.46,.82,.06,.74,"#8ac556")}],telly:["C",n=>{n.box(0,-.24,.42,.78,.58,.46,"#4a4440"),n.box(-.06,-.17,.66,.56,.44,.02,"#a9c4c0"),n.box(.3,-.1,.66,.07,.07,.03,"#d9c27a"),n.cyl(0,.34,.4,.012,.34,"#8d97a0",{rz:24,n:4}),n.cyl(0,.34,.4,.012,.34,"#8d97a0",{rz:-24,n:4})}],roll:["C",n=>{n.cyl(-.6,.34,.02,.24,1.2,"#4a3524",{rz:-90,n:10}),n.cyl(-.62,.34,.02,.2,1.24,"#86bf52",{rz:-90,n:10})}],clip:["L",n=>{n.box(0,-.1,.1,.28,.02,.38,"#7a5a34",{rx:-20}),n.box(0,-.08,.1,.24,.02,.32,Tr,{rx:-20})}],bottle:["R",n=>{n.cyl(0,-.16,.05,.05,.24,"#5a7a3a",{n:6}),n.cyl(0,.08,.05,.02,.12,"#5a7a3a",{n:6})}],cup:["R",n=>{n.cyl(0,-.1,.06,.045,.15,"#f2efe4",{r2:.06,n:7}),n.cyl(0,.04,.06,.064,.02,"#6b4a30",{n:7})}],case:["R",n=>n.box(0,-.52,0,.12,.36,.5,"#3a2a1c")],caseL:["L",n=>n.box(0,-.52,0,.12,.36,.5,"#3a2a1c")],cooler:["C",n=>{n.cyl(0,.28,.2,.17,.46,"#8fd0ee",{n:10,rz:90})}],spade:["R",n=>{n.cyl(0,-.7,.04,.022,1.2,"#9a7a4c",{n:5}),n.box(0,-.98,.04,.24,.3,.03,"#b9c0c4")}],torch:["R",n=>{n.cyl(0,-.1,.1,.05,.28,fn,{rx:90,n:6}),n.cone(0,-.1,1.7,.7,3,"#fff0c8",.22,{rx:-90,neck:.06})}],mop:["R",n=>{n.cyl(0,-.86,.06,.02,1.7,"#c9b27a",{n:5,rx:-14}),n.box(0,-.95,.28,.42,.12,.2,"#d9d6c8")}],mag:["R",n=>{n.box(-.12,-.06,.1,.22,.3,.015,"#e2d7b4",{rx:-50,ry:12}),n.box(.1,-.06,.1,.22,.3,.015,"#d6c79a",{rx:-50,ry:-12})}],keys:["R",n=>{n.box(0,-.1,.06,.05,.1,.04,fn),n.box(0,-.05,.1,.03,.03,.02,["#ff9a5a",5],{m:"lit"})}],sponge:["R",n=>{n.box(0,-.12,.05,.14,.1,.1,"#ffe08a"),n.cyl(0,-.1,-.1,.02,.5,"#c9a876",{n:5,rx:90})}],club:["R",n=>{n.cyl(-.12,-.92,.1,.014,.95,"#d8dcdf",{n:5,rz:-4}),n.box(-.14,-.96,.14,.05,.06,.16,"#d8dcdf")}],form:["R",n=>n.box(0,-.12,.1,.24,.01,.32,["#fffbe8",1.15],{rx:-40,m:"lit"})],pen:["R",n=>n.cyl(0,-.12,.05,.012,.18,fn,{n:5,rx:30})],tray:["L",n=>{n.box(0,-.06,.14,.44,.025,.34,"#8a6a42");for(let t=0;t<5;t++)n.box(-.15+t*.075,-.03,.1+t%2*.08,.1,.045,.07,t%2?"#3a2a1c":"#6b4a30")}],sack:["L",n=>{n.ball(0,-.34,0,.2,"#cfc3a2",{n:7,sy:1.15}),n.cyl(0,-.14,0,.05,.1,"#cfc3a2",{n:6,r2:.1})}],gnome:["C",n=>{n.cyl(0,-.12,.32,.11,.24,"#5a7aa8",{n:7}),n.ball(0,.18,.32,.09,Ei,{n:6}),n.cyl(0,.22,.32,.1,.28,"#e07a4a",{r2:.01,n:7})}],glassp:["C",n=>{n.cyl(0,-.18,.4,.1,.16,"#ff9ae0",{n:8,m:"glass"}),n.cyl(0,-.04,.4,.04,.6,["#ffb0ea",.8],{n:7,m:"lit"})}],hand:["C",n=>{let t="#33200f";n.box(.05,-.05,.15,.17,.18,.02,t);for(let e=0;e<4;e++)n.box(-.02+e*.05,.13,.15,.036,.16,.02,t,{rz:10-e*7});n.box(.17,.02,.15,.11,.04,.02,t,{rz:30})}],suds:["C",n=>{for(let t=0;t<9;t++)n.ball((tt(t)-.5)*.44,tt(t+4)*.55-.2,.14+tt(t+2)*.06,.05+tt(t+6)*.05,"#ffffff",{n:5})}]},at=Math.sin,ld={stand:(n,t)=>({px:at(n*1.3+t.seed)*1.5,al:[at(n*1.1+t.seed)*3,6,8],ar:[at(n*1.2+t.seed)*3,6,8],h:[0,at(n*.7+t.seed)*12,0]}),walk:()=>({}),sneak:n=>({sneak:1,px:24,al:[55,18,95,10],ar:[55,18,95,10],h:[-14,at(n*4)*32,0],sq:18}),up:(n,t)=>({al:[168,16,14],ar:[168,16,14],h:[0,at(n*1.4+t.seed)*14,0]}),upSip:(n,t)=>{let e=zt(.3,.6,at(n*1.6+t.seed*3));return{al:[168,14,10],ar:[pt(160,78,e),10,pt(16,128,e),14*e],h:[-16*e,0,0]}},aim:n=>({ar:[88,-4,4],al:[10,26,74,30],px:4,h:[4,0,0],ll:[14,3,4],lr:[-12,3,4]}),aimShy:n=>({ar:[72+at(n*9)*5,-6,22],al:[40,12,100,20],px:-6,sq:8,h:[6,at(n*3)*26,0]}),aim2:n=>({ar:[86,-12,2,10],al:[86,-12,2,10],px:8,sq:14,ry:at(n*2)*12}),look:n=>({al:[4,8,10],ar:[4,8,10],ry:at(n*2.2)*16,h:[6,at(n*2.2)*58,0]}),lookDown:()=>({al:[2,10,10],ar:[2,10,10],px:10,h:[42,0,0]}),lookUp:()=>({al:[2,10,10],ar:[2,10,10],px:-8,h:[-46,0,0]}),watch:()=>({al:[58,4,96,34],ar:[2,6,8],h:[34,14,0],px:4}),carry:()=>({al:[34,8,66,16],ar:[34,8,66,16],px:-7}),offer:()=>({al:[52,6,28,10],ar:[52,6,28,10],px:14,h:[10,0,0]}),shoulderL:()=>({al:[150,22,78,24],ar:[6,10,12],rz:6}),door:()=>({ar:[84,34,6],al:[30,42,24],px:10,h:[8,24,0]}),doorL:()=>({al:[84,34,6],ar:[30,42,24],px:10,h:[8,-24,0]}),pull:n=>({al:[74,-4,10+14*at(n*14)],ar:[74,-4,10+14*at(n*14)],px:-16+7*at(n*14),ll:[22,4,14],lr:[-6,4,14],sq:10}),push:()=>({al:[84,-4,18],ar:[84,-4,18],px:26,ll:[30,2,30],lr:[-26,2,6]}),point:()=>({ar:[92,0,2],al:[4,8,14],px:4,h:[4,0,0]}),pointL:()=>({al:[92,6,2],ar:[4,8,14],px:4,h:[4,0,0]}),wave:n=>({ar:[160,18+22*at(n*11),26],al:[4,8,10],h:[0,0,6]}),shrug:()=>({al:[16,34,98,-58],ar:[16,34,98,-58],h:[4,0,16],y:.02}),sorry:()=>({al:[46,0,94,34],ar:[46,0,94,34],px:22,h:[24,0,0]}),hips:()=>({al:[-14,44,96,52],ar:[-14,44,96,52],px:-3}),clap:n=>({al:[66,0,44,20+14*at(n*22)],ar:[66,0,44,20+14*at(n*22)]}),arms:()=>({al:[36,14,104,56],ar:[30,14,104,56],px:-4}),phone:()=>({ar:[70,18,142,20],al:[6,8,14],h:[0,0,-10]}),read:(n,t)=>({ar:[42,0,74,20],al:[42,0,74,20],h:[32,at(n*.9+t.seed)*6,0],px:5}),drink:(n,t)=>{let e=zt(-.1,.5,at(n*1.15+t.seed));return{ar:[pt(20,82,e),8,pt(40,126,e),18],al:[4,8,10],h:[-26*e,0,0],px:-5*e}},drunk:n=>{let t=zt(.2,.7,at(n*.9));return{rz:at(n*1.3)*9,px:7+at(n*.8)*6,ar:[pt(14,84,t),10,pt(36,128,t),18],al:[at(n*1.6)*18,20,20],h:[pt(16,-24,t),at(n)*14,at(n*1.3)*10],sq:6}},slump:n=>({seat:.06,px:18+at(n*1.2)*2,ll:[78,10,12],lr:[70,14,4],al:[10,22,22],ar:[18,26,20],h:[36+at(n*1.2)*3,10,14]}),sit:(n,t)=>({seat:.5,ll:[86,5,86],lr:[86,5,86],al:[28,4,44,10],ar:[28,4,44,10],h:[6,at(n*.8+t.seed)*22,0]}),sitStep:(n,t)=>({seat:.32,ll:[104,6,92],lr:[96,6,84],px:14,al:[54,2,40,22],ar:[54,2,40,22],h:[8,at(n*.9+t.seed*4)*26,0]}),sitWatch:(n,t)=>({seat:.32,ll:[104,6,92],lr:[96,6,84],px:10,al:[60,2,96,34],ar:[54,2,40,22],h:[36,14,0]}),sitSleep:(n,t)=>({seat:.5,ll:[80,8,76],lr:[84,10,80],px:6+at(n*1.4+t.seed)*3,al:[26,8,88,44],ar:[22,8,88,44],h:[44+at(n*1.4+t.seed)*4,0,12]}),sitWrite:n=>({seat:.5,ll:[86,5,86],lr:[86,5,86],px:16,ar:[44+3*at(n*13),2,52,10+9*at(n*4.1)],al:[46,6,58,24],h:[30,0,8]}),write:n=>({px:14,ar:[44+3*at(n*14),2,54,6+10*at(n*5)],al:[40,10,64,26],h:[28,0,6]}),drive:()=>({seat:.3,ll:[78,4,50],lr:[78,4,50],al:[64,4,14],ar:[64,4,14]}),ride:n=>({seat:.3,ll:[80,4,56],lr:[80,4,56],al:[20,38,70],ar:[30,4,40],h:[-6,at(n*1.6)*18,0]}),driveSing:n=>({seat:.3,ll:[78,4,50],lr:[78,4,50],ar:[64,4,14],al:[150+16*at(n*6),30,20],px:-6,ry:8*at(n*6),h:[-20,10*at(n*3),8*at(n*6)]}),drive1:()=>({seat:.3,ll:[78,4,50],lr:[78,4,50],ar:[64,4,14],al:[150,10,96,20],px:4,h:[4,30,0]}),rideLook:n=>({seat:.3,ll:[80,4,56],lr:[80,4,56],al:[96,40,40],ar:[30,4,40],ry:40,h:[-4,60,0]}),joy:n=>({seat:.16,ll:[70,6,60],lr:[70,6,60],al:[166,22+12*at(n*9),10],ar:[166,22+12*at(n*9+1),10],h:[-14,0,0]}),crouch:n=>({sq:62,px:36,al:[62,6,20,8],ar:[62,6,20,8],h:[-4,0,0]}),work:n=>({sq:58,px:44+6*at(n*8),al:[66+12*at(n*8),6,24,8],ar:[66+12*at(n*8+.6),6,24,8],h:[4,0,0]}),dig:n=>{let t=at(n*7);return{px:24+12*t,sq:16+8*t,ar:[48+14*t,2,34,12],al:[58+10*t,6,26,26],h:[16,0,0]}},kneel:()=>({kn:1,px:8,al:[34,6,40,12],ar:[34,6,40,12],h:[22,0,0]}),pat:n=>({kn:1,px:42,al:[58,6,14],ar:[58+16*Math.max(0,at(n*13)),6,10],h:[10,0,0]}),pray:()=>({kn:1,px:4,al:[54,0,104,40],ar:[54,0,104,40],h:[-34,0,0]}),scrub:n=>({ar:[128,26,124+16*at(n*10),22],al:[150,30,60+8*at(n*10)],ry:14*at(n*5),rz:6*at(n*5),h:[-16,0,8]}),scrub2:n=>({al:[60,14,116+18*at(n*11),38],ar:[166,20,20],ry:-14*at(n*5.5),h:[-24,0,-6]}),mop:n=>({ar:[34+10*at(n*4),6,30,14],al:[52+12*at(n*4),2,36,30],ry:26*at(n*4),px:12,h:[18,0,0]}),pushcart:()=>({al:[46,4,26],ar:[46,4,26],px:10,h:[8,0,0]}),flail:n=>({al:[130+40*at(n*17),40,30],ar:[130+40*at(n*17+2),40,30],px:12,h:[-8,0,0]}),reach:()=>({al:[116,4,4],ar:[116,4,4],px:34,h:[-26,0,0],ll:[30,2,24],lr:[-34,2,4]}),dive:()=>({al:[168,6,4],ar:[168,6,4],pitch:68,h:[-30,0,0],ll:[-6,4,10],lr:[-16,4,24],y:-.1}),throw:n=>{let t=n*1.4%1,e=t<.55?zt(0,.55,t):1-zt(.55,.8,t);return{al:[pt(40,172,e),6,36],ar:[pt(40,172,e),6,36],px:pt(20,-14,e),h:[6,0,0]}},sing:n=>{let t=n*2.1,e=Math.floor(t)%8,i=zt(0,.45,t%1),s=Math.abs(at(t*Math.PI))*.05,r=[[[20,70,20],[168,20,8],-14,10],[[168,20,8],[20,70,20],14,10],[[92,86,0],[92,86,0],0,-16],[[60,30,120],[60,30,120],0,14],[[10,40,90],[120,60,10],-18,0],[[120,60,10],[10,40,90],18,0],[[172,40,0],[172,40,0],0,-24],[[40,10,100],[40,10,100],0,24]],a=r[(e+7)%8],o=r[e],c=(h,d)=>h.map((u,f)=>pt(u,d[f],i)),l=pt(a[2],o[2],i);return{al:c(a[0],o[0]),ar:c(a[1],o[1]),rz:l*.7,ry:l*1.3,px:pt(a[3],o[3],i)*.6,h:[-14+pt(a[3],o[3],i)*.4,l,-l*.6],sq:10+8*at(t*Math.PI)**2,y:s,ll:[l*.9,7,Math.max(0,l)],lr:[-l*.9,7,Math.max(0,-l)]}},tie:n=>({al:[48,0,118,40],ar:[48,0,118+6*at(n*9),40],h:[-12,0,0],px:-3}),slumpStand:()=>({al:[34,8,66,16],ar:[34,8,66,16],px:12,h:[38,0,6],sq:6}),polite:(n,t)=>({al:[22,2,30,34],ar:[22,2,30,34],px:-1,h:[-10,at(n*1.1+t.seed)*7,0]}),stepOffL:()=>({ll:[44,26,64],rz:-8,al:[12,62,10],ar:[12,62,10],h:[40,0,0]}),stepOffR:()=>({lr:[44,26,64],rz:8,al:[12,62,10],ar:[12,62,10],h:[40,0,0]}),smoke:(n,t)=>{let e=zt(0,.5,at(n*.9+t.seed));return{ar:[pt(30,74,e),8,pt(50,128,e),18],al:[30,10,90,50],h:[-22*e,0,6],px:-4*e,rz:at(n*.9)*3}},strum:n=>({ar:[34,10,84+10*at(n*9),52],al:[40,40,78,20],px:4,rz:5*at(n*2.2),h:[14+9*at(n*4.5),12,0],sq:5}),speak:n=>({ar:[58+12*at(n*6),24,74],al:[20,34,60],px:5,h:[2,at(n*3)*14,0]}),stay:()=>({al:[74,14,20],ar:[74,14,20],px:12,sq:12,h:[6,0,0]}),fallen:()=>({pitch:-74,al:[150,40,20],ar:[120,60,30],ll:[40,14,20],lr:[70,10,40],y:-.15}),sitSip:(n,t)=>{let e=zt(.2,.7,at(n*.8+t.seed*2));return{seat:.5,ll:[86,5,86],lr:[86,5,86],px:6,ar:[pt(40,76,e),8,pt(56,126,e),18],al:[40,10,60,24],h:[pt(10,-14,e),at(n*.5)*20,0]}},sitRead:n=>({seat:.5,ll:[86,5,86],lr:[86,5,86],px:4,ar:[54,4,62,14],al:[54,4,62,14],h:[22+at(n)*4,0,0]}),sitUp:(n,t)=>({seat:.5,ll:[86,5,86],lr:[86,5,86],al:[166,14,14],ar:[166,14,14],h:[0,at(n*1.4+t.seed)*16,0]}),hip:()=>({al:[166,14,14],ar:[166,14,14],rz:24,ll:[0,14,0],lr:[0,-8,0]}),tray:()=>({al:[62,0,40,14],ar:[40,20,60],px:12,h:[12,0,0]}),nod:()=>({al:[34,8,66,16],ar:[34,8,66,16],px:16,h:[20,0,0]}),throwP:n=>({ar:[pt(20,150,zt(0,.3,n%1)),20,20],al:[10,10,20],px:8}),sleep:n=>({px:58+at(n*1.3)*2,al:[104,14,70,60],ar:[104,14,70,60],h:[26,40,0],sq:10}),pat2:n=>({ar:[20+12*at(n*15),16,70,40*at(n*7)],al:[20-12*at(n*15),16,70,40],px:10,h:[40,24*at(n*6),0]}),reach2:()=>({ar:[74,-6,6,4],al:[4,8,10],px:6,h:[10,0,0]}),desk:n=>({px:82,al:[60,12,40],ar:[90,6,10],sq:6,h:[-20,0,0]}),run2:()=>({}),twirl:n=>({al:[120,50,20],ar:[120,50,20],ry:24*at(n*5),rz:10*at(n*5),h:[-20,0,10*at(n*5)]}),swing:n=>({px:26,al:[44,-8,6],ar:[44,-8,6],sq:10,ry:40*at(n*2.4),h:[18,0,0]}),putt:n=>{let t=at(n*3);return{px:34,al:[40,-10+10*t,8],ar:[40,-10-10*t,8],sq:12,h:[30,0,0]}}},ko=["y","px","ry","rz","h0","h1","h2","al0","al1","al2","al3","ar0","ar1","ar2","ar3","ll0","ll1","ll2","lr0","lr1","lr2","pitch","armed"];function cd(n,t,e,i,s){let r=(ld[n]||ld.stand)(t,e),a=(d,u)=>r[d]&&r[d][u]||0,o=r.y||0,c=r.ll?r.ll.slice():[0,3,0],l=r.lr?r.lr.slice():[0,3,0];r.sq&&(c=[c[0]+r.sq,c[1],c[2]+r.sq*2],l=[l[0]+r.sq,l[1],l[2]+r.sq*2],o-=s*(1-Math.cos(r.sq*Bt))),r.kn&&(c=[6,6,92],l=[2,6,92],o-=s*.47),r.seat!=null&&(o=s*r.seat*(e.seatK||1)-s+(r.seat<.2?.14:0));let h=[o,r.px||0,r.ry||0,r.rz||0,a("h",0),a("h",1),a("h",2),a("al",0),a("al",1),a("al",2),a("al",3),a("ar",0),a("ar",1),a("ar",2),a("ar",3),...c.map(d=>d||0),...l.map(d=>d||0),r.pitch||0,r.al?1:0];for(let d=0;d<ko.length;d++)i[d]=h[d];return i.seated=r.seat!=null||r.kn,i.sneak=r.sneak,i}var zo=class{constructor(t,e,i={}){let s=this.B=A1(t);this.who=t,this.o=i,this.seed=tt(t.length+e[0][0]*3.1+e[0][1])*6,this.seatK=i.seatK,this.k=e.map(([b,E,T,x,y={}])=>({t:b,x:E,z:T,pose:x||"walk",...y}));let r=this.k,a=0,o=r[0].r??0,c="",l=0;r.forEach((b,E)=>{let T=r[E+1];b.d=a,b.len=T?Math.hypot(T.x-b.x,T.z-b.z):0,a+=b.len,b.move=b.len>.03,b.r==null&&(b.r=b.move?Math.atan2(T.x-b.x,T.z-b.z)/Bt:o),o=b.r,b.hold==null&&(b.hold=c),c=b.hold,b.y==null&&(b.y=l),l=b.y,b.v=T?b.len/(T.t-b.t):0}),this.t0=r[0].t,this.t1=r[r.length-1].t;let h=b=>b?E1(b):new _e,d=this.root=new _e,u=this.tilt=new _e,f=this.hips=h(s.hips),p=this.torso=h(s.torso),v=this.head=h(s.head);d.add(u),u.add(f),f.add(p),p.add(v),v.position.y=s.T+.07;let m=b=>{let E=h(s.uarm),T=h(s.farm);E.position.set(b*s.s.sh*.52,s.T-.06,0),T.position.y=-s.uA,T.rotation.order="YXZ",E.add(T),p.add(E);let x=new _e;return x.position.y=-s.fA-.05,T.add(x),{u:E,f:T,hand:x}},g=b=>{let E=h(s.thigh),T=h(s.shin);return E.position.set(b*s.s.sh*.22*(s.s.girth||1),0,0),T.position.y=-s.L*.5,E.add(T),f.add(E),{u:E,f:T}};this.aL=m(1),this.aR=m(-1),this.lL=g(1),this.lR=g(-1);let _=new _e;_.position.y=s.T*.5,p.add(_),this.props={};let A={R:this.aR.hand,L:this.aL.hand,C:_};for(let b of r)for(let E of b.hold.split(" "))if(E&&!this.props[E]){let T=new un;Dc[E][1](T);let x=this.props[E]=T.build();A[Dc[E][0]].add(x),Dc[E][0]!=="C"&&!/case|sack/.test(E)&&(x.rotation.x=90*Bt)}this.a=new Float32Array(ko.length),this.b=new Float32Array(ko.length)}at(t,e){let i=this.k,s=t>=this.t0&&t<this.t1;if(this.root.visible=s,!s)return!1;let r=0;for(;r<i.length-2&&t>=i[r+1].t;)r++;let a=i[r],o=i[r+1],c=i[r-1],l=Se((t-a.t)/(o.t-a.t));a.e&&(l=zt(0,1,l));let h=pt(a.x,o.x,l),d=pt(a.z,o.z,l),u=c?zt(0,a.b||.24,t-a.t):1,f=a.r;if(c){let _=(a.r-c.r+540)%360-180;f=c.r+_*zt(0,a.turn||.26,t-a.t)}let p=pt(a.y,a.move||o.y!==a.y?o.y:a.y,l)+(e?e(h,d):0);this.root.position.set(h,p,d),this.root.rotation.y=f*Bt,this.x=h,this.z=d;let v=this.B.L,m=this.leg(cd(a.pose,t,this,this.a,v),a,l,t);if(u<1){let _=this.leg(cd(c.pose,t,this,this.b,v),c,1,t);for(let A=0;A<ko.length;A++)m[A]=pt(_[A],m[A],u)}this.hips.position.y=v+m[0],this.tilt.rotation.x=m[21]*Bt,this.torso.rotation.set(m[1]*Bt,m[2]*Bt,m[3]*Bt),this.head.rotation.set(m[4]*Bt,m[5]*Bt,m[6]*Bt),this.aL.u.rotation.set(-m[7]*Bt,0,m[8]*Bt),this.aL.f.rotation.set(-m[9]*Bt,-m[10]*Bt,0),this.aR.u.rotation.set(-m[11]*Bt,0,-m[12]*Bt),this.aR.f.rotation.set(-m[13]*Bt,m[14]*Bt,0),this.lL.u.rotation.set(-m[15]*Bt,0,m[16]*Bt),this.lL.f.rotation.x=m[17]*Bt,this.lR.u.rotation.set(-m[18]*Bt,0,-m[19]*Bt),this.lR.f.rotation.x=m[20]*Bt;let g=" "+a.hold+" ";for(let _ in this.props)this.props[_].visible=g.includes(" "+_+" ");return!0}leg(t,e,i,s){if(!e.move||t.seated)return t;let r=e.v,a=this.B.L,o=zt(2.9,4.4,r),c=e.d+e.len*i,l=a*pt(1.75,2.9,o)*(t.sneak?.9:1),h=c/l*6.2832,d=pt(27,50,o),u=t.sneak?96:pt(46,88,o),f=Math.sin(h),p=Math.cos(h),v=t.sneak?26:0;return t[15]=d*f+Math.max(0,p)*(u*.34)+v*Math.max(0,p),t[17]=8+u*Math.max(0,p),t[18]=-d*f+Math.max(0,-p)*(u*.34)+v*Math.max(0,-p),t[20]=8+u*Math.max(0,-p),t[0]+=-.03+Math.abs(p)*pt(.045,.1,o),t[2]+=f*pt(7,13,o),t[22]?t[1]+=o*8:(t[1]+=pt(4,17,o),t[7]=-d*f*.95,t[11]=d*f*.95,t[8]=t[12]=7,t[9]=t[13]=pt(20,84,o),t[4]=pt(0,-8,o)),t}};var ci=352,hi=264,Es=(n,t,e=4)=>new Je(n,t,{type:hn,samples:e,generateMipmaps:!0,minFilter:ai,magFilter:Ee}),R1="varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",C1=`
precision highp float;
varying vec2 v;
uniform sampler2D tex; uniform vec4 sub; uniform vec2 px, res; uniform vec3 lift, tint; uniform float chroma, gain, warp, wind, dir, blur, bad, seed, time, tape, line, off, round, mono;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 at(vec2 p, float l){ return textureLod(tex, sub.xy + clamp(p, .002, .998) * sub.zw, l).rgb; }
void main(){
  // rounded tube corner, drawn in real pixels
  vec2 q = abs(v - .5) * px - px * .5 + round; float edge = length(max(q, 0.)) - round; float mask = clamp(.5 - edge, 0., 1.); if (mask <= 0.) discard;
  vec2 c = v - .5; float r2 = dot(c, c);
  vec2 p = .5 + c * (1. + warp * (r2 - .5)); // barrel, scaled so that the corners stay filled
  // tape damage, only while winding
  float row = floor(p.y * res.y), w = wind;
  if (w > .003) {
    float band = fract(tape * .9 * dir + seed), d = abs(p.y - band), b2 = abs(p.y - fract(band * 1.7 + .43));
    float tear = smoothstep(.085, 0., d) + .6 * smoothstep(.05, 0., b2);
    p.x += w * (tear * (h1(floor(p.y * 60.) + floor(time * 30.)) - .3) * .30 + (h1(row * .37 + floor(time * 24.)) - .5) * .014 + .02 * sin(p.y * 9. + time * 20.));
    p.y += w * .012 * sin(time * 31. + seed * 9.);
  }
  vec3 a = at(p, 0.);
  if (blur > .001) { a *= .2; for (int i = 1; i < 9; i++) { float o = (float(i) - 4.5) / 4.5 * blur; a += at(p + vec2(o, 0.), 1.5) * .1; } }
  else { vec2 e = vec2(1.1 / res.x, 0.); a = mix(a, .5 * (at(p - e, 0.) + at(p + e, 0.)), .28 * bad); } // cheap cable
  // bloom out of the mip chain, and the vertical smear of a CCD looking at a lamp
  vec3 b = vec3(0.); vec2 t = 3.2 / res;
  b += at(p + t * vec2(1., 1.), 2.5) + at(p + t * vec2(-1., 1.), 2.5) + at(p + t * vec2(1., -1.), 2.5) + at(p - t, 2.5);
  b += (at(p + t * vec2(3.4, 0.), 4.) + at(p - t * vec2(3.4, 0.), 4.) + at(p + t * vec2(0., 3.4), 4.) + at(p - t * vec2(0., 3.4), 4.));
  b = max(b * .125 - .42, 0.);
  float sm = 0.; for (int i = 0; i < 5; i++) sm += max(dot(at(vec2(p.x, .1 + float(i) * .2), 3.), vec3(.333)) - 1.3, 0.);
  vec3 x = a + b * .9 + sm * .035 * bad;
  x *= gain; x = x / (1. + x * .32); x = pow(max(x, 0.), vec3(1. / 2.2));
  float Y = dot(x, vec3(.3, .59, .11));
  // every camera has its own idea of white
  vec3 duo = mix(lift, tint, smoothstep(0., 1., Y)); duo = mix(duo, vec3(1.), smoothstep(.86, 1.12, Y) * .75);
  vec3 col = mix(duo, x * mix(vec3(1.), tint * 1.15, .55) + lift * .35 * (1. - Y), chroma);
  col = mix(x, col, bad); if (mono > 0.) col = mix(col, vec3(Y), mono);
  if (w > .003) { float s = smoothstep(.06, 0., abs(p.y - fract(tape * .9 * dir + seed))); float g = h2(vec2(row * 1.7, floor(p.x * 90.) + floor(time * 60.))); col = mix(col, vec3(dot(col, vec3(.333))) * 1.08, w * .45); col += w * s * step(.45, g) * .55; col += w * step(.9965, h2(vec2(floor(p.x * 26.) + floor(time * 50.), row))) * .5; }
  float n = h2(gl_FragCoord.xy * .77 + vec2(floor(time * 15.) * 7.3 + seed * 91., seed * 31.)) - .5;
  col += n * (.10 * (1. - Y * .7) + w * .12) * mix(.35, 1., bad);
  col *= 1. - line * (.5 + .5 * cos(gl_FragCoord.y * 6.2832 / LINEPX));
  col *= 1. - bad * r2 * .62;
  col = mix(col, vec3(.045, .05, .055) + n * .04, off);
  gl_FragColor = vec4(col, mask);
}`,Go=class{constructor(t){this.scene=new Fi,this.cam=new _s(0,1,0,1,-10,10),this.geo=new Xn(1,1),this.linePx=t,this.quads=[]}quad(t,e,i){let s=new Mn({vertexShader:R1,fragmentShader:C1.replace("LINEPX",this.linePx.toFixed(1)),transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{tex:{value:t},sub:{value:new ae(0,0,1,1)},px:{value:new Wt(320,240)},res:{value:new Wt(ci,hi)},lift:{value:new Ct().setRGB(...e.lift)},tint:{value:new Ct().setRGB(...e.tint)},chroma:{value:e.chroma??.4},gain:{value:e.gain??1},warp:{value:e.warp??.16},wind:{value:0},dir:{value:1},blur:{value:0},bad:{value:1},seed:{value:i},time:{value:0},tape:{value:0},line:{value:.1},off:{value:0},round:{value:5},mono:{value:e.mono||0}}}),r=new Ie(this.geo,s);return r.frustumCulled=!1,this.scene.add(r),this.quads.push(r),r.u=s.uniforms,r}size(t,e){let i=this.cam;i.left=0,i.right=t,i.top=0,i.bottom=-e,i.updateProjectionMatrix()}place(t,e,i,s,r,a){t.position.set(e+s/2,-(i+r/2),0),t.scale.set(s,r,1),t.u.px.value.set(s*a,r*a),t.u.round.value=Math.min(s,r)*.022*a}};var qe=class{constructor(t,e,i){this.name=t,this.group=new _e,this.group.position.set(e,0,i),this.actors=[],this.jobs=[],this.kit=new un,this.town=!1,this.sky="#05070c",this.fog=[18,70],this.look={}}actor(t,e,i){let s=new zo(t,e,i);return this.actors.push(s),this.group.add(s.root),s}add(t){return this.group.add(t),t}thing(t,e){return this.add(Vi(t,e))}each(t){this.jobs.push(t)}finish(){let t=this.kit.build();return this.group.add(t),this.kit=null,this.group.visible=!1,this.group.updateMatrixWorld(!0),this}at(t){for(let e of this.actors)e.at(t,e.o.flat?null:this.ground);for(let e of this.jobs)e(t)}},Vo=class{constructor(t,e,i,s){let r=this.r=new Eo({canvas:t,alpha:!0,antialias:!1,powerPreference:"low-power"});r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=Oi,r.autoClear=!0,this.dpr=s,r.setPixelRatio(s);let a=this.scene=new Fi;a.matrixWorldAutoUpdate=!1,a.background=new Ct,a.fog=new Xs(0,10,60),this.hemi=new sr(16777215,2236962,1);let o=this.key=new or(16777215,1,0,.7,.5,2);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.bias=-.0016,o.shadow.normalBias=.02,o.shadow.camera.near=.5,this.pts=[0,1,2].map(()=>new lr(16777215,1,0,2)),a.add(this.hemi,o,o.target,...this.pts),this.places=e,this.townG=i,i&&(a.add(i),i.updateMatrixWorld(!0)),e.forEach(c=>a.add(c.group)),this.wall=new Go(s>1.4?4:3),this.cams=e.map((c,l)=>({p:c,cam:new Be(c.cam.fov,ci/hi,.1,260),rt:Es(ci,hi),last:null})),this.v=new k,this.o=new k}light(t,e){let i=t.light,s=t.group.position,r=i.hemi,a=i.key;this.hemi.color.set(r[0]),this.hemi.groundColor.set(r[1]),this.hemi.intensity=r[2],this.key.color.set(a.c),this.key.intensity=a.i*(a.f?a.f(e):1),this.key.angle=a.a,this.key.penumbra=a.p??.6,this.key.position.set(...a.from).add(s),this.key.target.position.set(...a.to).add(s),this.key.shadow.camera.far=a.far||30,this.key.updateMatrixWorld(),this.key.target.updateMatrixWorld(),this.pts.forEach((o,c)=>{let l=i.pts[c];if(!l){o.intensity=0;return}let h=typeof l[0]=="function"?l[0](e):l;o.position.set(h[0],h[1],h[2]).add(s),o.color.set(h[3]),o.intensity=h[4],o.distance=h[5]||0,o.updateMatrixWorld()}),this.scene.background.set(typeof t.sky=="function"?t.sky(e):t.sky),this.scene.fog.color.copy(this.scene.background),this.scene.fog.near=t.fog[0],this.scene.fog.far=t.fog[1]}aim(t,e,i){let s=e.cam,r=this.o.copy(e.group.position),a=s.pan?s.pan(i):null,o=s.tele?s.tele(i):null;t.fov=s.fov*(o?o[2]:1),t.position.set(...s.at).add(r),this.v.set(...s.to).add(r),a&&(this.v.x+=a[0],this.v.y+=a[1]||0),o&&(this.v.x+=o[0],this.v.y+=o[1]),t.far=e.far||260,t.up.set(0,1,0),t.lookAt(this.v),s.roll&&t.rotateZ(s.roll)}shoot(t,e,i,s){for(let r of this.places)r.group.visible=r===t;this.townG&&(this.townG.visible=t.town),t.at(e),t.group.updateMatrixWorld(!0),this.light(t,e),i.updateProjectionMatrix(),i.updateMatrixWorld(),this.r.setRenderTarget(s),this.r.render(this.scene,i)}film(t,e,i){let s=this.cams[t];this.aim(s.cam,s.p,e),s.cam.clearViewOffset(),this.shoot(s.p,e,s.cam,i||s.rt),i||(s.last=e)}show(){this.r.setRenderTarget(null),this.r.render(this.wall.scene,this.wall.cam)}};function hd(){let n=new qe("elevator",-120,-60),t=n.kit,e="#8a4f2c",i="#6f3d22",s="#d8a54e";t.box(0,-.1,1,2.8,.1,4.6,"#7d3b33"),t.box(0,0,0,2.1,.012,1.8,"#a4574a"),t.box(0,.012,0,1.9,.01,1.6,"#7d3b33");for(let[d,u,f]of[[-.32,.74,.1],[0,.96,-.08],[.32,.74,.1]])t.box(f,.024,d,u,.008,.2,"#e0a37e");t.box(0,0,-1.2,2.8,2.7,.1,e),t.box(0,.92,-1.13,2.1,1.12,.03,"#a9b6bd"),t.box(0,.9,-1.12,2.2,.03,.05,s),t.box(0,2.03,-1.12,2.2,.03,.05,s);for(let d of[-.72,0,.72])t.box(d,.06,-1.13,.62,.72,.03,i);t.box(-1.35,0,1,.1,2.7,4.6,e);for(let d of[-.7,.1,.9,1.7])t.box(-1.285,.06,d,.03,.72,.7,i),t.box(-1.285,.95,d,.03,1.3,.7,i);t.cyl(-1.2,.86,-0,.028,2.4,s,{rx:90,n:6}).cyl(0,.86,-1.04,.028,2.3,s,{rz:90,n:6}),t.box(1.35,0,2.05,.1,2.7,2.6,e),t.box(1.35,0,-.98,.1,2.7,.4,e),t.box(1.35,2.14,0,.1,.56,1.7,e),t.box(1.28,0,.78,.06,2.16,.07,s),t.box(1.28,0,-.78,.06,2.16,.07,s),t.box(1.28,2.12,0,.06,.06,1.62,s),t.box(1.27,.95,1.1,.03,.7,.26,"#c9b48a");for(let d=0;d<10;d++)t.box(1.24,1.02+d%5*.12,1.05+Math.floor(d/5)*.1,.02,.05,.05,["#ffdf9a",d===7?4:.8],{m:"lit"});t.box(2.9,0,-1.6,.1,2.7,6,["#ffe3b8",.8],{m:"lit"}),t.box(2.1,0,-2.2,1.6,2.7,.1,["#ffd49a",.5],{m:"lit"}),t.box(2.1,-.1,0,1.5,.1,4.4,"#b99a78"),n.thing(d=>{d.box(0,2.62,1,2.8,.1,4.6,"#c9b48a");for(let u of[-.6,.6])for(let f of[-.5,.7,1.9])d.box(u,2.58,f,.9,.03,.8,["#fff0cf",1.5],{m:"lit"})},{cast:!1});let r=[-1,1].map(()=>n.thing(d=>{d.box(0,0,0,.05,2.12,.77,"#c4a066"),d.box(-.03,.2,0,.02,1.7,.5,"#d9b87c")})),a=n.add(Fo(64,28,(d,u,f,p)=>{let[v,m]=u.split(",");d.fillStyle="#1a0903",d.fillRect(0,0,f,p),d.fillStyle="#ffb454",d.font='22px "Departure Mono", monospace',d.textBaseline="middle",d.textAlign="right",d.fillText(v==="0"?"G":v,34,14),d.beginPath(),m>0?(d.moveTo(42,19),d.lineTo(56,19),d.lineTo(49,8)):m<0&&(d.moveTo(42,9),d.lineTo(56,9),d.lineTo(49,20)),d.fill()},1.9));a.position.set(-.05,2.31,-1.1),a.scale.set(.92,.4,1),t.box(-.05,2.08,-1.13,1,.46,.04,s);let o=n.thing(d=>{d.cyl(0,0,0,.05,.24,"#5a7a3a",{n:6}),d.cyl(0,.24,0,.02,.1,"#5a7a3a",{n:6})}),c=[[8.2,10],[10.9,12.4],[15.1,16.8],[21,23.4],[33,35],[44.4,46.4],[60,62.2],[67,69],[82,84.4],[105.4,107.6],[109.4,111],[116.6,119.4]],l=[[0,0],[7.8,51],[12.2,51],[15,0],[23.4,0],[32.6,23],[35,23],[44,7],[46.4,7],[59.6,40],[62.2,40],[66.8,3],[69,3],[81.6,38],[84.4,38],[105.2,0],[107.6,0],[109.2,6],[111,6],[116.2,51]],h=d=>Fn(d,l);return n.each(d=>{let u=Ue(d,c,.45);r[0].position.set(1.33,0,-.39-u*.72),r[1].position.set(1.33,0,.39+u*.72),n.o=u;let f=h(d),p=h(d+.06)-f;a.show(`${Math.round(f)},${Math.abs(p)<.004?0:Math.sign(p)}`),o.visible=d>118.2||d<0,o.position.set(-.7,0,-.5)}),n.actor("dick",[[-9,-.1,.1,"sing",{r:-10}],[2.4,.3,.15,"sing",{r:14}],[2.9,.3,.15,"sing",{r:14}],[4.1,-.35,0,"sing",{r:-26}],[4.9,-.35,0,"sing",{r:330}],[6.2,0,.15,"sing",{r:-4}],[7.1,0,.15,"tie",{r:84,b:.35}],[8.6,0,.15,"walk",{r:90}],[9.7,2.6,0]]),n.actor("dick",[[11.1,2.7,0,"carry",{hold:"box"}],[12.1,.15,.1,"slumpStand",{r:78,hold:"box"}],[15.4,.15,.1,"slumpStand",{r:90,hold:"box"}],[16.5,2.7,0]]),n.actor("frank",[[21.3,2.7,0,"drunk",{hold:"bottle"}],[22.8,-.5,-.3,"drunk",{r:30}],[34.2,-.4,-.2,"wave",{r:90}],[35.2,-.4,-.2,"drunk",{r:20}],[47,-.72,-.72,"slump",{r:28,b:.7}],[61.2,-.72,-.72,"slump",{r:28}],[69,-.72,-.72,"slump",{r:10}],[83,-.72,-.72,"slump",{r:40}],[104.8,-.75,-.7,"drunk",{r:60,b:.7}],[106.4,-.75,-.5,"polite",{r:90,b:.4}],[108,-.75,-.5,"point",{r:80,b:.3}],[108.9,-.75,-.5,"shrug",{r:60}],[110.4,-.75,-.5,"drunk",{r:30}],[116,-.3,-.2,"tie",{r:90,hold:""}],[117.5,-.3,-.2,"walk"],[118.6,2.7,0]]),n.actor("suit",[[33.4,2.6,0,"look",{r:-90,hold:"case"}],[34.8,2.6,0]]),n.actor("suit",[[44.6,2.6,0,"walk",{hold:"case"}],[45.6,.5,.3,"polite",{r:90}],[60.2,.5,.3,"walk"],[61.2,2.7,0]]),n.actor("polish",[[60.9,2.7,.1,"pushcart"],[61.9,.55,.35,"mop",{r:200,hold:"mop"}],[64.4,.2,.5,"mop",{r:160}],[66.4,.5,.35,"polite",{r:90}],[67.4,.5,.35,"pushcart"],[68.5,2.7,0]]),n.actor("cher",[[105.8,2.7,.1,"walk"],[106.9,.62,.12,"polite",{r:86,b:.3}],[108.3,.62,.12,"polite",{r:-60,turn:.5}],[109,.62,.12,"polite",{r:90,turn:.3}],[109.6,.62,.12,"walk"],[110.3,2.7,0]]),n.actor("sonny",[[106,2.7,-.2,"walk"],[107.2,-.02,.42,"polite",{r:86,b:.3}],[108.1,-.02,.42,"polite",{r:-80,turn:.5}],[109.1,-.02,.42,"polite",{r:90,turn:.3}],[109.7,-.02,.42,"walk"],[110.6,2.7,0]]),n.cam={at:[-.62,2.52,3.25],to:[.13,1.13,-.1],fov:47},n.sky="#140a06",n.fog=[20,40],n.light={hemi:["#ffd9b0","#6a3a28",.9],key:{from:[-.3,2.55,1.5],to:[.1,0,-.3],a:1.05,p:.8,c:"#ffe2b4",i:34,far:8},pts:[[d=>{let u=h(d)*.9;return[1,2.5-(u-Math.floor(u))*2,.02,"#fff2d0",1.9*(1-n.o)]}],[()=>[1.9,1.7,0,"#ffe9c4",9*n.o]],[0,2.1,-.8,"#ffc98a",1.6]]},n.look={lift:[.17,.035,.03],tint:[1,.7,.55],chroma:.5,gain:1.05},n.finish()}function ud(){let n=new qe("car park",-40,-44),t=n.kit;t.box(0,-.1,-6,60,.1,44,"#4a4f57");let e=_=>-8.1+_*2.7;for(let _=0;_<8;_++)for(let A of[0,-5.4])(A===0||_<5)&&t.box(e(_)-1.35,0,A,.09,.012,4.8,"#b9c0c6");t.box(0,0,-2.7,22,.012,.09,"#b9c0c6");for(let _=0;_<6;_++)t.box(-9+_*4,0,5.6,1.6,.012,.12,"#8d949a");t.cyl(6.6,0,-8.6,3.5,.03,"#5d636b",{n:24}),t.cyl(6.6,.012,-8.6,3.2,.03,"#43484f",{n:24}),t.box(5.9,.03,-8.6,.3,.02,2,"#d8dde0"),t.box(7.3,.03,-8.6,.3,.02,2,"#d8dde0"),t.box(6.6,.03,-8.6,1.4,.02,.3,"#d8dde0"),li(t,-5.4,-2.7,6.2,"#cfe4ff",.2,1,2.4),li(t,9.9,-3,6.2,"#cfe4ff",.2,-1,2.4),li(t,1.6,-11.4,6.2,"#cfe4ff",.2,1,2.2),t.box(-6,0,-21,40,18,2,"#39414d");for(let _=0;_<14;_++)t.box(-24.6+_*2.8,0,-19.95,.28,18,.2,"#4a5462");t.box(-6,0,-19.6,40,.5,.8,"#5a6472"),t.box(-6.8,0,-19.7,5.4,3,.3,["#dff0ff",1.15],{m:"lit"});for(let _ of[-9.4,-8.1,-6.8,-5.5,-4.2])t.box(_,0,-19.5,.12,3.1,.1,"#1c2230");t.box(-6.8,3.1,-18.6,7,.22,2.6,"#6a7584"),t.sign(ce("GLOBODYNE",{px:60}),-3.2,3.45,-18.2,1.5,{c:["#e6f3ff",1.9]});let i=n.add(Me(98,_=>_.box(0,-.5,0,1,1,1,["#e8f2ff",1],{m:"lit"}),"lit")),s=n.add(Me(24,_=>ad(_,"#a7afb8"))),r=n.add(Me(24,_=>{od(_,9);for(let A of[-1,1])_.box(A*.74,.56,2.24,.3,.24,.05,["#ffb45a",9],{m:"lit"}),_.box(A*.74,.56,-2.24,.34,.26,.05,["#ffb45a",9],{m:"lit"})},"lit")),a=n.thing(_=>Oo(_)),o=n.thing(_=>Bo(_,2.4));a.position.set(e(4),0,0),o.position.copy(a.position);let c=n.thing(_=>{_.box(0,.5,-1.2,1.9,.3,3.6,"#c9ced2"),_.box(0,.5,1.5,1.9,1,1.7,"#dfe3e4"),_.tap(0,1.5,1.35,1.8,.7,1.3,"#1a1f28",.82),_.box(0,2.16,1.3,1.45,.07,1.05,"#dfe3e4"),_.box(0,.8,-1.6,.16,1.5,.16,"#8a9096",{rx:-32}),_.box(0,.75,-2.7,1.5,.1,.5,"#8a9096");for(let A of[-1,1])for(let b of[-1.7,1.6])_.cyl(A*.86,.36,b,.38,.26,"#0f1013",{rz:90,n:10});_.box(-.55,.72,2.36,.3,.16,.04,["#fff3d0",5],{m:"lit"}),_.box(.55,.72,2.36,.3,.16,.04,["#fff3d0",5],{m:"lit"})}),l=n.thing(_=>_.box(0,2.24,1.3,.9,.16,.2,["#ffb52e",6],{m:"lit"})),h=n.thing(_=>{_.ball(0,1.5,.5,1.15,"#d9dfe3",{sx:.82,sy:.85,sz:1.35,n:10}),_.ball(0,1.62,1.1,.98,"#10151e",{sx:.8,sy:.72,sz:1.05,n:8}),_.box(0,1.6,-2.6,.3,.34,4,"#d9dfe3"),_.box(0,1.6,-4.5,.08,1.3,.6,"#d9dfe3",{rx:-20}),_.cyl(0,2.4,.3,.1,.5,"#5a6069");for(let A of[-1,1])_.box(A*.8,.12,.3,.1,.1,3.2,"#5a6069"),_.box(A*.7,.2,1,.07,.7,.07,"#5a6069"),_.box(A*.7,.2,-.5,.07,.7,.07,"#5a6069");_.box(0,.7,1.5,.24,.14,.24,["#ffffff",7],{m:"lit"})}),d=n.thing(_=>{_.box(0,2.86,.3,8.6,.05,.28,"#c5ccd2"),_.box(0,2.86,.3,.28,.05,8.6,"#c5ccd2")}),u=n.thing(_=>_.cyl(0,2.84,.3,4.3,.02,["#9fb2c4",.16],{n:24,m:"glow"})),f=n.thing(_=>_.cone(0,-6,1.5,2.6,6.8,"#d9ecff",.5,{neck:.04})),p=n.add(Me(90,_=>_.box(0,0,0,.24,.006,.32,"#eef2f4"))),v=[[22.5,5],[36.5,2],[48.5,6],[73,3],[81,0],[103,1]],m=[[58.5,59.2,17],[60.3,61,9],[74,75.6,3],[86.2,86.9,10],[87.6,88.3,18],[92.6,93.3,21],[93.9,94.6,9],[95.1,95.8,1]],g=_=>Fn(_,[[7.8,0],[8.8,.5],[10.4,5],[12.6,22]]);n.each(_=>{let A=0,b=null;for(let x=0;x<8;x++){let y=v.find(P=>P[1]===x);if(x===4){s.hide(A),r.hide(A++);continue}let C=e(x),M=0,I=0,F=0,L=!1;if(y){let P=_-y[0];if(P>6.4?L=!0:P>0&&(b={e:y,u:P,x:C}),!L&&P>2.7){let N=Math.pow(P-2.7,1.7)*2.4;I=-90*zt(0,4.2,N)*Bt;let z=C-Math.max(0,N-.9),Z=pt(2.2,4.1,zt(0,1.6,N));C=z-Math.sin(I)*2.2,M=Z-Math.cos(I)*2.2,F=-.09}else P>1.9&&(F=-.09*zt(1.9,2.6,P))}L?s.hide(A):s.put(A,C,F?.16:0,M,1,F,I,0),r.hide(A),A++}for(let x=0;x<5;x++)s.put(A,e(x),0,-5.4,1,0,Math.PI,0),r.hide(A++);for(let x=0;x<9;x++)s.put(A,-13.4+x*2.7,0,-14,1,0,0,0),r.hide(A++);for(let[x,y,C]of m)_>x&&_<y&&Math.floor((_-x)*7)%2===0&&(C<8?r.put(C,e(C),0,0):C<13?r.put(C,e(C-8),0,-5.4,1,0,Math.PI,0):r.put(C,-13.4+(C-13)*2.7,0,-14));if(s.done(),r.done(),c.visible=l.visible=!!b,n.beacon=0,b){let{u:x,x:y}=b,C=x<1.7?pt(17,y-3.1,1-Math.pow(1-x/1.7,2)):y-3.1-(x>2.7?Math.pow(x-2.7,1.7)*2.4:0);c.position.set(C,0,4.1),c.rotation.y=-Math.PI/2,l.position.copy(c.position),l.rotation.y=c.rotation.y,n.beacon=Math.max(0,Math.sin(_*11)),l.visible=n.beacon>.1,n.tx=C}let E=g(_),T=_<12.8;h.visible=d.visible=T,u.visible=T&&_>3,f.visible=T&&E>.4;for(let x of[h,d,u,f])x.position.set(6.6+zt(1,20,E)*5,E,-8.6+zt(4,22,E)*5),x.rotation.set(-.12*zt(1,6,E),-.7-zt(2,16,E)*.8,0);d.rotation.order="YXZ",d.rotation.y+=_*pt(5,23,zt(0,6,_)),n.h=E,n.heli=T;for(let x=0;x<90;x++){let y=7.6+tt(x)*3.4,C=_-y;if(C<0||C>26){p.hide(x);continue}let M=tt(x+20)*6.28+C*(1.6+tt(x+3))*Math.max(0,1-C/9),I=1.2+tt(x+60)*9*zt(0,5,C),F=Math.max(0,1-C/(4+tt(x+9)*4));p.put(x,3.4+Math.cos(M)*I-C*.06,.03+Math.sin(F*Math.PI)*(1+tt(x+7)*4.6),-4+Math.sin(M)*I*.9,1,F?C*3+x:0,x+C*F,F?C*2.2+x:0)}p.done();for(let x=0;x<98;x++){let y=x%14,C=Math.floor(x/14),M=8+tt(x*1.7)*86;_>M&&x%23!==4?i.hide(x):i.put(x,-23.2+y*2.8,6.6+C*1.9,-19.96,1.9,0,0,0,1.05,.1)}i.done()}),n.actor("jack",[[-9,-4.2,9.5,"walk",{hold:"case caseL"}],[0,-3.4,6.4,"walk"],[2.6,.9,2.4,"phone",{r:60,hold:"caseL"}],[3.6,.9,2.4,"walk",{hold:"case caseL"}],[6.4,4.9,-6.2,"walk",{hold:"case caseL"}],[7.4,5.8,-8.2]]),n.actor("dick",[[16.4,-9.6,4.6,"carry",{hold:"box"}],[17.6,-5.2,4.4,"look",{r:160,hold:"box"}],[18.5,-5.2,4.4,"slumpStand",{r:20,hold:"box"}],[19,-5.2,4.4,"carry"],[20.6,-3.2,10]]);for(let _=0;_<6;_++){let A=19.6+_*2.1;n.actor(_%3===1?"manA":"suit",[[A,-6.6+_%3*.5,-18.6,"carry",{hold:"box"}],[A+4.6,-11+_%2*.8,-8.4,"carry"],[A+7.8,-10.4+_%2,6]])}return n.actor("dick",[[33.4,-2,10.5,"walk",{hold:"case"}],[34.9,9,4.2]]),n.actor("oz",[[32.8,-1,10.5,"walk"],[34.2,9.4,4.4]]),n.actor("dick",[[43.2,9,4.4,"slumpStand"],[45.4,1,9.5]]),n.actor("suit",[[56.4,-10,5,"walk",{hold:"keys"}],[58.4,-4.2,3,"point",{r:170}],[59.2,-4.2,3,"shrug",{r:200}],[60.1,-4.2,3,"walk",{hold:""}],[61.6,-1.2,3,"lookDown",{r:180}],[63.4,-1.2,3,"slumpStand"],[66,9.5,5]]),n.actor("manB",[[70,9,7.4,"walk",{hold:"keys"}],[73.4,.8,6.5,"point",{r:175,hold:"keys"}],[74.6,.8,6.5,"look",{r:200}],[75.5,.8,6.5,"point",{r:190}],[76.2,.8,6.5,"flail",{r:230}],[77.6,.8,6.5,"walk"],[80,-10,7.2]]),n.actor("manA",[[83.4,-10,5.6,"walk",{hold:"keys"}],[86,-2.2,3.4,"point",{r:170}],[86.8,-2.2,3.4,"look",{r:120}],[87.5,-2.2,3.4,"point",{r:190}],[88.2,-2.2,3.4,"shrug",{r:200}],[89,-2.2,3.4,"walk",{hold:""}],[91.6,9.6,5.8]]),n.actor("cher",[[91.6,-1.4,9.8,"walk",{hold:"keys"}],[92.5,-.6,4.6,"point",{r:172}],[93.2,-.6,4.6,"walk"],[93.8,-4.4,3.2,"point",{r:150}],[94.5,-4.4,3.2,"flail",{r:100}],[94.9,-4.4,3.2,"point",{r:200}],[95.4,-4.4,3.2,"walk"],[96.4,-9.8,4.4]]),n.actor("sonny",[[91.8,-.4,10.2,"walk"],[93,1.5,3.1,"arms",{r:-60,b:.3}],[94.3,1.5,3.1,"pointL",{r:60}],[95,1.5,3.1,"walk"],[96.8,-9.8,4.8]]),n.actor("cop",[[108.4,-10,5.4,"torch"],[111,-3.4,5,"look",{r:170,hold:"torch"}],[113,-3.4,5,"walk",{hold:"torch"}],[116.6,9.6,5.4]]),n.actor("keeper",[[98,9.5,6.4,"mop",{hold:"mop"}],[103,2,5.6,"mop"],[108,-5,6.6,"mop"],[112,-10,7]]),n.town=!0,n.cam={at:[-5.8,5.9,12.8],to:[.5,.75,-2.2],fov:38,pan:_=>[No(_*.16)*.9*(1-Ue(_,[[90,97]],1.5))],tele:_=>{let A=Ue(_,[[91,96.6]],.8);return[-.35*A,-.55*A,1-.2*A]}},n.sky="#070b16",n.fog=[26,80],n.light={hemi:["#8fb0e6","#262c3a",.9],key:{from:[5,9.5,-13],to:[-1.2,0,2.5],a:.72,p:.7,c:"#dcebff",i:1500,far:40},pts:[[-1.5,6.5,7,"#dbe8ff",95],[()=>[n.tx||0,2.8,4.4,"#ffb040",46*n.beacon]],[_=>n.heli?[6.6+zt(1,20,n.h)*5,Math.max(1.4,n.h),-5.6,"#eaf4ff",26+n.h*9]:[-6.8,2.5,-17.4,"#d9ecff",30]]]},n.look={lift:[.02,.05,.15],tint:[.7,.86,1],chroma:.42,gain:1.15},n.finish()}function dd(){let n=new qe("stairs",-120,40),t=n.kit,e=9,i=.5,s=.265,r=-2.3,a=e*s,o=r+e*i,c="#98a3a1",l="#b3bdba",h="#3f4d4e",d=b=>Se((b-r+.25)/(o-r))*a;n.ground=b=>d(b),t.box(-4.4,-.3,0,4.2,.3,2.6,c),t.box(o+1.9,a-.3,0,3.8,.3,2.6,c),t.box(o+1.9,-.3,.9,3.8,a,.5,"#5b6766");for(let b=0;b<e;b++){let E=r+b*i;t.box(E+i/2,0,0,i,(b+1)*s,2.2,l),t.box(E+.035,(b+1)*s,0,.07,.012,2.2,"#f0dc78")}t.box(0,-.3,-1.3,14,7,.1,"#a2b0ad"),t.box(-4.4,0,-1.24,4.2,1.15,.02,"#54807c"),t.box(o+1.9,a,-1.24,3.8,1.15,.02,"#54807c"),t.box(r+e*i/2,a*.5+.02,-1.235,Math.hypot(e*i,a),1,.02,"#54807c",{rz:Math.atan2(a,e*i)/Bt});for(let b=0;b<e;b++)t.box(r+b*i+i/2,-.3,1.12,i,(b+1)*s+.24,.05,b%2?"#4d5c5b":"#526261");t.box(-4.4,-.3,1.32,4.2,.28,.05,"#46534f"),t.sign(ce("49",{px:150,weight:700}),-.55,2.95,-1.23,1.5,{c:"#2f5f5c"}),t.sign(ce("51",{px:60}),o+1.45,a+2.42,-1.2,.34,{c:["#eafff8",1.5]});for(let b=0;b<=e;b++){let E=r+b*i;t.box(E,d(E-.02),-1.06,.035,.95,.035,h)}t.box(r+e*i/2,a/2+.95,-1.06,Math.hypot(e*i,a)+.1,.06,.06,"#e2b84c",{rz:Math.atan2(a,e*i)/Bt});let u=o+1.45;t.box(u,a,-1.22,1.24,2.16,.06,"#2f3d3e"),t.box(u,a,-1.2,1.06,2.05,.02,["#e9fff6",1.1],{m:"lit"});let f=n.thing(b=>{b.box(.53,0,0,1.06,2.05,.05,"#4f6f6c"),b.box(.72,1.3,.03,.28,.4,.02,["#e9fff6",.9],{m:"lit"}),b.box(.95,.98,.06,.05,.05,.1,"#d9c27a")});f.position.set(u-.53,a,-1.16),t.box(-4.9,2.7,-1.15,1.6,.1,.12,"#c9d2cf"),t.box(-4.9,2.64,-1.1,1.5,.06,.08,["#dcfff4",4.5],{m:"lit"}),t.box(o+.3,a+2.35,-1.15,1.2,.1,.12,"#c9d2cf"),t.box(o+.3,a+2.29,-1.1,1.1,.06,.08,["#dcfff4",4],{m:"lit"}),t.cyl(-5.4,0,-1,.06,5,"#b04a3a",{n:6}),t.box(-3.3,1.35,-1.2,.5,.7,.12,"#b04a3a"),t.box(-3.3,1.42,-1.13,.4,.5,.02,"#dfe9e4"),t.box(o+3.2,a,-.55,.95,1.45,.9,"#8a7a5a");let p=b=>{b.cyl(0,-.24,0,.165,.4,"#8fd4f4",{n:10}),b.cyl(0,.16,0,.165,.08,"#8fd4f4",{r2:.06,n:10}),b.cyl(0,.24,0,.055,.09,"#e8f6fb",{n:8}),b.cyl(0,-.1,0,.172,.05,"#c4ecfb",{n:10})};for(let b=0;b<6;b++)t.cyl(o+2.9+b%3*.34,a+1.45+(b>2?.4:0),-.55,.16,.36,"#8fd4f4",{n:9});let v=[36.9,37.8,38.6,39.3,40,40.6,41.1,41.5,79,79.7],m=[-3,-3.45,-2.75,-3.9,-4.3,-3.3,-4.75,-5.2,-3.7,-4.1],g=n.add(Me(v.length,p));n.each(b=>{v.forEach((E,T)=>{let x=b-E;if(x<-.35||x<0)return g.hide(T);let y=2.7+tt(T)*.5,C=i*2/y,M=o+.9-y*x,I=.35+(tt(T+5)-.5)*.9,F=r-.15;if(M>F){let L=x/C%1,P=d(M+.1)+.17+4*(.42+tt(T+2)*.34)*L*(1-L);g.put(T,M,P,I,1,0,0,x*7+T)}else{let L=x-(o+.9-F)/y,P=1-Math.exp(-L*2.6),N=pt(F,m[T],P),W=Math.abs(Math.sin(L*9))*.4*Math.exp(-L*4);g.put(T,N,.17+W,I,1,Math.PI/2,0,(N-F)*5.5+T,1,1)}}),g.done(),f.rotation.y=-1.9*Ue(b,[[33.9,36],[42.6,44.6],[42.9,47.6],[61.2,65.2],[109.6,111.2],[112.6,114.4]],.4)});let _=b=>[r+b*i+.22,(b+1)*s-.29],A=(b,E,T={})=>{let[x,y]=_(b);n.actor(T.who||"suit",E.map(([C,M,I={}],F,L)=>[C,x,-.62,M,{r:I.r??-70,y,b:.4,...I}]).concat([[T.end||200,x,-.62,"sit",{y}]]),{flat:1,seatK:1})};return A(1,[[-9,"sitStep"],[6,"sitWatch"],[9,"sitStep"],[22,"sitWatch"],[25,"sitStep"],[36.6,"sitStep",{r:40}],[44,"sitStep"],[58,"sitSleep"]]),A(3,[[-9,"sitWatch"],[3,"sitStep"],[15,"sitWatch"],[17,"sitStep"],[36.4,"sitStep",{r:50}],[44,"sitStep",{r:-40}],[62.4,"sitWatch",{r:40}],[65.6,"sitStep",{r:-40}],[70,"sitSleep"]]),A(5,[[-9,"sitStep"],[12,"sitWatch"],[15,"sitStep"],[36.2,"sitStep",{r:60}],[44,"sitStep"],[52,"sitSleep"]],{end:112}),A(7,[[-9,"sitStep",{r:-40}],[18,"sitWatch"],[20,"sitStep"],[36,"sitStep",{r:60}],[44,"sitWatch"],[47,"sitStep"],[63,"sitSleep"]]),n.actor("suit",[[112,r+2.7,-.3,"stand",{r:-60}],[113,r+2.7,-.3,"up",{b:.6}],[114.6,r+2.7,-.3,"watch",{b:.5}],[116.6,r+2.7,-.3,"lookUp"],[118,r+2.7,-.3,"walk"],[121,o+3,0,"stand"],[200,o+3,0]]),n.actor("suit",[[2,-6.5,.3,"walk",{hold:"case"}],[4.4,-2.9,.25,"point",{r:80}],[5.6,-2.9,.25,"shrug"],[6.6,-2.9,.25,"hips",{r:60}],[12,-2.9,.25,"watch"],[15,-2.9,.25,"look"],[20,-2.9,.25,"drink",{hold:"cup"}],[34.2,-3.6,-.6,"up",{r:90,hold:""}],[43,-3.6,-.6,"shrug",{r:90}],[45,-3.6,-.6,"walk"],[47,-6.6,0]]),n.actor("oz",[[34.2,-6.4,.2,"walk"],[36.2,o+.55,.1,"throw",{r:-90}],[42.5,o+.7,.1,"flail",{r:-90}],[42.9,o+.7,-.1,"walk"],[43.35,u+.2,-.75,"push",{r:180}],[44.3,u+.2,-.8,"walk"],[44.7,u+.2,-1.6]]),n.actor("dick",[[35,-6.4,.5,"walk"],[37.1,r+1.9,.5,"flail",{r:90}],[37.9,r-.2,.5,"crouch",{r:90}],[38.35,r-.2,.5,"walk"],[39.1,r+2,.5,"aim",{r:90}],[39.5,r+2,.5,"flail",{r:90}],[40.2,r+.2,.5,"crouch",{r:90}],[40.7,r+.2,.5,"push",{r:90,hold:"box"}],[42.7,o+.3,.5,"push",{hold:""}],[43.4,u-.22,-.72,"push",{r:180}],[44.3,u-.22,-.8,"walk"],[44.7,u-.2,-1.6]]),n.actor("dick",[[45.4,u,-1,"slumpStand"],[46,o+.4,.45,"slumpStand"],[49.4,-6.6,.45]]),n.actor("oz",[[47,u,-1,"slumpStand"],[47.7,o+.4,.45,"slumpStand"],[50.4,r-.2,.45,"lookDown",{r:200}],[51.6,r-.2,.45,"carry",{hold:"cooler"}],[53.4,-6.6,.45]]),n.actor("womA",[[61.4,u,-1,"walk",{hold:"clip"}],[62.2,o+.5,-.1,"look",{r:-80,hold:"clip"}],[63.4,o+.5,-.1,"shrug",{r:-60,hold:"clip"}],[64.3,o+.5,-.1,"walk",{hold:"clip"}],[65,u,-1]]),n.actor("polish",[[70,-6.6,.4,"mop",{hold:"mop"}],[73,-2.6,.4,"mop"],[80.2,-2.6,.4,"lookUp",{r:90}],[82,-2.6,.4,"shrug"],[83.4,-2.6,.4,"mop"],[87,-6.6,.4]]),n.actor("cher",[[109.8,u,-1,"walk"],[110.2,o+.4,.4,"walk"],[111.6,r-.1,.5,"walk"],[112.2,-6.4,.5]]),n.actor("sonny",[[109.9,u,-1.2,"walk"],[110.5,o+.4,.1,"walk"],[111.9,r-.1,.2,"walk"],[112.5,-6.4,.3]]),n.actor("frank",[[118.4,u,-1,"drunk"],[119.2,o+.8,.2,"drunk",{r:-60}],[200,o+.8,.2]]),n.cam={at:[-1.5,4,8.4],to:[.35,1.92,0],fov:37},n.sky="#0d1a1a",n.fog=[20,60],n.light={hemi:["#d2efe8","#3f5a58",.42],key:{from:[-4.6,5.4,3.6],to:[.5,1.3,-.5],a:.62,p:.9,c:"#e4fff6",i:190,far:20,f:b=>1-.16*(Math.sin(b*31)>.93||Math.sin(b*2.1)>.985)},pts:[[-4.9,2.4,-.5,"#d4fff0",7],[o+.4,a+2,-.5,"#d4fff0",8],[u,a+1.2,-.7,"#e9fff6",3]]},n.look={lift:[0,.095,.105],tint:[.72,.98,.91],chroma:.34},n.finish()}var Rs=class{constructor(t,e="#d8b684"){this.k=t.map(([c,l,h,d,u])=>({t:c,x:l,z:h,pose:d,r:u}));let i=0;this.k.forEach((c,l)=>{let h=this.k[l+1];c.d=i,c.len=h?Math.hypot(h.x-c.x,h.z-c.z):0,i+=c.len,c.r==null&&(c.r=c.len>.03?Math.atan2(h.x-c.x,h.z-c.z)/Bt:this.k[l-1]?.r||0)});let s=c=>Vi(c),r="#8a6238",a=this.root=new _e,o=this.body=s(c=>{c.box(0,-.11,0,.24,.24,.58,e),c.box(0,-.1,.22,.28,.28,.22,e)});a.add(o),this.head=s(c=>{c.box(0,-.08,.06,.22,.22,.22,e),c.box(0,-.08,.22,.13,.11,.16,r),c.ball(0,0,.3,.035,"#14100c",{n:5})}),this.head.position.set(0,.16,.34),o.add(this.head),this.ears=[-1,1].map(c=>{let l=s(h=>h.box(c*.02,-.2,0,.05,.22,.13,r));return l.position.set(c*.12,.13,.05),this.head.add(l),l}),this.tail=s(c=>c.box(0,0,0,.05,.3,.05,r)),this.tail.position.set(0,.06,-.29),o.add(this.tail),this.legs=[[-.09,.2],[.09,.2],[-.09,-.22],[.09,-.22]].map(([c,l])=>{let h=s(d=>d.box(0,-.3,0,.08,.32,.08,e));return h.position.set(c,-.06,l),o.add(h),h})}at(t){let e=this.k,i=t>=e[0].t&&t<e[e.length-1].t;if(this.root.visible=i,!i)return;let s=0;for(;s<e.length-2&&t>=e[s+1].t;)s++;let r=e[s],a=e[s+1],o=Se((t-r.t)/(a.t-r.t)),c=e[s-1],l=r.len>.03;this.root.position.set(pt(r.x,a.x,o),0,pt(r.z,a.z,o));let h=r.r;c&&(h=c.r+((r.r-c.r+540)%360-180)*zt(0,.25,t-r.t)),this.root.rotation.y=h*Bt;let d=(r.d+r.len*o)*7,u=this.legs,f=this.body,p=.4,v=0,m=0,g=-.7,_=Math.sin(t*16)*.5;u.forEach(A=>A.rotation.x=0),l?(p+=Math.abs(Math.sin(d*.5))*.08,u[0].rotation.x=Math.sin(d)*.9,u[1].rotation.x=Math.sin(d+.5)*.9,u[2].rotation.x=-Math.sin(d)*.9,u[3].rotation.x=-Math.sin(d+.5)*.9,v=Math.sin(d)*.1):r.pose==="dig"?(p=.36,v=.42,m=.4,u[0].rotation.x=-.6+Math.sin(t*18)*.8,u[1].rotation.x=-.6-Math.sin(t*18)*.8,u[2].rotation.x=u[3].rotation.x=-.42):r.pose==="sit"?(p=.32,v=-.62,m=.5,u[0].rotation.x=u[1].rotation.x=.62,u[2].rotation.x=u[3].rotation.x=-1):r.pose==="sleep"?(p=.15+Math.sin(t*1.6)*.012,m=.35,_=0,g=-1.4,u.forEach((A,b)=>A.rotation.x=b<2?-1.45:1.45)):r.pose==="stand"&&(m=-.1),f.position.y=p,f.rotation.x=v,this.head.rotation.x=m,this.tail.rotation.set(g,0,_),this.ears.forEach((A,b)=>A.rotation.z=(b?1:-1)*(l?.3+Math.abs(Math.sin(d*.5))*.7:.08)),this.fly&&this.ears.forEach((A,b)=>{A.rotation.x=1.5+Math.sin(t*26+b)*.25})}};var pd=["#e8c85a","#d97a4a","#6fa8c9","#8fbf6a","#e9e3d0","#b06a8a","#5a7f9a","#c9a05a"];function fd(n,t,e,i,s,r,a,o,c=0){let l=Math.cos(c*Bt),h=Math.sin(c*Bt),d=(u,f)=>[t+u*l+f*h,e-u*h+f*l];n.box(t,0,e,i,s,.06,"#8a908a",{ry:c}),n.box(t,0,e,i,.12,r,"#7a807a",{ry:c});for(let u=0;u<a;u++){let f=.16+u*(s-.1)/a;n.box(t,f-.03,e,i,.03,r,"#c9cec6",{ry:c});for(let p of[-1,1]){let v=-i/2+.1,m=0;for(;v<i/2-.1;){let g=tt(o+u*13+m*3.7+p),_=.1+g*.09,A=s/a*(.45+tt(g*90)*.35),[b,E]=d(v+_/2,p*r*.3);tt(g*31)>.1&&n.box(b,f,E,_*.9,A,r*.3,pd[Math.floor(tt(g*77+Math.floor(m/3))*8)],{ry:c}),v+=_,m++}}}}function md(){let n=new qe("convenience store",-120,100),t=n.kit;Ic(t,-4,-3,11,9,.75,"#cfd6c8","#aab5a4"),t.box(0,-.12,0,9,.07,8,"#7f8a7a"),t.box(-2.5,0,-3.05,3,3,.12,"#93a08f"),t.box(0,2.45,-3.05,8,.55,.12,"#93a08f"),t.box(1.4,0,-3.05,5.4,.3,.12,"#6d7a6b");for(let p of[-1,.85,1.95,3.9])t.box(p,.3,-3.05,.08,2.2,.1,"#3f4a40");t.quad(-.05,1.38,-3.02,1.8,2.1,"#4f6a60",{m:"glass"}),t.quad(2.95,1.38,-3.02,1.8,2.1,"#4f6a60",{m:"glass"}),t.sign(ce(`OPEN
24 HR`,{px:44,fg:"#ffb6a0"}),2.95,1.85,-2.98,.72,{ry:180,c:["#ffffff",2.4]}),t.sign(ce("SLUSH 99c",{px:34,fg:"#1d3a22",bg:"#f4e27a"}),-.1,2.12,-2.97,.24),t.sign(ce(`2 HOT DOGS
1 PRICE`,{px:30,fg:"#1d3a22",bg:"#eef2dc"}),-2,2.3,-2.96,.5),t.box(-4.05,0,0,.1,3,7,"#93a08f");for(let p=0;p<4;p++){let v=-2.3+p*.98;t.box(-3.86,.1,v,.4,2.2,.94,["#d8fff0",1.05],{m:"lit"});for(let m=0;m<4;m++){t.box(-3.68,.2+m*.52,v,.16,.03,.9,"#7f8f86");for(let g=0;g<6;g++)t.cyl(-3.68,.23+m*.52,v-.36+g*.145,.052,.3,pd[(m*3+p+(g>>1))%8],{n:6})}t.box(-3.6,.1,v+.47,.05,2.2,.04,"#3f4a40")}t.box(-1.95,0,-.25,.78,1,3.1,"#6f8f78"),t.box(-1.95,1,-.25,.9,.06,3.2,"#dfe4d6"),t.box(-1.54,.15,-.25,.03,.7,2.9,"#e2c65a"),t.sign(ce("GOOD EVENING",{px:40,fg:"#2d4a33"}),-1.52,.52,-.2,.3,{ry:90}),t.box(-2,1.06,.45,.44,.26,.4,"#30363a"),t.box(-2.06,1.3,.45,.1,.16,.36,"#cfe8c0",{rz:18}),t.cyl(-1.72,1.06,-1.3,.1,.3,"#dcefe6",{n:8}),t.ball(-1.72,1.3,-1.3,.12,"#e08a5a",{n:6,sy:.6}),t.box(-1.75,1.06,1.02,.2,.12,.16,"#e9e3d0"),t.box(-.35,0,-2.6,1.1,.95,.6,"#6f8f78");for(let[p,v]of[[-.6,"#6fd0ff"],[-.1,"#ffd05a"]])t.box(p,.95,-2.6,.42,.3,.5,"#c9d0c6"),t.cyl(p,1.25,-2.6,.19,.42,[v,1.3],{n:10,m:"lit"}),t.cyl(p,1.67,-2.6,.2,.06,"#30363a",{n:10});fd(t,2.75,.7,2.3,1.35,.6,3,3,90),fd(t,.7,2.75,1.9,1.05,.6,3,11,6),t.box(3.5,0,-2.2,.6,1.2,.5,"#6d7a6b");for(let p=0;p<3;p++)t.box(3.48,.4+p*.3,-1.92,.5,.26,.03,"#ece8d8",{rx:-12});t.sign(ce(`GLOBODYNE
FINE, SAYS
GLOBODYNE`,{px:24,fg:"#1b1d1b",bg:"#ece8d8"}),3.48,1.13,-1.88,.3,{rx:-12,w:.5}),n.thing(p=>{p.box(0,3,.2,9,.1,7,"#c3ccbd");for(let v of[-2.4,0,2.4])p.box(v,2.97,-.2,.34,.03,4.6,["#f2ffe8",2.4],{m:"lit"})},{cast:!1}),t.box(0,-.14,-4.2,12,.1,2.2,"#6a7468"),t.box(0,-.24,-8.5,30,.1,6.6,"#363d38"),t.box(0,-.15,-5.35,12,.12,.14,"#a9b3a4"),li(t,3.7,-5,4.6,"#f2ffdc",.5,-.9,2);for(let p=0;p<7;p++){let v=3+tt(p)*4;t.box(-9+p*3.4,0,-13-tt(p+3)*3,3.2,v,2,"#1f2a24");for(let m=0;m<5;m++)tt(p*7+m)>.5&&t.box(-10+p*3.4+m%3*.9,1+Math.floor(m/2)*1.2,-11.9-tt(p+3)*3,.4,.55,.05,["#ffe9a8",.8],{m:"lit"})}let e=n.thing(p=>{p.box(.52,0,0,1.04,.12,.05,"#3f4a40"),p.box(.52,2.28,0,1.04,.12,.05,"#3f4a40"),p.box(.03,0,0,.07,2.4,.06,"#3f4a40"),p.box(1.02,0,0,.07,2.4,.06,"#3f4a40"),p.box(.92,.95,.06,.05,.34,.05,"#e8e2c8"),p.quad(.52,1.2,0,1,2.2,"#4f6a60",{m:"glass"})});e.position.set(.88,0,-3.02);let i=n.thing(p=>{p.box(0,.3,0,3.6,.5,1.6,"#cfc6a2"),p.tap(-.15,.8,0,1.9,.55,1.45,"#1c2420",.8),p.box(-.15,1.33,0,1.5,.05,1.16,"#cfc6a2");for(let v of[-1.15,1.15])for(let m of[-.72,.72])p.cyl(v,.3,m,.3,.18,"#14171a",{rx:90,n:9});p.box(1.8,.5,.5,.05,.15,.3,["#ff8a4a",2.4],{m:"lit"}),p.box(-1.8,.5,.5,.05,.15,.3,["#fff3d0",4],{m:"lit"})}),s=n.thing(p=>p.box(.42,0,0,.84,.06,1.4,"#cfc6a2")),r=n.thing(p=>{p.box(0,0,0,.34,.1,.07,["#7dff9a",.9],{m:"lit"}),p.box(-.12,-.14,0,.08,.14,.06,["#ffb03a",.9],{m:"lit"})}),a=n.add(Me(26,p=>p.ball(0,0,0,.035,["#bff4ff",2.2],{n:5,m:"lit"}),"lit")),o=n.thing(p=>p.cyl(0,.004,0,.5,.012,["#c9f2ee",.55],{n:14,m:"lit"})),c=n.thing(p=>{p.box(0,0,.1,.36,.62,.03,"#f0cf3a",{rx:14}),p.box(0,0,-.1,.36,.62,.03,"#f0cf3a",{rx:-14})}),l=n.thing(p=>{p.box(0,1.07,0,.12,.03,.07,"#1b1d1b"),p.cyl(.1,1.06,0,.06,.02,["#ffcf5a",1.2],{n:8,m:"lit"})});l.position.set(-1.62,0,-.72);let h=n.thing(p=>{p.ball(0,.13,0,.13,"#e0a45a",{sx:1.9,n:7}),p.ball(.27,.23,0,.1,"#e0a45a",{n:6}),p.tap(.24,.3,.05,.05,.08,.03,"#e0a45a",.1),p.tap(.24,.3,-.05,.05,.08,.03,"#e0a45a",.1),p.box(-.36,.1,0,.3,.05,.05,"#e0a45a",{rz:30})}),d=[-3.05,2.42,-2.35];t.box(d[0]-.2,d[1]-.42,d[2]-.2,1.22,.9,.5,"#1d2320",{ry:42}),t.box(d[0],2.8,d[2]-.1,.1,.3,.1,"#1d2320");let u=n.add(Fo(96,72,I1,1.35));u.position.set(d[0]-.2+.185,d[1]+.03,d[2]-.2+.205),u.scale.set(1.08,.76,1),u.rotation.set(0,42*Bt,0,"YXZ");let f=[[20,21.6],[45,47],[49.9,51.6],[53.4,54.6],[57.6,58.4],[58.9,59.8],[62.8,64.6],[68.7,70.2],[88,89.4],[95,96.4],[117.2,118.8]];return n.each(p=>{e.rotation.y=-1.5*Ue(p,f,.35);let v=zt(54.6,58.4,p);i.position.set(.9-v*v*14+(p<18?40:0),-.14,-6.7),i.visible=p>18&&p<58.4||p>116.6,p>116.6&&(i.position.x=pt(12,.9,zt(116.6,117.6,p))),s.visible=i.visible,s.position.set(i.position.x+1.02,.68,-6.7),s.rotation.z=1.15*Ue(p,[[51.2,53.4]],.3);for(let _=0;_<26;_++){let A=47.2+_*.05,b=p-A;if(b<0||b>.62){a.hide(_);continue}a.put(_,-.55-1.7*b,1.38+.5*b-4.4*b*b*.5,-.55+(tt(_)-.5)*.06,1)}a.done();let m=zt(47.6,49,p)*(1-zt(72,81,p));o.scale.set(Math.max(.001,m),1,Math.max(.001,m*.7)),o.position.set(-1.1,0,-.5),o.visible=m>.01,c.visible=p>71.4&&p<98,c.position.set(-.75,0,.35),r.visible=!1,l.visible=p>47&&p<58.7,h.visible=p>99.5&&p<115.6;let g=Fn(p,[[99.5,-1.7],[103,.7],[106,.7],[109.5,-1.1],[114.4,-1.1],[115.6,1.6]]);h.position.set(-1.9,1.06+Math.abs(Math.sin(p*7))*.02,g*-.55+.1),h.rotation.y=Math.PI/2,u.show(p<14?`fall ${Math.floor(p*4)}`:p<115.8?`old ${Math.floor(p*2)}`:`jack ${Math.floor(p*3)}`)}),n.actor("clerk",[[-9,-2.75,-.1,"read",{r:90,hold:"mag"}],[20.6,-2.75,-.1,"wave",{r:130}],[22,-2.75,-.1,"read",{r:90,hold:"mag"}],[39,-2.75,-.1,"mop",{r:90,hold:""}],[44,-2.75,-.1,"offer"],[46.4,-2.75,-.1,"up",{r:100,b:.16}],[48.3,-2.75,-.1,"lookDown",{r:100,b:.5}],[49.2,-2.75,-.1,"hips",{r:110}],[51.9,-2.75,-.1,"offer",{r:90}],[52.8,-2.75,-.1,"arms",{r:100}],[55.2,-2.75,-.1,"shrug",{r:90}],[56,-2.75,-.1,"wave",{r:80}],[58.2,-2.75,-.1,"point",{r:110,b:.15}],[59.4,-2.75,-.1,"read",{r:90,hold:"mag"}],[63.6,-2.75,-.1,"up",{r:105,hold:""}],[65.2,-2.75,-.1,"shrug",{r:105}],[66.2,-2.75,-.1,"point",{r:130}],[67.6,-2.75,-.1,"arms",{r:100}],[70.6,-2.75,-.1,"walk"],[71,-2.75,1.9,"walk"],[72,-.7,1.5,"mop",{r:200,hold:"mop"}],[74,-.7,1.5,"mop",{r:200}],[75,-.6,.5,"mop",{r:210}],[82,-.6,.5,"walk",{hold:"mop"}],[83,-.7,1.5,"walk"],[84.4,-2.75,1.9,"walk"],[85.4,-2.75,-.1,"read",{r:90,hold:"mag"}],[91.6,-2.75,-.1,"offer",{hold:""}],[94,-2.75,-.1,"read",{hold:"mag"}],[98,-2.75,-.1,"sleep",{r:90,hold:"",b:.8}],[116.4,-2.75,-.1,"lookUp",{r:170,b:.3}],[117.6,-2.75,-.1,"up",{r:170}],[200,-2.75,-.1]]),n.actor("lady",[[20.4,1.45,-4,"walk"],[22,1.6,-1,"look",{r:80}],[25,1.7,-.2,"walk"],[27,1.9,.9,"reach",{r:90}],[28.4,1.9,.9,"watch"],[31,1.9,.9,"walk"],[32.4,1.7,1.8,"watch",{r:170}],[37,1.7,1.8,"walk"],[39.4,-1.05,.6,"offer",{r:-90}],[44.4,-1.05,.6,"carry",{r:-90,hold:"bags"}],[46.6,-1.05,.6,"carry",{r:160,hold:"bags"}],[48.9,-1.05,.6,"offer",{r:110,hold:""}],[49.6,-1.05,.6,"stand",{r:130}],[50.1,-1.05,.6,"walk"],[52,1.42,-3,"walk"],[52.7,.7,-5.1,"wave",{r:90}],[54.2,.7,-5.1,"walk"],[54.7,.5,-5.9]]),n.actor("dickMask",[[45.1,1.45,-4.4,"sneak"],[46.5,-.3,-.55,"aimShy",{r:-84,hold:"gun",b:.16}],[48.5,-.3,-.55,"look",{r:0,hold:"gun"}],[48.9,-.55,.35,"offer",{r:-60,hold:""}],[49.5,-.55,.35,"carry",{r:-20,hold:"bags"}],[49.9,-.55,.35,"carry"],[51,1.42,-3.1,"carry"],[51.8,2,-5.2,"offer",{r:190,hold:"bags"}],[52.6,2,-5.2,"wave",{r:-90,hold:""}],[53.4,2,-5.2,"walk"],[54.6,-.3,-.4,"point",{r:-84,b:.16}],[55.1,-.3,-.4,"pat2",{r:-84}],[56,-.3,-.4,"shrug",{r:-60}],[56.7,-.3,-.4,"walk"],[57.6,1.2,-3.4]]),n.actor("dickMask",[[58,1.4,-4,"walk"],[58.6,-1.1,-.7,"reach",{r:-90,b:.12}],[58.9,-1.1,-.7,"walk",{hold:"keys"}],[59.7,1.4,-4.4]]),n.actor("janeMask",[[45.4,1.45,-4.6,"walk"],[46.9,.75,-1.5,"hips",{r:-80}],[47.8,.75,-1.5,"arms",{r:-70}],[48.7,.75,-1.5,"watch",{r:-20}],[50.2,.75,-1.5,"walk"],[51,-.1,-1.95,"offer",{r:200}],[51.6,-.1,-1.95,"walk",{hold:"cup"}],[52,-1.05,-.9,"offer",{r:-90,hold:"cup"}],[52.9,-1.05,-.9,"drink",{r:-40,hold:"cup"}],[55.2,-.9,-1.2,"drink",{r:60}],[56.6,-.9,-1.2,"walk",{hold:"cup"}],[57.9,1.4,-4.2]]),n.actor("ozRob",[[62.9,1.45,-4.2,"walk",{hold:"dark"}],[63.8,-.4,-.5,"aim2",{r:-90,hold:"dark",b:.15}],[65.3,-.4,-.5,"shrug",{r:-90}],[66.4,-.4,-.5,"look",{r:60}],[67.8,-.4,-.5,"slumpStand",{r:40}],[68.6,-.4,-.5,"walk",{hold:""}],[70,1.45,-4.4]]),n.actor("debRob",[[63.1,1.45,-4.6,"walk",{hold:"dark"}],[64.4,.5,-.9,"aim2",{r:-90,hold:"dark"}],[65.9,.5,-.9,"hips",{r:-120,hold:""}],[67.2,.3,-.7,"point",{r:-80}],[68.3,.3,-.7,"walk"],[69.4,1.45,-4.4]]),n.actor("manB",[[88,1.45,-4.2,"walk"],[90,.6,-.6,"polite",{r:-90}],[91,.6,-.6,"walk"],[91.6,-1,-.3,"offer",{r:-90}],[93.4,-1,-.3,"drink",{hold:"cup",r:40}],[95,-1,-.3,"walk",{hold:"cup"}],[96.3,1.45,-4.2]]),n.actor("lady",[[117.4,1.45,-4.2,"walk"],[118.8,.4,-1.4,"lookUp",{r:-75}],[119.4,.4,-1.4,"up",{r:-75}],[200,.4,-1.4]]),n.actor("womB",[[1,1.45,-4.2,"walk"],[3,1.7,.4,"reach",{r:90}],[5,1.7,.4,"watch"],[9,1.7,.4,"walk"],[10.6,-1,-.2,"offer",{r:-90}],[13,-1,-.2,"lookUp",{r:-130}],[16,-1,-.2,"walk",{hold:"cup"}],[18,1.45,-4.4]]),n.actor("manA",[[-9,-.35,-1.9,"drink",{r:160,hold:"cup"}],[7,-.35,-1.9,"lookUp",{r:-110}],[15,-.35,-1.9,"slumpStand",{r:100}],[17.4,-.35,-1.9,"walk"],[19.4,1.45,-4.4]]),n.cam={at:[2.55,2.85,3.75],to:[-.42,1.12,-1.55],fov:49},n.sky="#0b120e",n.fog=[14,50],n.light={hemi:["#e6ffdc","#5f7a58",.5],key:{from:[1.2,2.9,2],to:[-.9,.2,-.9],a:1,p:.7,c:"#f3ffe6",i:46,far:12,f:p=>1-.22*(Math.sin(p*37)>.95)},pts:[[-3.1,1.6,-1,"#d0fff0",5],[1.8,3.8,-4.6,"#f2ffdc",60],[-2.6,2.3,-1.6,"#cfe8ff",1.5]]},n.look={lift:[.03,.1,.03],tint:[.86,1,.72],chroma:.5},n.finish()}function I1(n,t,e,i){let[s,r]=t.split(" "),a=+r;if(n.fillStyle="#0b1420",n.fillRect(0,0,e,i),s==="fall"){n.strokeStyle="#2b4560";for(let o=8;o<60;o+=12)n.beginPath(),n.moveTo(0,o),n.lineTo(e,o),n.stroke();n.strokeStyle="#eafcff",n.lineWidth=3,n.beginPath();for(let o=0;o<=Math.min(96,20+a*1.6);o+=3){let c=14+tt(o)*5+(o>38?Math.min(46,(o-38)*1.9):0);o?n.lineTo(o,c):n.moveTo(o,c)}n.stroke(),n.fillStyle="#eafcff",n.fillRect(0,62,e,10),n.fillStyle="#0b1420",n.font="700 9px B612,sans-serif",n.fillText("GLOBODYNE 0.00",4,70)}else if(s==="old"){let o=40+30*tt(a);n.fillStyle=`rgb(${o+70},${o+90},${o+120})`,n.fillRect(0,0,e,i),n.fillStyle="#10151d",n.beginPath(),n.arc(34+3*Math.sin(a),32,12,0,7),n.fill(),n.fillRect(20,44,30,30),n.beginPath(),n.arc(66,34+2*Math.sin(a*1.4),10,0,7),n.fill(),n.fillRect(55,45,24,30)}else n.fillStyle="#d6ecff",n.fillRect(0,0,e,i),n.fillStyle="#23252e",n.beginPath(),n.arc(48+a%2,20,9,0,7),n.fill(),n.fillRect(34,30,28,26),n.fillStyle="#7a5a34",n.fillRect(28,44,40,18),n.fillStyle="#fff",n.fillRect(40,36,16,10),n.fillStyle="#16233a",n.fillRect(0,58,e,14),n.fillStyle="#fff",n.font="700 11px B612,sans-serif",n.fillText("$400,000,000",7,69)}function gd(){let n=new qe("front yard",0,0),t=n.kit,e="#d9c9a6",i="#f2ead6";t.box(0,-.12,4,40,.1,40,"#3f3a34"),t.box(-.4,-.04,-1.2,9,.05,6.4,"#5a3d27");for(let M=0;M<46;M++)t.ball(-4.5+tt(M)*8.2,0,-3.9+tt(M+90)*5.2,.05+tt(M+9)*.09,M%3?"#6b4a30":"#4a3120",{n:5,sy:.6});t.cyl(-2.4,.015,-1.4,.035,3.4,"#cfcabb",{rz:90,ry:24,n:6}),t.ball(-3.6,.07,-.3,.09,"#d9e05a",{n:7}),t.box(2.9,.01,-2.6,.3,.05,.12,"#d97a4a",{ry:40});for(let M=0;M<6;M++)t.box(1.1,0,-3.5+M*.98,.92,.03,.9,"#b9ae98");t.box(0,-.02,2.05,40,.06,1.2,"#a89e8a");for(let M=0;M<16;M++)t.box(-15+M*2,.042,2.05,.04,.006,1.2,"#7a7264");t.box(0,-.06,2.75,40,.1,.16,"#c2b79f"),t.box(0,-.1,6,40,.05,6.4,"#46413b"),t.box(-.6,0,-6.2,8.8,3.5,3.4,e);for(let M=0;M<13;M++)t.box(-.6,.25+M*.26,-4.485,8.8,.03,.03,"#b7a783");t.put(P1(),-.6,4.55,-6,9.8,2.1,5,"#6a4a3a"),t.box(-.6,3.45,-4,9.8,.14,1.1,i),t.box(-3.3,4.2,-6,.8,2.4,.8,"#8a5a44"),t.box(1.1,0,-4.42,1.2,2.3,.1,i),t.box(1.1,.05,-4.36,.94,2.1,.06,"#7a3f2c"),t.box(1.1,1.5,-4.32,.6,.4,.02,["#ffd58a",1.8],{m:"lit"}),t.box(1.1,0,-4,1.7,.16,.8,"#cbbfa5"),t.box(1.1,2.5,-3.95,2,.12,1.1,i);for(let M of[.24,1.96])t.box(M,.1,-3.5,.1,2.45,.1,i);t.box(1.62,1.95,-4.3,.14,.22,.14,["#ffe2a0",6],{m:"lit"});for(let[M,I]of[[-2.6,2.1],[3,1.1]])t.box(M,.85,-4.45,I+.24,1.55,.08,i),t.box(M,.97,-4.39,I,1.3,.04,["#ffc873",M<0?1:.75],{m:"lit"}),t.box(M,.97,-4.36,.05,1.3,.03,i),t.box(M,1.6,-4.36,I,.05,.03,i);t.box(3.55,0,1.05,.08,1.05,.08,i),t.box(3.55,1,1.05,.22,.24,.42,"#8d97a0"),t.sign(ce("HARPER",{px:40,fg:"#2a2018"}),3.55,1.12,1.27,.13),t.sign(ce("2000",{px:50,fg:"#fff",bg:"#34508a"}),5.6,.55,1,.42),t.sign(ce("EITHER ONE",{px:34,fg:"#34508a",bg:"#f2ead6"}),5.6,.26,1,.2,{w:.72}),t.box(5.6,0,.97,.03,.3,.03,"#ddd"),t.box(8,-.02,-1.2,8.2,.06,6.4,"#5f9a3c");for(let M=0;M<8;M++)M%2&&t.box(4.4+M*1,0,-1.2,1,.045,6.4,"#6fae48");for(let M=0;M<9;M++)t.ball(3.95,.2,-4+M*.62,.3,M%2?"#3f6b30":"#4a7a38",{n:6,sy:.9});t.box(9.4,0,-6.4,7,3.2,3.4,"#a9b0a0"),t.box(8.2,1,-4.65,1.2,1.1,.04,["#ffdf9e",.8],{m:"lit"}),t.cyl(5.3,0,-.9,.05,.3,"#8d97a0",{n:6}),li(t,-4.9,2.2,5.6,"#ffb45a",.32,.9,2.8);let s=[-3.9,-2.9,-1.9,-.9,.1,2.1,3.1],r=[1,0,-1,-2,-3],a=[12.9,16.6,20.3,14.7,24.9,18.4,22.1],o=[.78,.78,.78,.78,1,.78,.78],c=n.add(Me(35,M=>{M.box(0,0,0,.985,.07,.985,"#ffffff")})),l=new Ct,h=["#8fc24a","#6d9f3c","#a9cc5e","#5a8f46","#86b53a","#74a860","#b4c86a","#4f8a3a","#9ab04a"];for(let M=0;M<35;M++)c.setColorAt(M,l.set("#79b043"));let d=[0,1].map(()=>n.thing(M=>{M.cyl(0,-.5,0,.5,1,"#4f3522",{n:12}),M.cyl(0,-.51,0,.42,1.02,"#7db346",{n:12}),M.cyl(0,-.52,0,.27,1.04,"#4f3522",{n:12}),M.cyl(0,-.53,0,.15,1.06,"#7db346",{n:10})})),u=n.thing(M=>{M.box(0,.55,0,4,.2,1.9,"#7d8a5a");for(let I of[-.92,.92])M.box(0,.75,I,4,.5,.06,"#8f9c68");M.box(-2.95,.5,0,1.6,1,1.9,"#a9b680"),M.tap(-2.85,1.5,0,1.3,.7,1.7,"#20241c",.85);for(let I of[-2.9,.9])M.cyl(I,.4,-.9,.4,.26,"#141512",{rx:90,n:10}),M.cyl(I,.4,.9,.4,.26,"#141512",{rx:90,n:10})}),f=[0,1,2,3,4,5].map(M=>n.thing(I=>{I.cyl(0,-.55,0,.3,1.1,"#4f3522",{n:10}),I.cyl(0,-.56,0,.24,1.12,"#7db346",{n:10}),I.cyl(0,-.57,0,.12,1.14,"#4f3522",{n:8})})),p=n.thing(M=>{M.box(0,0,0,.56,.32,.38,"#c9a876");for(let I=0;I<6;I++)M.box(.12+Math.cos(I)*.06,.4,Math.sin(I)*.06,.04,.3,.02,"#6fae5a",{rz:Math.cos(I)*34,rx:Math.sin(I)*34})}),v=n.add(Me(120,M=>M.box(0,0,0,.035,.035,.035,["#fff0cf",1.9],{m:"lit"}),"lit")),m=n.thing(M=>{M.ball(0,.05,0,.3,"#3a2616",{n:8,sy:.4}),M.ball(.4,.08,.1,.2,"#6b4a30",{n:6,sy:.7})}),g=n.thing(M=>{M.cyl(0,0,0,.12,.26,"#5a7aa8",{n:7}),M.ball(0,.34,0,.1,"#c99b7a",{n:6}),M.cyl(0,.38,0,.11,.3,"#e8a05a",{r2:.01,n:7})});g.position.set(4.7,0,.7);let _=[...Array(35)].map((M,I)=>86.9+(Math.floor(I/5)*.62+I%5*.13)*1.02+tt(I)*.25);n.each(M=>{for(let P=0;P<35;P++){let N=Math.floor(P/5),W=P%5,z=a[N]+(W*.32+.1)*o[N],Z=_[P];if(M<z)c.setColorAt(P,l.set((N+0)%2?"#6fa53e":"#82b94a")),c.put(P,s[N],.03,r[W]);else if(M>Z){let q=1-dn(Z,Z+.22,M);c.setColorAt(P,l.set(h[Math.floor(tt(P*3.3)*9)])),c.put(P,s[N]+(tt(P)-.5)*.08,.03+q*.8,r[W]+(tt(P+4)-.5)*.08,1,q*.5,(tt(P+2)-.5)*.14,0)}else c.hide(P)}c.done(),d.forEach(P=>P.visible=!1),a.forEach((P,N)=>{let W=(M-P)/(1.7*o[N]);if(W<0||M>P+2.15*o[N])return;let z=d[N%2],Z=Se(W),q=.1+.3*Math.sqrt(Z);z.visible=!0,z.scale.set(q*2,1,q*2),z.position.set(s[N],q+.02,1.5-Z*5),z.rotation.set(0,Z*22,Math.PI/2,"ZYX")});let I=zt(28,31,M),F=1-dn(9.8,11.5,M);u.visible=M>9.8&&M<31,u.position.set(4.3+I*I*12-F*F*18,0,4.1),u.rotation.y=Math.PI,f.forEach((P,N)=>{P.visible=u.visible&&M>[15.8,17.6,19.5,21.3,23.2,25][N],P.position.set(u.position.x-1.3+N%3*.66+(N>2?.3:0),1+(N>2?.5:0),4.1),P.rotation.x=Math.PI/2}),p.visible=M>23.4&&M<33.5,p.position.set(.95,.03,1);let L=Math.max(Ue(M,[[28.4,34.4]],.3),Ue(M,[[60,66]],.3),Ue(M,[[100,108]],.3));for(let P=0;P<120;P++){if(L<.02){v.hide(P);continue}let N=(M*1.5+tt(P))%1,W=tt(P+7)*.5+Math.floor(P/30)*1.571+(M-N/1.5)*1.9,z=N*2.7*L;v.put(P,5.3+Math.cos(W)*z,.3+4.6*N*(1-N*.98)*.42*L,-.9+Math.sin(W)*z,1+tt(P+2))}v.done(),m.visible=M>40&&M<86,m.position.set(-2.2,0,.2),m.scale.setScalar(zt(39,54,M)+.001),g.visible=M<95.4});let A=(M,I)=>{let F=[];for(let L of M){let P=a[L],N=s[L];F.push([P-.3,N,2.2,"work",{r:180}],[P,N,1.95,"work",{r:180}],[P+1.33,N,-2.95,"crouch",{r:180}],[P+1.68,N,-2.95,"carry",{hold:"roll"}]),F.push([P+2.65,L>4?3:N+.5,1.6,"carry",{hold:"roll"}],[P+3.1,3.7,2.9,"offer",{r:0,hold:""}],[P+3.3,3.7,2.9,"walk",{hold:""}])}return F},b=A([0,1,2]),E=A([3,5,6]);n.actor("mower",[[11.6,3.6,3.1,"walk"],...b,[24.2,.1,2.1,"work",{r:180}],[24.9,.1,1.95,"work",{r:180}],[26.6,.1,-2.95,"crouch",{r:180}],[27,.1,-2.95,"carry",{hold:"roll"}],[28,2,1.6,"carry",{hold:"roll"}],[28.4,3.6,3.1]].sort((M,I)=>M[0]-I[0])),n.actor("mower",[[11.8,4.2,3.1,"walk"],[12.7,-.9,2.4,"hips",{r:150}],[13.9,-.9,2.4,"hips",{r:150}],...E,[26.8,2.6,2.2,"wave",{r:-100}],[28.2,2.6,2.2,"walk"],[28.9,3.6,3.1]].sort((M,I)=>M[0]-I[0])),n.actor("mower",[[11.6,3,3.1,"walk",{hold:"clip"}],[12.4,1.1,.7,"offer",{r:180,hold:"clip"}],[14.6,1.1,.7,"watch",{r:180,hold:"clip"}],[15.9,1.1,.7,"wave",{r:190,hold:"clip"}],[17,1.1,1,"read",{r:-60,hold:"clip"}],[22.9,1.1,1,"sorry",{r:-80,hold:"clip"}],[23.9,1.1,1,"point",{r:-84,hold:"clip"}],[25.3,1.1,1,"clap",{r:-84}],[27,1.1,1,"wave",{r:-90}],[28,1.1,1,"walk"],[29,3.6,3.1]]),n.actor("jane",[[-9,1.1,-.3,"arms",{r:0}],[5,1.1,-.3,"hips",{r:-40}],[10.6,1.1,-.3,"look",{r:40}],[12.8,1.1,-.3,"write",{r:0,hold:"pen"}],[15,1.1,-.3,"hips",{r:-40,hold:""}],[17.6,1.1,-.3,"walk"],[18.4,1.1,-2.2,"arms",{r:-10}],[19.4,1.1,-2.2,"wave",{r:-30}],[20.6,1.1,-2.2,"stand",{r:-20}],[24.4,1.1,-2.2,"shrug",{r:-20}],[26,1.1,-2.2,"arms",{r:-20}],[27.6,1.1,-2.2,"walk"],[28.2,.3,-1.2,"stand",{r:-10}],[29.4,.3,-1.2,"walk"],[31,1.1,-4.5]]),n.actor("dick",[[19.8,-7,2.05,"carry",{hold:"box"}],[21.6,-.7,2.05,"look",{r:190,hold:"box"}],[22.3,-.7,2.05,"walk",{hold:"box"}],[22.8,.1,.5,"lookDown",{r:160}],[23.4,.1,.5,"shrug",{r:80,hold:""}],[24,.1,.5,"lookDown",{r:90}],[24.3,.1,.5,"stepOffL",{r:90,b:.3}],[24.75,.1,.5,"stepOffR",{r:90,b:.3}],[25.15,.1,.5,"walk"],[25.55,-.95,.1,"sorry",{r:90}],[26.4,-.95,.1,"look",{r:40}],[28.1,-.95,.1,"slumpStand",{r:10}],[29,-.95,.1,"walk"],[30.2,1.1,-4.5]]),n.actor("dickTowel",[[30.4,1.1,-4.4,"walk",{hold:"sponge"}],[31.3,2.6,-1.8,"sneak",{hold:"sponge"}],[32,5,-.5,"scrub",{r:-30,hold:"sponge suds"}],[33,5,-.5,"scrub2",{r:60}],[34,5,-.5,"scrub",{r:170}],[34.6,5,-.5,"flail",{r:-80}],[34.9,5,-.5,"walk"],[36.6,1.1,-4.4]]),n.actor("womB",[[43,1.1,-4.4,"carry",{hold:"telly"}],[45.4,1.1,.6,"offer",{r:170,hold:"telly"}],[46.4,1.1,.6,"nod",{r:170,hold:"telly"}],[47.4,1.1,.6,"carry",{hold:"telly"}],[51,8,2.2]]),n.actor("jane",[[44,1.1,-3.6,"arms",{r:0}],[46.2,1.1,-3.6,"wave",{r:10}],[49.6,1.1,-3.6,"walk"],[50.4,1.1,-4.6]]),n.actor("billy",[[36.4,1.1,-4.4,"walk"],[37.6,1.1,-3,"sitStep",{r:-20}],[58,1.1,-3,"wave",{r:40}],[60,1.1,-3,"walk"],[61.4,4.6,-.2,"up",{r:60}],[65.6,4.6,-.2,"walk"],[67.4,1.1,-3,"sitSleep",{r:-10}],[86,1.1,-3,"up",{r:-10,b:.5}],[87.6,1.1,-3,"sitStep",{r:-10}],[93,1.1,-3,"walk"],[94,1.1,-4.5]],{seatK:.8});let T=new Rs([[34,1.1,-4.4,"run"],[35.4,-2,.4,"dig",-70],[54,-2,.4,"run"],[55.2,2.4,1.2,"run"],[56.4,-3,-2.4,"run"],[57.8,.4,-2.4,"sit",30],[60.4,.4,-2.4,"run"],[61.6,5.4,.4,"run"],[62.4,6.2,-1.6,"run"],[63.2,4.6,-1.4,"run"],[64,5.8,.2,"run"],[66,4.8,.1,"run"],[67.6,.3,-2.7,"sleep",60],[86.4,.3,-2.7,"sit",20],[92.4,.3,-2.7,"run"],[93.6,-2.4,-.4,"sleep",40],[101.4,-2.4,-.4,"sit",80],[104,-2.4,-.4,"run"],[105.4,2.6,-.6,"run"],[106.8,-3.4,.6,"run"],[108.2,.4,1.8,"sit",0],[200,.4,1.8,"sit",0]]);n.add(T.root),n.each(M=>T.at(M)),n.actor("dickSod",[[86,.4,6,"carry",{hold:"turf"}],[86.8,-2.6,1.4,"work",{r:180,hold:""}],[87.6,-3.3,-1.6,"pat",{r:200}],[88.2,-3.3,-1.6,"walk",{hold:"sod"}],[88.6,-1.6,-.4,"pat",{r:150,hold:""}],[89.3,-1.6,-.4,"walk",{hold:"sod"}],[89.8,.1,-1.8,"pat",{r:120,hold:""}],[90.5,.1,-1.8,"walk",{hold:"sod"}],[91,2.4,-.6,"pat",{r:180,hold:""}],[91.7,2.4,-.6,"walk"],[92.2,1.45,.45,"reach2",{r:-84}],[93,1.45,.5,"hips",{r:-40}],[94,1.45,.5,"walk"],[95,1.1,-4.4]]),n.actor("janeSod",[[86.1,1.2,6.2,"carry",{hold:"turf"}],[87,-.8,1.3,"offer",{r:-60,hold:"sod"}],[88,-.8,1.3,"work",{r:190,hold:""}],[89,.1,.4,"work",{r:170}],[90,1.9,.8,"offer",{r:160,hold:"sod"}],[91,1.9,.8,"work",{r:160,hold:""}],[91.8,.75,.55,"arms",{r:80}],[92.9,.75,.55,"lookDown",{r:-38,hold:"hand"}],[94,.75,.55,"walk",{hold:"hand"}],[95.2,1.1,-4.4]]),n.actor("debRob",[[93.4,10,.9,"sneak"],[95.2,5,.9,"crouch",{r:-90}],[95.6,5,.9,"carry",{hold:"gnome"}],[97.4,10,1.4]]),n.actor("ozRob",[[93.6,11,2.1,"sneak"],[95.4,6.4,2.1,"look",{r:180}],[96,6.4,2.1,"walk"],[97.6,11,2.2]]),n.actor("womA",[[70,10,2.1,"walk"],[73.4,2.6,2.1,"lookDown",{r:190}],[75,2.6,2.1,"shrug",{r:190}],[76,2.6,2.1,"walk"],[79.6,-7,2.1]]),n.actor("womA",[[109,-7,2.1,"walk"],[111.6,-1.4,2.1,"lookDown",{r:180}],[112.6,-1.4,2.1,"clap",{r:180}],[114,-1.4,2.1,"walk"],[117,8,2.1]]),n.actor("billy",[[113,1.1,-4.4,"walk",{hold:"case"}],[114.8,1.1,1.6,"look",{r:0,hold:"case"}],[116,1.1,1.6,"wave",{r:-50}],[200,1.1,1.6]]),n.town=!0,n.cam={at:[-2.5,4.05,8.5],to:[.55,1,-1.7],fov:42,pan:M=>[1.7*Ue(M,[[30.6,36],[60.6,66],[93.6,97.6]],1.2)]};let x=new Ct("#0a0a14"),y=new Ct("#8a5a4a"),C=new Ct;return n.sky=M=>C.copy(x).lerp(y,zt(104,122,M)*.8),n.fog=[24,90],n.light={hemi:["#ffcf9a","#4a3424",.62],key:{from:[-4.2,6.4,4.4],to:[1,0,-1.8],a:.74,p:.75,c:"#ffc074",i:640,far:24},pts:[[1.5,2.2,-3.6,"#ffd89a",5],[-2.6,1.9,-3.4,"#ffc873",6],[6.2,4.6,1.5,"#ffbe78",34]]},n.look={lift:[.15,.058,.015],tint:[1,.76,.42],chroma:.56},n.finish()}var Nc;function P1(){if(Nc)return Nc;let n=new un,t=[-.5,-.5,.5],e=[.5,-.5,.5],i=[.5,.5,0],s=[-.5,.5,0],r=[-.5,-.5,-.5],a=[.5,-.5,-.5],o=[t,e,i,t,i,s,a,r,s,a,s,i,r,t,s,e,a,i,t,r,a,t,a,e].flat(),c={count:o.length/3,array:new Float32Array(o)},l=new Float32Array(o.length).fill(0);for(let h=1;h<l.length;h+=3)l[h]=1;return Nc={attributes:{position:{count:c.count,array:c.array,getX:h=>c.array[h*3],getY:h=>c.array[h*3+1],getZ:h=>c.array[h*3+2]},normal:{array:l}}}}function xd(){let n=new qe("ameribanx",-120,160),t=n.kit;Ic(t,-6,-4,12,8,1,"#e6e0ea","#b9b0c4"),t.box(0,-.15,0,14,.1,11,"#8f86a0"),t.box(0,0,-4.1,12.4,4.6,.2,"#cfc6d6"),t.box(0,0,-3.98,12.4,1.1,.06,"#8f7f9c"),t.box(-6.1,0,0,.2,4.6,9,"#c4bacd"),t.box(6.1,0,0,.2,4.6,9,"#c4bacd");for(let m of[-5,1.75])t.cyl(m,0,-3.5,.36,4.4,"#efe9f0",{n:10,r2:.3}),t.cyl(m,0,-3.5,.5,.24,"#d9d0de",{n:10}),t.cyl(m,3.9,-3.5,.34,.3,"#d9d0de",{n:10,r2:.54});t.sign(ce("AMERIBANX",{px:60}),-1.6,3.2,-3.9,.9,{c:"#4a3560"}),t.box(-1.6,0,-2.5,6,1.08,.6,"#7a5a6a"),t.box(-1.6,1.08,-2.5,6.2,.07,.78,"#f0eaf0");for(let m=0;m<3;m++){let g=-3.6+m*2;t.box(g,.12,-2.18,1.7,.8,.04,"#8f6c7c");for(let _=0;_<9;_++)(_<3||_>5)&&t.box(g-.8+_*.2,1.15,-2.55,.025,.9,.025,"#e0b45a");t.box(g,2.04,-2.55,1.75,.07,.07,"#e0b45a"),t.box(g,1.15,-2.3,.34,.02,.2,"#3a3040")}for(let m of[-4.6,-2.6,-.6,1.4])t.box(m,1.12,-2.55,.1,1.1,.1,"#e0b45a");t.cyl(4,1.75,-3.95,1.5,.2,"#8d8698",{rx:90,n:24});let e=n.thing(m=>{m.cyl(0,-.14,0,1.32,.28,"#c9c4d4",{rx:90,n:24}),m.cyl(0,-.14,.17,1.08,.1,"#aaa3b8",{rx:90,n:24});for(let g=0;g<12;g++){let _=g*30*Bt;m.cyl(Math.cos(_)*1.18,Math.sin(_)*1.18-.1,.16,.07,.1,"#e0b45a",{rx:90,n:6})}});e.position.set(4,1.75,-3.75);let i=n.thing(m=>{for(let g=0;g<5;g++)m.box(0,0,0,.07,.62,.07,"#e0b45a",{rz:g*72,pre:null});m.cyl(0,-.06,0,.16,.14,"#e0b45a",{rx:90,n:8})});i.position.set(4,1.75,-3.42);let s=[[-2.6,.9],[-.6,.9],[1.4,.9],[-2.6,-.5],[-.6,-.5],[1.4,-.5]];for(let[m,g]of s)t.cyl(m,0,g,.17,.05,"#e0b45a",{n:10}),t.cyl(m,.05,g,.035,.95,"#e0b45a",{n:6}),t.ball(m,1.02,g,.07,"#e0b45a",{n:6});let r=(m,g,_)=>{for(let A=0;A<8;A++){let b=(A+.5)/8,E=T=>.9-.26*4*T*(1-T);t.box(pt(m,g,b),E(b)-.03,_,(g-m)/8+.02,.055,.055,"#7a4a8a",{rz:Math.atan2(E((A+1)/8)-E(A/8),(g-m)/8)/Bt})}};r(-2.6,-.6,.9),r(-.6,1.4,.9),r(-2.6,-.6,-.5),r(-.6,1.4,-.5),t.sign(ce(`PLEASE WAIT
TO BE SERVED`,{px:30,fg:"#3a3040",bg:"#fff8ea"}),1.4,1.36,.92,.4),t.box(1.4,1.02,.9,.03,.2,.03,"#e0b45a"),t.box(-4.1,0,2.1,1.7,.74,.9,"#7a5a6a"),t.box(-4.1,.74,2.1,1.85,.06,1.05,"#a27c8c"),t.cyl(-4.75,.8,1.85,.04,.36,"#e0b45a",{n:6}),t.box(-4.6,1.12,1.95,.5,.1,.2,"#4f8a5a"),t.box(-4.6,1.09,1.95,.44,.03,.16,["#eaffd8",5],{m:"lit"}),t.box(-3.95,.8,2.15,.34,.01,.44,["#fffbe8",1],{m:"lit"}),t.box(-4.1,0,1.2,.5,.5,.5,"#5a4452"),t.box(-5.2,0,-.9,.55,.5,.55,"#5a4452"),t.box(-5.48,.5,-.9,.08,.6,.55,"#5a4452"),t.box(5.98,0,.9,.06,2.6,1.7,["#ffe9cf",.55],{m:"lit"}),t.box(5.94,0,.9,.06,2.6,.08,"#6a5a78"),t.box(-5.98,0,1.1,.06,2.6,1.7,["#cfd8ff",.5],{m:"lit"}),t.box(-5.94,0,1.1,.06,2.6,.08,"#6a5a78");for(let m=0;m<3;m++)t.cyl(3.6+m*0,0,2.7,.3,.4,"#8a6a4a",{n:8}),t.ball(3.6+(tt(m)-.5)*.4,.9+tt(m+2)*.4,2.7+(tt(m+5)-.5)*.4,.4,"#5a8a5a",{n:6});let a=n.thing(m=>{m.cyl(0,.02,0,.3,.16,"#e8e2ee",{n:14}),m.box(0,.18,0,.3,.26,.3,"#6a78b0"),m.box(0,.3,-.35,.05,.95,.05,"#4a4458",{rx:28}),m.box(0,1.06,-.62,.5,.05,.06,"#4a4458")}),o=n.thing(m=>m.cyl(0,.004,0,.62,.008,["#f6f0ff",.2],{n:18,m:"glow"})),c=n.thing(m=>{m.quad(1.4,2.4,.4,9,2.3,["#ffcf9a",.16],{m:"glow",rz:24,ry:0}),m.pool(-1.2,.2,2.6,"#ffcf9a",.35)}),l=m=>{let g=m*.42;return[Math.sin(g)*2.3+1.4+Math.sin(g*2.3)*.4,2.3+Math.sin(g*2)*.75,Math.atan2(Math.cos(g)*2.3,Math.cos(g*2)*1.5)/Bt]},h=[];for(let m=-9;m<92.4;m+=.75){if(m>58&&m<71)continue;let[g,_]=l(m);h.push([m,g,_,m>21&&m<27?"twirl":"pushcart"])}let d=h.findIndex(m=>m[0]>60),u=h.slice(0,d),f=h.slice(d);u.push([59.6,7,1]),f.unshift([69.6,7,1,"pushcart"]),f.push([93,5.2,1.4,"walk"],[94.2,7.4,1]);let p=n.actor("polish",u),v=n.actor("polish",f);return n.each(m=>{let g=m<65?p:v,_=g.root.visible;if(a.visible=o.visible=_,_){let A=g.root.rotation.y,b=g.x+Math.sin(A)*.95,E=g.z+Math.cos(A)*.95;a.position.set(b,0,E),a.rotation.y=A,o.position.set(b,0,E),o.scale.setScalar(1+.1*Math.sin(m*9))}c.visible=m>110,i.rotation.z=-Fn(m,[[2,0],[103,0],[110.6,0],[112,4]]),e.rotation.y=0,n.cop=Ue(m,[[100.4,105.2]],.2)*(Math.sin(m*15)>0?1:-1)}),n.actor("guard",[[-9,-5,-.9,"sitSleep",{r:84}],[41,-5,-.9,"sitStep",{r:84}],[44,-5,-.9,"sitSleep",{r:84}],[74,-4.3,-.9,"stand",{r:84,b:.6}],[75,-4.3,-.9,"walk"],[78,3.3,-1.4,"look",{r:200}],[80,3.3,-1.4,"pull",{r:180}],[81.6,3.3,-1.4,"hips",{r:60}],[83,3.3,-1.4,"walk"],[86.4,-4.3,-.9,"stand",{r:84}],[87,-5,-.9,"sitSleep",{r:84,b:.5}],[200,-5,-.9]],{seatK:1}),n.actor("womA",[[-9,-1.6,-3.2,"read",{r:0}],[14,-1.6,-3.2,"stand",{r:20}],[30,-1.6,-3.2,"watch",{r:0}],[34,-1.6,-3.2,"walk"],[36,-5.4,-3.2]]),n.actor("manA",[[92.8,-5.4,-3.2,"walk"],[94.8,-1.6,-3.2,"polite",{r:0}],[98,-1.6,-3.2,"up",{r:0,b:.15}],[104,-1.6,-3.2,"wave",{r:40}],[105.4,-1.6,-3.2,"polite",{r:0}],[115.4,-1.6,-3.2,"write",{r:0}],[117.6,-1.6,-3.2,"phone",{r:20}],[200,-1.6,-3.2]]),n.actor("cher",[[96.2,7.4,1.2,"walk"],[97.1,2,1.5,"walk"],[97.6,1.9,.2,"walk"],[98.4,-1.5,.2,"aim",{r:180,hold:"dark",b:.16}],[99,-1.5,.2,"aim2",{r:-96,hold:"dark",b:.15}],[100.1,-1.5,.2,"doorL",{r:-96,hold:""}],[100.9,-1.5,.2,"polite",{r:180,b:.16}],[102.3,-1.5,.2,"walk"],[103,-4,.9,"walk"],[103.3,-5.2,2.3,"door",{r:80}],[105,-5.2,2.3,"wave",{r:90}],[105.6,-5.2,2.3,"walk"],[106.4,-7.4,1.2]]),n.actor("sonny",[[96.5,7.4,1.4,"walk"],[97.7,1.95,1.4,"walk"],[98.2,1.8,.2,"walk"],[98.8,-.6,.2,"aim2",{r:-96,hold:"dark"}],[100.1,-.6,.2,"shrug",{r:-96,hold:""}],[100.9,-.6,.2,"polite",{r:180,b:.16}],[104.6,-.6,.2,"offer",{r:180}],[105.1,-.6,.2,"walk",{hold:"sack"}],[106,-4.8,1.2,"walk",{hold:"sack"}],[106.4,-7.4,1.2]]),n.actor("ozRob",[[96.8,-7.4,1,"walk",{hold:"dark"}],[97.9,-3.6,-.3,"aim2",{r:120,hold:"dark",b:.15}],[100,-3.6,-.3,"sorry",{r:90}],[100.8,-3.6,-.3,"up",{r:-50,b:.12,hold:""}],[102.7,-3.6,-.3,"up",{r:-60}],[104.7,-7.4,1.1]]),n.actor("debRob",[[97.1,-7.4,1.3,"walk",{hold:"dark"}],[98.4,-3.5,.9,"aim2",{r:94,hold:"dark"}],[100.1,-3.5,.9,"hips",{r:60,hold:""}],[100.8,-3.5,.9,"up",{r:-60,b:.12}],[102.4,-3.5,.9,"up",{r:-80}],[104.2,-7.4,1.1]]),n.actor("cop",[[100.4,-7.4,1.2,"walk",{hold:"dark"}],[101.2,-4.9,.1,"aim2",{r:90,hold:"dark"}],[102.8,-4.9,.1,"walk"],[104,-5,.8,"walk"],[105.2,-7.4,1.1]]),n.actor("cop",[[100.6,-7.4,1.6,"walk",{hold:"dark"}],[101.5,-4.6,2,"aim2",{r:110,hold:"dark"}],[102.4,-4.6,2,"point",{r:-70,hold:""}],[103.8,-4.6,1.8,"walk"],[105,-7.4,1.2]]),n.actor("jack",[[110.8,7.4,1,"walk",{hold:"case"}],[112,.9,-1.55,"walk",{hold:"case"}],[112.3,-1,-1.65,"write",{r:180,hold:"pen"}],[113,-1,-1.65,"write",{r:104,hold:"pen"}],[114.2,-1,-1.65,"arms",{r:180,hold:""}],[116.4,-1,-1.65,"watch",{r:90}],[117.2,-1,-1.65,"walk",{hold:"case"}],[119.4,7.4,.9]]),n.actor("dick",[[111.4,7.4,1.3,"walk",{hold:"form"}],[112.7,.1,-1.6,"desk",{r:90,hold:"form",b:.2}],[114.1,.1,-1.6,"walk",{hold:"form"}],[114.9,-3,1.5,"offer",{r:-60,hold:"form"}],[115.4,-3,1.5,"walk",{hold:"form"}],[116.1,-1.95,-1.6,"offer",{r:180,hold:"form"}],[116.9,-1.95,-1.6,"hips",{r:160,hold:""}],[117.6,-1.95,-1.6,"walk"],[118.6,-4.8,.9,"run2"],[119.4,-7.6,1.1]]),n.actor("jane",[[110.6,-7.4,1.2,"walk"],[111.6,-4.1,1.35,"sitWrite",{r:0,hold:"pen"}],[115.2,-4.1,1.35,"offer",{r:60,hold:"form"}],[115.8,-4.1,1.35,"watch",{hold:""}],[118.4,-4.1,1.35,"walk"],[119.5,-7.6,1.1]]),n.cam={at:[2.6,4.1,6.5],to:[-.72,1.02,-.9],fov:45,tele:m=>{let g=Ue(m,[[97.8,104.8]],1),_=Ue(m,[[111.6,116.8]],1);return[-.9*g-1*_,-.05*_,1-.16*g-.24*_]}},n.sky="#141020",n.fog=[20,60],n.light={hemi:["#ece2ff","#5f5274",.42],key:{from:[3.2,6.4,3.4],to:[-1.4,0,-.7],a:.72,p:.8,c:"#fbf2ff",i:330,far:18},pts:[[-4.4,1.5,2.1,"#fff2cc",2.6],[-1.6,2.7,-2.7,"#ffeecf",5],[()=>n.cop?[-5.2,2.2,1.2,n.cop>0?"#6a8cff":"#ff9a7a",60]:[5,2,.9,"#ffe2c0",6]]]},n.look={lift:[.075,.05,.16],tint:[.91,.86,1],chroma:.42},n.finish()}var Uc=["#ff7ad0","#ffb04a","#8ae0ff","#c58aff","#a8ff8a"];function _d(){let n=new qe("head shop",-120,220),t=n.kit;t.box(0,-.1,0,9,.1,8,"#5a3a4c");for(let f=0;f<5;f++)t.box(.4,.002+f*.004,.5,3.6-f*.66,.004,2.5-f*.46,["#a8506e","#e0a05a","#6a4a8a","#d97aa0","#e8d08a"][f],{ry:4});t.box(0,0,-2.9,9,3.4,.1,"#6d4460"),t.box(-3.6,0,0,.1,3.4,7,"#5f3b55"),t.box(3.7,0,-1.4,.1,3.4,3,"#5f3b55"),t.box(3.62,.9,-1.3,.03,1.9,1.9,"#d98a4a"),t.cyl(3.59,1.85,-1.3,.55,.03,"#f2d06a",{rz:90,n:16});for(let f=0;f<12;f++)t.box(3.58,1.82+Math.sin(f*.524)*.74,-1.3+Math.cos(f*.524)*.74,.02,.07,.2,"#f2d06a",{rx:-f*30});for(let f=0;f<3;f++){let p=.95+f*.68;t.box(-.75,p-.05,-2.68,4.7,.05,.36,"#8a5a3a");for(let v=0;v<15;v++){let m=-2.95+v*.315,g=tt(v*3.1+f*17),_=Uc[Math.floor(g*5)];(v+f*2)%5===1?(t.cyl(m,p,-2.68,.1,.12,"#c9b48a",{r2:.06,n:8}),t.cyl(m,p+.12,-2.68,.06,.3,[_,.55],{r2:.045,n:8,m:"lit"}),t.cyl(m,p+.42,-2.68,.055,.08,"#c9b48a",{r2:.02,n:8}),n.blobs=(n.blobs||[]).concat([[m,p+.14,_,g]])):(t.ball(m,p+.09,-2.68,.09,[_,.7],{n:7,m:"lit"}),t.cyl(m,p+.12,-2.68,.03,.22+g*.22,[_,.85],{n:6,m:"lit"}))}}t.box(-.75,0,-2.72,4.7,.85,.3,"#7a4a3a");for(let f=0;f<6;f++)t.box(-2.7+f*.78,.1,-2.55,.7,.64,.03,"#94604a");t.sign(ce(`PEACE
& QUITE`,{px:60,fg:"#ffd9f0"}),-2.35,3.02,-2.82,.52,{c:["#fff",1.8]}),t.box(2.45,0,-2.86,1.36,2.4,.08,"#8a5a3a"),t.box(2.45,0,-2.84,1.12,2.26,.06,["#ffb870",.55],{m:"lit"});let e=n.add(Me(117,f=>f.ball(0,0,0,.05,"#ffd0a0",{n:5,sy:1.5})));t.box(-2.35,0,-.2,.7,.98,2.7,"#7a4a3a"),t.box(-2.35,.98,-.2,.82,.05,2.8,"#c98a5a"),t.box(-1.98,.12,-.2,.03,.7,2.5,["#ff9ad8",.55],{m:"lit"});for(let f=0;f<5;f++)t.cyl(-1.95,.2,-1.2+f*.5,.05,.34,Uc[f],{n:6});t.box(-2.4,1.03,-.95,.4,.24,.36,"#3a2a34"),t.cyl(-2.3,1.03,.75,.11,.1,"#e8d08a",{r2:.15,n:10}),t.box(2.9,0,1.6,1.1,.4,.9,"#a8506e"),t.box(3.3,.3,1.6,.3,.6,.9,"#a8506e"),t.box(0,.72,.15,3.4,.06,.62,"#c98a5a");for(let f of[-1.6,1.6])for(let p of[-.08,.38])t.box(f,0,p,.08,.72,.08,"#8a5a3a");t.sign(ce("YOU BREAK IT, NO WORRIES",{px:30,fg:"#3a1a2c",bg:"#ffe9c9"}),0,.6,.47,.17);let i=12,s=f=>-1.5+f*.27,r=60.5,a=.155,o=f=>p=>{p.cyl(0,0,0,.1,.1,f,{r2:.085,n:9}),p.ball(0,.13,0,.095,[f,.9],{n:8,m:"lit"}),p.cyl(0,.16,0,.035,.52,[f,1],{n:7,m:"lit"}),p.cyl(0,.67,0,.045,.03,[f,1.5],{n:7,m:"lit"}),p.cyl(.09,.14,0,.016,.15,[f,.8],{n:5,rz:-40,m:"lit"})},c=[...Array(i)].map((f,p)=>n.thing(o(Uc[p%5]))),l=n.add(Me(i*6,f=>f.tap(0,-.05,0,.1,.1,.02,["#ffc4ec",1],.1,{m:"lit"}),"lit")),h=n.add(Me(n.blobs.length*2,f=>f.ball(0,0,0,.042,["#fff2d8",2.4],{n:6,m:"lit"}),"lit")),d=n.thing(f=>{f.cyl(0,-1.05,0,.008,1.1,"#2a1a24",{n:4}),f.cyl(0,-1.32,0,.42,.3,"#e8b05a",{r2:.16,n:12,open:!0}),f.ball(0,-1.24,0,.11,["#ffe9b0",5],{m:"lit"}),f.cone(0,-3.5,0,1.6,2.25,"#ffb0d8",.22,{neck:.22})});d.position.set(.4,3.5,.3);let u=n.add(Me(46,f=>f.ball(0,0,0,1,["#d9a0c8",.016],{n:10,m:"glow"}),"glow"));return n.each(f=>{for(let v=0;v<i;v++){let m=c[v],g=r+v*a,_=f>64.2;if(m.visible=!0,m.rotation.z=0,m.position.set(s(v),.78,.15),v<i-1){let A=dn(g,g+.3,f);m.rotation.z=-A*A*82*Bt;let b=f-g-.3;if(b>0){m.visible=b<.1;for(let E=0;E<6;E++){let T=tt(v*6+E)*6.28,x=.5+tt(v+E*9),y=.55+tt(E+v)*.25,C=Math.min(b,y),M=.15+.3+Math.abs(Math.sin(T))*x*C*1.3;l.put(v*6+E,s(v)+.3+Math.cos(T)*x*C,Math.max(.03,.8+1.2*x*C-4.6*C*C),M,1.3,T+C*9,T*2,C*12)}}else for(let E=0;E<6;E++)l.hide(v*6+E)}else{let A=f>r+v*a;if(f>62.55&&!_?m.visible=!1:A&&!_&&(m.rotation.z=-dn(62.2,62.6,f)*1),_){let b=dn(68.6,69.3,f),E=f>66.6&&f<68.6?Math.sin((f-66.6)*14)*.05*(f-66.6):0;m.rotation.z=-E-b*b*1.45;let T=f-69.3;m.visible=T<.1;for(let x=0;x<6;x++){if(T<=0){l.hide(v*6+x);continue}let y=Math.min(T,.6),C=x*1.1;l.put(v*6+x,1.7+Math.cos(C)*y,Math.max(.03,.8+y-4.6*y*y),.5+Math.abs(Math.sin(C))*y,1.3,C+y*9,C,y*11)}}else for(let b=0;b<6;b++)l.hide(v*6+b)}}if(f>90){let v=zt(90,97,f);for(let m=0;m<i*6;m++)tt(m)<v&&l.hide(m)}l.done(),n.blobs.forEach(([v,m,g,_],A)=>{for(let b=0;b<2;b++){let E=(f*(.06+_*.05)+_*7+b*.5)%1,T=.5-.5*Math.cos(E*6.283);h.put(A*2+b,v,m+T*.22,-2.64,1,0,0,0,.8+.7*Math.sin(E*6.283)**2)}}),h.done();let p=Ue(f,[[57.4,58.8],[72.8,74.4],[78,79.4],[7.8,9.2],[26,27.4],[101,102.4]],.3);for(let v=0;v<13;v++)for(let m=0;m<9;m++){let g=1.95+v*.083,_=p*(v<6.5?-1:1)*(.1+m*.035)+Math.sin(f*1.7+v)*.004*m;e.put(v*9+m,g+_,2.2-m*.235,-2.74,1)}e.done(),d.rotation.z=.07*Math.sin(f*1.3)+.16*Math.sin(f*5)*Math.exp(-Math.max(0,f-60.4)*.5)*(f>60.4?1:0);for(let v=0;v<46;v++){let m=(f*.06+tt(v))%1;u.put(v,-2.6+Math.sin(m*5+v)*.4+m*3.4,1.7+m*1.3+tt(v+8)*.3,-.6+tt(v+3)*1.4,.08+m*.4,0,0,0)}u.done()}),n.actor("hippie",[[-9,-2.95,-.2,"smoke",{r:80}],[8.4,-2.95,-.2,"wave",{r:100}],[10,-2.95,-.2,"smoke",{r:70}],[28,-2.95,-.2,"strum",{r:80}],[46,-2.95,-.2,"smoke",{r:90}],[58.4,-2.95,-.2,"wave",{r:80}],[59.3,-2.95,-.2,"lookUp",{r:80,b:.4}],[60.7,-2.95,-.2,"look",{r:80}],[62.7,-2.95,-.2,"clap",{r:80}],[64.6,-2.95,-.2,"wave",{r:70}],[66,-2.95,-.2,"smoke",{r:90}],[69.3,-2.95,-.2,"shrug",{r:90}],[70.6,-2.95,-.2,"sleep",{r:90,b:.8}],[89,-2.95,-.2,"walk"],[90,-2.6,1.7,"walk"],[91,.2,1.1,"mop",{r:200,hold:"mop"}],[94,1.6,1.1,"mop",{r:170,hold:"mop"}],[98,1.6,1.1,"walk",{hold:"mop"}],[100,-2.95,1.7,"walk"],[101,-2.95,-.2,"strum",{r:80}],[116.4,-2.95,-.2,"up",{r:90}],[200,-2.95,-.2]]),n.actor("womB",[[7.8,2.45,-3.4,"walk"],[10,.9,-1.6,"reach",{r:190}],[12,.9,-1.6,"hips",{r:190}],[16,.9,-1.6,"walk"],[17.6,-1.5,-.2,"offer",{r:-90}],[21,-1.5,-.2,"smoke",{r:-80}],[25.4,-1.5,-.2,"walk"],[27.4,2.45,-3.4]]),n.actor("manA",[[-9,1.7,1.2,"read",{r:190}],[6,1.7,1.2,"lookUp",{r:200}],[12,1.7,1.2,"read",{r:170}],[24,1.7,1.2,"walk"],[26.8,2.45,-3.4]]),n.actor("womA",[[30,4.4,1.2,"walk"],[32,1.2,1.1,"hips",{r:190}],[36,1.2,1.1,"offer",{r:185}],[38,1.2,1.1,"lookDown",{r:185}],[44,1.2,1.1,"walk"],[46.4,4.6,1.6]]),n.actor("dickCoat",[[57.5,2.45,-3.4,"walk"],[59,-1.35,.15,"speak",{r:-88}],[60.3,-1.35,.15,"flail",{r:60,b:.14,turn:.16}],[60.75,-1.35,.15,"reach"],[61.1,-1.6,.95,"reach",{b:.12}],[62.2,-.35,.95,"dive",{r:90,b:.2}],[62.55,-.1,1,"dive",{r:90,hold:"glassp"}],[63.2,.2,1,"carry",{r:90,hold:"glassp",b:.35}],[63.5,.2,1,"carry",{hold:"glassp"}],[64,1.4,1,"offer",{r:185,hold:"glassp"}],[64.25,1.4,1,"stay",{r:185,hold:""}],[65,1.4,1,"stay",{r:180}],[65.4,1.8,1.3,"walk"],[66,4.8,1.2]]),n.actor("janeCoat",[[57.8,2.45,-3.4,"walk"],[59.4,-.7,-.9,"speak",{r:-70}],[60.8,-.7,-.9,"arms",{r:40}],[62.7,-.7,-.9,"offer",{r:-76}],[63.6,-.7,-.9,"walk",{hold:"sack"}],[64.4,.9,-1.1,"watch",{r:40,hold:"sack"}],[65.1,.9,-1.1,"walk",{hold:"sack"}],[66.3,4.8,-.2]]),n.actor("ozRob",[[72.9,2.45,-3.4,"walk",{hold:"dark"}],[74.2,.5,1,"flail",{r:-90,hold:"dark",b:.12}],[74.8,0,1,"fallen",{r:-90,b:.14,hold:""}],[76.6,0,1,"sorry",{r:-90,b:.4}],[77.2,0,1,"walk"],[79,2.45,-3.4]]),n.actor("debRob",[[73.1,2.45,-3.4,"walk",{hold:"dark"}],[74.6,-1.3,-.5,"aim2",{r:-90,hold:"dark"}],[75.4,-1.3,-.5,"look",{r:60,hold:""}],[76,-1.3,-.5,"hips",{r:40}],[77.4,-1.3,-.5,"walk"],[79.2,2.45,-3.4]]),n.actor("manB",[[101.2,2.45,-3.4,"walk"],[103.2,.8,.95,"hips",{r:180}],[106,.8,.95,"strum",{r:200}],[200,.8,.95]]),n.cam={at:[-.35,2.95,5],to:[.02,1.22,-.6],fov:45},n.sky="#1a0a18",n.fog=[14,40],n.light={hemi:["#ffb0e0","#5a2a4a",.55],key:{from:[.5,3.3,1.9],to:[.2,.3,-.3],a:1.02,p:.9,c:"#ffd8b8",i:52,far:9},pts:[[-.8,1.7,-1.9,"#ff9ae0",7],[2.45,1.3,-2.2,"#ffb060",3.4],[-2.6,1.9,.9,"#c58aff",3.6]]},n.look={lift:[.16,.03,.125],tint:[1,.72,.9],chroma:.62},n.finish()}function yd(){let n=new qe("coffee shop",-120,280),t=n.kit,e="#5a4630",i="#2c241a";t.box(-5.4,0,-.2,4.4,6,.4,e),t.box(5.7,0,-.2,4.2,6,.4,e),t.box(.2,3.05,-.2,7,3,.4,e),t.box(-.6,0,-.1,5.2,.52,.3,"#6d5434");for(let l=0;l<40;l++)t.box(-7+tt(l)*14,3.9+tt(l+50)*2,.02,.34,.1,.02,l%2?"#6d553a":"#4a3826");for(let l of[-3.2,-.6,2,2.42,3.6])t.box(l,0,0,.1,3.05,.14,i);t.box(.2,2.96,0,6.9,.12,.16,i),t.box(-.6,.5,.02,5.3,.08,.24,"#8a6c44"),t.box(.2,3.12,.12,6.9,.82,.1,"#3a2c1c"),t.sign(ce("BEAN COUNTERS",{px:60,fg:"#fff0c0"}),.2,3.53,.19,.66,{c:["#fff",1.9]});for(let l=0;l<12;l++)t.box(-3+l*.575,3.02,.55,.56,.05,1,l%2?"#d9b04a":"#f0e4c0",{rx:16});t.box(.2,-.02,-2.1,7,.04,4,"#8a6a42"),t.box(.2,0,-4.05,7,3.1,.1,["#f2cf86",.82],{m:"lit"}),t.box(-3.25,0,-2,.1,3.1,4,"#a8824e"),t.box(3.65,0,-2,.1,3.1,4,"#a8824e"),t.box(.2,3,-2,7,.06,4,"#6d5434");for(let l=0;l<3;l++){t.box(-1.9+l*1.3,1.9,-3.95,1.16,.74,.05,"#2c241a");for(let h=0;h<4;h++)t.box(-1.98+l*1.3+tt(l+h)*.1,2.02+h*.14,-3.91,.6+tt(l*3+h)*.3,.04,.02,"#e8d8a8")}t.box(-2.1,0,-2.2,.7,1.04,2.7,"#4a3420"),t.box(-2.1,1.04,-2.2,.84,.06,2.8,"#d9b070"),t.box(-2.15,1.1,-3.1,.6,.5,.7,"#c9ccc4"),t.cyl(-2.15,1.6,-3.1,.1,.2,"#8a8f88",{n:8}),t.box(-2.05,1.1,-1.5,.3,.24,.34,"#30281c"),t.cyl(-1.86,1.1,-1.98,.08,.2,["#ffe9a8",.7],{n:8,m:"lit"}),t.sign(ce("TIPS",{px:40,fg:"#2c241a",bg:"#fff3d0"}),-1.76,1.2,-1.97,.1);for(let l of[-.9,1.1])t.cyl(l,2.36,-1.7,.3,.24,"#3a2c1c",{r2:.08,n:10}),t.cyl(l,2.6,-1.7,.012,.4,i,{n:4}),t.ball(l,2.36,-1.7,.1,["#ffe9b8",5],{m:"lit"});t.cyl(0,0,-.62,.05,.76,i,{n:6}),t.cyl(0,.76,-.62,.42,.05,"#c99a5a",{n:14}),t.cyl(1.3,0,-.62,.05,.76,i,{n:6}),t.cyl(1.3,.76,-.62,.42,.05,"#c99a5a",{n:14}),t.sign(ce(`NOW
HIRING
0`,{px:40,fg:"#2c241a",bg:"#fff3d0"}),-2.7,1.1,.1,.62),t.box(0,-.1,1.5,20,.1,3,"#7a6a4c");for(let l=0;l<12;l++)t.box(-9+l*1.6,.002,1.5,.03,.004,3,"#5a4c34");t.box(0,-.12,3.05,20,.12,.16,"#94825c"),t.box(0,-.22,7,30,.1,8,"#33291c"),t.pool(-.6,1.5,3.2,"#ffd886",.62,.012),li(t,-4.6,2.5,5,"#ffe2a0",.34,.7,2),t.box(-3.9,.42,1,1.5,.06,.44,"#6d4a2a"),t.box(-3.9,.66,.8,1.5,.4,.05,"#6d4a2a");for(let l of[-4.5,-3.3])t.box(l,0,.95,.06,.44,.4,i);t.box(4.5,0,.8,.5,1.1,.45,"#4f6a8a"),t.box(4.5,.55,1.04,.4,.4,.03,"#f0ead4"),t.cyl(4,0,2.3,.16,.6,"#c9a03a",{n:8}),t.ball(4,.66,2.3,.15,"#c9a03a",{n:7});let s=n.thing(l=>{l.box(-.54,0,0,1.08,.3,.06,i),l.box(-.54,2.86,0,1.08,.1,.06,i),l.box(-.03,0,0,.08,2.94,.06,i),l.box(-1.05,0,0,.08,2.94,.06,i),l.box(-.96,1,.06,.05,.5,.06,"#e8d08a"),l.box(-.96,1,-.06,.05,.5,.06,"#e8d08a")});s.position.set(3.55,0,0);let r=n.thing(l=>l.sign(ce("PUSH",{px:50,fg:"#2c241a",bg:"#fff3d0"}),-.5,1.5,.05,.2));r.position.copy(s.position);let a=n.add(Me(10,l=>l.ball(0,0,0,1,["#ffe9c0",.06],{n:6,m:"glow"}),"glow")),o=n.thing(l=>l.box(0,0,0,.4,.1,.28,"#f0ead4")),c=n.add(Me(3,l=>{l.box(0,0,0,.42,.05,.42,"#6d4a2a"),l.box(0,.03,-.2,.42,.46,.04,"#6d4a2a");for(let h of[-.18,.18])for(let d of[-.18,.18])l.box(h,-.44,d,.04,.44,.04,"#6d4a2a")}));return n.each(l=>{let h=l>72.5&&l<73.7?.05*Math.sin(l*28):0,d=Ue(l,[[4.4,6],[16.4,18],[30.4,32],[41,42.6],[53,54.6],[66.8,68.8],[73.75,75.3],[82.4,84.2],[88.4,90],[97.4,99]],.35);s.rotation.y=r.rotation.y=1.45*d+h;for(let f=0;f<10;f++){let p=(l*.35+f/10)%1;a.put(f,-2.15+Math.sin(p*6+f)*.1,1.85+p*.9,-3,.08+p*.2)}a.done();let u=dn(111.4,112.1,l);o.visible=l>111.4,o.position.set(pt(7,1.4,u),.05+1.6*u*(1-u)*2,pt(3,.4,u)),o.rotation.set(0,.4+u*9,u<1?u*6:0),[[-.55,-.62],[.62,-.62],[1.9,-.62]].forEach(([f,p],v)=>{let m=zt(100+v*1.2,100.6+v*1.2,l);c.put(v,m>.5&&v<2?f+.55:f,.46+m*.82,p,1,m*Math.PI,v?-1.3:1.3,0)}),c.done()}),n.actor("barista",[[-9,-2.75,-1.7,"mop",{r:90}],[6.8,-2.75,-1.7,"offer",{r:90}],[8.4,-2.75,-1.7,"stand",{r:180}],[18.6,-2.75,-1.7,"offer",{r:90}],[21,-2.75,-1.7,"read",{r:90}],[33,-2.75,-1.7,"offer",{r:90}],[35,-2.75,-1.7,"arms",{r:90}],[43.5,-2.75,-1.7,"offer",{r:90}],[46,-2.75,-1.7,"phone",{r:60}],[56,-2.75,-1.7,"offer",{r:90}],[58,-2.75,-1.7,"read",{r:90}],[66,-2.75,-1.7,"offer",{r:90}],[69.7,-2.75,-1.7,"up",{r:90,b:.16}],[70.6,-2.75,-1.7,"offer",{r:90,hold:"cup"}],[71.6,-2.75,-1.7,"up",{r:90,hold:""}],[74.6,-2.75,-1.7,"shrug",{r:80}],[76,-2.75,-1.7,"arms",{r:90}],[84.6,-2.75,-1.7,"up",{r:90}],[86.4,-2.75,-1.7,"shrug",{r:90}],[90,-2.75,-1.7,"read",{r:90}],[98.4,-2.75,-1.7,"walk"],[99.8,-.6,-1.4,"work",{r:0}],[101.2,.6,-1.4,"work",{r:0}],[103,2,-1.4,"mop",{r:270,hold:"mop"}],[109,-.4,-1.7,"mop",{r:90,hold:"mop"}],[114,-.4,-1.7,"drink",{r:10,hold:"cup"}],[200,-.4,-1.7]]),n.actor("manB",[[-9,-.55,-.62,"sitSip",{r:80}],[14,-.55,-.62,"sitRead",{r:80}],[36,-.55,-.62,"sitSip",{r:80}],[69.7,-.55,-.62,"sitUp",{r:150,b:.16}],[75,-.55,-.62,"sitSip",{r:80}],[84.3,-.55,-.62,"sitUp",{r:60,b:.3}],[86.2,-.55,-.62,"sitSip",{r:40}],[96,-.55,-.62,"walk"],[98.4,3,.5,"walk"],[100.6,9,1.6]]),n.actor("womA",[[-9,.62,-.62,"sitRead",{r:-80}],[16,.62,-.62,"walk"],[17.6,3,.4,"walk"],[20,-9,1.6]]),n.actor("lady",[[2,8,1.6,"walk"],[4.8,3,.5,"walk"],[6.6,-1.2,-1.7,"offer",{r:-90}],[9,-1.2,-1.7,"walk",{hold:"cup"}],[11,.62,-1.3,"stand",{r:-40}],[14,.62,-1.3,"walk"],[16.8,3,.5,"walk"],[19,8,1.4]]),n.actor("manA",[[28,-8,1.6,"walk"],[30.8,3,.5,"walk"],[32.4,-1.2,-1.7,"offer",{r:-90}],[35,-1.2,-1.7,"walk",{hold:"cup"}],[37,1.95,-.62,"sitSip",{r:-80}],[69.7,1.95,-.62,"sitUp",{r:-100,b:.16}],[73.2,1.95,-1,"up",{r:60}],[73.6,1.95,-.8,"hip",{r:40,b:.15}],[74.6,1.95,-.8,"wave",{r:30}],[75.8,1.95,-.62,"sitSip",{r:-80}],[84.3,1.95,-.62,"sitUp",{r:-100,b:.3}],[86.2,1.95,-.62,"sitSip",{r:0}],[104,1.95,-.62,"walk"],[105,3,.5,"walk"],[107.6,-8,1.6]]),n.actor("womB",[[38.6,8,1.6,"walk"],[41.4,3,.5,"walk"],[43,-1.2,-1.7,"offer",{r:-90}],[46,-1.2,-1.7,"phone",{r:20,hold:""}],[51,-1.2,-1.7,"walk"],[53.4,3,.5,"walk"],[56,-8,1.4]]),n.actor("womA",[[60,9,1.6,"walk"],[62.6,3,.5,"walk"],[64,-1.2,-1.7,"stand",{r:-90}],[66.2,-1.2,-1.7,"offer",{r:-90}],[67.8,-1.2,-1.7,"drink",{r:-90,hold:"cup"}],[69.7,-1.2,-1.7,"upSip",{r:-90,b:.16}],[74.8,-1.2,-1.7,"walk",{hold:"cup"}],[77,3,.6,"walk"],[79,9,1.2]]),n.actor("suit",[[62,9,1.6,"walk"],[64.4,3,.5,"walk"],[65.4,-.35,-1.7,"watch",{r:-90}],[69.7,-.35,-1.7,"up",{r:-90,b:.16}],[74.8,-.35,-1.7,"stand",{r:-90}],[79,-1.2,-1.7,"offer",{r:-90}],[84.3,-1.2,-1.7,"up",{r:-90,b:.3}],[86.2,-1.2,-1.7,"arms",{r:-90}],[92,-1.2,-1.7,"walk"],[94,3,.5,"walk"],[97,-9,1.6]]),n.actor("dickCoat",[[65.3,-8,1.7,"walk"],[67.2,3,.6,"walk"],[68.1,.55,-1.7,"watch",{r:-90}],[69.2,.55,-1.7,"speak",{r:-90,b:.15}],[70.2,.55,-1.7,"walk"],[70.6,-.75,-1.15,"offer",{r:-100}],[71.3,-.75,-1.15,"drink",{r:-60,hold:"cup"}],[71.9,-.75,-1.15,"walk",{hold:"cup"}],[72.5,2.75,-.55,"pull",{r:10,hold:""}],[73.75,2.75,-.55,"walk"],[74.4,3,.6,"walk"],[75.4,9,1.8]]),n.actor("janeCoat",[[65.6,-8,1.4,"walk"],[67.6,3,.6,"walk"],[68.5,1.35,-1.75,"stand",{r:-90}],[69.4,1.35,-1.75,"arms",{r:-90}],[70.2,1.35,-1.75,"walk",{hold:"tray"}],[70.8,.1,-1.15,"tray",{r:-120,hold:"tray"}],[71.6,.5,-1.1,"tray",{r:30,hold:"tray"}],[72.3,.5,-1.1,"walk",{hold:"tray"}],[72.9,2.1,-1.4,"arms",{r:50}],[73.9,2.1,-1.4,"walk"],[74.7,3,.5,"walk"],[75.7,9,1.6]]),n.actor("dickSod",[[83.8,8,1.9,"carry",{hold:"turf"}],[85,1.2,1.9,"carry",{hold:"turf"}],[85.5,-.6,1.9,"nod",{r:180,hold:"turf"}],[85.9,-.6,1.9,"carry",{hold:"turf"}],[87.1,-9,1.9]]),n.actor("janeSod",[[84.1,8,1.5,"carry",{hold:"turf"}],[86,1,1.5,"carry",{hold:"turf"}],[87.7,-9,1.5]]),n.actor("ozRob",[[81.4,-8,1.6,"walk",{hold:"dark"}],[83,3,.6,"walk"],[84.1,.4,-1.6,"aim2",{r:-90,hold:"dark",b:.15}],[86.2,.4,-1.6,"slumpStand",{r:-90,hold:""}],[87.6,.4,-1.6,"walk"],[89,3,.6,"walk"],[91,9,1.7]]),n.actor("debRob",[[81.7,-8,1.3,"walk",{hold:"dark"}],[83.4,3,.6,"walk"],[84.3,1.2,-1.6,"aim2",{r:-90,hold:"dark"}],[86,1.2,-1.6,"hips",{r:-90,hold:""}],[87.8,1.2,-1.6,"walk"],[89.2,3,.6,"walk"],[91.3,9,1.4]]),n.actor("billy",[[110.2,-9,2.2,"walk"],[111.3,.5,2.2,"throwP",{r:180}],[111.8,.5,2.2,"walk"],[113,9,2.2]]),n.cam={at:[-1,2.35,7.6],to:[.12,1.78,-.2],fov:42},n.sky="#120d06",n.fog=[16,50],n.light={hemi:["#ffe6a8","#3a2c18",.34],key:{from:[-.4,2.85,-2.6],to:[-.2,0,3.2],a:1.15,p:.5,c:"#ffe0a0",i:74,far:14},pts:[[-.4,2.3,-1.9,"#ffe0a0",7],[-3.9,4.6,2.9,"#ffe2a0",26],[.2,3.5,1.2,"#ffdf9a",4]]},n.look={lift:[.1,.075,.015],tint:[1,.925,.62],chroma:.5,gain:1.22},n.finish()}function vd(){let n=new qe("seventh green",60,8),t=n.kit;t.box(0,-.14,0,60,.1,50,"#59615a"),t.cyl(-1.6,-.05,-.2,3.9,.07,"#a3aca0",{n:28,rz2:3.1}),t.cyl(-1.6,-.06,-.2,4.5,.05,"#78827a",{n:28,rz2:3.6}),t.cyl(-4.3,-.03,3,1.5,.03,"#c9cdc4",{n:14,rz2:.8}),t.box(2.5,0,-1,.05,.06,9,"#3a3f3c"),t.box(2.5,.74,-1,.05,.05,9,"#30352f");for(let _=0;_<30;_++){let A=-5.4+_*.3;A>.3&&A<1.4||(t.box(2.5,0,A,.035,.92,.035,"#30352f"),t.tap(2.5,.92,A,.07,.1,.07,"#30352f",.1))}for(let _ of[.3,1.5])t.box(2.5,0,_,.1,1.2,.1,"#30352f");t.box(5.6,-.06,-.6,6,.06,9,"#6a736a");let e=[[3.5,-.35,0],[4.7,-.2,1],[5.9,-.45,0],[3.4,-2.3,2],[4.6,-2.4,0],[5.9,-2.5,1],[3.7,-4.2,0],[5.2,-4.3,0],[6.8,-1.2,2]];for(let[_,A,b]of e){let E=(tt(_)-.5)*7;b===0?(t.box(_,0,A,.62,.7,.14,"#b9beb6",{rz:E}),t.cyl(_,.39,A,.31,.14,"#b9beb6",{rx:90,rz:E,n:14})):b===1?(t.box(_,0,A,.62,.18,.3,"#a5aba2"),t.box(_,.18,A,.14,1.05,.12,"#c5cac2"),t.box(_,.8,A,.56,.14,.12,"#c5cac2")):(t.box(_,0,A,.7,.42,.5,"#a5aba2"),t.tap(_,.42,A,.5,1.3,.36,"#c5cac2",.5),t.ball(_,1.86,A,.17,"#c5cac2",{n:7})),t.box(_,-.02,A+1,.74,.05,1.5,"#7b867b")}t.sign(ce(`BELOVED
EMPLOYEE`,{px:34,fg:"#4a504a"}),3.5,.5,-.27,.26);for(let[_,A,b]of[[-6.8,-5,4.6],[-4.6,-7,5.4],[-1.4,-8,4.4],[1.6,-7.6,5.6],[7.4,-5.6,5.2],[4.4,-8.6,4.6],[9.4,-3,4]]){t.cyl(_,0,A,.16,b*.4,"#262b27",{n:6});for(let E=0;E<5;E++)t.ball(_+(tt(_+E)-.5)*1.5,b*.55+tt(A+E)*b*.3,A+(tt(E*3+_)-.5)*1.2,1+tt(E+_)*.5,E%2?"#2f3631":"#262c28",{n:7})}t.cyl(-1.35,0,-.35,.1,.03,"#101210",{n:12});let i=n.thing(_=>{_.cyl(0,0,0,.025,2.35,"#eef0ea",{n:6})}),s=[0,1,2,3].map(_=>n.thing(A=>A.box(.11,-.2,0,.23,.42-_*.04,.02,"#f4f6f0")));t.sign(ce("7",{px:60,fg:"#30352f"}),-4.6,.62,1.2,.34),t.box(-4.6,0,1.17,.4,.82,.04,"#d9dcd4");let r=[],a=[];for(let _=0;_<5;_++)for(let A=0;A<7;A++){let b=-4+A*.82,E=-1.9+_*.82;Math.hypot((b+1.6)/3.5,(E+.2)/2.7)<.95&&!(Math.abs(b+1.35)<.5&&Math.abs(E+.35)<.5)&&r.push([b,E])}let o=n.add(Me(r.length+1,_=>{_.box(0,.03,0,.8,.012,.8,"#262a26"),_.box(0,.042,-.385,.8,.012,.03,"#c5cbc0"),_.box(-.385,.042,0,.03,.012,.8,"#8b948a")})),c=n.add(Me(12,_=>{_.box(0,0,0,.78,.05,.72,"#3a3f39"),_.box(0,.05,0,.8,.05,.74,"#c5ccc0")})),l=n.thing(_=>{_.tap(0,.38,0,.7,.34,.9,"#8b918b",1.2),_.cyl(0,.22,.72,.22,.1,"#1a1d1a",{rz:90,n:10});for(let A of[-1,1])_.box(A*.3,.42,-.75,.05,.05,1.1,"#6a706a");for(let A of[-1,1])_.box(A*.28,0,-.45,.05,.42,.05,"#6a706a")}),h=n.add(Me(14,_=>_.cyl(0,0,0,1,.02,["#e4efe4",.05],{n:14,m:"glow"}),"glow")),d=n.thing(_=>{_.box(0,.24,0,.18,.18,.5,"#d9dcd4"),_.box(0,.34,.32,.16,.15,.18,"#d9dcd4"),_.tap(0,.32,.42,.08,.08,.14,"#8b918b");for(let A of[-1,1])_.tap(A*.06,.48,.3,.06,.1,.04,"#d9dcd4",.1),_.box(A*.045,.41,.415,.03,.03,.02,["#ffffff",6],{m:"lit"}),_.box(A*.06,0,.18,.05,.26,.05,"#8b918b"),_.box(A*.06,0,-.18,.05,.26,.05,"#8b918b");_.box(0,.26,-.46,.12,.13,.46,"#f0f2ec",{rx:12})}),u=n.thing(_=>{_.ball(0,.16,0,.14,"#c5ccc0",{sy:1.3,n:7}),_.ball(0,.38,0,.12,"#d9dcd4",{n:7});for(let A of[-1,1])_.box(A*.05,.39,.11,.04,.04,.02,["#ffffff",5],{m:"lit"})}),f=n.thing(_=>_.ball(0,.05,0,.07,["#ffffff",1.6],{n:8,m:"lit"})),p=r.map((_,A)=>[_,tt(A*7.7)*.3+(_[0]+4)*.5]).sort((_,A)=>_[1]-A[1]).map(_=>_[0]),v=_=>76+_*.19,m=_=>{for(let[A,b,E]of[[24,30.5,-2.4],[51.5,58,1.7],[89,95,.9]])if(_>A&&_<b)return[pt(-8,8.5,(_-A)/(b-A)),E+Math.sin(_*1.2)*.3,1];return null};n.each(_=>{p.forEach(([P,N],W)=>{let z=dn(v(W),v(W)+.16,_);z>0?o.put(W,P,0,N,z):o.hide(W)}),_>81&&_<82.5?o.put(r.length,3.5,0,.75,.9):o.hide(r.length),o.done();let b=Math.min(12,Math.floor(Math.max(0,_-76.4)*2.2)),E=Fn(_,[[74.4,-7],[75.8,.75],[83.2,.75],[84.2,-7]]),T=_>74.4&&_<84.2;l.visible=T,l.position.set(E,0,2),l.rotation.y=_>83.2?-Math.PI/2:Math.PI/2;for(let P=0;P<12;P++)T&&P<b?c.put(P,E+(P%2?.04:-.03),.7+P*.1,2+(tt(P)-.5)*.1,1,0,(tt(P+3)-.5)*.4+l.rotation.y,0):c.hide(P);c.done();let x=!1;i.position.set(-1.35,0,-.35);let y=-1.35,C=-.35;s.forEach((P,N)=>{let W=Math.sin(_*3.4-N*.9)*.34;P.position.set(y,2.32-N*.015,C),P.rotation.y=W,y+=Math.cos(W)*.22,C-=Math.sin(W)*.22});for(let P=0;P<14;P++){let N=(tt(P)*22+_*(.12+tt(P+4)*.14))%22-11;h.put(P,N,.12+tt(P+8)*.5,-5+tt(P+2)*7,2+tt(P+6)*2.6,0,0,0,1,.7+tt(P))}h.done();let M=m(_);d.visible=!!M,M&&(d.position.set(M[0],Math.abs(Math.sin(_*9))*.05,M[1]),d.rotation.y=Math.PI/2-Math.cos(_*1.2)*.3),u.position.set(4.7,1.2,-.2),u.visible=_<80.4||_>100,u.rotation.y=Math.sin(_*.5)>.3?1.1:Math.sin(_*.5)<-.4?-1.2:.1;let I=_<24?(_+9)%5.5:_>108?(_-108.4)%5:9;f.visible=_<26||_>108;let F=dn(1.6,3,I),L=1-(1-F)*(1-F);f.position.set(pt(.15,-2.3,L),0,pt(.75,-.72,L)+Math.sin(L*3)*.16)}),n.actor("suit",[[-9,.38,.92,"putt",{r:200,hold:"club"}],[6.6,.38,.92,"slumpStand",{r:230}],[8,.38,.92,"putt",{r:200,hold:"club"}],[17.6,.38,.92,"lookUp",{r:220,hold:"club"}],[19,.38,.92,"putt",{r:200,hold:"club"}],[24.2,.38,.92,"shrug",{r:200,hold:""}],[26,.38,.92,"walk",{hold:"club"}],[30,-8,2.4]]),n.actor("keeper",[[34,8.8,1,"walk",{hold:"torch"}],[38,3.6,1.7,"look",{r:-90,hold:"torch"}],[41,3.6,1.7,"walk",{hold:"torch"}],[44,-.2,1.4,"look",{r:200,hold:"torch"}],[47,-.2,1.4,"walk",{hold:"torch"}],[50.6,-8,.5]]),n.actor("suit",[[57.4,8.8,1.9,"carry",{hold:"box"}],[60.4,3.5,1.3,"look",{r:180,hold:"box"}],[61.6,3.5,1.3,"crouch",{r:180,hold:"box"}],[62.2,3.5,1.3,"lookDown",{r:180,hold:""}],[65,3.5,1.3,"pray",{r:180}],[68.6,3.5,1.3,"walk"],[72,8.8,1.9]]);let g=n.thing(_=>{_.box(0,0,0,.5,.3,.36,"#b9beb6"),_.cyl(.1,.3,0,.07,.1,"#6a706a");for(let A=0;A<5;A++)_.box(.1+(tt(A)-.5)*.12,.38,(tt(A+3)-.5)*.1,.03,.26,.03,"#dfe4da",{rz:(tt(A+6)-.5)*40})});return g.position.set(3.5,0,.42),n.each(_=>{g.visible=_>62.1}),n.actor("dickSod",[[74.6,-7,1.5,"walk",{hold:"spade"}],[75.8,-3.6,.6,"dig",{r:160,hold:"spade"}],[77.2,-2.6,.5,"dig",{r:200,hold:"spade"}],[78.4,-1,.7,"dig",{r:150,hold:"spade"}],[79.6,.4,.5,"dig",{r:200,hold:"spade"}],[80.3,.4,.5,"walk",{hold:"spade"}],[80.9,3.5,1.45,"carry",{r:180,hold:"sod",b:.3}],[81.4,3.5,1.45,"lookUp",{r:180,hold:"sod",b:.35}],[82,3.5,1.45,"offer",{r:180,hold:"sod"}],[82.45,3.5,1.45,"pat",{r:180,hold:""}],[83,3.5,1.45,"pray",{r:180,b:.3}],[84,3.5,1.45,"walk",{b:.3}],[85,-8,2.4]]),n.actor("janeSod",[[74.4,-8,2,"pushcart"],[75.8,-.2,2.2,"arms",{r:150}],[76.6,-.6,1.4,"carry",{hold:"sod"}],[77.6,.4,2,"offer",{r:60,hold:""}],[78.1,-.4,1.4,"carry",{hold:"sod"}],[79.1,.4,2,"offer",{r:60,hold:""}],[80,.1,1.7,"hips",{r:90}],[81.4,.1,1.7,"watch",{r:80}],[82.6,.1,1.7,"arms",{r:80}],[83.1,.1,2.2,"pushcart",{r:-90}],[84.2,-8,2]]),n.actor("keeper",[[96,8.8,1.4,"walk",{hold:"torch"}],[98.6,.6,1.9,"lookDown",{r:220,hold:"torch"}],[100,.6,1.9,"look",{r:220,hold:"torch"}],[102,.6,1.9,"hips",{r:200,hold:""}],[104,.6,1.9,"shrug",{r:200}],[105.4,.6,1.9,"walk",{hold:"torch"}],[108,-8,2.2]]),n.actor("golfer",[[104.6,8.8,2,"walk",{hold:"club"}],[107.4,1.3,1.6,"lookDown",{r:220,hold:"club"}],[108.2,.38,.92,"putt",{r:200,hold:"club"}],[200,.38,.92]]),n.town=!0,n.cam={at:[-.9,3.5,8.6],to:[.55,1.02,-1.2],fov:42,pan:_=>[No(_*.11,2)*.35]},n.sky="#1d2420",n.fog=[12,46],n.light={hemi:["#dfe9df","#4a524c",.62],key:{from:[5.5,8,4.6],to:[-.4,0,-.9],a:.66,p:.8,c:"#ffffff",i:620,far:30},pts:[[0,5,9,"#ffffff",26]]},n.look={lift:[.055,.075,.065],tint:[.88,.955,.89],chroma:.06,warp:.22},n.finish()}function bd(){let n=new un;n.box(0,-.32,0,700,.1,700,"#23262b");let t=(i,s)=>Math.hypot(i,s)>17&&Math.hypot(i+40,s+44)>36&&Math.hypot(i-60,s-8)>21&&!(i>74);for(let i=0,s=0;s<150&&i<900;i++){let r=Math.round((tt(i)*260-150)/11)*11+tt(i+5)*3,a=Math.round((tt(i+900)*230-170)/13)*13;if(!t(r,a))continue;s++;let o=6+tt(i+7)*3,c=3+tt(i+8)*2.6,l=6;n.box(r,-.2,a,o,c,l,["#4a4a4e","#55504a","#44494f"][i%3]),n.tap(r,c-.2,a,o+.8,1.9,l+.8,"#2c2b2f",.35);for(let h=0;h<3;h++)tt(i*5+h)>.42&&n.box(r-o*.3+h*o*.3,.8+(c>4.4&&h%2?2:0),a+l/2+.03,.9,1,.04,["#ffdc9a",.55+tt(i+h)*.6],{m:"lit"});if(i%4===0&&(n.box(r+o*.7,-.2,a+4,.1,5,.1,"#2c2b2f"),n.box(r+o*.7,4.8,a+4,.5,.14,.3,["#ffd9a0",3.4],{m:"lit"})),i%3===0)for(let h=0;h<3;h++)n.ball(r-o*.7+tt(h+i),1.8+h*.8,a+2.6,1.5,"#26302a",{n:6})}n.box(-52,0,-84,20,62,16,"#343b46"),n.box(-52,62,-84,14,4,10,"#2c323c");for(let i=0;i<24;i++)for(let s=0;s<9;s++)tt(i*11+s*3)>.74&&n.box(-60.4+s*2.1,6+i*2.3,-75.9,1.5,1.2,.1,["#dfeaff",.9],{m:"lit"});n.box(-52,66,-84,.3,9,.3,"#2c323c"),n.ball(-52,75.4,-84,.5,["#ffb07a",6],{m:"lit",n:6});let e=new _e;return e.add(n.build({cast:!1})),e}function Md(){let n=new qe("road out",420,0),t=n.kit,e=[[-34,9.5],[-20,6.6],[-9,4.2],[0,2.7],[6,.3],[9,-5.4],[9.4,-14],[5.2,-26],[.6,-42],[3.4,-62],[15,-88],[27,-122],[34,-165]].map(([y,C])=>new k(y,0,C)),i=new er(e,!1,"centripetal"),s=i.getLength(),r=y=>i.getPointAt(Se(y)),a=y=>i.getTangentAt(Se(y)),o=[[-8,"#ffe2a0"],[9,"#ffc06c"],[22,"#f98e5e"],[40,"#d56f76"],[64,"#8d6190"],[96,"#4c5689"],[150,"#27345f"],[330,"#161d38"]];for(let y=0;y<o.length-1;y++)t.box(20,o[y][0],-240,620,o[y+1][0]-o[y][0],.1,[o[y][1],1.08],{m:"lit",top:[o[y+1][1],1]});let c=51,l=n.thing(y=>y.cyl(0,0,0,12.5,.1,["#fff3c4",2.7],{rx:90,n:40,m:"lit"}));for(let[y,C,M,I,F]of[[-60,47,90,2.4,"#f7a27a"],[-34,52,56,1.8,"#c9788a"],[84,39,84,2.2,"#ffc08a"],[30,60,66,2,"#b0708f"],[-92,34,60,1.6,"#ffb884"],[104,70,70,2.6,"#8a6596"],[-10,30,44,1.2,"#ffd08e"],[-70,78,80,2.4,"#6f5f92"]])t.box(y,C,-232,M,I,.1,[F,1.05],{m:"lit"}),t.box(y+M*.12,C+I,-232,M*.56,I*.8,.1,[F,1],{m:"lit"}),t.box(y-M*.1,C-I*.7,-232,M*.5,I*.7,.1,[F,1.12],{m:"lit"});let h=(y,C,M,I,F,L,P)=>t.ridge(-300,P,[...Array(Math.ceil(620/P))].map((N,W)=>C+M*(.5+.5*Math.sin(W*P*.031+L)*Math.cos(W*P*.013+L*2))+(tt(W+L)-.5)*M*.24),y,-6,I,F);h(-218,7,17,"#e08a72","#b4627c",1.2,13),h(-200,3,13,"#b8687a","#855079",3.4,10),h(-184,1.5,8,"#7c5468","#5c4468",5.2,7),t.box(0,-.32,-60,700,.1,300,"#5d6a3a");let d=["#8fae4a","#6d8f3c","#a9b65e","#5a7f46","#86a53a","#74985f","#b4b86a","#4f7a3a","#9aa24a"];for(let y=0;y<26;y++)for(let C=0;C<9;C++){let M=-96+y*9+C%2*4,I=-10-C*15,F=tt(y*9+C);t.box(M,-.24,I,8.7,.1+F*.05,14.4,d[Math.floor(F*9)])}for(let y=0;y<54;y++){let C=-62+tt(y)*50,M=-118+tt(y+60)*40,I=4+tt(y+3)*3,F=2.4+tt(y+4)*2.6;t.box(C,-.2,M,I,F,5,"#5b465c"),t.tap(C,F-.2,M,I+.6,1.7,5.6,"#47374e",.3),tt(y+9)>.4&&t.box(C,.9,M+2.53,.8,.8,.04,["#ffe2a8",1.1],{m:"lit"})}t.box(-41,0,-126,11,38,9,"#5d4868"),t.box(-41,38,-126,7,2.6,6,"#4f3d5c"),t.box(-41,40,-126,.3,7,.3,"#4f3d5c");for(let y=0;y<14;y++)for(let C=0;C<5;C++)tt(y*7+C)>.84&&t.box(-45+C*2,5+y*2.3,-121.4,1.1,.9,.05,["#ffe2a8",1.1],{m:"lit"});let u=150,f=3.1;for(let y=0;y<u;y++){let C=r(y/u),M=r((y+1)/u),I=C.clone().lerp(M,.5),F=C.distanceTo(M),L=Math.atan2(M.x-C.x,M.z-C.z)/Bt;t.box(I.x,-.1,I.z,f*2,.09,F*1.12,y%2?"#55505a":"#524d57",{ry:L});let P=a(y/u),N=-P.z,W=P.x;for(let z of[-1,1])t.box(I.x+N*f*.93*z,-.008,I.z+W*f*.93*z,.12,.006,F*1.12,"#e6dcc0",{ry:L});y%3===0&&t.box(I.x,-.008,I.z,.14,.006,F*1.3,"#f2cf5a",{ry:L}),t.box(I.x+N*(f+.5),-.13,I.z+W*(f+.5),1.1,.08,F*1.2,"#8d7a4e",{ry:L}),t.box(I.x-N*(f+.5),-.13,I.z-W*(f+.5),1.1,.08,F*1.2,"#8d7a4e",{ry:L})}let p=[];for(let y=0;y<13;y++){let C=.02+y*.078,M=r(C),I=a(C);p.push([M.x+I.z*(f+2.6),M.z-I.x*(f+2.6)])}for(let[y,C]of p)t.cyl(y,-.2,C,.13,8.4,"#3f2f33",{r2:.09,n:6}),t.box(y,7.5,C,2,.13,.13,"#3f2f33"),t.box(y,6.9,C,1.5,.11,.11,"#3f2f33");for(let y=0;y<p.length-1;y++)for(let C of[-.85,.85]){let[M,I]=p[y],[F,L]=p[y+1],P=9;for(let N=0;N<P;N++){let W=Mt=>[pt(M,F,Mt)+C,7.62-4*Mt*(1-Mt)*.9,pt(I,L,Mt)],z=W(N/P),Z=W((N+1)/P),q=new k(Z[0]-z[0],Z[1]-z[1],Z[2]-z[2]),Q=q.length(),xt=.022+Math.max(0,-z[2])*9e-4;t.box((z[0]+Z[0])/2,(z[1]+Z[1])/2,(z[2]+Z[2])/2,xt,xt,Q*1.02,"#33262d",{ry:Math.atan2(q.x,q.z)/Bt,rx:-Math.asin(q.y/Q)/Bt})}}t.box(-6.2,-.2,-3.4,.14,2.1,.14,"#4a3a3a"),t.box(-3,-.2,-3.4,.14,2.1,.14,"#4a3a3a"),t.box(-4.6,1.5,-3.4,4.3,1.72,.1,"#efe6cc"),t.sign(ce(`LEAVING TOWN
THANK YOU FOR YOUR PATIENCE`,{px:40,fg:"#33424a",bg:"#efe6cc"}),-4.6,2.36,-3.33,1.42,{w:4.1});for(let y=0;y<240;y++){let C=tt(y)*.45,M=r(C),I=a(C),F=tt(y+7)>.5?1:-1,L=f+1.2+tt(y+90)*5;t.tap(M.x-I.z*L*F,-.2,M.z+I.x*L*F,.08+tt(y)*.1,.3+tt(y+3)*.55,.06,y%3?"#a59a4e":"#c9b262",.1,{rz:(tt(y+5)-.5)*30})}let v=n.add(new _e),m=Vi(y=>{Oo(y,"#f2e2b4"),y.box(0,1.2,-1.42,1.1,.1,.78,"#4a3524"),y.box(0,1.3,-1.42,1.12,.06,.8,"#8fc24a")}),g=Vi(y=>Bo(y,2));v.add(m,g),[n.actor("dickWig",[[110,.36,.16,"drive",{r:0,y:.42}],[125.6,.36,.16,"driveSing",{r:0}],[131.4,.36,.16]],{flat:1}),n.actor("dick",[[131.4,.36,.16,"drive1",{r:0,y:.42}],[132.8,.36,.16,"drive",{r:0}],[400,.36,.16]],{flat:1}),n.actor("jane",[[110,-.36,.12,"ride",{r:0,y:.46}],[131.3,-.36,.12,"rideLook",{r:0}],[133.4,-.36,.12,"ride"],[400,-.36,.12]],{flat:1}),n.actor("billy",[[110,-.36,-.72,"joy",{r:0,y:.74}],[400,-.36,-.72]],{flat:1})].forEach(y=>v.add(y.root));let A=new Rs([[110,.38,-.72,"stand",0],[400,.38,-.72,"stand",0]]);A.fly=!0,v.add(A.root),n.each(y=>{A.at(y),A.root.position.y=.72});let b=n.thing(y=>{y.ball(0,.3,0,.22,"#0b0a10",{sy:1.3}),y.tap(0,-.55,-.05,.44,.9,.16,"#0b0a10",1),y.box(-.18,-.35,.06,.1,.7,.16,"#121018"),y.box(.18,-.35,.06,.1,.7,.16,"#121018"),y.box(0,.3,.2,.25,.03,.03,["#fff2c4",2],{m:"lit"})}),E=n.add(Me(9,y=>{y.box(-.5,0,0,1,.06,.22,"#3f2a3f",{rz:20}),y.box(.5,0,0,1,.06,.22,"#3f2a3f",{rz:-20})})),T=y=>Fn(y,[[122,.085],[124.7,.128],[128.4,.2],[130.6,.29],[134.4,.5],[142,.93]],!1),x=y=>(T(y-.5)+T(y-.25)+T(y)+T(y+.25)+T(y+.5))/5;return n.each(y=>{let C=x(y),M=r(C),I=a(C);v.position.set(M.x-I.z*1.2,0,M.z+I.x*1.2),v.rotation.set(0,Math.atan2(I.x,I.z),0),v.position.y=Math.abs(Math.sin(y*9))*.02,v.visible=y>122,v.scale.setScalar(1),l.position.set(c,Fn(y,[[119,3],[138,17]],!1),-236);let L=y-131.4,P=r(x(131.4));if(b.visible=L>0,L>0){let N=Se(L/2.9),W=1-(1-N)*(1-N);b.position.set(pt(P.x,1.7,W),N<1?1.75+3.1*N*2*(1-N)+(1-N)*.1-N*1.55+Math.abs(Math.sin(N*9))*.2*N*(1-N):.2,pt(P.z,5.6,W)),b.rotation.set(N*12.2+(1-N)*0,N*5.2,N<1?Math.sin(N*14)*.7:0),N>=1&&b.rotation.set(-1.3+Math.sin(y*5)*.03,5.2,.1)}for(let N=0;N<9;N++)E.put(N,-40+(y-118)*3.4+(N%2?1:-1)*Math.ceil(N/2)*3.2,33+Math.ceil(N/2)*1.5*-1+Math.sin(y*.6)*.5,-120+Math.ceil(N/2)*2,1,0,0,0,1+Math.sin(y*7+N)*.9);E.done()}),n.cam={at:[-1,2.35,15.5],to:[3.4,3.2,-10],fov:41},n.sky="#ffc98a",n.fog=[60,330],n.light={hemi:["#ffdcc0","#8d7280",1.9],key:{from:[19,13,-24],to:[0,0,1.5],a:.62,p:.9,c:"#ffc080",i:5200,far:60},pts:[[-6,5,14,"#ffd9c0",210],[8,4,10,"#ffcfa8",120]]},n.look={lift:[0,0,0],tint:[1,1,1],gain:1.12},n.far=700,n.finish()}var re=(n,t=document)=>t.querySelector(n),Xo=(n,t=document)=>[...t.querySelectorAll(n)],Ar=document.documentElement,Ye=138,nn=120,xe=matchMedia("(prefers-reduced-motion: reduce)"),dt={tape:re(".tape"),desk:re(".desk"),wall:re(".wall"),cv:re(".wall canvas"),mons:Xo(".mon"),big:re(".big"),back:re(".back"),clock:re(".clock"),play:re(".play"),prev:re(".prev"),next:re(".next"),range:re(".roll input"),head:re(".head"),bars:re(".bars"),jog:re(".jog"),turn:re(".turn"),log:re(".log"),paper:re(".paper"),empty:re(".empty"),open:re(".open"),again:re(".again"),out:re(".out"),wake:re(".wake")},U={T:0,goal:0,play:!1,wind:0,dir:1,sel:null,auto:4,bigU:0,shown:null,swung:[],from:null,dirty:!0,live:!1,seen:!0},L1=n=>{let t=1260+Math.floor(n<=nn?n*4:480+(n-nn)*.8);return`${String(Math.floor(t/60)%24).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`},$o=80,Vc=()=>innerWidth<=600,qo=n=>scrollTo(0,Math.round(dt.tape.offsetTop+n*$o)),D1=()=>Se((scrollY-dt.tape.offsetTop)/$o,0,Ye),Yi=Xo(".entries li").map(n=>{let t=re(".line",n),e=[],i=r=>{for(let a of[...r.childNodes])if(a.nodeType===3){let o=document.createDocumentFragment();for(let c of a.textContent.split(/(\s+)/)){if(!c.trim()){o.append(c);continue}let l=document.createElement("span");l.className="w",l.textContent=c,o.append(l),e.push(l)}a.replaceWith(o)}else i(a)};i(t);let s=e.length;return Xo(".more",n).forEach(i),{li:n,t:+n.dataset.t,cam:n.dataset.cam?+n.dataset.cam:null,at:+(n.dataset.at||0),words:e,said:s,top:0,bottom:0,n:-1}}),Jn=[{at:0},...Yi.filter(n=>n.t>0)].map(n=>n.at).sort((n,t)=>n-t),N1=Xo(".notes li"),Wi=null;function Jo(){for(let n of Yi)n.top=n.li.offsetTop,n.bottom=n.top+n.li.offsetHeight;U.logH=dt.log.clientHeight,U.pin=Vc()?0:U.logH*(Wi==null?.74:.8),Hc(!0)}function Hc(n){let t=U.T,e=xe.matches,i=0,s=!1;for(let r of Yi){if(Wi!=null&&r.cam!==Wi)continue;let a=t-r.t,o=a>=0;s=s||o;let c=o?e||n==="all"?1e9:Math.floor(a*11):0;if(c!==r.n||o!==r.on||n){let l=Math.min(c,r.words.length),h=Math.min(r.n<0||n?0:r.n,r.words.length);for(let d=Math.min(l,h);d<r.words.length&&(d<l||d<Math.max(h,l));d++)r.words[d].classList.toggle("on",d<l);n&&r.words.forEach((d,u)=>d.classList.toggle("on",u<l)),r.on=o,r.li.classList.toggle("on",o),r.li.classList.toggle("done",c>=(Wi==null?r.said:r.words.length)),r.n=c}if(o){let l=Vc()?r.top:Math.max(0,r.bottom-U.pin);i=e?l:pt(i,l,zt(-.05,.5,a))}}(U.logY!==i||n)&&(U.logY=i,dt.paper.style.transform=`translate3d(0,${-Math.round(i*2)/2}px,0)`),dt.empty.hidden=Wi==null||s}function U1(n){if(Wi!==n){Wi=n,dt.log.classList.toggle("solo-log",n!=null),N1.forEach((t,e)=>t.classList.toggle("on",e+1===n));for(let t of Yi)t.li.hidden=n!=null&&t.cam!==n;for(let t of Yi)t.n=-1;Jo()}}var Lt={W:0,H:0,pad:10,dpr:1};function Yo(){$o=parseFloat(getComputedStyle(Ar).getPropertyValue("--pps"))||80;let n=dt.wall.getBoundingClientRect();Lt.W=Math.round(n.width),Lt.H=Math.round(n.height),Lt.phone=Vc(),Lt.pad=Lt.phone?6:10,de&&(de.dpr=Lt.dpr=Math.min(devicePixelRatio||1,1.5),de.r.setPixelRatio(Lt.dpr),de.r.setSize(Lt.W,Lt.H,!1),de.wall.size(Lt.W,Lt.H));let t=qi(0,Lt.pad,Xi());dt.wall.classList.toggle("small",t.w<250),Jo(),U.dirty=!0,U.rects=""}var Xi=()=>({x:0,y:0,w:Lt.W,h:Lt.H}),Wc=()=>({x:0,y:0,w:Lt.W,h:Math.round(Lt.H*.455)});function qi(n,t,e){let i=(e.w-t*4)/3,s=(e.h-t*4)/3;return{x:e.x+t+n%3*(i+t),y:e.y+t+Math.floor(n/3)*(s+t),w:i,h:s}}function F1(n){let t=Lt.pad,e=(Lt.W-t*6)/5,i=(Lt.H-t*6)/5,s=n<4?[4,n]:[n-4,4];return{x:t+s[0]*(e+t),y:t+s[1]*(i+t),w:e,h:i}}function O1(){let n=Lt.pad;if(Lt.phone){let i=Wc();return{x:n,y:i.h,w:Lt.W-n*2,h:Lt.H-i.h-n}}let t=(Lt.W-n*6)/5,e=(Lt.H-n*6)/5;return{x:n,y:n,w:t*4+n*3,h:e*4+n*3}}var Fc=(n,t,e)=>({x:pt(n.x,t.x,e),y:pt(n.y,t.y,e),w:pt(n.w,t.w,e),h:pt(n.h,t.h,e)}),de,Oc,Wo,Bc,Xc,Id,Pd,kc,Sd=[0,2,6,8,1,7,3,5,4],B1=Sd.map((n,t)=>Sd.indexOf(t)),k1=9,zc=[0,.45,.2,.7,.35,.9,.1,.6,.8],je=n=>nn+.25+B1[n]*.24,Tn=1.15,Ko=[],Ld=(n,t)=>Ko[n].some(([e,i])=>t>=e&&t<i),z1=[[0,1],[5.6,2],[11,1],[14.8,5],[17.4,2],[20,5],[36,3],[43.4,5],[46.2,4],[57.5,7],[64.6,4],[69,8],[74.1,2],[77.4,9],[84,8],[86.6,5],[93.6,2],[97,6],[105.4,1],[110,3],[111.2,6],[116.2,4]],Dd=n=>z1.reduce((t,[e,i])=>n>=e?i-1:t,0),wd=(n,t,e)=>{if(!U.play&&Math.abs(U.goal-U.T)<.004)return t;let i=e?24:Ld(n,t)?15:k1;return(Math.floor(t*i+zc[n])-zc[n])/i};function Td(n,t,e){let i=de.road,s=Id,r=Xi();if(de.aim(s,i,U.T),s.aspect=r.w/r.h,s.aspect<1&&(s.fov=54,s.rotateY(.15)),n==null)s.clearViewOffset();else{let a=qi(n,U.gap,r);s.setViewOffset(r.w,r.h,a.x,a.y,a.w,a.h),t&&s.rotateY(t*Math.PI/180)}de.shoot(i,U.T,s,e)}function Zo(n){let t=U.T,e=n?99:U.wind>.2?3:2,i=!1;if(t>nn+.2){let r=c=>je(c)+Tn*.46;if(t>=je(4)+Tn||xe.matches){let c=Math.floor(t*30);return(U.wideAt!==c||U.dirty)&&(U.wideAt=c,Td(null,0,Xc),i=!0),U.wide=!0,i}U.wide=!1,U.wideAt=null;let o=c=>t>je(c)&&t<je(c)+Tn+.1;for(let c=0;c<9&&e>0;c++){let l=U.rr=(U.rr+1)%9,h=de.cams[l],d=o(l)?t:Math.floor(t*5+zc[l])+(t>=r(l)?.5:0);if(U.swung[l]!==d)if(U.swung[l]=d,e--,i=!0,t>=r(l)){let u=dn(r(l),je(l)+Tn,t);Td(l,46*(1-id(u)),h.rt),h.last=null}else{let u=dn(je(l),r(l),t),f=Math.min(t,nn);de.aim(h.cam,h.p,f),h.cam.rotateY(-u*u*1),h.cam.clearViewOffset(),de.shoot(h.p,f,h.cam,h.rt),h.last=null}}return i}U.wide=!1,U.wideAt=null,U.swung.length=0;let s=Math.min(t,nn);if(U.sel!=null||Lt.phone){let r=U.sel??U.auto,a=wd(r,s,!0);(U.bigCam!==r||U.bigT!==a)&&(U.bigCam=r,U.bigT=a,de.film(r,a,Bc),i=!0)}for(let r=0;r<9&&e>0;r++){let a=U.rr=(U.rr+1)%9,o=wd(a,s);de.cams[a].last!==o&&(de.film(a,o),e--,i=!0)}return i}U.rr=0;function qc(n){let t=U.T,e=zt(nn+.2,nn+2.4,t),i=Lt.phone?1-e:U.bigU,s=i*i*(3-2*i);U.gap=pt(Lt.pad,Lt.phone?2:3,e);let r=Lt.phone?Fc(Wc(),Xi(),e):Xi(),a=[s.toFixed(3),U.gap.toFixed(2),U.sel,Lt.W,Lt.H].join(),o=a!==U.rects;U.rects=a;let c=(h,d,u=4/3)=>{let f=d.w/d.h;f>u?h.u.sub.value.set(0,.5-u/f/2,1,u/f):h.u.sub.value.set(.5-f/u/2,0,f/u,1)};for(let h=0;h<9;h++){let d=qi(h,U.gap,r);!Lt.phone&&s>0&&(d=Fc(d,F1(h),s));let u=Oc[h];if(o){de.wall.place(u,d.x,d.y,d.w,d.h,Lt.dpr);let _=dt.mons[h].style;_.transform=`translate(${d.x}px,${d.y}px)`,_.width=d.w+"px",_.height=d.h+"px"}let f=u.u,p=t<=nn+.2||!U.wide&&t<je(h)+Tn*.46;if(U.wide){f.tex.value=Xc.texture;let _=qi(h,U.gap,Xi());f.sub.value.set(_.x/Lt.W,1-(_.y+_.h)/Lt.H,_.w/Lt.W,_.h/Lt.H),f.res.value.set(ci,hi)}else f.tex.value=de.cams[h].rt.texture,p?c(u,d):f.sub.value.set(0,0,1,1);let v=p?0:zt(je(h)+Tn*.46,je(h)+Tn+.8,t),m=kc[h],g=xe.matches&&!p?1:v;f.lift.value.copy(m.lift).multiplyScalar(1-g),f.tint.value.copy(m.tint).lerp(Pd,g),f.chroma.value=pt(m.chroma,1,g),f.mono.value=0,f.gain.value=pt(p?m.gain:1.1,1.12,g),f.warp.value=pt(p?m.warp:.1,0,Math.min(1,g*3)),f.bad.value=1-g*.82,f.line.value=pt(.1,.035,g),f.blur.value=xe.matches?0:p?.16*zt(je(h),je(h)+Tn*.46,t):.16*(1-zt(je(h)+Tn*.46,je(h)+Tn*.95,t))*(U.wide?0:1),f.wind.value=xe.matches?0:U.wind*(U.wide?.35:1),f.dir.value=U.dir,f.tape.value=t,f.time.value=n,f.off.value=Se(1-(n-U.on-h*.07)/.22)*(xe.matches?0:1)}let l=Wo;if(l.visible=i>.001,dt.big.hidden=U.sel==null||Lt.phone&&e>0,Lt.phone){dt.big.hidden=e>.02;let h=e>.02?null:U.sel??U.auto;U.shown!==h&&(U.shown=h,dt.mons.forEach((d,u)=>d.classList.toggle("shown",u===h)))}if(l.visible){let h=U.sel??U.auto,d=O1(),u=Lt.phone?{x:d.x,y:pt(d.y,Lt.H+10,s<1?1-s:0),w:d.w,h:d.h}:Fc(qi(U.from??h,U.gap,r),d,s),f=kc[h],p=l.u;if(o||U.bigShown!==h){U.bigShown=h,de.wall.place(l,u.x,u.y,u.w,u.h,Lt.dpr);let v=dt.big.style;v.transform=`translate(${u.x}px,${u.y}px)`,v.width=u.w+"px",v.height=u.h+"px",re(".tag",dt.big).textContent=`${h+1} ${dt.mons[h].dataset.name}`,p.lift.value.copy(f.lift),p.tint.value.copy(f.tint),p.chroma.value=Math.min(1,f.chroma+(f.chroma>.1?.12:0)),p.gain.value=f.gain,p.warp.value=f.warp}c(l,u),p.res.value.set(ci*1.7,hi*1.7),p.wind.value=xe.matches?0:U.wind,p.dir.value=U.dir,p.tape.value=t,p.time.value=n,p.off.value=Se(1-(n-U.on-.3)/.3)*(xe.matches?0:1),p.line.value=.08}de.show()}var Ad="",Ed="";function Yc(){let n=U.T,t=L1(n);t!==Ad&&(Ad=t,dt.clock.textContent=t,dt.range.setAttribute("aria-valuetext",t),dt.jog.setAttribute("aria-valuetext",t),dt.jog.setAttribute("aria-valuenow",n.toFixed(1)),re(".stamp",dt.big).textContent=t),(document.activeElement!==dt.range||!U.drag)&&(dt.range.value=n),dt.head.style.transform=`translateX(${(n/Ye*U.barW).toFixed(1)}px)`,dt.turn.setAttribute("transform",`rotate(${(n*36).toFixed(1)})`);let e=n>nn+.2?"all":Ko.map((r,a)=>Ld(a,n)?1:0).join("");e!==Ed&&(Ed=e,dt.mons.forEach((r,a)=>r.classList.toggle("hot",e[a]==="1")));let i=dt.mons.reduce((r,a,o)=>r+(n>=je(o)+Tn*.46),0);U.turned!==i&&(U.turned=i,dt.mons.forEach((r,a)=>{r.firstChild.textContent=`${a+1} ${n>=je(a)+Tn*.46?"CLEAR":r.dataset.name}`})),dt.wall.classList.toggle("join",n>124.6);let s=zt(112,131,n);U.dawn!==s&&(U.dawn=s,dt.desk.style.backgroundColor=s?`rgb(${pt(200,226,s)|0},${pt(195,213,s)|0},${pt(178,184,s)|0})`:""),Hc()}var Gc=0,Rd=0;function Nd(n){requestAnimationFrame(Nd);let t=n/1e3,e=Math.min(.1,t-Gc||.016);if(Gc=t,document.hidden||!de)return;U.seen=scrollY<dt.tape.offsetTop+dt.tape.offsetHeight-4;let i=U.T;if(U.play){U.T=Math.min(Ye,U.T+e),U.goal=U.T;let h=U.T>=Ye;h&&wn(),qo(U.T),U.y=scrollY,h&&dt.out.scrollIntoView({behavior:"smooth"})}else{let h=U.goal-U.T;U.T=xe.matches||Math.abs(h)<.004?U.goal:U.T+h*(1-Math.exp(-e*13)),U.resume&&U.T===U.goal&&Is()}let s=(U.T-i)/e;Math.abs(s)>.05&&(U.dir=s<0?-1:1);let r=U.play?0:zt(1.6,13,Math.abs(s));U.wind+=(r-U.wind)*(1-Math.exp(-e*(r>U.wind?22:9))),U.wind<.004&&(U.wind=0);let a=U.sel!=null&&U.T<=nn+.2?1:0;if(U.bigU!==a&&(U.bigU=xe.matches?a:a>U.bigU?Math.min(1,U.bigU+e*3.4):Math.max(0,U.bigU-e*3.4),U.dirty=!0),U.sel!=null&&U.T>nn+.2&&Hi(null),!U.seen&&!U.dirty)return;Lt.phone&&U.sel==null&&(U.auto=Dd(U.T));let o=U.play||U.wind>0||i!==U.T,c=t-U.on<1.4;(i!==U.T||U.dirty)&&Yc(),(Zo(!1)||U.dirty||U.wind>0||c||o&&t-Rd>.032)&&(Rd=t,qc(t),U.dirty=!1)}function Cd(){U.dirty=!0,U.swung.length=0;for(let n=0;n<3;n++)Zo(!0);U.on=-9,Lt.phone&&U.sel==null&&(U.auto=Dd(U.T)),Zo(!0),U.bigU=U.sel!=null?1:0,Yc(),qc(U.T+7),U.dirty=!1}function Is(){xe.matches||(U.T>=Ye-.05&&(U.T=U.goal=0),U.play=!0,U.resume=!1,U.goal=U.T,dt.desk.classList.add("rolling"),re("span",dt.play).textContent="Stop")}function wn(){U.resume=!1,U.play&&(U.play=!1,dt.desk.classList.remove("rolling"),re("span",dt.play).textContent="Play",U.goal=U.T)}function Cs(n){wn(),n=Se(n,0,Ye),xe.matches&&(n=Zc(n)),U.goal=n,qo(xe.matches?Ud(n):n),U.y=scrollY}var Zc=n=>Jn.reduce((t,e)=>Math.abs(e-n)<Math.abs(t-n)?e:t),Ud=n=>(Jn.indexOf(Zc(n))+.5)/Jn.length*Ye,Ho=n=>{let t=U.play||U.resume,e=U.goal+n*.3,i=xe.matches?Jn:[0,...Yi.filter(r=>r.t>0).map(r=>r.at-(t?1.2:0))].sort((r,a)=>r-a),s=xe.matches?Se(Jn.indexOf(Zc(U.goal))+n,0,Jn.length-1):0;Cs(xe.matches?Jn[s]:n>0?i.find(r=>r>e)??Ye:[...i].reverse().find(r=>r<e-(t?1.2:0))??0),U.resume=t};function Hi(n){n!==U.sel&&(n!=null&&U.sel==null&&(U.from=n),U.sel=n,U.from==null&&(U.from=n),U.rects="",U.dirty=!0,dt.wall.classList.toggle("solo",n!=null),dt.wall.classList.toggle("small",n!=null||qi(0,Lt.pad,Xi()).w<250),dt.mons.forEach((t,e)=>t.setAttribute("aria-pressed",e===n)),Lt.phone||U1(n==null?null:n+1))}function G1(){addEventListener("scroll",()=>{if(U.play)if(Math.abs(scrollY-U.y)>40)wn();else return;if(U.y===scrollY)return;U.y=null;let c=D1();U.goal=xe.matches?Jn[Math.min(Jn.length-1,Math.floor(c/Ye*Jn.length))]:c},{passive:!0});for(let c of["wheel","touchmove"])addEventListener(c,()=>wn(),{passive:!0});dt.play.onclick=()=>U.play?wn():Is(),dt.prev.onclick=()=>Ho(-1),dt.next.onclick=()=>Ho(1),dt.again.onclick=()=>{scrollTo(0,0),U.T=U.goal=0,U.y=0,U.dirty=!0,Is(),dt.play.focus({preventScroll:!0})},dt.range.oninput=()=>{U.drag=!0,Cs(+dt.range.value)},dt.range.onchange=()=>{U.drag=!1},dt.mons.forEach((c,l)=>{c.onclick=()=>{let h=U.sel;Hi(h===l?null:l)},c.tabIndex=l?-1:0,c.onfocus=()=>dt.mons.forEach(h=>h.tabIndex=h===c?0:-1)}),dt.back.onclick=()=>{let c=U.sel;Hi(null),dt.mons[c??0].focus({preventScroll:!0})},dt.open.onclick=()=>{let c=dt.log.classList.toggle("sheet");dt.open.textContent=c?"Close":"Whole log",wn(),c?(Hc("all"),Yi.forEach(l=>{l.words.forEach(h=>h.classList.add("on")),l.li.classList.add("on","done")}),dt.log.scrollTop=0):Jo()},dt.desk.addEventListener("focusin",()=>{scrollY>dt.tape.offsetTop+Ye*$o+4&&qo(Ye)}),addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;let l=document.activeElement,h=dt.mons.indexOf(l),d=c.key;if(d==="Escape"){if(dt.log.classList.contains("sheet"))dt.open.click();else if(U.sel!=null){let f=U.sel;Hi(null),dt.mons[f].focus({preventScroll:!0})}return}let u=l===dt.jog&&{ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10,Home:-Ye,End:Ye}[d];if(u){c.preventDefault(),xe.matches?Ho(Math.sign(u)):Cs(U.goal+u);return}if(h>=0&&d.startsWith("Arrow")){let f=h%3,p=h/3|0,v=U.sel!=null?(h+(d==="ArrowRight"||d==="ArrowDown"?1:8))%9:d==="ArrowLeft"?p*3+Math.max(0,f-1):d==="ArrowRight"?p*3+Math.min(2,f+1):d==="ArrowUp"?Math.max(0,p-1)*3+f:Math.min(2,p+1)*3+f;c.preventDefault(),dt.mons[v].focus({preventScroll:!0}),U.sel!=null&&Hi(v);return}if(/^[1-9]$/.test(d)&&U.seen&&l!==dt.range){Hi(U.sel===d-1?null:d-1);return}if(d===" "&&U.seen&&(l===document.body||l===dt.jog||h>=0)&&!xe.matches){c.preventDefault(),U.play?wn():Is();return}U.play&&/^(Page|Home|End|Arrow)/.test(d)&&l!==dt.range&&wn()});let n=null,t=0,e=0,i=0,s=c=>{let l=dt.jog.getBoundingClientRect();return Math.atan2(c.clientY-l.top-l.height/2,c.clientX-l.left-l.width/2)},r=()=>{i=0,!(n!=null||Math.abs(t)<.02)&&(Cs(U.goal+t*1),t*=.93,i=requestAnimationFrame(r))},a=0;dt.jog.onpointerdown=c=>{dt.jog.setPointerCapture(c.pointerId),n=s(c),t=0,a=0,wn()},dt.jog.onpointermove=c=>{if(n==null)return;let l=s(c),h=l-n;h=Math.atan2(Math.sin(h),Math.cos(h)),n=l;let d=h/6.2832*10;if(xe.matches){a+=h,Math.abs(a)>.5&&(Ho(Math.sign(a)),a=0);return}Cs(U.goal+d),t=pt(t,d,.5),e=c.timeStamp},dt.jog.onpointerup=dt.jog.onpointercancel=c=>{n!=null&&(n=null,c.timeStamp-e>80&&(t=0),!xe.matches&&!i&&r())};let o=0;addEventListener("resize",()=>{cancelAnimationFrame(o),o=requestAnimationFrame(()=>{let c=U.goal;Yo(),Fd(),U.seen&&scrollY>0&&(qo(xe.matches?Ud(c):c),U.y=scrollY)})}),xe.addEventListener?.("change",()=>{wn(),Yo()}),document.addEventListener("visibilitychange",()=>{Gc=performance.now()/1e3})}function Fd(){U.barW=re(".roll").clientWidth,dt.bars.setAttribute("viewBox",`0 0 ${Ye} 9`);let n="",t=(e,i)=>e.forEach((s,r)=>s.forEach(([a,o])=>{n+=`<rect x="${Math.max(0,a).toFixed(1)}" y="${r+.14}" width="${(o-Math.max(0,a)).toFixed(1)}" height=".72" fill="${i}"/>`}));t(U.other,"#8d8773"),t(Ko,"#1b1b18"),n+=`<rect x="${nn+2}" y=".14" width="${Ye-nn-2}" height="8.72" fill="#1b1b18"/>`,dt.bars.innerHTML=n}async function Od(){if(!Ar.classList.contains("live"))return;history.scrollRestoration="manual";let n="";for(let a=0;a<48;a++)n+=`<path d="M0 -130V-${a%4?121:114}" transform="rotate(${a*7.5})"/>`;re(".ticks").innerHTML=n,dt.mons.forEach((a,o)=>{a.innerHTML=`<span class="tag">${o+1} ${a.dataset.name}</span>`,a.setAttribute("aria-label",`Camera ${o+1}, ${a.dataset.name.toLowerCase()}`),a.setAttribute("aria-pressed","false")}),Yo();for(let a=0;a<9;a++){let o=qi(a,Lt.pad,Lt.phone?Wc():Xi()),c=dt.mons[a].style;c.transform=`translate(${o.x}px,${o.y}px)`,c.width=o.w+"px",c.height=o.h+"px"}let t=()=>new Promise(a=>setTimeout(a));await t();let e=[];for(let a of[hd,ud,dd,md,gd,xd,_d,yd,vd])e.push(a()),await t();let i=Md();await t();let s=bd(),r=(a,o)=>{let c=a.actors.filter(h=>o.test(h.who)).map(h=>[h.t0,h.t1]).sort((h,d)=>h[0]-d[0]),l=[];for(let[h,d]of c){let u=l[l.length-1];u&&h<=u[1]+.6?u[1]=Math.max(u[1],d):l.push([h,d])}return l};Ko=e.map(a=>r(a,/^(dick|jane|cher|sonny)/)),U.other=e.map(a=>r(a,/^(oz|deb)/));try{de=new Vo(dt.cv,[...e,i],s,Lt.dpr)}catch{Ar.classList.remove("live");return}de.road=i,Id=de.cams.pop().cam,Bc=Es(704,528),Xc=Es(ci*3,hi*3),Pd=new Ct(1,1,1),kc=e.map(a=>({lift:new Ct().setRGB(...a.look.lift),tint:new Ct().setRGB(...a.look.tint),chroma:a.look.chroma,gain:a.look.gain??1,warp:a.look.warp??.16})),Oc=e.map((a,o)=>de.wall.quad(de.cams[o].rt.texture,a.look,o+1)),Wo=de.wall.quad(Bc.texture,e[4].look,.5),Wo.renderOrder=3,Wo.visible=!1,Oc.forEach((a,o)=>a.renderOrder=o===4?1:0),Cc(),document.fonts?.load("700 40px B612").then(()=>document.fonts.load('22px "Departure Mono"')).then(()=>{Cc(),Jo(),U.dirty=!0}),dt.cv.addEventListener("webglcontextlost",()=>{wn(),Ar.classList.remove("live")}),Yo(),Fd(),G1(),U.T=U.goal=0,U.on=performance.now()/1e3+.1,Zo(!0),Yc(),dt.wall.classList.add("lit"),qc(U.on),requestAnimationFrame(Nd),xe.matches||setTimeout(()=>{scrollY<4&&U.T===0&&!U.touched&&Is()},900),window.nightShift={total:Ye,seek(a){return U.touched=!0,Cs(a),U.T=U.goal,U.wind=0,Cd(),U.T},play:Is,stop:wn,select(a){U.touched=!0,Hi(a?a-1:null),Cd()},state:U}}dt.wake.onclick=()=>{Ar.className="live",scrollTo(0,0),Od()};Od();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
